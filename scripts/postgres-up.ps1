$ErrorActionPreference = "Stop"

$ContainerName = $env:UPI_POSTGRES_CONTAINER
if (-not $ContainerName) { $ContainerName = "upi-plus-postgres" }

$DbUser = $env:UPI_POSTGRES_USER
if (-not $DbUser) { $DbUser = "upi" }

$DbPassword = $env:UPI_POSTGRES_PASSWORD
if (-not $DbPassword) { $DbPassword = "upi_dev_password" }

$DbName = $env:UPI_POSTGRES_DB
if (-not $DbName) { $DbName = "upi_plus" }

$DbPort = $env:UPI_POSTGRES_PORT
if (-not $DbPort) { $DbPort = "55432" }

$VolumeName = $env:UPI_POSTGRES_VOLUME
if (-not $VolumeName) { $VolumeName = "upi_plus_pgdata" }

$exists = docker ps -a --format "{{.Names}}" | Where-Object { $_ -eq $ContainerName }
if ($exists) {
  docker start $ContainerName | Out-Null
} else {
  docker run `
    --name $ContainerName `
    -e POSTGRES_USER=$DbUser `
    -e POSTGRES_PASSWORD=$DbPassword `
    -e POSTGRES_DB=$DbName `
    -p "${DbPort}:5432" `
    -v "${VolumeName}:/var/lib/postgresql/data" `
    -d postgres:16-alpine | Out-Null
}

$ready = $false
for ($i = 0; $i -lt 30; $i++) {
  docker exec $ContainerName pg_isready -U $DbUser -d $DbName | Out-Host
  if ($LASTEXITCODE -eq 0) {
    $ready = $true
    break
  }
  Start-Sleep -Seconds 1
}

if (-not $ready) {
  throw "PostgreSQL no estuvo listo a tiempo."
}

Write-Host "PostgreSQL local listo: postgres://${DbUser}:${DbPassword}@127.0.0.1:${DbPort}/${DbName}"
