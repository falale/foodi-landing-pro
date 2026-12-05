$port = 8080
$baseDir = $PSScriptRoot
if (-not $baseDir) {
    $baseDir = "c:\Users\Samuel\Downloads\Foodi landing pro"
}

$listener = New-Object System.Net.HttpListener

# Vérification du port et fallback si nécessaire
$isListening = $false
while (-not $isListening) {
    try {
        $listener.Prefixes.Clear()
        $listener.Prefixes.Add("http://localhost:$port/")
        $listener.Prefixes.Add("http://127.0.0.1:$port/")
        $listener.Start()
        $isListening = $true
        Write-Output "Serveur démarré avec succès sur http://localhost:$port/"
    } catch {
        Write-Output "Port $port déjà occupé, test du port suivant..."
        $port++
        if ($port -gt 8090) {
            Write-Error "Impossible de trouver un port libre entre 8080 et 8090"
            exit 1
        }
    }
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $relPath = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($relPath)) {
            $relPath = "index.html"
        }

        # En-têtes de sécurité de base
        $response.Headers.Add("X-Content-Type-Options", "nosniff")
        $response.Headers.Add("X-Frame-Options", "DENY")
        $response.Headers.Add("Referrer-Policy", "strict-origin-when-cross-origin")

        # Normalisation et validation stricte du chemin contre la traversée de répertoire (CWE-22)
        $baseFull = [System.IO.Path]::GetFullPath($baseDir).TrimEnd('\') + '\'
        $relPath = $relPath.Replace('/', '\')
        $candidatePath = [System.IO.Path]::GetFullPath((Join-Path $baseFull $relPath))

        $isInsideBase = $candidatePath.StartsWith($baseFull, [System.StringComparison]::OrdinalIgnoreCase)
        $isSensitiveFile = ($relPath -match '(^|\\)\.') -or ($relPath -match '\.(ps1|md)$') -or ($relPath -match '^tailwind\.(config\.js|input\.css)$')

        if ($isInsideBase -and (-not $isSensitiveFile) -and (Test-Path $candidatePath -PathType Leaf)) {
            $filePath = $candidatePath
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($ext) {
                ".html" { $response.ContentType = "text/html; charset=utf-8" }
                ".css"  { $response.ContentType = "text/css; charset=utf-8" }
                ".js"   { $response.ContentType = "application/javascript; charset=utf-8" }
                ".svg"  { $response.ContentType = "image/svg+xml" }
                ".json" { $response.ContentType = "application/json" }
                ".png"  { $response.ContentType = "image/png" }
                ".jpg"  { $response.ContentType = "image/jpeg" }
                ".webp" { $response.ContentType = "image/webp" }
                ".ico"  { $response.ContentType = "image/x-icon" }
                default { $response.ContentType = "application/octet-stream" }
            }

            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("Fichier non trouvé")
            $response.ContentLength64 = $msg.Length
            $response.OutputStream.Write($msg, 0, $msg.Length)
        }
        $response.OutputStream.Close()
    } catch {
        # Continuer sans interrompre le serveur
    }
}
