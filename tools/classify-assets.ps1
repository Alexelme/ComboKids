param(
  [string]$ProjectRoot = 'D:\codexnew\projects\websites\combokids-rebuild'
)

$imageRoot = Join-Path $ProjectRoot 'source\assets\images'
$catalogRoot = Join-Path $ProjectRoot 'source\assets\catalog'
$categories = @('brand','home','about','facility','products','news','contact','ui','backgrounds','misc')
foreach ($category in $categories) { New-Item -ItemType Directory -Force -Path (Join-Path $catalogRoot $category) | Out-Null }

$rules = @(
  @{ Name='brand';       Pattern='^(logo|ComboKids|copyright_logo)\.' },
  @{ Name='home';        Pattern='^(banner\d|home_|sp_advance|sp_writ|zpc_img)' },
  @{ Name='about';       Pattern='^about_' },
  @{ Name='facility';    Pattern='^product_(al|ch|cx|gy|img|sp)' },
  @{ Name='products';    Pattern='^show_img' },
  @{ Name='news';        Pattern='^(BSCI|ccc|FDA|ISO)\.' },
  @{ Name='contact';     Pattern='^(contact_|about_weixin|marker_red_sprite|spotmkrs)' },
  @{ Name='backgrounds'; Pattern='(?i)(bg|background|simple_bg|sp_advance_im4|zpc_bg)' },
  @{ Name='ui';          Pattern='^(icon_|jt_|btn_|issue_|news_link_|product_next|product_yf_|video_)' }
)

foreach ($file in Get-ChildItem -LiteralPath $imageRoot -File) {
  $category = 'misc'
  foreach ($rule in $rules) {
    if ($file.Name -match $rule.Pattern) { $category = $rule.Name; break }
  }
  Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $catalogRoot $category) -Force
}

if (Test-Path (Join-Path $ProjectRoot 'source\assets\media\Combo.mp4')) {
  New-Item -ItemType Directory -Force -Path (Join-Path $catalogRoot 'facility') | Out-Null
  Copy-Item -LiteralPath (Join-Path $ProjectRoot 'source\assets\media\Combo.mp4') -Destination (Join-Path $catalogRoot 'facility\Combo.mp4') -Force
}

$rows = foreach ($category in $categories) {
  Get-ChildItem -LiteralPath (Join-Path $catalogRoot $category) -File | ForEach-Object {
    [PSCustomObject]@{ Category=$category; File=$_.Name; Bytes=$_.Length; Path=$_.FullName }
  }
}
$rows | Sort-Object Category,File | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $ProjectRoot 'analysis\classified-assets.csv')
Write-Output "Catalog files: $($rows.Count)"
