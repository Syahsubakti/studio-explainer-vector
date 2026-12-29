param(
    [Parameter(Mandatory = $true)]
    [string]$Topic
)

Add-Type -AssemblyName System.Drawing

$rootDir = (Get-Location).Path
$inputDir = Join-Path $rootDir ("raw-grids\" + $Topic)
$outputDir = Join-Path $rootDir ("public\scenes\" + $Topic)

if (-not (Test-Path $inputDir)) {
    New-Item -ItemType Directory -Path $inputDir -Force | Out-Null
    Write-Host "[INFO] Folder input baru dibuat: $inputDir" -ForegroundColor Yellow
    Write-Host "Masukkan 5 file gambar grid 4x2 (1.jpg - 5.jpg atau .png) ke folder tersebut, lalu jalankan skrip ini lagi." -ForegroundColor Yellow
    exit 0
}

$files = Get-ChildItem -Path $inputDir -File | Where-Object {
    $_.Extension -match '^\.(jpg|jpeg|png)$'
} | Sort-Object {
    [regex]::Replace($_.Name, '\d+', { $args[0].Value.PadLeft(10, '0') })
}

if ($files.Count -eq 0) {
    Write-Host "[ERROR] Belum ada file .jpg atau .png di dalam $inputDir" -ForegroundColor Red
    exit 1
}

if ($files.Count -ne 5) {
    Write-Host "[PERINGATAN] Ditemukan $($files.Count) lembar (standar 40 adegan = 5 lembar). Tetap memproses..." -ForegroundColor Yellow
}

if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
}

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq 'image/jpeg' } |
    Select-Object -First 1

$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality,
    [long]92
)

$targetW = 1080
$targetH = 1920
$targetRatio = 9.0 / 16.0
$sceneIndex = 1

foreach ($file in $files) {
    Write-Host "[PROSES] Membelah lembar: $($file.Name) ..." -ForegroundColor Cyan
    $src = [System.Drawing.Image]::FromFile($file.FullName)
    try {
        $cellW = $src.Width / 4.0
        $cellH = $src.Height / 2.0

        for ($row = 0; $row -lt 2; $row++) {
            for ($col = 0; $col -lt 4; $col++) {
                # Pangkas tipis 1.5% tiap sisi panel agar bersih dari garis sambungan
                $trimX = $cellW * 0.015
                $trimY = $cellH * 0.015

                $innerX = ($col * $cellW) + $trimX
                $innerY = ($row * $cellH) + $trimY
                $innerW = $cellW - (2.0 * $trimX)
                $innerH = $cellH - (2.0 * $trimY)

                # Center-crop presisi 9:16 tanpa distorsi
                $innerRatio = $innerW / $innerH
                if ($innerRatio -gt $targetRatio) {
                    $cropH = $innerH
                    $cropW = $innerH * $targetRatio
                    $cropX = $innerX + (($innerW - $cropW) / 2.0)
                    $cropY = $innerY
                } else {
                    $cropW = $innerW
                    $cropH = $innerW / $targetRatio
                    $cropX = $innerX
                    $cropY = $innerY + (($innerH - $cropH) / 2.0)
                }

                $sx = [Math]::Max(0, [int][Math]::Round($cropX))
                $sy = [Math]::Max(0, [int][Math]::Round($cropY))
                $sw = [Math]::Min($src.Width - $sx, [int][Math]::Round($cropW))
                $sh = [Math]::Min($src.Height - $sy, [int][Math]::Round($cropH))

                $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
                $g = [System.Drawing.Graphics]::FromImage($bmp)
                $attrs = New-Object System.Drawing.Imaging.ImageAttributes
                try {
                    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
                    $attrs.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)

                    $destRect = New-Object System.Drawing.Rectangle(0, 0, $targetW, $targetH)
                    $g.DrawImage($src, $destRect, $sx, $sy, $sw, $sh, [System.Drawing.GraphicsUnit]::Pixel, $attrs)

                    $outName = "{0:D2}.jpg" -f $sceneIndex
                    $outPath = Join-Path $outputDir $outName
                    $bmp.Save($outPath, $jpegCodec, $encParams)
                } finally {
                    $attrs.Dispose()
                    $g.Dispose()
                    $bmp.Dispose()
                }
                $sceneIndex++
            }
        }
    } finally {
        $src.Dispose()
    }
}

$total = $sceneIndex - 1
Write-Host "`n[SELESAI] $total gambar vertikal 9:16 (1080x1920) siap di: $outputDir" -ForegroundColor Green