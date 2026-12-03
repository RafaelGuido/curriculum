# Builds the English page (en/index.html) from the Portuguese one (index.html) and i18n/en.json.
#
# Every element with data-i18n="key" gets its inner HTML from the JSON, and every
# data-i18n-{content,href,aria-label,placeholder,alt}="key" replaces that attribute.
# Run it after changing index.html or en.json:   powershell -File i18n/build-en.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$utf8 = New-Object System.Text.UTF8Encoding($false)

$html = [IO.File]::ReadAllText((Join-Path $root 'index.html'), $utf8)
$json = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'en.json'), $utf8) | ConvertFrom-Json
$en = @{}
$json.PSObject.Properties | ForEach-Object { $en[$_.Name] = $_.Value }

$used = @{}
$missing = New-Object System.Collections.Generic.List[string]
function Get-Text([string]$key) {
    $script:used[$key] = $true
    if ($en.ContainsKey($key)) { return $en[$key] }
    $script:missing.Add($key)
    return $null
}

# 1. Element contents: <tag ... data-i18n="key" ...>inner</tag>
$html = [regex]::Replace($html, '(?s)<(\w+)(\s[^>]*?\bdata-i18n="([^"]+)"[^>]*)>(.*?)</\1>', {
    param($m)
    $text = Get-Text $m.Groups[3].Value
    if ($null -eq $text) { return $m.Value }
    '<{0}{1}>{2}</{0}>' -f $m.Groups[1].Value, $m.Groups[2].Value, $text
})

# 2. Attributes: data-i18n-attr="key" replaces attr="..." in the same tag
foreach ($attr in 'content', 'href', 'aria-label', 'placeholder', 'alt') {
    $html = [regex]::Replace($html, '<[^>]*\bdata-i18n-' + $attr + '="([^"]+)"[^>]*>', {
        param($m)
        $text = Get-Text $m.Groups[1].Value
        if ($null -eq $text) { return $m.Value }
        $value = $text.Replace('&', '&amp;').Replace('"', '&quot;')
        [regex]::Replace($m.Value, '(?<=\s)' + $attr + '="[^"]*"', { param($a) $attr + '="' + $value + '"' }.GetNewClosure())
    })
}

# 3. Language, and paths one folder up
$html = $html.Replace('<html lang="pt-BR"', '<html lang="en"')
$html = [regex]::Replace($html, '(\s(?:href|src))="assets/', '$1="../assets/')
$html = $html.Replace('<!DOCTYPE html>', "<!DOCTYPE html>`n<!-- Generated from index.html and i18n/en.json by i18n/build-en.ps1: edit those, not this file -->")

$out = Join-Path $root 'en'
New-Item -ItemType Directory -Force $out | Out-Null
[IO.File]::WriteAllText((Join-Path $out 'index.html'), $html, $utf8)

$unused = $en.Keys | Where-Object { -not $used.ContainsKey($_) } | Sort-Object
'en/index.html written ({0:N0} characters, {1} texts translated)' -f $html.Length, $used.Count
if ($missing.Count) { 'Still in Portuguese (no key in en.json): ' + (($missing | Sort-Object -Unique) -join ', ') }
if ($unused) { 'Unused keys in en.json: ' + ($unused -join ', ') }
