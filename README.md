# Medical Booking System

A modern, multilingual Django-based medical appointment booking system with support for hospitals, doctors, and secure payment processing.

## Features

- 🌍 **Multilingual Support**: English and Arabic with RTL support
- 🏥 **Hospital Management**: Comprehensive hospital listings and details
- 👨‍⚕️ **Doctor Profiles**: Detailed doctor information and specialties
- 💳 **Payment Integration**: Secure payment processing with Stripe
- 🔐 **Authentication**: Social login (Google, Facebook, Apple) and email verification
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- ⚡ **Performance Optimized**: Caching, CDN, and optimized assets

## Tech Stack

- **Backend**: Django 4.2.7
- **Database**: PostgreSQL
- **Frontend**: Tailwind CSS, JavaScript
- **Authentication**: django-allauth
- **Payments**: Stripe
- **Background Tasks**: Celery + Redis
- **Deployment**: Gunicorn + Whitenoise

## Project Structure

```
doctor_booking_system/
├── doctor_booking_system/          # Main project directory
│   ├── settings/                   # Settings configuration
│   │   ├── base.py                # Base settings
│   │   ├── development.py         # Development settings
│   │   └── production.py          # Production settings
│   ├── urls.py                    # Main URL configuration
│   └── wsgi.py                    # WSGI configuration
├── authentication/                 # User authentication app
├── users/                         # User profiles and management
├── hospitals/                     # Hospital management
├── doctors/                       # Doctor management
├── payments/                      # Payment processing
├── ads/                          # Advertisement management
├── templates/                     # HTML templates
│   ├── partials/                 # Reusable template components
│   └── base.html                 # Base template
├── static/                        # Static files
│   ├── css/                      # Stylesheets
│   ├── js/                       # JavaScript files
│   └── images/                   # Images and icons
├── locale/                        # Translation files
├── requirements.txt               # Python dependencies
└── manage.py                     # Django management script
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd doctor_booking_system
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Set up database**
   ```bash
   python manage.py migrate
   ```

6. **Create superuser**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run development server**
   ```bash
   python manage.py runserver
   ```

## Configuration

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Django Settings
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database Settings
DB_NAME=doctor_db
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432

# Email Settings
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password

# Social Authentication
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_SECRET=your-google-secret

# Payment Settings
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
STRIPE_SECRET_KEY=your-stripe-secret-key
```

### Database Setup

1. Install PostgreSQL
2. Create a database named `doctor_db`
3. Update database credentials in `.env`

### Redis Setup (for Celery)

1. Install Redis
2. Start Redis server: `redis-server`
3. Update `REDIS_URL` in `.env` if needed

## Usage

### Development

```bash
# Run development server
python manage.py runserver

# Run Celery worker (in separate terminal)
celery -A doctor_booking_system worker -l info

# Run Celery beat (in separate terminal)
celery -A doctor_booking_system beat -l info
```

### Production

```bash
# Collect static files
python manage.py collectstatic

# Run with Gunicorn
gunicorn doctor_booking_system.wsgi:application
```

### Management Commands

```bash
# Populate fake data
python manage.py populate_hospitals
python manage.py populate_doctors

# Compile translations
python manage.py compilemessages

# Create translations
python manage.py makemessages -l ar
```

## API Endpoints

### Hospitals
- `GET /hospitals/` - List all hospitals
- `GET /hospitals/<id>/` - Hospital details
- `GET /hospitals/doctors/` - Doctors by hospital

### Doctors
- `GET /doctors/` - List all doctors
- `GET /doctors/<id>/` - Doctor details

### Authentication
- `GET /accounts/login/` - Login page
- `GET /accounts/signup/` - Registration page
- `GET /accounts/logout/` - Logout

## Translation

The system supports English and Arabic languages. To add new translations:

1. Create translation files:
   ```bash
   python manage.py makemessages -l ar
   ```

2. Edit translation files in `locale/ar/LC_MESSAGES/django.po`

3. Compile translations:
   ```bash
   python manage.py compilemessages
   ```

## Testing

```bash
# Run all tests
python manage.py test

# Run with coverage
coverage run --source='.' manage.py test
coverage report
coverage html
```

## Code Quality

```bash
# Format code
black .

# Sort imports
isort .

# Lint code
flake8 .
```

## Deployment

### Docker (Recommended)

1. Build the image:
   ```bash
   docker build -t medical-booking .
   ```

2. Run the container:
   ```bash
   docker run -p 8000:8000 medical-booking
   ```

### Manual Deployment

1. Set `DEBUG=False` in production settings
2. Configure your web server (Nginx/Apache)
3. Set up SSL certificates
4. Configure database backups
5. Set up monitoring and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

## Changelog

### v1.0.0
- Initial release
- Hospital and doctor management
- Multilingual support
- Payment integration
- Dark mode support 