# 🌊 DigitalOcean App Platform Deployment Guide

This guide will help you deploy the PolicyBridge Platform to DigitalOcean App Platform with your custom domain.

## 📋 Prerequisites

1. **DigitalOcean Account**: Sign up at [digitalocean.com](https://digitalocean.com)
2. **GitHub Repository**: Push your code to GitHub
3. **Domain Name**: Your purchased domain
4. **doctl CLI**: Install the DigitalOcean CLI tool

## 🚀 Quick Deployment Steps

### Step 1: Install DigitalOcean CLI

```bash
# macOS (using Homebrew)
brew install doctl

# Linux/Windows
# Download from: https://github.com/digitalocean/doctl/releases

# Login to DigitalOcean
doctl auth init
```

### Step 2: Prepare Your Repository

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/policybridge-platform.git
   git push -u origin main
   ```

2. **Update Configuration**:
   - Edit `.do/app.yaml`
   - Replace `your-username/policybridge-platform` with your actual GitHub repo
   - Replace `your-domain.com` with your actual domain

### Step 3: Deploy to DigitalOcean

```bash
# Run the deployment script
./deploy-digitalocean.sh

# Or manually create the app
doctl apps create --spec .do/app.yaml
```

### Step 4: Configure Your Domain

1. **Get App URLs** from DigitalOcean dashboard
2. **Update DNS Settings**:
   ```
   Type: A Record
   Name: @
   Value: [Your App IP]
   
   Type: CNAME
   Name: api
   Value: backend-your-app-id.ondigitalocean.app
   ```

3. **Add Custom Domain** in DigitalOcean:
   - Go to your app → Settings → Domains
   - Add your domain
   - DigitalOcean will automatically provision SSL certificates

## 🔧 Configuration Details

### Backend Service (Django)
- **Runtime**: Python 3.11
- **Build Command**: `pip install -r requirements.txt`
- **Run Command**: `python manage.py migrate && python manage.py collectstatic --noinput && gunicorn bridge_backend.wsgi:application --bind 0.0.0.0:$PORT`
- **Port**: 8000
- **Environment Variables**:
  - `DATABASE_URL`: PostgreSQL connection string
  - `SECRET_KEY`: Django secret key
  - `GROQ_API_KEY`: Your Groq API key
  - `ALLOWED_HOSTS`: Your domain names

### Frontend Service (Next.js)
- **Runtime**: Node.js 18
- **Build Command**: `npm ci && npm run build`
- **Run Command**: `npm start`
- **Port**: 3000
- **Environment Variables**:
  - `NEXT_PUBLIC_API_URL`: Backend service URL
  - `NODE_ENV`: production

### Database (PostgreSQL)
- **Engine**: PostgreSQL 15
- **Size**: db-s-dev-database (1GB RAM, 1 vCPU)
- **Automatically managed** by DigitalOcean

## 💰 Pricing Estimate

**Monthly Cost Breakdown**:
- **Backend Service**: $5/month (Basic XXS)
- **Frontend Service**: $5/month (Basic XXS)
- **Database**: $15/month (db-s-dev-database)
- **Total**: ~$25/month

**Free Credits**: New accounts get $200 credit (8 months free!)

## 🔒 Security Configuration

### Environment Variables (Secrets)
Set these in DigitalOcean App Platform:

```bash
# Database
DATABASE_URL=postgresql://user:pass@host:port/db

# Django
SECRET_KEY=your-super-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,api.yourdomain.com

# Groq API
GROQ_API_KEY=gsk_your-groq-key-here

# CORS
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### SSL Certificates
- **Automatic**: DigitalOcean provides free SSL certificates
- **Custom Domain**: SSL is automatically configured when you add your domain

## 📊 Monitoring & Logs

### View Logs
```bash
# Get app ID
doctl apps list

# View logs
doctl apps logs <app-id> --follow

# View specific service logs
doctl apps logs <app-id> --component backend --follow
```

### Monitor Performance
- **DigitalOcean Dashboard**: Real-time metrics
- **Uptime Monitoring**: Built-in health checks
- **Error Tracking**: Automatic error logging

## 🔄 Continuous Deployment

### Auto-Deploy from GitHub
1. **Connect GitHub**: In DigitalOcean dashboard
2. **Enable Auto-Deploy**: On main branch
3. **Push Changes**: Automatically deploys

### Manual Deployment
```bash
# Redeploy app
doctl apps create-deployment <app-id>

# Update app spec
doctl apps update <app-id> --spec .do/app.yaml
```

## 🚨 Troubleshooting

### Common Issues

**1. Build Failures**
```bash
# Check build logs
doctl apps logs <app-id> --component backend --type build
```

**2. Database Connection Issues**
- Verify `DATABASE_URL` is set correctly
- Check database is running
- Ensure network connectivity

**3. Domain Not Working**
- Check DNS propagation: `dig yourdomain.com`
- Verify SSL certificate status
- Check CORS settings

**4. Static Files Not Loading**
- Run `python manage.py collectstatic` locally
- Check `STATIC_ROOT` setting
- Verify WhiteNoise configuration

### Debug Commands
```bash
# Check app status
doctl apps get <app-id>

# View environment variables
doctl apps get <app-id> --format json | jq '.spec.services[].envs'

# Test database connection
doctl apps logs <app-id> --component backend | grep -i database
```

## 🎯 Production Checklist

- [ ] **Environment Variables**: All secrets configured
- [ ] **Database**: PostgreSQL running and accessible
- [ ] **Domain**: DNS configured and SSL active
- [ ] **Monitoring**: Health checks passing
- [ ] **Backup**: Database backups enabled
- [ ] **Security**: HTTPS enforced, CORS configured
- [ ] **Performance**: Static files optimized
- [ ] **Logging**: Error tracking enabled

## 🆘 Support

- **DigitalOcean Docs**: [docs.digitalocean.com](https://docs.digitalocean.com)
- **Community**: [DigitalOcean Community](https://www.digitalocean.com/community)
- **Support**: Available through DigitalOcean dashboard

## 🎉 Success!

Once deployed, your PolicyBridge Platform will be available at:
- **Main Site**: `https://yourdomain.com`
- **API**: `https://api.yourdomain.com`
- **Admin**: `https://api.yourdomain.com/admin/`

Your platform is now live and ready for users worldwide! 🌍
