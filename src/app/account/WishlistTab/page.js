"use client";
import React, { useState, useEffect } from "react";

export default function WishlistTab() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // setItems(JSON.parse(localStorage.getItem("user_wishlist") || "[]"));
    const handle = requestAnimationFrame(() => {
      setItems(JSON.parse(localStorage.getItem("user_wishlist") || "[]"));
      cancelAnimationFrame(handle);
    });
  }, []);

  return (
    <div>
      <h3 className="font-bold mb-4">Your Wishlist</h3>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border-b p-2 text-xs"
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}
