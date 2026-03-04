import React, { useState } from 'react';
import { addProduct, deleteProduct } from "../../data/store";



    

const Admin = ({ api_url, product }) => {


  const [productBrand, setProductBrand] = useState('');
  const [productModel, setProductModel] = useState('');
  const [productReleaseDate, setProductReleaseDate] = useState('');
  const [responseConfirmation, setResponseConfirmation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const HandleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      if (!productBrand || !productModel || !productReleaseDate) {
        throw new Error("Please fill all fields");
      }

      const image = product === "Footwear" ? "/mock/images/shoe-1.svg" : "/mock/images/mobile-1.svg";
      const newProduct = addProduct({
        brand: productBrand,
        model: productModel,
        release_date: Number(productReleaseDate),
        category: product,
        image,
        description: "New product added by admin.",
        features: ["New", "Featured", "Limited"],
        price: 199,
        rating: 4.5,
        reviews: 0,
      });

      setResponseConfirmation(newProduct);
      alert('Product Added Successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const HandleDelete = async () => {
    setLoading(true);
    setError(null);

    try {
      const removed = deleteProduct({
        brand: productBrand,
        model: productModel,
        release_date: productReleaseDate,
      });

      if (!removed) {
        throw new Error("Product not found");
      }

      alert('Product Deleted Successfully!');
    } catch (error) {
      setError(error.message || 'An error occurred while deleting the product.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="w-full max-w-2xl mx-auto">
      {product ? (
        <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-lg border-2 border-slate-200 p-3 sm:p-4 space-y-2 w-full">
          <div className="text-center mb-1">
            <div className="inline-block bg-gradient-to-r from-slate-800 to-slate-900 text-white px-3 sm:px-4 py-1 rounded-full text-[10px] sm:text-xs font-semibold shadow-md">
              ✏️ {product} Management
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <label htmlFor={`${product}_brand`} className="block text-[10px] sm:text-xs font-medium text-slate-700 mb-0.5">🏷️ Brand</label>
              <input
                id={`${product}_brand`}
                value={productBrand}
                type="text"
                placeholder="Brand name"
                onChange={(e) => setProductBrand(e.target.value)}
                className="w-full border-2 border-slate-300 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all hover:border-slate-400"
              />
            </div>

            <div>
              <label htmlFor={`${product}_model`} className="block text-[10px] sm:text-xs font-medium text-slate-700 mb-0.5">📱 Model</label>
              <input
                id={`${product}_model`}
                value={productModel}
                type="text"
                placeholder="Model name"
                onChange={(e) => setProductModel(e.target.value)}
                className="w-full border-2 border-slate-300 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all hover:border-slate-400"
              />
            </div>

            <div>
              <label htmlFor={`${product}_release_date`} className="block text-[10px] sm:text-xs font-medium text-slate-700 mb-0.5">📅 Year</label>
              <input
                id={`${product}_release_date`}
                value={productReleaseDate}
                type="text"
                placeholder="2024"
                onChange={(e) => setProductReleaseDate(e.target.value)}
                className="w-full border-2 border-slate-300 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all hover:border-slate-400"
              />
            </div>

            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-slate-700 mb-0.5">🖼️ Image</label>
              <input
                type="file"
                accept="image/*"
                className="w-full border-2 border-dashed border-slate-300 rounded-lg px-2 py-1.5 text-[10px] sm:text-xs file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] sm:file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer hover:border-slate-400 transition-all"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 text-[10px] sm:text-xs font-semibold hover:from-green-700 hover:to-emerald-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
              onClick={HandleSubmit}
              disabled={loading}
            >
              {loading ? '⏳' : '✅ Add'}
            </button>

            <button
              className="flex-1 bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 text-[10px] sm:text-xs font-semibold hover:from-red-700 hover:to-rose-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
              onClick={HandleDelete}
              disabled={loading}
            >
              {loading ? '⏳' : '🗑️ Delete'}
            </button>
          </div>

          {/* Status Messages */}
          {responseConfirmation && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-2 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium text-center">
              ✅ Success!
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-2 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium text-center">
              ❌ {error}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl border-2 border-dashed border-slate-300 p-4 sm:p-6 text-center w-full">
          <div className="text-3xl sm:text-4xl mb-2">📦</div>
          <p className="text-slate-600 font-medium text-xs sm:text-sm">Select a category</p>
          <p className="text-slate-500 text-[10px] sm:text-xs mt-1">Choose from dropdown above</p>
        </div>
      )}
    </div>
  );
};

export default Admin;
