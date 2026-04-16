param(
    [string]$Path = "assets/js/script.js"
)

$text = Get-Content -Raw -Encoding UTF8 $Path
$stack = New-Object System.Collections.ArrayList
$openers = @{ '('=')'; '{'='}'; '['=']' }
$inSingle = $false; $inDouble = $false; $inBack = $false
$line = 1
for ($i=0; $i -lt $text.Length; $i++) {
    $ch = $text[$i]
    if ($ch -eq "`n") { $line++ }
    if ($ch -eq "'" -and -not $inDouble -and -not $inBack) { $inSingle = -not $inSingle; continue }
    if ($ch -eq '"' -and -not $inSingle -and -not $inBack) { $inDouble = -not $inDouble; continue }
    if ($ch -eq '`' -and -not $inSingle -and -not $inDouble) { $inBack = -not $inBack; continue }
    if (-not ($inSingle -or $inDouble -or $inBack)) {
        if ($openers.ContainsKey($ch)) { $null = $stack.Add(@($ch,$line)); continue }
        if ($openers.Values -contains $ch) {
            if ($stack.Count -eq 0) { Write-Output "Unmatched closer '$ch' at line $line"; exit 2 }
            $pair = $stack[$stack.Count-1]
            $op = $pair[0]
            $opl = $pair[1]
            if ($openers[$op] -ne $ch) { Write-Output "Mismatched $op (line $opl) closed by $ch (line $line)"; exit 2 }
            $stack.RemoveAt($stack.Count-1)
        }
    }
    if ($ch -eq '\\') { $i++ }
}
if ($stack.Count -gt 0) { foreach ($pair in $stack) { Write-Output "Unclosed opener '$($pair[0])' at line $($pair[1])" } exit 2 }
Write-Output "No bracket/quote balance issues detected in $Path"; exit 0
