$ErrorActionPreference='Stop'
try {
  $login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/auth/login' -Body (@{username='admin';password='password123'} | ConvertTo-Json) -ContentType 'application/json'
  $token = $login.token
  Write-Host '---LOGGED IN---'
  $headers = @{ Authorization = "Bearer $token" }

  $students = Invoke-RestMethod -Method Get -Uri 'http://localhost:5001/api/students' -Headers $headers
  $classrooms = Invoke-RestMethod -Method Get -Uri 'http://localhost:5001/api/classrooms' -Headers $headers

  if ($classrooms.Count -eq 0 -or $students.Count -eq 0) { Write-Host 'No students or classrooms available to create exam'; exit 1 }

  # pick first classroom and first 20 students
  $selectedClassrooms = @($classrooms[0]._id)
  $selectedStudents = $students | Select-Object -First 20 | ForEach-Object { $_._id }

  $examBody = @{
    examName = 'Auto Generated Exam'
    subject = 'AutoTest'
    date = (Get-Date).ToString('yyyy-MM-dd')
    startTime = '09:00'
    endTime = '11:00'
    students = $selectedStudents
    classrooms = $selectedClassrooms
  } | ConvertTo-Json -Depth 5

  Write-Host '---CREATING EXAM---'
  $created = Invoke-RestMethod -Method Post -Uri 'http://localhost:5001/api/exams' -Headers $headers -Body $examBody -ContentType 'application/json'
  $examId = $created._id
  Write-Host 'Created exam id:' $examId

  Write-Host '---GENERATING SEATING---'
  Invoke-RestMethod -Method Post -Uri "http://localhost:5001/api/exams/$examId/generate-seating" -Headers $headers -ErrorAction Stop

  Write-Host '---FETCHING SEATING---'
  $seating = Invoke-RestMethod -Method Get -Uri "http://localhost:5001/api/exams/$examId/seating" -Headers $headers
  $seating | ConvertTo-Json -Depth 5

  Write-Host 'Done'
} catch {
  Write-Host '---ERROR---'
  $_ | Format-List * -Force
  exit 1
}