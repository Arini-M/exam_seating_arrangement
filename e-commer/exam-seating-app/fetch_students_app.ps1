$ErrorActionPreference='Stop'
try {
  $login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/auth/login' -Body (@{username='admin';password='password123'} | ConvertTo-Json) -ContentType 'application/json'
  Write-Host '---TOKEN---'
  Write-Host $login.token
  $headers = @{ Authorization = "Bearer $($login.token)" }
  Write-Host '---GET /api/students---'
  $students = Invoke-RestMethod -Method Get -Uri 'http://localhost:5001/api/students' -Headers $headers
  $students | ConvertTo-Json -Depth 5
} catch {
  Write-Host '---ERROR---'
  $_ | Format-List * -Force
  exit 1
}