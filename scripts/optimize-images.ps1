# Rebuild display-size derivatives without changing the original photographs/screenshots.
# Requires Windows PowerShell or PowerShell on Windows with System.Drawing.
param([string[]]$ProjectImages)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot = Split-Path -Parent $PSScriptRoot
$encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'

function Export-DisplayImage($sourcePath, $outputPath, $maxWidth, $quality) {
	$source = [System.Drawing.Image]::FromFile($sourcePath)
	$bitmap = $null
	$graphics = $null
	$parameters = $null
	try {
		$width = [Math]::Min($maxWidth, $source.Width)
		$height = [int][Math]::Round($source.Height * $width / $source.Width)
		$bitmap = [System.Drawing.Bitmap]::new($width, $height)
		$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
		$graphics.Clear([System.Drawing.Color]::White)
		$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
		$graphics.DrawImage($source, 0, 0, $width, $height)
		$parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
		$parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
		$bitmap.Save($outputPath, $encoder, $parameters)
	} finally {
		if ($parameters) { $parameters.Dispose() }
		if ($graphics) { $graphics.Dispose() }
		if ($bitmap) { $bitmap.Dispose() }
		$source.Dispose()
	}
}

if (-not $ProjectImages) {
	Export-DisplayImage (Join-Path $projectRoot 'src/images/profile.jpg') (Join-Path $projectRoot 'src/images/profile-optimized.jpg') 720 85
	Copy-Item -LiteralPath (Join-Path $projectRoot 'src/images/profile-optimized.jpg') -Destination (Join-Path $projectRoot 'public/ahmadalkhaidar.jpeg')
}
$previewDirectory = Join-Path $projectRoot 'src/images/project/previews'
New-Item -ItemType Directory -Path $previewDirectory -Force | Out-Null
$previewFiles = if ($ProjectImages) { $ProjectImages } else {
	@('funnelspro.jpg', 'uc_careercenter.jpg', 'uc_ocw.png', 'uc_incad.png', 'mbkm-cms.png', 'upj_e-office.png', 'upj_simpul.png', 'upj_spa.jpeg', 'arkonin_spa.png', 'mentorkita.png', 'my.awarenessgg.com.png')
}
foreach ($previewFile in $previewFiles) {
	$outputName = [System.IO.Path]::GetFileNameWithoutExtension($previewFile) + '.jpg'
	Export-DisplayImage (Join-Path $projectRoot ('src/images/project/' + $previewFile)) (Join-Path $previewDirectory $outputName) 800 85
}
