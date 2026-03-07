#!/bin/bash

# Geiren Consultoria - Deployment Script

echo "🚀 Starting deployment process for Geiren Consultoria website..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null
then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Deploy to Vercel (static HTML/CSS/JS in repo root)
echo "🌍 Deploying to Vercel..."
vercel --prod

echo "🎉 Deployment complete!"
echo "📱 Your website is now live at your Vercel domain"
