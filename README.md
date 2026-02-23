# 🚀 Fleetyu - Logistics Admin Dashboard Template

Fleetyu is a complete logistics dashboard template built with **React 19**, **Vite 7**, and **Tailwind CSS 4**. Manage your fleet, track orders, and control inventory with 50+ ready-to-use components.

---

## ✨ Key Features

- 📊 **Logistics Dashboard** - Comprehensive logistics management overview
- 📦 **Order Management** - Track and manage orders efficiently
- 📋 **Inventory Tracking** - Real-time inventory management system
- 🚚 **Fleet Management** - Vehicle and fleet tracking
- 📱 **Fully Responsive** - Works perfectly on all devices and screen sizes
- 🎨 **50+ UI Components** - Buttons, Cards, Modals, Dropdowns, Accordions, Tabs, Badges, and more
- 📈 **Advanced Charts** - Beautiful data visualization with ApexCharts and Recharts
- 📅 **Calendar Integration** - Full-featured calendar with FullCalendar
- 💬 **Chat Application** - Built-in chat with emoji support
- ✉️ **Email Management** - Inbox and email detail pages
- 📁 **File Manager** - File organization system
- 🗺️ **Interactive Maps** - Leaflet integration for location features
- 🔐 **Complete Authentication** - Login, Register, Forgot Password, Reset Password, 2FA
- 🎭 **Animations** - Smooth animations with Framer Motion and GSAP
- 🌓 **Dark Mode** - Built-in dark theme support
- 🔄 **RTL Support** - Right-to-left language support
- 🎨 **Customizable** - Easy theme customization with Tailwind CSS

---

## 🔗 Live Demo & Documentation

- 🌐 **Live Demo:** [https://fleetyu.mantrakshdevs.com](https://fleetyu.mantrakshdevs.com)
- 📄 **Documentation:** [View Documentation](https://fleetyu.mantrakshdevs.com/documentation)

---

## 📦 Project Structure

```
fleetyu/
├── public/
│   └── documentation/
├── src/
│   ├── assets/              # Static assets
│   ├── components/          # Reusable UI components
│   │   ├── tables/         # Data table components
│   │   └── ui/             # UI components (Button, Modal, Dropdown, etc.)
│   ├── context/            # React contexts
│   │   ├── CustomizerContext.jsx
│   │   ├── RTLContext.jsx
│   │   ├── SidebarContext.jsx
│   │   └── ThemeContext.jsx
│   ├── data/               # JSON data and configurations
│   │   └── sidebar-data.json
│   ├── layout/             # Layout components
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   ├── Loader.jsx
│   │   ├── RightSidebar.jsx
│   │   └── Sidebar.jsx
│   ├── pages/              # Page components
│   │   ├── app/           # App pages (Chat, Calendar, Email)
│   │   ├── auth/          # Authentication pages
│   │   ├── crm/           # CRM pages (Leads, Contacts, Deals)
│   │   ├── crypto/        # Crypto pages (Wallet, Market)
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── error/         # Error pages (404, 500)
│   │   ├── page/          # Other pages (Gallery, Pricing, Profile)
│   │   ├── saas/          # SaaS pages (Subscriptions, Usage)
│   │   └── ui/            # UI component demos
│   ├── routes/            # React Router configuration
│   │   └── RoutesPath.jsx
│   ├── App.jsx            # Main App component
│   ├── index.css          # Global styles with Tailwind
│   └── main.jsx           # Entry point
├── .gitignore
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Requirements

- **Node.js** 18.0.0 or later
- **npm** 9.0.0 or later / **yarn** 1.22.0 or later
- Modern Web Browser (Chrome, Firefox, Edge, Safari)
- Code Editor (VS Code recommended)

### Development Knowledge

- React 19
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- HTML5 & CSS3

---

## 🧩 Technologies Used

### Core
- **React** 19.2.0
- **React DOM** 19.2.0
- **Vite** 7.1.7
- **Tailwind CSS** 4.1.13
- **React Router DOM** 7.9.1

### UI & Components
- **@headlessui/react** 2.2.8 - Unstyled UI components
- **React Icons** 5.5.0 - Icon library
- **Framer Motion** 12.23.19 - Animation library
- **GSAP** 3.13.0 - Professional animations

### Data Visualization
- **ApexCharts** 5.3.5
- **React ApexCharts** 1.7.0
- **Recharts** 3.2.1

### Features
- **@fullcalendar/react** 6.1.19 - Calendar component
- **@tanstack/react-table** 8.21.3 - Data tables
- **Leaflet** 1.9.4 - Interactive maps
- **React Leaflet** 5.0.0
- **@hello-pangea/dnd** 18.0.1 - Drag and drop
- **emoji-picker-react** 4.0.8 - Emoji picker
- **@fancyapps/ui** 6.0.34 - UI components
- **Swiper** 12.0.2 - Touch slider
- **React Slick** 0.31.0 - Carousel
- **simplebar-react** 3.3.2 - Custom scrollbar

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Start Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

---

## 🛠️ Available Features

### 📊 Dashboard
- **Logistics Dashboard** - Comprehensive logistics management overview with real-time metrics

### 📦 Logistics Management
- **Orders** - Complete order management system with tracking
- **Inventory** - Real-time stock and inventory tracking
- **Fleet** - Vehicle and fleet management system

### 📱 Applications
- **Chat** - Real-time messaging with emoji support
- **Calendar** - Event scheduling and management with FullCalendar
- **Email** - Inbox and email detail pages
- **File Manager** - File organization and management system

### 🎨 UI Components (50+)
- **Basic Components** - Accordion, Alerts, Avatars, Badges, Buttons
- **Layout Components** - Cards, Carousel, Dropdowns, Modals, Pagination
- **Interactive** - Popovers, Progress Bars, Spinners, Tabs
- **Forms** - Form Layouts, Form Validation, Form Wizard
- **Tables** - Basic Tables, Data Tables with sorting and filtering
- **Charts** - ApexCharts and Recharts integration
- **Icons** - Comprehensive icon library with React Icons
- **Theme** - Theme Colors customization

### 🔐 Authentication
- **Login** - Secure user login
- **Register** - User registration
- **Forgot Password** - Password recovery
- **Reset Password** - Password reset functionality
- **Two-Step Verification** - Enhanced security with 2FA

### 📄 Pages
- **Profile** - User profile management
- **Pricing** - Pricing plans display
- **Gallery** - Image gallery with lightbox
- **Starter** - Blank starter page
- **Error Pages** - 404 and 500 error pages

---


## 📧 Support

For support, customization, or any questions, please contact:

- **Email:** [mantrakshdevs@gmail.com](mailto:mantrakshdevs@gmail.com)
- **Website:** [https://mantrakshdevs.com](https://mantrakshdevs.com)
- **Documentation:** [https://fleetyu.mantrakshdevs.com/documentation](https://fleetyu.mantrakshdevs.com/documentation)

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Credits

- **React** - [https://react.dev](https://react.dev)
- **Vite** - [https://vitejs.dev](https://vitejs.dev)
- **Tailwind CSS** - [https://tailwindcss.com](https://tailwindcss.com)
- **Unsplash** - Images
- **Freepik** - Graphics
- **React Icons** - Icons

---

© 2026 Mantraksh Devs. All rights reserved.

**Crafted with ❤️ by Mantraksh Devs**
