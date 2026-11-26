param([string]$Output = (Join-Path $PSScriptRoot '../news-data.js'), [string]$OnlyCompany)
$ErrorActionPreference = 'Stop'
$curl = if ($env:OS -eq 'Windows_NT') { 'curl.exe' } else { 'curl' }
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
$queries = @{
    TSE = '%ED%8B%B0%EC%97%90%EC%8A%A4%EC%9D%B4'
    LIG = '%22LIG%EB%84%A5%EC%8A%A4%EC%9B%90%22%20OR%20%22LIG%20D%26A%22'
    'SK hynix' = '%EC%97%90%EC%8A%A4%EC%BC%80%EC%9D%B4%ED%95%98%EC%9D%B4%EB%8B%89%EC%8A%A4%20OR%20SK%ED%95%98%EC%9D%B4%EB%8B%89%EC%8A%A4'
    ASML = 'ASML%20(EUV%20OR%20lithography%20OR%20%EB%85%B8%EA%B4%91)'
    'Applied Materials' = '%22Applied%20Materials%22'
    'Lam Research' = '%22Lam%20Research%22'
    KLA = '(KLA%20OR%20KLAC)%20(semiconductor%20OR%20%EB%B0%98%EB%8F%84%EC%B2%B4)'
    'Tokyo Electron' = '%22Tokyo%20Electron%22%20OR%20%22%EB%8F%84%EC%BF%84%EC%9D%BC%EB%A0%89%ED%8A%B8%EB%A1%A0%22'
}
$data = @{}
if (Test-Path -LiteralPath $Output) {
    $previous = [IO.File]::ReadAllText($Output) -replace '^window\.companyNews = ', '' -replace ';\s*$', ''
    (ConvertFrom-Json $previous).PSObject.Properties | ForEach-Object { $data[$_.Name] = $_.Value }
}
foreach ($company in $queries.Keys) {
    if ($OnlyCompany -and $OnlyCompany -ne $company) { continue }
    try {
        $url = "https://news.google.com/rss/search?q=$($queries[$company])&hl=ko&gl=KR&ceid=KR:ko"
        $body = & $curl -fsSL --max-time 25 $url
        if ($LASTEXITCODE -ne 0) { throw 'Feed unavailable.' }
        [xml]$feed = $body -join [Environment]::NewLine
        $items = @(foreach ($item in $feed.rss.channel.item) {
            if ($item.link -match '^https://' -and $item.title) {
                [pscustomobject]@{
                    title = [string]$item.title
                    link = [string]$item.link
                    pubDate = [DateTimeOffset]::Parse($item.pubDate).UtcDateTime.ToString('u')
                    author = [string]$item.source.'#text'
                }
            }
        })
        $items = @($items | Sort-Object pubDate -Descending |
            Group-Object -Property { $_.title -replace '\s+-\s+[^-]+$', '' } |
            ForEach-Object { $_.Group[0] } | Sort-Object pubDate -Descending | Select-Object -First 8)
        if (!$items.Count) { throw 'Empty feed.' }
        $data[$company] = @{time = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds(); items = $items}
    } catch { Write-Warning "$company feed update failed. Keeping available snapshot. $_" }
}
if (!$data.Count) { throw 'No news snapshots available.' }
$json = ConvertTo-Json $data -Depth 5 -Compress
[IO.File]::WriteAllText([IO.Path]::GetFullPath($Output), "window.companyNews = $json;", [Text.UTF8Encoding]::new($false))
