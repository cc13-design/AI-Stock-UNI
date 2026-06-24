Write-Host "Phase 11 repair files are installed at project root." -ForegroundColor Green
Write-Host "Now run:" -ForegroundColor Cyan
Write-Host "  Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue"
Write-Host "  npm run build"
