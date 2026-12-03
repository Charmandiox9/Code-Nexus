param(
  [switch]$MigrateExisting
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$canonicalPath = Join-Path $root '.env'
$examplePath = Join-Path $root '.env.example'

function Read-EnvFile([string]$Path) {
  $result = [ordered]@{}
  if (-not (Test-Path -LiteralPath $Path)) { return $result }
  foreach ($line in [System.IO.File]::ReadAllLines($Path)) {
    if ($line -match '^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$') {
      $result[$matches[1]] = $matches[2]
    }
  }
  return $result
}

function Normalize-EnvValue([string]$Value) {
  $value = $Value.Trim()
  if ($value.Length -ge 2 -and (($value.StartsWith('"') -and $value.EndsWith('"')) -or ($value.StartsWith("'") -and $value.EndsWith("'")))) {
    return $value.Substring(1, $value.Length - 2)
  }
  return $value
}

function Write-EnvFile([string]$Path, [System.Collections.IDictionary]$Values) {
  $parent = Split-Path -Parent $Path
  if (-not (Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  $lines = foreach ($key in $Values.Keys) { "$key=$($Values[$key])" }
  [System.IO.File]::WriteAllText($Path, (($lines -join "`n") + "`n"), [System.Text.UTF8Encoding]::new($false))
}

if (-not (Test-Path -LiteralPath $canonicalPath)) {
  if (-not $MigrateExisting) {
    throw 'No existe .env en la raíz. La primera vez ejecuta: .\scripts\sync-env.ps1 -MigrateExisting'
  }

  $canonical = Read-EnvFile $examplePath
  $legacy = [ordered]@{}
  $sourceFiles = @(
    @{ Path = (Join-Path $root 'backend/.env'); Aliases = @{ DATABASE_URL = 'DATABASE_URL_LOCAL'; RABBITMQ_URL = 'RABBITMQ_URL_LOCAL' } },
    @{ Path = (Join-Path $root 'web/.env'); Aliases = @{} },
    @{ Path = (Join-Path $root 'app/.env'); Aliases = @{ API_URL = 'APP_API_URL'; WS_URL = 'APP_WS_URL' } }
  )

  foreach ($source in $sourceFiles) {
    foreach ($key in (Read-EnvFile $source.Path).Keys) {
      $targetKey = if ($source.Aliases.ContainsKey($key)) { $source.Aliases[$key] } else { $key }
      $sourceValues = Read-EnvFile $source.Path
      $value = $sourceValues[$key]
      if ($legacy.Contains($targetKey) -and (Normalize-EnvValue $legacy[$targetKey]) -ne (Normalize-EnvValue $value)) {
        throw "Configuración duplicada distinta para $targetKey. Corrige la discrepancia y vuelve a ejecutar la migración."
      }
      $legacy[$targetKey] = $value
    }
  }

  foreach ($key in $legacy.Keys) { $canonical[$key] = $legacy[$key] }
  Write-EnvFile $canonicalPath $canonical
}

$canonical = Read-EnvFile $canonicalPath
if ($canonical.Count -eq 0) { throw 'El archivo raíz .env no contiene variables KEY=VALUE.' }

$secretKeys = @('POSTGRES_PASSWORD','RABBITMQ_DEFAULT_PASS','MINIO_ROOT_PASSWORD','SANDBOX_DB_PASSWORD','SANDBOX_RUNNER_PASSWORD','JWT_SECRET','SESSION_SECRET')
$secretValues = @()
foreach ($key in $secretKeys) {
  if (-not $canonical.Contains($key)) { throw "Falta $key en el .env raíz." }
  $value = Normalize-EnvValue $canonical[$key]
  if ($value.Length -lt 32 -or $value -notmatch '^[a-fA-F0-9]+$') {
    throw "$key debe ser un secreto aleatorio hexadecimal de al menos 32 caracteres. Genera uno nuevo y vuelve a ejecutar el script."
  }
  $secretValues += $value.ToLowerInvariant()
}
if (@($secretValues | Select-Object -Unique).Count -ne $secretValues.Count) {
  throw 'Los siete secretos deben ser distintos entre sí.'
}

function Select-Env([string[]]$Keys, [System.Collections.IDictionary]$Source) {
  $selected = [ordered]@{}
  foreach ($key in $Keys) {
    if ($Source.Contains($key)) { $selected[$key] = $Source[$key] } else { $selected[$key] = '' }
  }
  return $selected
}

$backend = Select-Env @('JWT_SECRET','ADMIN_USER_IDS','PORT','GOOGLE_CLIENT_ID','GOOGLE_MOBILE_CLIENT_ID','GITHUB_CLIENT_ID','GITHUB_CLIENT_SECRET','GITHUB_OAUTH_REDIRECT_URI','CORS_ORIGIN') $canonical
$postgresUser = if ($canonical.Contains('POSTGRES_USER')) { Normalize-EnvValue $canonical['POSTGRES_USER'] } else { 'nexus' }
$postgresDb = if ($canonical.Contains('POSTGRES_DB')) { Normalize-EnvValue $canonical['POSTGRES_DB'] } else { 'codenexus' }
$rabbitUser = if ($canonical.Contains('RABBITMQ_DEFAULT_USER')) { Normalize-EnvValue $canonical['RABBITMQ_DEFAULT_USER'] } else { 'nexus' }
$postgresPassword = Normalize-EnvValue $canonical['POSTGRES_PASSWORD']
$rabbitPassword = Normalize-EnvValue $canonical['RABBITMQ_DEFAULT_PASS']
$backend['DATABASE_URL'] = "postgresql://${postgresUser}:${postgresPassword}@127.0.0.1:5433/${postgresDb}?schema=public"
$backend['RABBITMQ_URL'] = "amqp://${rabbitUser}:${rabbitPassword}@localhost:5672/"
Write-EnvFile (Join-Path $root 'backend/.env') $backend

$web = Select-Env @('NEXT_PUBLIC_APP_URL','NEXT_PUBLIC_GITHUB_CLIENT_ID','SESSION_SECRET','GITHUB_OAUTH_REDIRECT_URI','BACKEND_GRAPHQL_URL','BACKEND_SOCKET_URL','GOOGLE_CLIENT_ID','GOOGLE_OAUTH_REDIRECT_URI','GOOGLE_CLIENT_SECRET') $canonical
Write-EnvFile (Join-Path $root 'web/.env.local') $web

$app = [ordered]@{
  API_URL = if ($canonical.Contains('APP_API_URL')) { $canonical['APP_API_URL'] } else { '' }
  WS_URL = if ($canonical.Contains('APP_WS_URL')) { $canonical['APP_WS_URL'] } else { '' }
}
Write-EnvFile (Join-Path $root 'app/.env') $app

$legacyWeb = Join-Path $root 'web/.env'
$archivedWeb = Join-Path $root 'web/.env.legacy.local'
if ((Test-Path -LiteralPath $legacyWeb) -and -not (Test-Path -LiteralPath $archivedWeb)) {
  Move-Item -LiteralPath $legacyWeb -Destination $archivedWeb
}

Write-Output 'Configuración sincronizada desde .env raíz (se omitieron los valores sensibles).'
Write-Output 'Proyecciones actualizadas: backend/.env, web/.env.local y app/.env.'
