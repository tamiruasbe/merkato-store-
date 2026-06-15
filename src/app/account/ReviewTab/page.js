"use client";
import React, { useState } from "react";

export default function ReviewTab() {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Review submitted!");
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="font-bold mb-4">Submit Review</h3>
      <textarea
        className="w-full border p-2 text-xs"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button className="bg-blue-600 text-white p-2 text-xs mt-2">
        Submit
      </button>
    </form>
  );
}
