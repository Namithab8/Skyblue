Add-Type -AssemblyName System.Drawing
$path = 'c:\Users\namun\Downloads\sykblue\sykblue\public\dhruva-street.png'
$img = [System.Drawing.Bitmap]::FromFile($path)
$w = $img.Width; $h = $img.Height
Write-Output "Size: ${w}x${h}"

# Scan rows: find first and last row containing a non-white/non-transparent pixel
$top = -1; $bottom = -1
for ($y = 0; $y -lt $h; $y++) {
    $hasContent = $false
    for ($x = 0; $x -lt $w; $x += 4) {  # sample every 4th pixel for speed
        $p = $img.GetPixel($x, $y)
        # treat near-white (all channels > 245) and fully transparent as empty
        if ($p.A -gt 30 -and ($p.R -lt 245 -or $p.G -lt 245 -or $p.B -lt 245)) {
            $hasContent = $true; break
        }
    }
    if ($hasContent) {
        if ($top -lt 0) { $top = $y }
        $bottom = $y
    }
}
Write-Output "Content rows: top=$top bottom=$bottom contentHeight=$($bottom - $top + 1)"
Write-Output "Top whitespace: $top px | Bottom whitespace: $($h - $bottom - 1) px"
$img.Dispose()
