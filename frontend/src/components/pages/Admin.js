import React, { useState, useEffect } from "react";
import AdminForm from "../individualcomp/Admin";
import { API_BASE_URL } from "../../config/api";
// import Navbar from "../../Navbar";
// import RouteBar from "../individualcomp/RouteBar";
// import Footer from "../../Footer";

const Admin = () => {
  const [category, setCategory] = useState("");
  const [apiroute, setApiroute] = useState("");
  const optionsArray = [{ product: "Mobiles" }, { product: "Footwear" }];

  function selectCategory(e) {
    setCategory(e.target.value);
  }

  useEffect(() => {
    // console.log("Updated Category ==> ", category);
    // console.log("API route => ",category.toLowerCase())
    setApiroute(category.toLowerCase());
  }, [category]);

  return (
    <div className="h-screen w-screen bg-slate-50 flex items-center justify-center px-2 sm:px-3 md:px-4 overflow-hidden fade-in">
      <button
        className="fixed right-2 top-2 sm:right-3 sm:top-3 md:right-4 md:top-4 border border-slate-300 bg-white/80 backdrop-blur px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition z-10 text-[10px] sm:text-xs whitespace-nowrap"
        onClick={() => (window.location.href = "/")}
      >
        Back
      </button>
      <div className="w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl bg-white rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 p-2.5 sm:p-3 md:p-4 max-h-[96vh] flex flex-col">
        <div className="rounded-lg sm:rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 text-white p-2 sm:p-3 md:p-4 mb-1.5 sm:mb-2 md:mb-3 relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative">
            <h1 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold tracking-tight line-clamp-1">Admin Console</h1>
            <p className="text-slate-200 mt-0.5 text-[8px] sm:text-[9px] md:text-xs line-clamp-1">Manage your product catalog</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2 md:mb-3 flex-shrink-0">
          {[
            { name: "Inventory", icon: "📦", color: "from-slate-700 to-slate-800" },
            { name: "Pricing", icon: "💰", color: "from-slate-600 to-slate-700" },
            { name: "Visibility", icon: "👁️", color: "from-slate-800 to-slate-900" }
          ].map((item) => (
            <div key={item.name} className={`bg-gradient-to-br ${item.color} text-white rounded-md sm:rounded-lg p-1 sm:p-1.5 md:p-2 text-center hover-lift shadow-sm transition-all`}>
              <div className="text-xs sm:text-base md:text-lg mb-0.5">{item.icon}</div>
              <div className="font-semibold text-[7px] sm:text-[8px] md:text-[9px] line-clamp-1">{item.name}</div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-md sm:rounded-lg p-1.5 sm:p-2 md:p-3 mb-1.5 sm:mb-2 md:mb-3 flex-shrink-0">
          <label className="block text-[8px] sm:text-[9px] md:text-xs font-medium text-slate-700 mb-1 sm:mb-1.5 text-center line-clamp-1">📂 Select Category</label>
          <select
            className="w-full bg-white border-2 border-slate-300 rounded-md sm:rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs md:text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent shadow-sm hover:border-slate-400 transition-all cursor-pointer"
            id="product_input"
            onChange={selectCategory}
          >
            <option value="">Choose a category...</option>
            {optionsArray.map((option, index) => (
              <option key={index} value={option.product}>
                {option.product}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center flex-1 overflow-auto">
          <div className="w-full overflow-y-auto px-2">
            <AdminForm
              api_url={API_BASE_URL + "/api/" + apiroute}
              product={category.charAt(0).toUpperCase() + category.slice(1)}
            ></AdminForm>
          </div>
          {/* <Admin api_url={API_BASE_URL + "/api/footwear"} product={"Footwear"}></Admin> */}
        </div>
      </div>
    </div>
  );
};

export default Admin;
