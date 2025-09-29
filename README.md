# HayoTracker

<div align="center">
  <img src="public/placeholder-logo.png" alt="HayoTracker Logo" width="120" height="120" />

  <h1>HayoTracker</h1>
  <p><strong>The all-in-one finance dashboard for freelancers and small businesses</strong></p>

  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#installation">Installation</a> •
    <a href="#usage">Usage</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#contributing">Contributing</a> •
    <a href="#license">License</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## 🎯 About

HayoTracker is a comprehensive finance management platform designed specifically for freelancers and small businesses. It combines automated invoicing, intelligent cashflow forecasting, and intuitive dashboard analytics to help you take control of your financial future.

Track payments, predict cashflow, and manage invoices with ease - all in one beautiful, responsive interface.

## ✨ Features

### 🧾 Invoice Management
- **Automated Invoicing**: Create professional invoices in seconds
- **Template System**: Pre-built templates for different industries
- **Payment Tracking**: Real-time status updates and reminders
- **PDF Generation**: Export invoices as professional PDFs

### 💰 Payment Tracking
- **Real-time Monitoring**: Track all payments across multiple platforms
- **Status Updates**: Automatic payment status synchronization
- **Reminder System**: Automated payment reminders
- **Multi-currency Support**: Handle international payments

### 📊 Cashflow Forecasting
- **AI-Powered Predictions**: Machine learning-based forecasting
- **Historical Analysis**: Insights from your payment patterns
- **Scenario Planning**: What-if analysis for business decisions
- **Visual Charts**: Interactive charts and graphs

### 🎨 Dashboard & Analytics
- **Intuitive Interface**: Clean, modern design
- **Real-time Metrics**: Live financial KPIs
- **Custom Reports**: Generate detailed financial reports
- **Mobile Responsive**: Works perfectly on all devices

### 🔐 Security & Privacy
- **End-to-end Encryption**: Bank-level security
- **Data Privacy**: GDPR compliant
- **Secure Authentication**: Multi-factor authentication
- **Regular Backups**: Automatic data backups

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) - React framework with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) - Modern component library
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Production-ready animations
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon library

### Backend & Database
- **Authentication**: Custom auth system with JWT
- **State Management**: React Context API
- **Data Fetching**: Next.js Server Components & Client Components
- **Charts**: [Recharts](https://recharts.org/) - Composable charting library

### Development Tools
- **Package Manager**: npm/pnpm
- **Code Quality**: ESLint, TypeScript
- **Styling**: PostCSS, Autoprefixer
- **Deployment**: Vercel-ready configuration

## 🚀 Installation

### Prerequisites

- Node.js 18.x or later
- npm or pnpm package manager

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/demonichacker/hayotracker.git
   cd hayotracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

   Configure your environment variables:
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   # Add other required environment variables
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### For Users

1. **Sign Up**: Create your account on the landing page
2. **Dashboard**: Access your personalized dashboard
3. **Create Invoices**: Use the invoice builder to create professional invoices
4. **Track Payments**: Monitor payment status in real-time
5. **View Forecasts**: Analyze your cashflow predictions

### For Developers

#### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Code Quality
npm run type-check   # TypeScript type checking
npm run format       # Code formatting
```

#### Project Structure

```
hayotracker/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   ├── login/               # Login page
│   │   └── signup/              # Signup page
│   ├── dashboard/               # Dashboard routes
│   │   ├── invoices/           # Invoice management
│   │   ├── payments/           # Payment tracking
│   │   ├── forecast/           # Cashflow forecasting
│   │   └── settings/           # User settings
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/                  # Reusable components
│   ├── ui/                     # shadcn/ui components
│   ├── dashboard-sidebar.tsx   # Dashboard navigation
│   ├── dashboard-header.tsx    # Dashboard header
│   ├── loading-spinner.tsx     # Loading animations
│   └── page-loader.tsx         # Page loading screen
├── contexts/                   # React contexts
│   ├── auth-context.tsx        # Authentication state
│   ├── data-context.tsx        # Application data
│   └── theme-context.tsx       # Theme management
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
│   └── utils.ts               # Helper functions
├── public/                     # Static assets
│   ├── placeholder-logo.png   # App logo
│   └── placeholder-user.jpg   # Default avatar
└── styles/                     # Additional styles
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Ilori Oluwole**
- **LinkedIn**: [ilorioluwole-dev](https://www.linkedin.com/in/ilorioluwole-dev/)
- **Twitter**: [@heisdadev](https://x.com/heisdadev)
- **GitHub**: [demonichacker](https://github.com/demonichacker)

---

<div align="center">
  <p>Made by IO with ❤️ for freelancers and small businesses</p>
  <p>
    <a href="#hayotracker">Back to top</a>
  </p>
</div>