# Bridgh - Evidence-Based Health Actions Platform

Bridgh is a comprehensive platform designed to strengthen evidence-based health actions globally through Bridgh Global Health. The platform connects health professionals, researchers, and action-makers to create, review, and access high-quality evidence-based content.

## Features

- **Evidence-Based Content Management**: Upload, review, and access evidence-based content across key health areas
- **AI Speech Generator**: Convert evidence-based content to speeches in English and Swahili using advanced LLM technology
- **Role-Based Access**: Support for Action Makers, Collaborators, Reviewers, and Admins
- **One Health Society Integration**: Integrated approach connecting human, animal, and environmental health
- **Token Reward System**: Earn tokens for contributions and active platform engagement
- **Multi-language Support**: English and Swahili language support

## Tech Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom Bridgh Global Health branding
- **shadcn/ui** components
- **Responsive design** for all devices

### Backend
- **Django 4.2** with Django REST Framework
- **PostgreSQL** database
- **Token-based authentication**
- **LLM Integration** (OpenAI GPT-4, Anthropic Claude)
- **Celery** for background tasks
- **Redis** for caching

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- PostgreSQL
- Redis (optional, for production)

### Frontend Setup

1. **Clone and install dependencies:**
\`\`\`bash
git clone <repository-url>
cd bridgh-platform
npm install
\`\`\`

2. **Set up environment variables:**
Create `.env.local` file:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8000
\`\`\`

3. **Run the development server:**
\`\`\`bash
npm run dev
\`\`\`

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. **Set up Python virtual environment:**
\`\`\`bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
\`\`\`

2. **Run the Django setup script:**
\`\`\`bash
npm run setup-backend
\`\`\`

3. **Install Python dependencies:**
\`\`\`bash
pip install -r requirements.txt
\`\`\`

4. **Set up environment variables:**
Create `.env` file in the backend directory:
\`\`\`env
SECRET_KEY=your-secret-key-here
DEBUG=True
DB_NAME=bridgh_db
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key
\`\`\`

5. **Set up the database:**
\`\`\`bash
# Create PostgreSQL database
createdb bridgh_db

# Run migrations
python manage.py migrate

# Load initial data
python manage.py load_initial_data
\`\`\`

6. **Run the Django server:**
\`\`\`bash
python manage.py runserver
\`\`\`

The backend API will be available at `http://localhost:8000`

## LLM Integration

The platform supports multiple LLM providers for speech generation:

### OpenAI Integration
- **Model**: GPT-4
- **Features**: High-quality speech generation in English and Swahili
- **Setup**: Add your OpenAI API key to the `.env` file

### Anthropic Integration
- **Model**: Claude-3-Sonnet
- **Features**: Alternative LLM for speech generation
- **Setup**: Add your Anthropic API key to the `.env` file

### Fallback System
If LLM services are unavailable, the system falls back to template-based speech generation.

## User Roles

### Action Makers
- Access evidence-based content
- Generate AI-powered speeches
- Track performance and tokens
- Receive action reminders

### Collaborators
- Upload evidence-based content
- Track submission status
- View impact analytics
- Monitor usage of content

### Reviewers
- Review submitted content
- Approve, reject, or request revisions
- Track review performance
- Manage assigned content

### Admins
- Manage all users and roles
- Assign content to reviewers
- Monitor platform analytics
- Configure system settings

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login

### Evidence Content
- `GET /api/evidence-content/` - List approved content
- `POST /api/evidence-content/` - Submit new content

### Speech Generation
- `POST /api/generate-speech/` - Generate AI speech

### Dashboard
- `GET /api/dashboard/` - User dashboard data

## Development

### Adding New Features

1. **Frontend**: Add new pages in `app/` directory
2. **Backend**: Add new models, serializers, and views
3. **API**: Update the API service in `lib/api.ts`

### Customization

- **Branding**: Update colors in `tailwind.config.ts`
- **Content**: Modify thematic areas in Django admin
- **LLM**: Customize prompts in `llm_service.py`

## Deployment

### Frontend (Vercel)
\`\`\`bash
npm run build
# Deploy to Vercel
\`\`\`

### Backend (Production)
1. Set up PostgreSQL and Redis
2. Configure environment variables
3. Run migrations and collect static files
4. Deploy with Gunicorn + Nginx

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

Copyright © 2025 Bridgh Global Health. All rights reserved.

## Support

For support and questions:
- Email: support@bridgh.com
- Documentation: [Bridgh Documentation](https://docs.bridgh.com)
- Issues: [GitHub Issues](https://github.com/bridgh/issues)
