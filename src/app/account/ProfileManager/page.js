"use client";
import React, { useState, useEffect } from "react";

export default function ProfileManager() {
  const [addresses, setAddresses] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setAddresses(JSON.parse(localStorage.getItem("user_addresses") || "[]"));
      cancelAnimationFrame(handle);
    });
    // setAddresses(JSON.parse(localStorage.getItem("user_addresses") || "[]"));
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const newAddr = [...addresses, input];
    setAddresses(newAddr);
    localStorage.setItem("user_addresses", JSON.stringify(newAddr));
    setInput("");
  };

  return (
    <div>
      <h3 className="font-bold mb-4">Manage Addresses</h3>
      {addresses.map((a, i) => (
        <p key={i} className="text-xs bg-gray-50 p-2 mb-1">
          {a}
        </p>
      ))}
      <form onSubmit={handleSave} className="flex gap-2 mt-2">
        <input
          className="border p-1 w-full text-xs"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white px-2 text-xs"
        >
          Add
        </button>
      </form>
    </div>
  );
}
