"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function AdminPromos() {
  const [coupons, setCoupons] = useState([
    { id: 1, code: "MERKATO20", discount: 20, status: "Active" },
    { id: 2, code: "WELCOME10", discount: 10, status: "Active" },
  ]);

  const [formCode, setFormCode] = useState("");
  const [formDiscount, setFormDiscount] = useState("");

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!formCode || !formDiscount) return;

    const newCoupon = {
      id: Date.now(),
      code: formCode.toUpperCase(),
      discount: parseInt(formDiscount),
      status: "Active",
    };

    setCoupons([...coupons, newCoupon]);
    setFormCode("");
    setFormDiscount("");
  };

  return (
    <div className="max-w-5xl mx-auto p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-2xl font-black text-slate-900 font-mono uppercase">
          Promotions Engine
        </h1>
        <Link
          href="/admin"
          className="text-xs font-bold text-emerald-600 hover:underline font-mono"
        >
          ← Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ኩፖን መፍጠሪያ ፎርም */}
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm h-fit">
          <h3 className="font-bold mb-4 text-sm uppercase">
            Create New Coupon
          </h3>
          <form onSubmit={handleAddCoupon} className="space-y-4">
            <input
              className="w-full p-3 border rounded-xl text-xs font-bold"
              placeholder="Coupon Code (e.g. SUMMER50)"
              value={formCode}
              onChange={(e) => setFormCode(e.target.value)}
            />
            <input
              type="number"
              className="w-full p-3 border rounded-xl text-xs font-bold"
              placeholder="Discount %"
              value={formDiscount}
              onChange={(e) => setFormDiscount(e.target.value)}
            />
            <button
              type="submit"
              className="w-full bg-slate-900 text-white p-3 rounded-xl font-bold text-xs uppercase"
            >
              Generate Campaign
            </button>
          </form>
        </div>

        {/* የኩፖኖች ዝርዝር */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="bg-white p-5 border border-slate-100 rounded-2xl shadow-sm flex justify-between items-center"
            >
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">
                  Campaign Code
                </p>
                <p className="font-black text-lg text-slate-800">{c.code}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-emerald-600">
                  {c.discount}%
                </p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">
                  Discount
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
