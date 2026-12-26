# Serves this folder on this computer only, so the site works without internet.
$goc = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$kieu = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.json'='application/json; charset=utf-8'; '.svg'='image/svg+xml'; '.webp'='image/webp'; '.jpg'='image/jpeg'; '.png'='image/png'; '.woff2'='font/woff2'; '.glb'='model/gltf-binary'; '.bin'='application/octet-stream'; '.mp4'='video/mp4' }
$l = $null
foreach ($cong in 8123..8133) { try { $l = New-Object Net.HttpListener; $l.Prefixes.Add("http://localhost:$cong/"); $l.Start(); break } catch { $l = $null } }
if (-not $l) { Write-Host 'Cannot open a local port (8123-8133).'; exit 1 }
Write-Host "Web dang chay tai http://localhost:$cong/  -  dong cua so nay de tat."
if (-not $env:KHONG_MO) { Start-Process "http://localhost:$cong/" }
while ($l.IsListening) {
  $c = $l.GetContext(); $r = $c.Response
  try {
    $ten = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/'); if (-not $ten) { $ten = 'index.html' }
    $f = [IO.Path]::GetFullPath([IO.Path]::Combine($goc, $ten))
    if ($c.Request.HttpMethod -ne 'GET') { $r.StatusCode = 405 }
    elseif ($f.StartsWith($goc, [StringComparison]::OrdinalIgnoreCase) -and $kieu.ContainsKey([IO.Path]::GetExtension($f).ToLower()) -and [IO.File]::Exists($f)) {
      $b = [IO.File]::ReadAllBytes($f); $r.ContentType = $kieu[[IO.Path]::GetExtension($f).ToLower()]; $r.ContentLength64 = $b.Length; $r.OutputStream.Write($b, 0, $b.Length)
    } else { $r.StatusCode = 404 }
  } catch { } finally { try { $r.Close() } catch { } }
}
