$ErrorActionPreference = "Stop"

& "$PSScriptRoot/postgres-up.ps1"

$DbUser = $env:UPI_POSTGRES_USER
if (-not $DbUser) { $DbUser = "upi" }

$DbPassword = $env:UPI_POSTGRES_PASSWORD
if (-not $DbPassword) { $DbPassword = "upi_dev_password" }

$DbName = $env:UPI_POSTGRES_DB
if (-not $DbName) { $DbName = "upi_plus" }

$DbPort = $env:UPI_POSTGRES_PORT
if (-not $DbPort) { $DbPort = "55432" }

$env:DATABASE_URL = "postgres://$DbUser:$DbPassword@127.0.0.1:$DbPort/$DbName"
$env:UPI_STORE = "postgres"
$env:PGSSLMODE = "disable"

npm run backend:migrate
npm run backend:import-json
