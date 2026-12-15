# Local static server for the v2 app (PowerShell only, no Node/Python needed).
# Serves the repo root so the app can read ../v1/data.js, ../../api/*.csv and ../../../<member>/design/*.csv.
# Kept ASCII-only on purpose: Windows PowerShell 5.1 reads BOM-less files as ANSI.
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
param([int]$Port = 8765)
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = [System.IO.Path]::GetFullPath((Join-Path $here "..\..\.."))
$appRel = $here.Substring($root.Length).TrimStart('\').Replace('\', '/')
$types = @{ ".html"="text/html; charset=utf-8"; ".js"="text/javascript; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".csv"="text/csv; charset=utf-8"; ".json"="application/json; charset=utf-8"; ".md"="text/plain; charset=utf-8"; ".png"="image/png"; ".svg"="image/svg+xml"; ".ico"="image/x-icon" }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "v2 app: http://localhost:$Port/  (redirects to /$appRel/ ; Ctrl+C to stop)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
      $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrEmpty($path)) {
        $res.StatusCode = 302
        $res.RedirectLocation = "/" + [Uri]::EscapeUriString($appRel) + "/" + $ctx.Request.Url.Query
        continue
      }
      # Never serve dot files/folders (.env.local holds the AI key) or server code under api/ folders of the app
      if ($path -match '(^|/)\.' -or $path -match '/api/.+\.js$') { $res.StatusCode = 404; continue }
      $full = [System.IO.Path]::GetFullPath((Join-Path $root $path))
      if (Test-Path $full -PathType Container) { $full = Join-Path $full "index.html" }
      if ($full.StartsWith($root) -and (Test-Path $full -PathType Leaf)) {
        $bytes = [System.IO.File]::ReadAllBytes($full)
        $ext = [System.IO.Path]::GetExtension($full).ToLower()
        $res.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" }
        $res.Headers.Add("Cache-Control", "no-store")
        $res.ContentLength64 = $bytes.Length
        if ($ctx.Request.HttpMethod -ne "HEAD") { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
      } else {
        $res.StatusCode = 404
      }
    } catch {
      Write-Host "request error: $($_.Exception.Message)"
    } finally {
      try { $res.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
