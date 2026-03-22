"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Shield, ShieldOff, ChevronDown } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";
import type { Profile } from "@/types";

export default function AdminUsersTable({ initialUsers }: { initialUsers: Profile[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function toggleDisabled(userId: string, currentState: boolean) {
    setLoadingId(userId);

    const res = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_disabled: !currentState }),
    });

    if (res.ok) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_disabled: !currentState } : u))
      );
      toast.success(currentState ? "Account re-enabled" : "Account disabled");
    } else {
      toast.error("Failed to update user");
    }

    setLoadingId(null);
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-100 bg-surface-50">
              {["User", "Plan", "Projects", "Status", "Joined", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-surface-50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <div className="font-medium text-surface-900">
                      {user.full_name || "—"}
                    </div>
                    <div className="text-xs text-surface-400">{user.email}</div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "inline-flex px-2 py-0.5 rounded-full text-xs font-medium",
                    user.plan === "pro"
                      ? "bg-brand-100 text-brand-700"
                      : "bg-surface-100 text-surface-600"
                  )}>
                    {user.plan}
                  </span>
                </td>
                <td className="px-4 py-3 text-surface-600">
                  {user.projects_count ?? 0}
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                    user.is_disabled
                      ? "bg-red-100 text-red-700"
                      : "bg-emerald-100 text-emerald-700"
                  )}>
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      user.is_disabled ? "bg-red-500" : "bg-emerald-500"
                    )} />
                    {user.is_disabled ? "Disabled" : "Active"}
                  </span>
                </td>
                <td className="px-4 py-3 text-surface-400 text-xs">
                  {formatDate(user.created_at)}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleDisabled(user.id, user.is_disabled)}
                    disabled={loadingId === user.id || user.is_admin}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                      user.is_disabled
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-red-50 text-red-700 hover:bg-red-100",
                      "disabled:opacity-40 disabled:cursor-not-allowed"
                    )}
                    title={user.is_admin ? "Cannot disable admin accounts" : ""}
                  >
                    {user.is_disabled ? (
                      <><Shield className="w-3 h-3" /> Enable</>
                    ) : (
                      <><ShieldOff className="w-3 h-3" /> Disable</>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="text-center py-12 text-surface-400">No users found</div>
        )}
      </div>
    </div>
  );
}
