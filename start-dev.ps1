#!/usr/bin/env pwsh

# Set environment variable for development
$env:NODE_ENV = "development"

Write-Host "Starting RecipeRadar in development mode..." -ForegroundColor Green
Write-Host "Environment: $env:NODE_ENV" -ForegroundColor Yellow
Write-Host "Server will be available at: http://localhost:5000" -ForegroundColor Cyan

# Start the development server
npx tsx server/index.ts
