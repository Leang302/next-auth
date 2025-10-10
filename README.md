# EduManage Pro - School Management System

A modern, responsive, and animated web interface for a School Management System built with React, Next.js, Tailwind CSS, shadcn/ui, and Framer Motion.

## 🎓 Features

### Landing Page (Public)

- **Hero Section**: School branding with animated gradient background
- **Programs Section**: Interactive cards showcasing school highlights
- **Footer**: Contact information and social links
- **Animations**: Fade-up and slide animations using Framer Motion

### Portal Page (Login)

- **Authentication Form**: Email/password login with validation
- **Remember Me**: Option to persist login session
- **Loading States**: Spinner animations during authentication
- **Error Handling**: User-friendly error messages with shake animations
- **API Integration**: Connects to `http://localhost:8081/api/v1/auths/login`

### Dashboard (Protected)

- **Header**: School logo, welcome message, and logout functionality
- **Module Cards**: Access to Students, Teachers, Attendance, Reports, etc.
- **Quick Stats**: Overview of key metrics
- **Hover Animations**: Interactive card effects
- **Protected Routes**: Authentication-required access

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Authentication**: Custom JWT token management
- **Fonts**: Inter & Poppins

## 🎨 Design System

- **Primary Color**: #0A59B8 (School Blue)
- **Typography**: Inter (body) & Poppins (headings)
- **Layout**: Responsive grid and flex layouts
- **Shadows**: Smooth shadow effects with hover states
- **Border Radius**: Rounded corners (rounded-2xl)
- **Transitions**: Smooth 300ms ease-in-out transitions

## 🔧 Installation & Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Landing Page: `http://localhost:3000`
   - Portal: `http://localhost:3000/portal`
   - Dashboard: `http://localhost:3000/dashboard` (requires authentication)

## 🔐 Authentication Flow

1. **Login**: Users authenticate via the portal page
2. **Token Storage**: JWT tokens stored in localStorage/sessionStorage
3. **Protected Routes**: Dashboard requires valid authentication
4. **Logout**: Clears tokens and redirects to portal

## 📱 Responsive Design

- **Mobile First**: Optimized for all screen sizes
- **Breakpoints**: sm, md, lg responsive utilities
- **Touch Friendly**: Appropriate touch targets and interactions
- **Performance**: Optimized animations and loading states

## 🎭 Animations

- **Page Transitions**: Smooth fade and slide effects
- **Hover Effects**: Scale and shadow animations
- **Loading States**: Spinner and pulse animations
- **Form Interactions**: Focus and validation animations
- **Stagger Effects**: Sequential animation timing

## 🛠️ API Integration

The application integrates with a backend API:

```typescript
// Login Endpoint
POST http://localhost:8081/api/v1/auths/login

// Request Body
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "success": true,
  "message": "User Login successfully.",
  "status": "OK",
  "payload": {
    "token": "<JWT_ACCESS_TOKEN>",
    "refreshToken": "<JWT_REFRESH_TOKEN>",
    "tokenType": "Bearer",
    "expiresIn": 300
  }
}
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── portal/
│   │   └── page.tsx          # Login page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── ProtectedRoute.tsx    # Route protection wrapper
├── hooks/
│   └── useAuth.ts           # Authentication hook
├── services/
│   └── api.ts              # API utilities
└── middleware.ts           # Route middleware
```

## 🎯 Key Features Implemented

✅ **Landing Page** with hero section and programs showcase  
✅ **Portal Page** with authentication form and API integration  
✅ **Dashboard** with module cards and quick stats  
✅ **Protected Routes** with authentication checks  
✅ **Framer Motion** animations throughout  
✅ **Responsive Design** for all screen sizes  
✅ **Modern UI** with shadcn/ui components  
✅ **JWT Authentication** with token management  
✅ **Error Handling** with user-friendly messages  
✅ **Loading States** with smooth animations

## 🚀 Future Enhancements

- [ ] Dark/Light mode toggle
- [ ] Typewriter animation for taglines
- [ ] Parallax hero image effects
- [ ] Advanced dashboard analytics
- [ ] Real-time notifications
- [ ] Multi-language support
- [ ] Advanced user management
- [ ] Mobile app integration

---

Built with ❤️ for educational excellence
