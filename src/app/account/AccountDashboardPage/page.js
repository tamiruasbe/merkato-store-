"use client";
import React, { useState } from "react";
import OrderTracking from "@/components/OrderTracking";
import ProfileManager from "@/components/ProfileManager";
import WishlistTab from "@/components/WishlistTab";
import ReviewTab from "@/components/ReviewTab";

export default function AccountDashboardPage() {
  const [activeTab, setActiveTab] = useState("orders");

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {["orders", "profile", "wishlist", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-3 rounded ${activeTab === tab ? "bg-black text-white" : "bg-gray-100"}`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className="lg:col-span-3 border p-6 rounded-2xl">
          {activeTab === "orders" && <OrderTracking />}
          {activeTab === "profile" && <ProfileManager />}
          {activeTab === "wishlist" && <WishlistTab />}
          {activeTab === "reviews" && <ReviewTab />}
        </main>
      </div>
    </div>
  );
}
