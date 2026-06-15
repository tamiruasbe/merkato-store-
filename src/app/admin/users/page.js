"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function UserManagement() {
  // የተጠቃሚዎች መረጃ (በኋላ ላይ ይህንን ከ Database ጋር ያገናኙታል)
  const [users, setUsers] = useState([
    { id: 1, name: "Solomon T.", role: "Admin", status: "Active" },
    { id: 2, name: "Abebe K.", role: "Customer", status: "Active" },
    { id: 3, name: "Yisak M.", role: "Customer", status: "Disabled" },
  ]);

  // የተጠቃሚን ሁኔታ (Status) መቀየሪያ ፋንክሽን
  const toggleUserStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Disabled" : "Active",
            }
          : user,
      ),
    );
  };

  return (
    <div className="max-w-5xl mx-auto p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-2xl font-black text-slate-900 font-mono uppercase">
          User Management
        </h1>
        <Link
          href="/admin"
          className="text-xs font-bold text-emerald-600 hover:underline font-mono"
        >
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-400 font-bold uppercase">
              <th className="p-4">User Name</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">{user.name}</td>
                <td className="p-4 font-semibold text-slate-500 uppercase">
                  {user.role}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full font-bold text-[10px] ${user.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => toggleUserStatus(user.id)}
                    className="text-blue-600 hover:text-blue-800 font-bold transition"
                  >
                    {user.status === "Active" ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
