Add-Type -AssemblyName System.Drawing

$sourceFolder = ".\fotos"
$maxSize = 800

Write-Host "Iniciando redimensionamento proporcional das imagens..."
Write-Host "Tamanho máximo: $maxSize pixels (lado maior)"

# Verificar se já existe backup
$backupFolder = "$sourceFolder\backup_originais"
if (!(Test-Path $backupFolder)) {
    Write-Host "ERRO: Pasta backup_originais não encontrada!" -ForegroundColor Red
    exit
}

function Resize-ImageSafe {
    param($InputPath, $OutputPath, $MaxSize)
    
    try {
        # Carregar imagem original
        $originalImage = [System.Drawing.Image]::FromFile($InputPath)
        
        # Calcular nova dimensão
        $width = $originalImage.Width
        $height = $originalImage.Height
        
        if ($width -gt $height) {
            if ($width -gt $MaxSize) {
                $newWidth = $MaxSize
                $newHeight = [int](($height * $MaxSize) / $width)
            } else {
                $newWidth = $width
                $newHeight = $height
            }
        } else {
            if ($height -gt $MaxSize) {
                $newHeight = $MaxSize
                $newWidth = [int](($width * $MaxSize) / $height)
            } else {
                $newWidth = $width
                $newHeight = $height
            }
        }
        
        # Criar nova imagem
        $newImage = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
        $graphics = [System.Drawing.Graphics]::FromImage($newImage)
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        
        # Desenhar
        $graphics.DrawImage($originalImage, 0, 0, $newWidth, $newHeight)
        
        # Limpar recursos da imagem original
        $graphics.Dispose()
        $originalImage.Dispose()
        
        # Salvar arquivo temporário
        $tempFile = $OutputPath + ".temp"
        $newImage.Save($tempFile, [System.Drawing.Imaging.ImageFormat]::Jpeg)
        $newImage.Dispose()
        
        # Substituir arquivo original
        Remove-Item $OutputPath -Force
        Move-Item $tempFile $OutputPath
        
        return @{
            Success = $true
            Original = @{ Width = $width; Height = $height }
            New = @{ Width = $newWidth; Height = $newHeight }
        }
    }
    catch {
        Write-Host "Erro: $($_.Exception.Message)" -ForegroundColor Red
        
        # Limpar recursos
        if ($originalImage) { $originalImage.Dispose() }
        if ($newImage) { $newImage.Dispose() }
        if ($graphics) { $graphics.Dispose() }
        
        # Remover arquivo temporário se existir
        $tempFile = $OutputPath + ".temp"
        if (Test-Path $tempFile) { Remove-Item $tempFile -Force }
        
        return @{ Success = $false }
    }
}

# Restaurar do backup
Write-Host "Restaurando imagens originais do backup..." -ForegroundColor Yellow
$backupFiles = Get-ChildItem -Path $backupFolder -Filter "*.jpg"
foreach ($backupFile in $backupFiles) {
    $originalPath = Join-Path $sourceFolder $backupFile.Name
    Copy-Item $backupFile.FullName $originalPath -Force
}

# Processar imagens
$imageFiles = Get-ChildItem -Path $sourceFolder -Filter "*.jpg" | Where-Object { $_.Directory.Name -ne "backup_originais" }
$totalFiles = $imageFiles.Count
$processedFiles = 0
$successCount = 0
$totalOriginalSize = 0
$totalNewSize = 0

Write-Host "Processando $totalFiles imagens..."

foreach ($file in $imageFiles) {
    $processedFiles++
    Write-Host "[$processedFiles/$totalFiles] $($file.Name)..." -NoNewline
    
    $originalSize = (Get-Item $file.FullName).Length
    $totalOriginalSize += $originalSize
    
    $result = Resize-ImageSafe -InputPath $file.FullName -OutputPath $file.FullName -MaxSize $maxSize
    
    if ($result.Success) {
        $newSize = (Get-Item $file.FullName).Length
        $totalNewSize += $newSize
        $reduction = [math]::Round(((($originalSize - $newSize) / $originalSize) * 100), 1)
        
        Write-Host " OK" -ForegroundColor Green
        Write-Host "    $($result.Original.Width)x$($result.Original.Height) → $($result.New.Width)x$($result.New.Height) (-$reduction%)" -ForegroundColor Gray
        $successCount++
    } else {
        Write-Host " ERRO" -ForegroundColor Red
        $totalNewSize += $originalSize  # Manter tamanho original se falhou
    }
}

# Estatísticas
$totalReduction = [math]::Round(((($totalOriginalSize - $totalNewSize) / $totalOriginalSize) * 100), 1)
$totalOriginalMB = [math]::Round($totalOriginalSize / 1MB, 2)
$totalNewMB = [math]::Round($totalNewSize / 1MB, 2)

Write-Host ""
Write-Host "=== RESUMO ===" -ForegroundColor Cyan
Write-Host "$successCount de $totalFiles imagens processadas com sucesso" -ForegroundColor Yellow
Write-Host "Tamanho máximo: $maxSize pixels (lado maior, proporção mantida)" -ForegroundColor Yellow
Write-Host "Tamanho total: $totalOriginalMB MB → $totalNewMB MB (-$totalReduction%)" -ForegroundColor Green
Write-Host "Economia: $([math]::Round($totalOriginalMB - $totalNewMB, 2)) MB" -ForegroundColor Green
