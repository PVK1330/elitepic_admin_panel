# CRM Admin Panel - Visa Case Management System

A comprehensive React-based admin panel for managing visa cases, businesses, candidates, and caseworkers. Built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Dashboard**: Real-time KPIs and analytics
- **Case Management**: Track visa applications and statuses
- **Business Directory**: Manage sponsoring organizations
- **Candidate Profiles**: Handle applicant information
- **Caseworker Management**: Team performance tracking
- **Financial Module**: Payment processing and invoicing
- **Reporting System**: Generate analytical reports
- **Notifications**: Real-time alerts and updates
- **Audit Logs**: Complete activity tracking
- **Settings**: User preferences and configuration

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router v6
- **UI Components**: Custom component library
- **Icons**: Custom SVG icons
- **State Management**: React Context API

## 📦 Installation

```bash
npm install
```

## 🏃‍♂️ Development

```bash
npm run dev
```

## 🔨 Build

```bash
npm run build
```

## 🌐 Deployment

This project is configured for Vercel deployment:

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Vercel
3. Vercel will automatically detect the Vite configuration
4. Deploy with one click

### Manual Deployment Commands

```bash
# Build for production
npm run build

# Preview build locally
npm run preview
```

## 🎨 Customization

### Colors
- Primary: #c8102e (Red)
- Secondary: #004ca5 (Blue)

### Environment Variables
Create a `.env.local` file for local development:

```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=CRM Admin Panel
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components
│   └── ui/              # Reusable UI components
├── pages/
│   ├── auth/            # Authentication pages
│   ├── dashboard/       # Dashboard
│   ├── cases/           # Case management
│   ├── businesses/      # Business directory
│   ├── candidates/      # Candidate profiles
│   ├── caseworkers/     # Team management
│   ├── finance/         # Financial module
│   ├── reports/         # Reporting system
│   ├── notifications/   # Notification center
│   ├── settings/        # Settings page
│   └── audit/           # Audit logs
├── contexts/            # React contexts
├── types/              # TypeScript definitions
├── utils/              # Utility functions
└── constants/          # Application constants
```

## 🔐 Authentication

- **Login Credentials**: admin@company.com / admin123
- **Protected Routes**: All main pages require authentication
- **Session Management**: localStorage-based persistence

## 📱 Responsive Design

- Mobile-first approach
- Collapsible sidebar for mobile devices
- Touch-friendly interface
- Optimized for all screen sizes

## 🌟 Key Features

- **Real-time Updates**: Live data synchronization
- **Advanced Filtering**: Search and filter capabilities
- **Export Options**: Download reports and data
- **Role-based Access**: Different permission levels
- **Activity Tracking**: Complete audit trail
- **Performance Metrics**: KPI dashboards and analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🌐 Live Demo

Deployed on Vercel: [Your Live URL]

---

Built with ❤️ for efficient visa case management
