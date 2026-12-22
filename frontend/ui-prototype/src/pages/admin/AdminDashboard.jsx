
import { useNavigate } from "react-router-dom";
import { Users, FileText, MessageSquare, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Session cleared");
    } finally {
      navigate("/login", { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-[#080e1c] text-white">

      <header className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-indigo-400">
          IntelliStudy Admin
        </h1>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 hover:bg-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-7xl p-8">
        <h2 className="text-3xl font-bold">
          Welcome, {user?.name}
        </h2>

        <p className="mt-2 text-slate-400">
          Manage users and monitor platform activities.
        </p>

        <p className="mt-4 text-sm text-emerald-400">
          Account role: {user?.role}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <Users size={28} className="mb-4 text-indigo-400" />
            <p className="text-slate-400">Total Users</p>
            <h3 className="mt-2 text-3xl font-bold">--</h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <FileText size={28} className="mb-4 text-blue-400" />
            <p className="text-slate-400">Total Documents</p>
            <h3 className="mt-2 text-3xl font-bold">--</h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <MessageSquare size={28} className="mb-4 text-emerald-400" />
            <p className="text-slate-400">Total Conversations</p>
            <h3 className="mt-2 text-3xl font-bold">--</h3>
          </div>

        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">
          <Users size={45} className="mx-auto text-slate-500" />

          <h3 className="mt-4 text-xl font-semibold">
            Administration Workspace
          </h3>

          <p className="mt-2 text-slate-400">
            User management and platform analytics are coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}
