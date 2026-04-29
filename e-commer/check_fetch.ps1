$ErrorActionPreference='Stop'
try {
  $login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/auth/login' -Body (@{username='admin';password='password123'} | ConvertTo-Json) -ContentType 'application/json'
  Write-Host '---LOGIN---'
  $login | ConvertTo-Json -Depth 5
  $headers = @{ Authorization = "Bearer $($login.token)" }
  Write-Host '---EXAMS---'
  $exams = Invoke-RestMethod -Method Get -Uri 'http://localhost:5001/api/exams' -Headers $headers
  $exams | ConvertTo-Json -Depth 5
  if ($exams.Count -gt 0) {
    $id = $exams[0]._id
    Write-Host '---SEATING FOR:' $id '---'
    $seating = Invoke-RestMethod -Method Get -Uri "http://localhost:5001/api/exams/$id/seating" -Headers $headers
    $seating | ConvertTo-Json -Depth 5
  } else { Write-Host 'No exams returned' }
} catch {
  Write-Host '---ERROR---'
  $_ | Format-List * -Force
  exit 1
}