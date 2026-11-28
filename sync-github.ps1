param(
  [string]$Message = "Sync local Kobbedu updates to GitHub"
)

git add -A
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
  Write-Host "No new changes to commit." -ForegroundColor Yellow
  exit 0
}

git commit -m $Message
git push
Write-Host "Successfully pushed to GitHub." -ForegroundColor Green
