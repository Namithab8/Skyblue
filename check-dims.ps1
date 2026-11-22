Add-Type -AssemblyName System.Drawing
$files = @(
  'public\dhruva-street.png',
  'dist\dhruva-street.png',
  'public\ChatGPT Image Nov 18, 2026, 02_37_10 PM.jpg',
  'dist\ChatGPT Image Nov 18, 2026, 02_37_10 PM.jpg'
)
foreach ($f in $files) {
  $p = Join-Path 'c:\Users\namun\Downloads\sykblue\sykblue' $f
  if (Test-Path $p) {
    $i = [System.Drawing.Image]::FromFile($p)
    Write-Output "$f : $($i.Width)x$($i.Height)"
    $i.Dispose()
  } else {
    Write-Output "$f : MISSING"
  }
}
