import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../data/store";

const Products = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const allProducts = useMemo(() => getProducts(), []);

  const filtered = useMemo(() => {
    return allProducts.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery = `${item.brand} ${item.model}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [allProducts, category, query]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">All Products</h1>
          <p className="text-slate-500 mt-2">
            Discover curated essentials across tech and lifestyle categories.
          </p>
        </div>
        <div className="flex gap-3">
          <select
            className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Mobiles</option>
            <option>Footwear</option>
          </select>
          <input
            className="border border-slate-300 rounded-lg px-4 py-2 w-56 focus:outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {filtered.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 hover-lift shine"
          >
            <div className="bg-slate-100 rounded-xl h-40 overflow-hidden group">
              <img src={product.image} alt={`${product.brand} ${product.model}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="mt-4">
              <div className="text-sm uppercase tracking-wide text-slate-500">{product.category}</div>
              <h3 className="text-lg font-semibold text-slate-900">{product.brand} {product.model}</h3>
              <p className="text-slate-500 text-sm mt-1">{product.description}</p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="text-slate-900 font-semibold">${product.price}</div>
              <div className="text-sm text-slate-500">★ {product.rating} ({product.reviews})</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <h3 className="text-xl font-semibold text-slate-900">Shopping with Zoen</h3>
        <p className="text-slate-500 mt-2">
          Easy returns, secure payments, and fast delivery on every order.
        </p>
      </div>
    </div>
  );
};

export default Products;
