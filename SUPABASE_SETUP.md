# 🚀 Supabase Setup Guide for PolicyBridge Platform

This guide will help you quickly set up Supabase database for testing the PolicyBridge platform.

## 📋 Prerequisites

1. **Supabase Account**: Sign up at [supabase.com](https://supabase.com)
2. **Python Environment**: Make sure you have Python 3.8+ installed
3. **Node.js**: For the frontend (if testing the full stack)

## 🎯 Quick Setup Steps

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Choose your organization
4. Enter project details:
   - **Name**: `policybridge-platform` (or any name you prefer)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to you
5. Click **"Create new project"**
6. Wait for the project to be created (usually takes 1-2 minutes)

### Step 2: Get Database Connection Details

1. In your Supabase dashboard, go to **Settings** → **Database**
2. Scroll down to **"Connection string"**
3. Copy the **"URI"** connection string
4. It will look like: `postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxx.supabase.co:5432/postgres`

### Step 3: Run the Setup Script

```bash
# Navigate to the backend directory
cd backend

# Activate your virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Run the setup script
python setup_supabase.py
```

The script will:
- Ask for your Supabase connection details
- Create a `.env` file with your database configuration
- Install required dependencies
- Run Django migrations to create all tables
- Help you create a superuser account

### Step 4: Start the Application

```bash
# Start the Django backend
python manage.py runserver 0.0.0.0:8000

# In another terminal, start the frontend
cd ..  # Go back to project root
npm run dev
```

## 🔧 Manual Setup (Alternative)

If you prefer to set up manually:

1. **Create `.env` file** in the `backend/` directory:
```bash
cp env_template.txt .env
```

2. **Edit `.env`** with your Supabase details:
```
DATABASE_URL=postgresql://postgres:your_password@db.your_project_ref.supabase.co:5432/postgres
GROQ_API_KEY=your-groq-api-key-here
```

3. **Run migrations**:
```bash
python manage.py makemigrations
python manage.py migrate
```

4. **Create superuser**:
```bash
python manage.py createsuperuser
```

## 🧪 Testing the Setup

1. **Backend Test**: Visit `http://localhost:8000/api/thematic-areas/`
   - Should return JSON with thematic areas

2. **Frontend Test**: Visit `http://localhost:3000`
   - Should show the PolicyBridge homepage

3. **Registration Test**: 
   - Go to `/auth/register`
   - Create a new account
   - Check Supabase dashboard → Table Editor → `accounts_user` table

4. **Login Test**:
   - Go to `/auth/login`
   - Login with your new account
   - Should redirect to appropriate dashboard

## 🎉 What You Get

With Supabase setup, you'll have:

- ✅ **PostgreSQL Database**: Scalable, production-ready database
- ✅ **Real-time Features**: Built-in real-time subscriptions
- ✅ **Authentication**: Ready for advanced auth features
- ✅ **Dashboard**: Visual database management
- ✅ **API**: Auto-generated REST API
- ✅ **Storage**: File storage for profile photos and documents

## 🔍 Troubleshooting

### Connection Issues
- Double-check your DATABASE_URL format
- Ensure your Supabase project is active
- Check if your IP is whitelisted (Supabase allows all IPs by default)

### Migration Issues
- Make sure you're in the virtual environment
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Verify the database connection: `python manage.py dbshell`

### Frontend Issues
- Ensure `NEXT_PUBLIC_API_URL=http://localhost:8000` in your frontend
- Check browser console for CORS errors
- Verify backend is running on port 8000

## 📞 Support

If you encounter issues:
1. Check the Supabase dashboard for error logs
2. Check Django logs in the terminal
3. Verify all environment variables are set correctly

Happy testing! 🚀
