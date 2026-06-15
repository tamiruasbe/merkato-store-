"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAppEngine } from "@/context/AppContext";

export default function AdminProductsDesk() {
  const { products, setProducts, activeRegion } = useAppEngine();
  const [mounted, setMounted] = useState(false);

  // 🧭 የትኛው ምርት እየታረመ እንደሆነ መከታተያ (Edit ID Tracker)
  const [editingId, setEditingId] = useState(null);

  // 🗂️ የካቴጎሪዎች መቆጣጠሪያ ዝርዝር
  const [categories, setCategories] = useState([
    "Electronics",
    "Fashion & clothing",
    "Groceries",
    "Beauty products",
    "Household items",
    "Accessories",
  ]);
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  // 📝 ፎርም ላይ ያሉ የመጻፊያ ሳጥኖች ስቴቶች
  const [formName, setFormName] = useState("");
  const [formSku, setFormSku] = useState("");
  const [formBrand, setFormBrand] = useState("");
  const [formCategory, setFormCategory] = useState("Electronics");
  const [formPrice, setFormPrice] = useState("");
  const [formStock, setFormStock] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);

  // 💎 የ-Featured እና Special Offers መቆጣጠሪያ ስቴቶች
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formDiscountPrice, setFormDiscountPrice] = useState("");

  useEffect(() => {
    // setMounted(true);
    const handle = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  // 📷 ከማንኛውም ማህደር ምስል ሲመረጥ ወደ ጽኑ የድረ-ገጽ ዳታ (Base64) የሚቀይርበት መስመር
  const handleImageFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImages([reader.result]);
      };
      reader.readAsDataURL(file);
    }
  };

  // 📂 አዲስ ካቴጎሪ መፍጠሪያ ሎጂክ
  const handleAddNewCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    const cleanCat = newCategoryName.trim();
    if (!categories.includes(cleanCat)) {
      setCategories([...categories, cleanCat]);
      setFormCategory(cleanCat);
    }
    setNewCategoryName("");
    setShowCatModal(false);
  };

  // 🛠️ ዋናው የSAVE ቁልፍ (ሁቱንም Add እና Edit በአንድ ላይ ይሠራል)
  const handleCommitFormSubmit = (e) => {
    e.preventDefault();
    if (!formName || !formPrice) {
      alert("Please fill in Name and Price Valuation.");
      return;
    }

    const currentProducts = products || [];
    const stockNum = parseInt(formStock) || 0;
    const priceNum = parseFloat(formPrice) || 0;
    const discountNum = formDiscountPrice
      ? parseFloat(formDiscountPrice)
      : null;
    const finalImages = uploadedImages.length > 0 ? uploadedImages : ["📦"];

    if (editingId) {
      setProducts(
        currentProducts.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: formName,
                sku: formSku.toUpperCase().trim() || p.sku,
                brand: formBrand || p.brand,
                category: formCategory,
                price: priceNum,
                discountPrice: discountNum,
                stockQuantity: stockNum,
                images: finalImages,
                isFeatured: formIsFeatured,
                status:
                  stockNum === 0
                    ? "Out of Stock"
                    : stockNum <= 5
                      ? "Low Stock"
                      : "In Stock",
              }
            : p,
        ),
      );
      setEditingId(null);
      alert("✓ Product updated successfully.");
    } else {
      const freshItem = {
        id: `p-${Date.now()}`,
        name: formName,
        sku: formSku.toUpperCase().trim() || "MK-GEN-000",
        brand: formBrand || "Generic",
        category: formCategory,
        price: priceNum,
        discountPrice: discountNum,
        images: finalImages,
        stockQuantity: stockNum,
        rating: 4.5,
        reviews: 12,
        isFeatured: formIsFeatured,
        status:
          stockNum === 0
            ? "Out of Stock"
            : stockNum <= 5
              ? "Low Stock"
              : "In Stock",
      };
      setProducts([...currentProducts, freshItem]);
      alert("✓ New product document added cleanly.");
    }

    setFormName("");
    setFormSku("");
    setFormBrand("");
    setFormPrice("");
    setFormStock("");
    setFormDiscountPrice("");
    setFormIsFeatured(false);
    setUploadedImages([]);
  };

  const initializeProductEditMode = (product) => {
    setEditingId(product.id);
    setFormName(product.name || "");
    setFormSku(product.sku || "");
    setFormBrand(product.brand || "");
    setFormCategory(product.category || "Electronics");
    setFormPrice(product.price ? product.price.toString() : "");
    setFormStock(
      product.stockQuantity ? product.stockQuantity.toString() : "0",
    );
    setFormDiscountPrice(
      product.discountPrice ? product.discountPrice.toString() : "",
    );
    setFormIsFeatured(product.isFeatured || false);
    setUploadedImages(product.images || []);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormName("");
    setFormSku("");
    setFormBrand("");
    setFormPrice("");
    setFormStock("");
    setFormDiscountPrice("");
    setFormIsFeatured(false);
    setUploadedImages([]);
  };

  const handleDestroyProduct = (id) => {
    if (confirm("Permanently delete this item?")) {
      const currentProducts = products || [];
      setProducts(currentProducts.filter((p) => p.id !== id));
      if (editingId === id) handleCancelEdit();
    }
  };

  if (!mounted) return null;
  const displaySymbol = activeRegion?.symbol || "Br";
  const mainFormImage =
    uploadedImages && uploadedImages.length > 0 ? uploadedImages[0] : "📦";
  const isFormImageReal =
    typeof mainFormImage === "string" &&
    (mainFormImage.startsWith("data:image") ||
      mainFormImage.startsWith("blob:") ||
      mainFormImage.startsWith("http"));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-slate-800 relative">
      {showCatModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-gray-100 shadow-2xl space-y-4 text-left">
            <h3 className="text-xs font-black uppercase tracking-wider font-mono text-slate-900 border-b pb-2">
              📂 Create Category
            </h3>
            <form onSubmit={handleAddNewCategory} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="w-full bg-gray-50 border p-3 rounded-xl text-xs font-bold focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2 text-xs font-mono font-black uppercase">
                <button
                  type="button"
                  onClick={() => setShowCatModal(false)}
                  className="bg-gray-100 p-2.5 rounded-xl text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 text-white p-2.5 rounded-xl shadow-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200 pb-4 mb-8 gap-4">
        <div className="text-left">
          <h1 className="text-xl font-black tracking-tight text-slate-900 font-mono uppercase">
            Inventory Controls Desk
          </h1>
        </div>
        <Link
          href="/admin"
          className="text-xs font-bold text-emerald-600 hover:underline font-mono bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-sm"
        >
          ← Operational Hub
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-black uppercase text-slate-800 font-mono tracking-wider border-b pb-2 text-left">
            {editingId ? "MODIFY" : "APPEND RECORD"}
          </h3>

          <form
            onSubmit={handleCommitFormSubmit}
            className="space-y-4 text-xs font-medium text-left"
          >
            <div>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Name"
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none text-slate-800 font-bold"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={formSku}
                onChange={(e) => setFormSku(e.target.value)}
                placeholder="SKU"
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none font-mono font-bold"
              />
              <input
                type="text"
                value={formBrand}
                onChange={(e) => setFormBrand(e.target.value)}
                placeholder="Brand"
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none font-bold"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">
                  Category
                </span>
                <button
                  type="button"
                  onClick={() => setShowCatModal(true)}
                  className="text-[10px] font-mono font-black text-emerald-600 hover:underline uppercase"
                >
                  + New
                </button>
              </div>
              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none font-bold text-slate-700 cursor-pointer"
              >
                {categories.map((cat, i) => (
                  <option key={i} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase">
                Upload Product Image
              </span>
              <div className="mt-2 p-4 border border-dashed rounded-xl flex flex-col items-center justify-center">
                {isFormImageReal ? (
                  <img src={mainFormImage} className="w-16 h-16 object-cover" />
                ) : (
                  <span className="text-2xl">{mainFormImage}</span>
                )}
                <input
                  type="file"
                  onChange={handleImageFileChange}
                  className="mt-2 text-[10px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
                placeholder="Price"
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none font-mono font-black"
                required
              />
              <input
                type="number"
                value={formStock}
                onChange={(e) => setFormStock(e.target.value)}
                placeholder="Stock"
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none font-mono font-black"
              />
            </div>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formIsFeatured}
                onChange={(e) => setFormIsFeatured(e.target.checked)}
              />
              <span className="font-bold">⭐ Mark Featured</span>
            </label>

            <input
              type="number"
              value={formDiscountPrice}
              onChange={(e) => setFormDiscountPrice(e.target.value)}
              placeholder="Discount Price (Optional)"
              className="w-full bg-white border border-gray-200 p-2.5 rounded-xl focus:outline-none font-mono font-bold"
            />

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white p-3 rounded-xl font-black uppercase"
            >
              {editingId ? "SAVE MODIFICATIONS" : "SAVE"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="w-full bg-gray-100 p-2 rounded-xl text-xs font-bold"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </aside>

        <section className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b uppercase text-gray-400">
                <th className="p-3">PRODUCT</th>
                <th className="p-3">CATEGORY</th>
                <th className="p-3">PRICE</th>
                <th className="p-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products && products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id}>
                    <td className="p-3 font-bold flex items-center gap-2">
                      {product.images?.[0]?.startsWith("http") ||
                      product.images?.[0]?.startsWith("data:image") ? (
                        <img
                          src={product.images[0]}
                          className="w-8 h-8 rounded"
                        />
                      ) : (
                        <span className="text-lg">{product.images?.[0]}</span>
                      )}
                      {product.name}
                    </td>
                    <td className="p-3">{product.category}</td>
                    <td className="p-3 font-mono">
                      {displaySymbol}
                      {(product.discountPrice || product.price || 0).toFixed(2)}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => initializeProductEditMode(product)}
                        className="text-blue-500 mr-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDestroyProduct(product.id)}
                        className="text-red-500"
                      >
                        Destroy
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-400">
                    No active products.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
