# 🦷 Tea Hills Dental Retreat - Complete Website System

A full-featured dental tourism website with separate **Customer Portal** and **Admin Dashboard** that are connected through a shared database.

## 📁 Project Structure

```
tea-hills-dental/
├── customer/
│   └── index.html      # Customer-facing website
├── admin/
│   └── index.html      # Admin dashboard
├── data/
│   └── database.json   # Shared database (JSON)
├── server.py           # Local development server
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Using Python Server (Recommended)
```bash
# Navigate to project folder
cd tea-hills-dental

# Run the server
python server.py
```

Then open:
- **Customer Site**: http://localhost:8000/customer/
- **Admin Panel**: http://localhost:8000/admin/

### Option 2: Direct File Access
Simply open the HTML files directly in your browser:
- `customer/index.html` - Customer website
- `admin/index.html` - Admin dashboard

> ⚠️ Note: Some features may not work due to CORS restrictions when opening files directly.

## 🔐 Admin Login Credentials

```
Username: admin
Password: teahills2025
```

## ✨ Features

### Customer Portal
- 🏠 Beautiful landing page with hero section
- 🦷 Dynamic services display
- 📦 Tourism packages with pricing
- 🌄 Tour experiences showcase
- ⭐ Patient testimonials
- 📞 Contact form with booking
- 💬 WhatsApp integration
- 📱 Fully responsive design

### Admin Dashboard
- 📊 Dashboard with statistics
- 📅 Booking management
- 💬 Inquiry handling
- 🦷 Services management
- 📦 Packages CRUD
- 🌄 Tours management
- ⭐ Testimonials management
- ⚙️ Site settings configuration
- 🔄 Real-time sync with customer site

## 🔄 How Data Syncs

1. Admin makes changes in the dashboard
2. Changes are saved to localStorage
3. Customer site reads from the same data source
4. Both portals reflect the same information

## 📝 Customization

### Changing Site Settings
1. Login to Admin Panel
2. Go to "Site Settings"
3. Update information
4. Click "Save Settings"

### Adding New Packages
1. Login to Admin Panel
2. Go to "Packages"
3. Click "+ Add Package"
4. Fill in details and save

### Managing Bookings
1. Login to Admin Panel
2. Go to "Bookings"
3. View all customer bookings
4. Update status (Pending → Confirmed → Completed)

## 🌐 Deployment Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in Settings
4. Your site will be live!

### Netlify (Free)
1. Drag and drop the folder to Netlify
2. Get instant deployment
3. Custom domain support available

### Traditional Hosting
Upload all files to any web hosting service.

## 📞 Contact Information

- **Phone**: +977-9816313246
- **Email**: tbijay9@gmail.com
- **WhatsApp**: +977-9816313246
- **Location**: Ilam, Nepal

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: JSON + localStorage
- **Fonts**: Playfair Display, DM Sans, Inter
- **Icons**: Emoji-based for simplicity
- **Responsive**: Mobile-first design

## 📄 License

© 2025 Tea Hills Dental Retreat. All rights reserved.

---

**Designed with ❤️ for beautiful smiles**
