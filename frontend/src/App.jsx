import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Pages – public
import Home from './pages/Home'
import Trips from './pages/Trips'
import TripDetail from './pages/TripDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import About from './pages/About'

// Pages – auth-required
import MyBookings from './pages/MyBookings'
import Favorites from './pages/Favorites'
import Profile from './pages/Profile'

import ScrollToTop from './components/ScrollToTop'

// Admin pages
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTrips from './pages/admin/AdminTrips'
import AdminBookings from './pages/admin/AdminBookings'
import AdminUsers from './pages/admin/AdminUsers'
import AdminContacts from './pages/admin/AdminContacts'

function Spinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <Spinner />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth()
  if (isLoading) return <Spinner />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/" replace />
  return children
}

function GuestRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <Spinner />
  if (isAuthenticated) return <Navigate to="/" replace />
  return children
}

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

const toastOptions = {
  style: {
    background: '#0A1628',
    color: '#FFFBF5',
    borderRadius: '12px',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: '14px',
    padding: '12px 16px',
  },
  success: {
    iconTheme: { primary: '#F59E0B', secondary: '#0A1628' },
    duration: 3000,
  },
  error: {
    iconTheme: { primary: '#EF4444', secondary: '#0A1628' },
    duration: 4000,
  },
}

export default function App() {

   
  return (
    <AuthProvider>
      <AppProvider>
        <Toaster position="top-right" toastOptions={toastOptions} />
        <ScrollToTop />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/trips" element={<PublicLayout><Trips /></PublicLayout>} />
          <Route path="/trips/:slug" element={<PublicLayout><TripDetail /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />

          {/* Guest-only (redirect if already logged in) */}
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* Auth-required routes */}
          <Route path="/my-bookings" element={
            <ProtectedRoute><PublicLayout><MyBookings /></PublicLayout></ProtectedRoute>
          } />
          <Route path="/favorites" element={
            <ProtectedRoute><PublicLayout><Favorites /></PublicLayout></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><PublicLayout><Profile /></PublicLayout></ProtectedRoute>
          } />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="trips" element={<AdminTrips />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="contacts" element={<AdminContacts />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
        </Routes>
      </AppProvider>
    </AuthProvider>
  )
}