$ErrorActionPreference = "Stop"

$login = Invoke-RestMethod `
  -Method Post `
  -Uri "http://localhost:4000/auth/login" `
  -ContentType "application/json" `
  -Body '{"email":"admin@ascentai.dev","password":"Password123!"}'

$token = $login.data.accessToken
$headers = @{ Authorization = "Bearer $token" }

$me = Invoke-RestMethod -Method Get -Uri "http://localhost:4000/users/me" -Headers $headers
$courses = Invoke-RestMethod -Method Get -Uri "http://localhost:4000/courses"
$broadcast = Invoke-RestMethod `
  -Method Post `
  -Uri "http://localhost:4000/notifications/broadcast" `
  -Headers $headers `
  -ContentType "application/json" `
  -Body '{"subject":"Smoke Test","body":"End-to-end API check"}'

[pscustomobject]@{
  LoginUser     = $login.data.user.email
  MeRole        = $me.data.role
  CourseCount   = $courses.data.Count
  BroadcastSent = $broadcast.data.sent
} | Format-List
