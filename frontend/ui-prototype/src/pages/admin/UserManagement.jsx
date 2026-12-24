import { useEffect, useRef, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Search,
  RefreshCw,
  ShieldCheck,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import { adminService } from "../../services/adminService";

function StatusDialog({ user, saving, onClose, onConfirm }) {
  const dialog = useRef(null);

  const isActive = user.status === "ACTIVE";

  useEffect(() => {
    const element = dialog.current;

    element.showModal();

    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="status-dialog-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!saving) onClose();
      }}
      className="fixed inset-0 m-auto w-[90vw] max-w-md rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6 text-[var(--workspace-text)] shadow-xl backdrop:bg-black/50"
    >
      <div className="flex items-center justify-between">
        <h2
          id="status-dialog-title"
          className="text-lg font-semibold"
        >
          {isActive ? "Disable account?" : "Activate account?"}
        </h2>

        <button
          onClick={onClose}
          disabled={saving}
          aria-label="Close dialog"
          className="rounded-lg p-2 hover:bg-[var(--workspace-hover)]"
        >
          <X size={19} />
        </button>
      </div>

      <div className="mt-5 rounded-xl bg-[var(--workspace-hover)] p-4">
        <p className="font-semibold">{user.name}</p>

        <p className="mt-1 break-all text-sm text-[var(--workspace-muted)]">
          {user.email}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--workspace-muted)]">
        {isActive
          ? "This user will no longer be able to sign in or access protected mock APIs. Their documents and conversations will remain stored."
          : "This user will be able to sign in and access their workspace again."}
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onClose}
          disabled={saving}
          className="rounded-lg border border-[var(--workspace-border)] px-4 py-2.5 text-sm hover:bg-[var(--workspace-hover)]"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          disabled={saving}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 ${
            isActive
              ? "bg-red-600 hover:bg-red-700"
              : "bg-emerald-600 hover:bg-emerald-700"
          }`}
        >
          {saving && (
            <Loader2 size={16} className="animate-spin" />
          )}

          {isActive ? "Disable account" : "Activate account"}
        </button>
      </div>
    </dialog>
  );
}

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  const [selectedUser, setSelectedUser] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    adminService
      .getUsers({
        signal: controller.signal,
      })
      .then((data) => {
        if (controller.signal.aborted) return;

        setUsers(data);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Unable to load user accounts."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [refresh]);

  const activeUsers = users.filter(
    (user) => user.role === "USER" && user.status === "ACTIVE"
  ).length;

  const disabledUsers = users.filter(
    (user) => user.role === "USER" && user.status !== "ACTIVE"
  ).length;

  const filteredUsers = users.filter((user) => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "ALL" ||
      user.status === statusFilter;

    const matchesRole =
      roleFilter === "ALL" ||
      user.role === roleFilter;

    return matchesSearch && matchesStatus && matchesRole;
  });

  function refreshUsers() {
    setLoading(true);
    setRefresh((value) => value + 1);
  }

  async function updateStatus() {
    if (!selectedUser || saving) return;

    const newStatus =
      selectedUser.status === "ACTIVE"
        ? "DISABLED"
        : "ACTIVE";

    setSaving(true);

    try {
      const response = await adminService.updateUserStatus(
        selectedUser.id,
        newStatus
      );

      setUsers((previous) =>
        previous.map((user) =>
          user.id === response.user.id
            ? response.user
            : user
        )
      );

      toast.success("Account status updated");
      setSelectedUser(null);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update account status."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-indigo-500" />
        Loading user accounts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-10 text-center">
        <AlertCircle className="mx-auto text-red-500" />

        <p className="mt-4">{error}</p>

        <button
          onClick={refreshUsers}
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const stats = [
    {
      label: "Total accounts",
      value: users.length,
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-500",
    },
    {
      label: "Active users",
      value: activeUsers,
      icon: UserCheck,
      color: "bg-emerald-500/10 text-emerald-500",
    },
    {
      label: "Disabled users",
      value: disabledUsers,
      icon: UserX,
      color: "bg-red-500/10 text-red-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            User Management
          </h1>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Manage registered accounts and access permissions.
          </p>
        </div>

        <button
          onClick={refreshUsers}
          className="flex items-center gap-2 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm hover:bg-[var(--workspace-hover)]"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Account statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5"
          >
            <div
              className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
            >
              <Icon size={22} />
            </div>

            <p className="text-sm text-[var(--workspace-muted)]">
              {label}
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {value}
            </h2>
          </div>
        ))}
      </div>

      {/* Account management */}
      <section className="overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">
        <div className="border-b border-[var(--workspace-border)] p-5">
          <h2 className="text-lg font-semibold">
            Registered accounts
          </h2>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Showing {filteredUsers.length} of {users.length} accounts
          </p>

          {/* Search and filters */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[var(--workspace-border)] px-4 py-3">
              <Search
                size={18}
                className="text-[var(--workspace-muted)]"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search name or email..."
                aria-label="Search user accounts"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) =>
                setRoleFilter(event.target.value)
              }
              aria-label="Filter by role"
              className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm"
            >
              <option value="ALL">All roles</option>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              aria-label="Filter by account status"
              className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm"
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="DISABLED">Disabled</option>
            </select>
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <Users
              size={40}
              className="mx-auto text-[var(--workspace-muted)]"
            />

            <h3 className="mt-4 font-semibold">
              No accounts found
            </h3>

            <p className="mt-2 text-sm text-[var(--workspace-muted)]">
              Try a different search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--workspace-hover)] text-[var(--workspace-muted)]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Name and email
                  </th>

                  <th scope="col" className="px-5 py-4 font-medium">
                    Role
                  </th>

                  <th scope="col" className="px-5 py-4 font-medium">
                    Status
                  </th>

                  <th scope="col" className="px-5 py-4 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--workspace-border)]">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[var(--workspace-hover)]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 font-medium text-indigo-500">
                          {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-medium">
                            {user.name}
                          </p>

                          <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                          user.role === "ADMIN"
                            ? "bg-indigo-500/10 text-indigo-500"
                            : "bg-[var(--workspace-hover)]"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          user.status === "ACTIVE"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {user.status === "ACTIVE"
                          ? "Active"
                          : "Disabled"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {user.role === "ADMIN" ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--workspace-muted)]">
                          <ShieldCheck size={15} />
                          Protected
                        </span>
                      ) : (
                        <button
                          onClick={() => setSelectedUser(user)}
                          className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                            user.status === "ACTIVE"
                              ? "border-red-500/20 text-red-500 hover:bg-red-500/10"
                              : "border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10"
                          }`}
                        >
                          {user.status === "ACTIVE"
                            ? "Disable"
                            : "Activate"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedUser && (
        <StatusDialog
          user={selectedUser}
          saving={saving}
          onClose={() => setSelectedUser(null)}
          onConfirm={updateStatus}
        />
      )}
    </div>
  );
}