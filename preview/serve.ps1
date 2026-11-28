# Lightweight Zero-Dependency Local Web Server for HijiBusy Preview
param(
  [int]$Port = 3000
)

$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
if (-not (Test-Path "$rootDir\index.html")) {
  $rootDir = Split-Path -Parent $rootDir
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
  Write-Host "==========================================================" -ForegroundColor Cyan
  Write-Host "  HijiBusy (হিজিবিজি) Local Web Server Running!" -ForegroundColor Green
  Write-Host "  URL: $prefix" -ForegroundColor Yellow
  Write-Host "  Root Directory: $rootDir" -ForegroundColor Gray
  Write-Host "  Press Ctrl+C to stop the server" -ForegroundColor Gray
  Write-Host "==========================================================" -ForegroundColor Cyan

  Start-Process $prefix

  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $urlPath = $request.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($urlPath)) {
      $urlPath = "index.html"
    }

    $filePath = Join-Path $rootDir $urlPath

    if (Test-Path $filePath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
      $mime = switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".htm"  { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".json" { "application/json; charset=utf-8" }
        ".svg"  { "image/svg+xml" }
        ".png"  { "image/png" }
        ".jpg"  { "image/jpeg" }
        ".ico"  { "image/x-icon" }
        default { "application/octet-stream" }
      }
      $response.ContentType = $mime
      $bytes = [System.IO.File]::ReadAllBytes($filePath)
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $fallbackPath = Join-Path $rootDir "index.html"
      if (Test-Path $fallbackPath) {
        $response.ContentType = "text/html; charset=utf-8"
        $bytes = [System.IO.File]::ReadAllBytes($fallbackPath)
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $response.StatusCode = 404
        $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
      }
    }
    $response.OutputStream.Close()
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
