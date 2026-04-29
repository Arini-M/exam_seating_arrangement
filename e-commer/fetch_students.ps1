$ErrorActionPreference='Stop'
try {
  $login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/auth/login' -Body (@{username='admin';password='password123'} | ConvertTo-Json) -ContentType 'application/json'
  $headers = @{ Authorization = "Bearer $($login.token)" }
  $students = Invoke-RestMethod -Method Get -Uri 'http://localhost:5001/api/students' -Headers $headers
  Write-Host '---STUDENTS---'
  $students | ConvertTo-Json -Depth 5
} catch {
  Write-Host '---ERROR---'
  $_ | Format-List * -Force
  exit 1
}