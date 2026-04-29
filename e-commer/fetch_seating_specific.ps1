$ErrorActionPreference='Stop'
$examId = '69929513ed633a21bbbf5080'
try {
  $login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/auth/login' -Body (@{username='admin';password='password123'} | ConvertTo-Json) -ContentType 'application/json'
  Write-Host '---LOGIN TOKEN---'
  $login.token
  $headers = @{ Authorization = "Bearer $($login.token)" }
  Write-Host '---SEATING FOR EXAM ID:' $examId '---'
  $seating = Invoke-RestMethod -Method Get -Uri "http://localhost:5001/api/exams/$examId/seating" -Headers $headers
  $seating | ConvertTo-Json -Depth 5
} catch {
  Write-Host '---ERROR---'
  $_ | Format-List * -Force
  exit 1
}