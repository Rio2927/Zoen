import React from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { addToCart, getProductById } from "../../data/store";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold text-slate-900">Product not found</h2>
        <p className="text-slate-500 mt-2">Try browsing our full catalog.</p>
        <Link to="/products" className="mt-4 inline-block px-5 py-2 rounded-full bg-slate-900 text-white">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover-lift">
          <div className="bg-slate-100 rounded-2xl h-[360px] overflow-hidden">
            <img src={product.image} alt={`${product.brand} ${product.model}`} className="h-full w-full object-cover" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="bg-slate-100 rounded-xl h-24" />
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm uppercase tracking-wide text-slate-500">{product.category}</div>
          <h1 className="text-3xl font-semibold text-slate-900 mt-1">{product.brand} {product.model}</h1>
          <div className="text-slate-500 mt-2">★ {product.rating} ({product.reviews} reviews)</div>
          <div className="text-2xl font-semibold text-slate-900 mt-4">${product.price}</div>
          <p className="text-slate-600 mt-4">{product.description}</p>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900">Highlights</h3>
            <ul className="mt-3 space-y-2 text-slate-600">
              {product.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition"
              onClick={() => {
                addToCart(product.id, 1);
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>
            <button
              className="px-5 py-2 rounded-full border border-slate-300 hover:bg-slate-100 transition"
              onClick={() => {
                addToCart(product.id, 1);
                navigate("/checkout");
              }}
            >
              Buy Now
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "Free shipping", text: "On orders over $75" },
              { title: "30-day returns", text: "Hassle-free policy" },
              { title: "Secure checkout", text: "256-bit encrypted" }
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-slate-200 p-4 text-sm hover-lift">
                <div className="text-slate-900 font-semibold">{item.title}</div>
                <div className="text-slate-500 mt-1">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-8">
        <h3 className="text-xl font-semibold text-slate-900">Product Story</h3>
        <p className="text-slate-600 mt-3">
          Built for daily use, this product blends premium materials with thoughtful design so it feels right from day one.
          Every detail is tuned for performance, comfort, and long-term reliability.
        </p>
      </div>
    </div>
  );
};

export default ProductDetail;
