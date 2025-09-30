#!/bin/bash

# DigitalOcean App Platform Deployment Script for PolicyBridge Platform
# Run this script to deploy your application to DigitalOcean

echo "🚀 Deploying PolicyBridge Platform to DigitalOcean App Platform"
echo "================================================================"

# Check if doctl is installed
if ! command -v doctl &> /dev/null; then
    echo "❌ doctl CLI is not installed. Please install it first:"
    echo "   https://docs.digitalocean.com/reference/doctl/how-to/install/"
    exit 1
fi

# Check if user is logged in
if ! doctl account get &> /dev/null; then
    echo "❌ Please login to DigitalOcean first:"
    echo "   doctl auth init"
    exit 1
fi

echo "✅ DigitalOcean CLI is ready"

# Create .do directory if it doesn't exist
mkdir -p .do

# Update app.yaml with your GitHub repository
echo "📝 Please update the following in .do/app.yaml:"
echo "   - Replace 'your-username/policybridge-platform' with your actual GitHub repo"
echo "   - Replace 'your-domain.com' with your actual domain"
echo "   - Replace 'your-secret-key-here' with a secure secret key"
echo ""

read -p "Have you updated .do/app.yaml? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Please update .do/app.yaml first, then run this script again."
    exit 1
fi

# Create the app
echo "🔧 Creating DigitalOcean App..."
doctl apps create --spec .do/app.yaml

echo ""
echo "🎉 Deployment initiated!"
echo ""
echo "Next steps:"
echo "1. Go to https://cloud.digitalocean.com/apps"
echo "2. Wait for the deployment to complete (5-10 minutes)"
echo "3. Get your app URLs from the dashboard"
echo "4. Update your domain DNS settings:"
echo "   - A record: @ → your-app-url"
echo "   - CNAME: api → backend-url"
echo "5. Set up SSL certificates in DigitalOcean"
echo ""
echo "🔗 Useful commands:"
echo "   doctl apps list                    # List your apps"
echo "   doctl apps get <app-id>            # Get app details"
echo "   doctl apps logs <app-id>           # View logs"
echo "   doctl apps create-deployment <app-id>  # Redeploy"
echo ""
echo "Happy hosting! 🌊"
