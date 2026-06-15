"use client";
import React from "react";
import Link from "next/link";

export default function AdminReports() {
  // ይህንን መረጃ ወደፊት ከ Database ወይም API ጋር ያገናኙታል
  const stats = [
    { title: "Total Revenue", value: "$142,450", change: "+14.2% MoM" },
    { title: "Total Orders", value: "842", change: "+5.3% Daily" },
    { title: "Active Customers", value: "2,450", change: "Live" },
    { title: "Conversion Rate", value: "3.4%", change: "SLA Optimal" },
  ];

  const topProducts = [
    { name: "AcousticMax Pro ANC Headphones", sales: 124 },
    { name: "Organic Arabica Coffee", sales: 89 },
    { name: "Classic Casual Denim Jacket", sales: 56 },
  ];

  return (
    <div className="max-w-5xl mx-auto p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-2xl font-black text-slate-900 font-mono uppercase">
          Performance Analytics
        </h1>
        <Link
          href="/admin"
          className="text-xs font-bold text-emerald-600 hover:underline font-mono"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* የቁጥር ማጠቃለያ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((s, index) => (
          <div
            key={index}
            className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm"
          >
            <p className="text-[10px] text-gray-400 font-bold uppercase">
              {s.title}
            </p>
            <p className="text-2xl font-black text-slate-900 mt-1">{s.value}</p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded mt-2 inline-block">
              {s.change}
            </span>
          </div>
        ))}
      </div>

      {/* ምርጥ ምርቶች ዝርዝር */}
      <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm">
        <h3 className="text-sm font-black uppercase text-slate-800 font-mono mb-4">
          Best-Selling Products
        </h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-400 font-bold uppercase">
              <th className="pb-3">Product Name</th>
              <th className="pb-3 text-right">Units Sold</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {topProducts.map((p, index) => (
              <tr key={index}>
                <td className="py-3 font-semibold text-slate-700">{p.name}</td>
                <td className="py-3 text-right font-black text-slate-900">
                  {p.sales}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
