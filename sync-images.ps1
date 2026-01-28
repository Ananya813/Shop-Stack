# Sync Images Script
# This script copies images from the root images folder to the client public images folder

Write-Host "Syncing images from root to client public folder..." -ForegroundColor Green

# Copy all image files from root images to client public images
Copy-Item "images\*" "client\public\images\" -Force

Write-Host "Images synced successfully!" -ForegroundColor Green
Write-Host "You can now add images to the 'images' folder and run this script to sync them." -ForegroundColor Yellow
