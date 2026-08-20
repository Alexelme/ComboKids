param(
  [string]$BaseUrl = 'http://www.combokids.com/',
  [string]$ProjectRoot = 'D:\codexnew\projects\websites\combokids-rebuild'
)

$ErrorActionPreference = 'Stop'
$sourceRoot = Join-Path $ProjectRoot 'source'
$manifestPath = Join-Path $ProjectRoot 'analysis\asset-manifest.csv'
$pageManifestPath = Join-Path $ProjectRoot 'analysis\page-manifest.csv'

function Get-RelativePath([Uri]$uri) {
  $path = [Uri]::UnescapeDataString($uri.AbsolutePath).TrimStart('/')
  if ([string]::IsNullOrWhiteSpace($path)) { return 'index.html' }
  return $path
}

function Get-Category([string]$relativePath) {
  $ext = [IO.Path]::GetExtension($relativePath).ToLowerInvariant()
  if ($relativePath -match '(?i)(^|/)images?/') { return 'assets/images' }
  if ($ext -in @('.jpg','.jpeg','.png','.gif','.webp','.svg','.ico','.avif')) { return 'assets/images' }
  if ($ext -in @('.mp4','.webm','.mov','.mp3','.wav','.ogg')) { return 'assets/media' }
  if ($ext -in @('.ttf','.otf','.woff','.woff2','.eot')) { return 'assets/fonts' }
  if ($ext -in @('.css','.scss','.less')) { return 'styles' }
  if ($ext -in @('.js','.dl','.mjs')) { return 'scripts' }
  if ($ext -in @('.html','.htm','.php')) { return 'pages' }
  return 'assets/other'
}

function Save-RemoteFile([Uri]$uri, [string]$relativePath) {
  $category = Get-Category $relativePath
  $fileName = [IO.Path]::GetFileName($relativePath)
  if ([string]::IsNullOrWhiteSpace($fileName)) { $fileName = 'index.html' }
  $targetDir = Join-Path $sourceRoot $category
  New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
  $target = Join-Path $targetDir $fileName
  if (-not (Test-Path -LiteralPath $target)) {
    try {
      Invoke-WebRequest -Uri $uri.AbsoluteUri -UseBasicParsing -TimeoutSec 45 -OutFile $target
    } catch {
      return [PSCustomObject]@{ Url=$uri.AbsoluteUri; RelativePath=$relativePath; Category=$category; LocalPath=''; Status='error'; Error=$_.Exception.Message }
    }
  }
  $size = (Get-Item -LiteralPath $target).Length
  return [PSCustomObject]@{ Url=$uri.AbsoluteUri; RelativePath=$relativePath; Category=$category; LocalPath=$target; Status='downloaded'; Bytes=$size; Error='' }
}

$base = [Uri]$BaseUrl
$queue = [System.Collections.Generic.Queue[Uri]]::new()
$seenPages = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
$seenFiles = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
$assetRows = [System.Collections.Generic.List[object]]::new()
$pageRows = [System.Collections.Generic.List[object]]::new()
$queue.Enqueue([Uri]::new($base, 'index.html'))

while ($queue.Count -gt 0) {
  $pageUri = $queue.Dequeue()
  if ($pageUri.Host -ne $base.Host) { continue }
  $pageKey = $pageUri.AbsoluteUri.Split('#')[0]
  if (-not $seenPages.Add($pageKey)) { continue }
  try {
    $response = Invoke-WebRequest -Uri $pageKey -UseBasicParsing -TimeoutSec 45
    $html = $response.Content
    $pageRelative = Get-RelativePath $pageUri
    $pageFile = Save-RemoteFile $pageUri $pageRelative
    $pageTitle = ([regex]::Match($html,'(?is)<title>\s*(.*?)\s*</title>')).Groups[1].Value.Trim()
    $pageRows.Add([PSCustomObject]@{ Url=$pageKey; RelativePath=$pageRelative; LocalPath=$pageFile.LocalPath; Status='downloaded'; Title=$pageTitle; Links=0; Resources=0 })

    $matches = [regex]::Matches($html, '(?is)(?:href|src|poster|data-src)\s*=\s*["'']([^"'']+)["'']')
    $linkCount = 0
    $resourceCount = 0
    foreach ($m in $matches) {
      $raw = $m.Groups[1].Value.Trim()
      if ([string]::IsNullOrWhiteSpace($raw) -or $raw -match '^(?i)(javascript:|mailto:|tel:|#|data:)') { continue }
      try { $resolved = [Uri]::new([Uri]$pageKey, $raw) } catch { continue }
      if ($resolved.Host -ne $base.Host) { continue }
      $clean = [UriBuilder]$resolved; $clean.Fragment=''; $resolved=$clean.Uri
      $rel = Get-RelativePath $resolved
      $ext = [IO.Path]::GetExtension($rel).ToLowerInvariant()
      $isPage = $ext -in @('.html','.htm') -or [string]::IsNullOrWhiteSpace($ext)
      if ($isPage) {
        $linkCount++
        if ($rel -notmatch '(?i)\.(php|asp|aspx)$') { $queue.Enqueue($resolved) }
      } else {
        $resourceCount++
        $fileKey = $resolved.AbsoluteUri
        if ($seenFiles.Add($fileKey)) { $assetRows.Add((Save-RemoteFile $resolved $rel)) }
      }
    }
    $row = $pageRows[$pageRows.Count-1]
    $row.Links = $linkCount
    $row.Resources = $resourceCount
  } catch {
    $pageRows.Add([PSCustomObject]@{ Url=$pageKey; RelativePath=(Get-RelativePath $pageUri); LocalPath=''; Status='error'; Title=''; Links=0; Resources=0; Error=$_.Exception.Message })
  }
}

# CSS contains a second layer of image/font dependencies that is not visible in
# HTML src/href attributes. Resolve and download those local same-origin URLs too.
foreach ($cssRow in ($assetRows | Where-Object { $_.Category -eq 'styles' -and $_.Status -eq 'downloaded' })) {
  if (-not (Test-Path -LiteralPath $cssRow.LocalPath)) { continue }
  $cssText = Get-Content -Raw -LiteralPath $cssRow.LocalPath
  foreach ($m in [regex]::Matches($cssText, '(?i)url\(\s*["'']?([^"'')]+)')) {
    $raw = $m.Groups[1].Value.Trim()
    if ([string]::IsNullOrWhiteSpace($raw) -or $raw -match '^(?i)(data:|https?:|//)') { continue }
    try { $resolved = [Uri]::new([Uri]$cssRow.Url, $raw) } catch { continue }
    if ($resolved.Host -ne $base.Host) { continue }
    $clean = [UriBuilder]$resolved; $clean.Fragment=''; $resolved=$clean.Uri
    $fileKey = $resolved.AbsoluteUri
    if ($seenFiles.Add($fileKey)) { $assetRows.Add((Save-RemoteFile $resolved (Get-RelativePath $resolved))) }
  }
}

$assetRows | Sort-Object Category, RelativePath | Export-Csv -NoTypeInformation -Encoding UTF8 $manifestPath
$pageRows | Sort-Object RelativePath | Export-Csv -NoTypeInformation -Encoding UTF8 $pageManifestPath
Write-Output "Pages: $($pageRows.Count)"
Write-Output "Resources: $($assetRows.Count)"
Write-Output "Manifest: $manifestPath"
