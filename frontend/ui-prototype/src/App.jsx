import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Loader2 } from "lucide-react";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import AdminLayout from "./layouts/AdminLayout";

// Public pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Features from "./pages/public/Features";

// Authentication pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// User dashboard
import Dashboard from "./pages/user/Dashboard";

// Route protection
import ProtectedRoute from "./routes/ProtectedRoute";

// Lazy-loaded user pages
const Documents = lazy(() => import("./pages/user/Documents"));
const Chat = lazy(() => import("./pages/user/Chat"));
const ChatHistory = lazy(() => import("./pages/user/ChatHistory"));
const Analytics = lazy(() => import("./pages/user/Analytics"));

// Lazy-loaded admin pages
const AdminDashboard = lazy(
  () => import("./pages/admin/AdminDashboard")
);

const UserManagement = lazy(
  () => import("./pages/admin/UserManagement")
);

// Development API testing
const ApiTesting = lazy(() => import("./pages/dev/ApiTesting"));

function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-[50vh] items-center justify-center gap-3"
    >
      <Loader2
        size={22}
        className="animate-spin text-indigo-500"
      />

      <span className="text-sm">
        Loading page...
      </span>
    </div>
  );
}

function LazyPage({ children }) {
  return (
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Development API testing */}
        {import.meta.env.DEV && (
          <Route
            path="/api-testing"
            element={
              <LazyPage>
                <ApiTesting />
              </LazyPage>
            }
          />
        )}

        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
        </Route>

        {/* Authentication routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* User routes */}
        <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
          <Route path="/dashboard" element={<DashboardLayout />}>

            <Route index element={<Dashboard />} />

            <Route
              path="documents"
              element={
                <LazyPage>
                  <Documents />
                </LazyPage>
              }
            />

            <Route
              path="chat"
              element={
                <LazyPage>
                  <Chat />
                </LazyPage>
              }
            />

            <Route
              path="history"
              element={
                <LazyPage>
                  <ChatHistory />
                </LazyPage>
              }
            />

            <Route
              path="analytics"
              element={
                <LazyPage>
                  <Analytics />
                </LazyPage>
              }
            />

          </Route>
        </Route>

        {/* Admin routes */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<AdminLayout />}>

            <Route
              index
              element={<Navigate to="dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={
                <LazyPage>
                  <AdminDashboard />
                </LazyPage>
              }
            />

            <Route
              path="users"
              element={
                <LazyPage>
                  <UserManagement />
                </LazyPage>
              }
            />

          </Route>
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}