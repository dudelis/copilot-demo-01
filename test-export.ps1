$pptxPath = (Resolve-Path ".scratch\copilot-studio-demo\slide-8-target-architecture.pptx").Path
$exportDir = Join-Path (Get-Location).Path ".scratch\copilot-studio-demo\rendered\powerpoint"
if (-not (Test-Path $exportDir)) { New-Item -ItemType Directory -Force -Path $exportDir }
$exportPath = Join-Path $exportDir "slide-8.jpg"
$ppt = New-Object -ComObject PowerPoint.Application
try {
    $presentation = $ppt.Presentations.Open($pptxPath, -1, 0, 0)
    $slide = $presentation.Slides.Item(1)
    $slide.Export($exportPath, "JPG", 1280, 720)
    $presentation.Close()
}
finally {
    $ppt.Quit()
}
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($exportPath)
Write-Host "STATUS_OK"
Write-Host "PATH: $exportPath"
Write-Host "DIMENSIONS: $($img.Width)x$($img.Height)"
$img.Dispose()
