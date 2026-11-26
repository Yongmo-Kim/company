$ErrorActionPreference = 'Stop'
$path = Join-Path $PSScriptRoot '../equipment-quotes.js'
$quotes = @{}
if (Test-Path $path) {
    $quotes = ([IO.File]::ReadAllText($path) -replace '^window.equipmentQuotes = ' -replace ';\s*$') | ConvertFrom-Json -AsHashtable
}
foreach ($symbol in 'ASML','AMAT','LRCX','KLAC','8035.T') {
    try {
        $url = "https://query2.finance.yahoo.com/v8/finance/chart/${symbol}?range=20y&interval=1d"
        $chart = (Invoke-RestMethod $url -UserAgent 'Mozilla/5.0' -TimeoutSec 25).chart.result[0]
        if ($chart.meta.symbol -ne $symbol) { throw 'Symbol mismatch' }
        $bar = $chart.indicators.quote[0]
        $zone = [TimeZoneInfo]::FindSystemTimeZoneById($chart.meta.exchangeTimezoneName)
        $rows = @(for ($i=0; $i -lt $chart.timestamp.Count; $i++) {
            $values = @($bar.open[$i],$bar.high[$i],$bar.low[$i],$bar.close[$i])
            if ($values -contains $null) { continue }
            $time = [DateTimeOffset]::FromUnixTimeSeconds($chart.timestamp[$i])
            $day = [TimeZoneInfo]::ConvertTime($time,$zone).ToString('yyyy-MM-dd')
            $volume = if ($null -ne $bar.volume[$i]) { [long]$bar.volume[$i] }
            ,(@($day) + @($values | ForEach-Object { [Math]::Round($_,2) }) + @($volume))
        })
        if ($rows.Count -lt 3500 -or $null -eq $rows[-1][5]) { throw 'Insufficient price or volume history' }
        $quotes[$symbol] = $rows
    } catch { Write-Warning "${symbol}: $_" }
}
if ($quotes.Count -ne 5) { throw 'Missing company quotes' }
[IO.File]::WriteAllText($path,'window.equipmentQuotes = '+(ConvertTo-Json $quotes -Depth 5 -Compress)+';')
