#!/bin/bash

# Production deployment script for Brigh Platform

set -e

echo "🚀 Starting Brigh Platform deployment..."

# Check if required environment variables are set
required_vars=("DB_PASSWORD" "SECRET_KEY" "OPENAI_API_KEY" "DOMAIN_NAME")
for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Error: $var environment variable is not set"
        exit 1
    fi
done

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Docker and Docker Compose
echo "🐳 Installing Docker..."
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Create application directory
echo "📁 Setting up application directory..."
sudo mkdir -p /opt/brigh
sudo chown $USER:$USER /opt/brigh
cd /opt/brigh

# Clone or copy application files
echo "📥 Deploying application files..."
# Copy your application files here

# Set up SSL certificate (Let's Encrypt)
echo "🔒 Setting up SSL certificate..."
sudo apt install -y certbot
sudo certbot certonly --standalone -d brigh.com -d www.brigh.com

# Copy SSL certificates
sudo mkdir -p ssl
sudo cp /etc/letsencrypt/live/brigh.com/fullchain.pem ssl/brigh.com.crt
sudo cp /etc/letsencrypt/live/brigh.com/privkey.pem ssl/brigh.com.key

# Create production environment file
echo "⚙️ Creating production environment..."
cat > .env.prod << EOF
DEBUG=False
SECRET_KEY=$SECRET_KEY
DB_PASSWORD=$DB_PASSWORD
OPENAI_API_KEY=$OPENAI_API_KEY
ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
DOMAIN_NAME=brigh.com
ALLOWED_HOSTS=brigh.com,www.brigh.com
EOF

# Build and start services
echo "🏗️ Building and starting services..."
docker-compose -f docker-compose.prod.yml up -d --build

# Run database migrations
echo "🗄️ Running database migrations..."
docker-compose -f docker-compose.prod.yml exec backend python manage.py migrate
docker-compose -f docker-compose.prod.yml exec backend python manage.py collectstatic --noinput
docker-compose -f docker-compose.prod.yml exec backend python manage.py load_initial_data

# Set up automatic SSL renewal
echo "🔄 Setting up SSL auto-renewal..."
(crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet") | crontab -

# Set up log rotation
echo "📝 Setting up log rotation..."
sudo tee /etc/logrotate.d/brigh << EOF
/opt/brigh/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    notifempty
    create 644 root root
    postrotate
        docker-compose -f /opt/brigh/docker-compose.prod.yml restart nginx
    endscript
}
EOF

echo "✅ Brigh Platform deployed successfully!"
echo "🌐 Your platform is now available at: https://brigh.com"
echo "📊 Admin panel: https://brigh.com/admin/"
echo "📋 Default admin credentials: admin@brigh.com / admin123"
echo ""
echo "🔧 Useful commands:"
echo "  View logs: docker-compose -f docker-compose.prod.yml logs -f"
echo "  Restart: docker-compose -f docker-compose.prod.yml restart"
echo "  Update: git pull && docker-compose -f docker-compose.prod.yml up -d --build"
