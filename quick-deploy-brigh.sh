#!/bin/bash

# Quick deployment script for brigh.com
# Run this after acquiring the domain

set -e

echo "🚀 Deploying Bridge Platform to brigh.com..."

# Set domain
DOMAIN="brigh.com"
export DOMAIN_NAME=$DOMAIN

# Update environment variables
cat > .env.prod << EOF
DEBUG=False
SECRET_KEY=$(openssl rand -base64 32)
DB_PASSWORD=$(openssl rand -base64 16)
DOMAIN_NAME=$DOMAIN
ALLOWED_HOSTS=$DOMAIN,www.$DOMAIN
NEXT_PUBLIC_API_URL=https://$DOMAIN
EOF

echo "📝 Environment configured for $DOMAIN"

# Check if domain is pointing to this server
echo "🔍 Checking DNS configuration..."
if dig +short $DOMAIN | grep -q "$(curl -s ifconfig.me)"; then
    echo "✅ DNS is configured correctly"
else
    echo "⚠️  Warning: DNS may not be pointing to this server yet"
    echo "   Make sure to configure A record: $DOMAIN -> $(curl -s ifconfig.me)"
fi

# Deploy with Docker
echo "🐳 Starting deployment..."
docker-compose -f docker-compose.prod.yml up -d --build

# Wait for services to start
echo "⏳ Waiting for services to start..."
sleep 30

# Run migrations
echo "🗄️ Setting up database..."
docker-compose -f docker-compose.prod.yml exec -T backend python manage.py migrate
docker-compose -f docker-compose.prod.yml exec -T backend python manage.py collectstatic --noinput
docker-compose -f docker-compose.prod.yml exec -T backend python manage.py load_initial_data

# Set up SSL
echo "🔒 Setting up SSL certificate..."
docker-compose -f docker-compose.prod.yml stop nginx
certbot certonly --standalone -d $DOMAIN -d www.$DOMAIN --agree-tos --non-interactive --email admin@$DOMAIN

# Copy certificates
mkdir -p ssl
cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem ssl/brigh.com.crt
cp /etc/letsencrypt/live/$DOMAIN/privkey.pem ssl/brigh.com.key

# Restart with SSL
docker-compose -f docker-compose.prod.yml up -d

echo "✅ Deployment complete!"
echo "🌐 Your Bridge platform is now live at: https://$DOMAIN"
echo "🔧 Admin panel: https://$DOMAIN/admin/"
echo ""
echo "🎉 Welcome to production!"
