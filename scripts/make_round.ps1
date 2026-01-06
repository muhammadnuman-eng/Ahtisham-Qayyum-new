Add-Type -AssemblyName System.Drawing

$sourcePath = "src/assets/logo.jpg"
$destPath = "public/logo.png"

$image = [System.Drawing.Image]::FromFile($sourcePath)
$width = $image.Width
$height = $image.Height
$size = [Math]::Min($width, $height)

$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

$brush = New-Object System.Drawing.TextureBrush($image)
$graphics.FillEllipse($brush, 0, 0, $size, $size)

$bitmap.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)

$image.Dispose()
$bitmap.Dispose()
$graphics.Dispose()
$brush.Dispose()

Write-Host "Created round logo at $destPath"
