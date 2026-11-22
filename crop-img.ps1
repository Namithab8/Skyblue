Add-Type -AssemblyName System.Drawing
$path = 'c:\Users\namun\Downloads\sykblue\sykblue\public\dhruva-street.png'
$img = [System.Drawing.Bitmap]::FromFile($path)
$w = $img.Width

# Content rows: 240-502. Crop with 8px padding -> rows 232..510 (279px tall)
$srcTop = 232
$srcH = 279

$cropped = New-Object System.Drawing.Bitmap($w, $srcH)
$g = [System.Drawing.Graphics]::FromImage($cropped)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $w, $srcH)), (New-Object System.Drawing.Rectangle(0, $srcTop, $w, $srcH)), [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$img.Dispose()

$cropped.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
$cropped.Dispose()
Write-Output "Cropped to ${w}x${srcH} and saved to $path"
