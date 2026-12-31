# Rasterize the repository's simple SVG geometry with Windows System.Drawing.
# Generated assets are committed, so production builds need no image tools.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot = Split-Path -Parent $PSScriptRoot
$publicDirectory = Join-Path $projectRoot 'public'
[xml]$svg = Get-Content -LiteralPath (Join-Path $publicDirectory 'favicon.svg') -Raw
$canvasSize = [single]64
$background = [System.Drawing.ColorTranslator]::FromHtml($svg.svg.rect.fill)
$radius = [single]::Parse($svg.svg.rect.rx, [System.Globalization.CultureInfo]::InvariantCulture)

# Only absolute M/L/Z paths are used by this icon. Read every path and its fill
# from the SVG so all exported formats share one editable source of truth.
$glyphs = [System.Collections.Generic.List[object]]::new()
foreach ($pathNode in @($svg.svg.path)) {
	$glyphPath = [System.Drawing.Drawing2D.GraphicsPath]::new([System.Drawing.Drawing2D.FillMode]::Alternate)
	foreach ($shape in [regex]::Matches($pathNode.d, 'M([^Z]+)Z')) {
		$coordinates = ($shape.Groups[1].Value -replace 'L', ' ').Trim() -split '[\s,]+'
		$points = [System.Collections.Generic.List[System.Drawing.PointF]]::new()
		for ($index = 0; $index -lt $coordinates.Length; $index += 2) {
			$x = [single]::Parse($coordinates[$index], [System.Globalization.CultureInfo]::InvariantCulture)
			$y = [single]::Parse($coordinates[$index + 1], [System.Globalization.CultureInfo]::InvariantCulture)
			$points.Add([System.Drawing.PointF]::new($x, $y))
		}
		$glyphPath.AddPolygon($points.ToArray())
	}
	$glyph = [pscustomobject]@{
		Path = $glyphPath
		Brush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($pathNode.fill))
	}
	$glyphs.Add($glyph)
}

$tile = [System.Drawing.Drawing2D.GraphicsPath]::new()
$diameter = 2 * $radius
$tile.AddArc(0, 0, $diameter, $diameter, 180, 90)
$tile.AddArc(($canvasSize - $diameter), 0, $diameter, $diameter, 270, 90)
$tile.AddArc(($canvasSize - $diameter), ($canvasSize - $diameter), $diameter, $diameter, 0, 90)
$tile.AddArc(0, ($canvasSize - $diameter), $diameter, $diameter, 90, 90)
$tile.CloseFigure()
$backgroundBrush = [System.Drawing.SolidBrush]::new($background)

function Get-IconPng([int]$size) {
	# Supersampling keeps the small diagonals clean without loading a font.
	$renderSize = [Math]::Max(256, $size * 4)
	$large = [System.Drawing.Bitmap]::new($renderSize, $renderSize)
	$graphics = [System.Drawing.Graphics]::FromImage($large)
	$bitmap = [System.Drawing.Bitmap]::new($size, $size)
	$outputGraphics = [System.Drawing.Graphics]::FromImage($bitmap)
	$stream = [System.IO.MemoryStream]::new()
	try {
		$graphics.Clear([System.Drawing.Color]::Transparent)
		$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
		$graphics.ScaleTransform(($renderSize / $canvasSize), ($renderSize / $canvasSize))
		$graphics.FillPath($backgroundBrush, $tile)
		foreach ($glyph in $glyphs) {
			$graphics.FillPath($glyph.Brush, $glyph.Path)
		}
		$outputGraphics.Clear([System.Drawing.Color]::Transparent)
		$outputGraphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
		$outputGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
		$outputGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
		$outputGraphics.DrawImage($large, 0, 0, $size, $size)
		$bitmap.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png)
		return ,$stream.ToArray()
	} finally {
		$stream.Dispose()
		$outputGraphics.Dispose()
		$bitmap.Dispose()
		$graphics.Dispose()
		$large.Dispose()
	}
}

try {
	$exports = @{
		'favicon-16x16.png' = 16
		'favicon.png' = 32
		'apple-touch-icon.png' = 180
		'icon-192.png' = 192
		'icon-512.png' = 512
	}
	foreach ($name in $exports.Keys) {
		[System.IO.File]::WriteAllBytes((Join-Path $publicDirectory $name), (Get-IconPng $exports[$name]))
	}

	# ICO directory with PNG-encoded 16/32/48 px frames.
	$sizes = @(16, 32, 48)
	$frames = @{}
	foreach ($size in $sizes) { $frames[$size] = Get-IconPng $size }
	$iconStream = [System.IO.MemoryStream]::new()
	$writer = [System.IO.BinaryWriter]::new($iconStream)
	try {
		$writer.Write([uint16]0)
		$writer.Write([uint16]1)
		$writer.Write([uint16]$sizes.Length)
		$offset = 6 + 16 * $sizes.Length
		foreach ($size in $sizes) {
			$writer.Write([byte]$size)
			$writer.Write([byte]$size)
			$writer.Write([byte]0)
			$writer.Write([byte]0)
			$writer.Write([uint16]1)
			$writer.Write([uint16]32)
			$writer.Write([uint32]$frames[$size].Length)
			$writer.Write([uint32]$offset)
			$offset += $frames[$size].Length
		}
		foreach ($size in $sizes) { $writer.Write([byte[]]$frames[$size]) }
		$writer.Flush()
		[System.IO.File]::WriteAllBytes((Join-Path $publicDirectory 'favicon.ico'), $iconStream.ToArray())
	} finally {
		$writer.Dispose()
		$iconStream.Dispose()
	}
} finally {
	$backgroundBrush.Dispose()
	$tile.Dispose()
	foreach ($glyph in $glyphs) {
		$glyph.Brush.Dispose()
		$glyph.Path.Dispose()
	}
}

$generatedPaths = @($exports.Keys | ForEach-Object { Join-Path $publicDirectory $_ })
$generatedPaths += Join-Path $publicDirectory 'favicon.ico'
Get-Item -LiteralPath $generatedPaths | Select-Object Name, Length
