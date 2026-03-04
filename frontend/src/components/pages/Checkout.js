import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems, placeOrder } from "../../data/store";

const Checkout = () => {
  const navigate = useNavigate();
  const items = useMemo(() => getCartItems(), []);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = 0;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
          <p className="text-slate-500 mt-2">Complete your order securely.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover-lift">
          <h3 className="text-lg font-semibold text-slate-900">Shipping Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {[
              { label: "First Name" },
              { label: "Last Name" },
              { label: "Email" },
              { label: "Phone" }
            ].map((field) => (
              <div key={field.label} className="flex flex-col gap-2">
                <label className="text-sm text-slate-600">{field.label}</label>
                <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="text-sm text-slate-600">Address</label>
            <input className="mt-2 w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {["City", "State", "Zip"].map((label) => (
              <div key={label} className="flex flex-col gap-2">
                <label className="text-sm text-slate-600">{label}</label>
                <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
              </div>
            ))}
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mt-8">Payment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">Card Number</label>
              <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">Name on Card</label>
              <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">Expiry</label>
              <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">CVC</label>
              <input className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-fit hover-lift">
          <h3 className="text-lg font-semibold text-slate-900">Order Summary</h3>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${shipping}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${tax}</span></div>
            <div className="border-t border-slate-200 pt-2 flex justify-between text-slate-900 font-semibold">
              <span>Total</span><span>${total}</span>
            </div>
          </div>
          <button
            className="mt-5 w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition"
            onClick={() => {
              placeOrder();
              navigate("/profile");
            }}
          >
            Place Order
          </button>
          <p className="text-xs text-slate-400 mt-4">By placing your order, you agree to Zoen’s terms and privacy policy.</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
