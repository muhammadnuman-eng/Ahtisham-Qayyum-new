Add-Type -AssemblyName System.Drawing

$sourcePath = "src/assets/logo.jpg"
$destAssetPath = "src/assets/logo.png"
$destPublicPath = "public/logo.png"

if (!(Test-Path $sourcePath)) {
    Write-Error "Source file not found: $sourcePath"
    exit 1
}

$image = [System.Drawing.Image]::FromFile($sourcePath)
$bitmap = New-Object System.Drawing.Bitmap($image.Width, $image.Height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)

# Draw the original image onto the new bitmap
$graphics.DrawImage($image, 0, 0, $image.Width, $image.Height)

# Loop through pixels to replace white with transparent
for ($x = 0; $x -lt $bitmap.Width; $x++) {
    for ($y = 0; $y -lt $bitmap.Height; $y++) {
        $pixel = $bitmap.GetPixel($x, $y)
        # Threshold for "white"
        if ($pixel.R -gt 230 -and $pixel.G -gt 230 -and $pixel.B -gt 230) {
            $bitmap.SetPixel($x, $y, [System.Drawing.Color]::Transparent)
        }
    }
}

$bitmap.Save($destAssetPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bitmap.Save($destPublicPath, [System.Drawing.Imaging.ImageFormat]::Png)

$image.Dispose()
$bitmap.Dispose()
$graphics.Dispose()

Write-Host "Created transparent logo at $destAssetPath and $destPublicPath"
