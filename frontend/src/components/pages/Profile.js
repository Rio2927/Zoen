import React, { useMemo } from "react";
import { getOrders } from "../../data/store";

const Profile = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const orders = useMemo(() => getOrders(), []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Welcome back, Alex</h1>
          <p className="text-slate-500 mt-2">Manage your profile, addresses, and order history.</p>
        </div>
        <button
          className="px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 transition"
          onClick={() => scrollToSection("account-details")}
        >
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div id="account-details" className="bg-white rounded-2xl border border-slate-200 p-6 hover-lift">
          <h3 className="text-lg font-semibold text-slate-900">Account Details</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div><span className="text-slate-400">Email:</span> alex@zoen.store</div>
            <div><span className="text-slate-400">Member since:</span> 2023</div>
            <div><span className="text-slate-400">Tier:</span> Zoen Plus</div>
          </div>
        </div>
        <div id="address-details" className="bg-white rounded-2xl border border-slate-200 p-6 hover-lift">
          <h3 className="text-lg font-semibold text-slate-900">Default Address</h3>
          <div className="mt-4 text-sm text-slate-600">
            742 Evergreen Terrace
            <br />Springfield, IL 62704
            <br />United States
          </div>
          <button
            className="mt-4 px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 transition"
            onClick={() => scrollToSection("address-details")}
          >
            Manage Addresses
          </button>
        </div>
        <div className="bg-slate-900 text-white rounded-2xl p-6 hover-lift">
          <h3 className="text-lg font-semibold">Rewards</h3>
          <p className="text-slate-300 mt-2">You have 1,240 points</p>
          <button
            className="mt-4 px-4 py-2 rounded-full bg-white text-slate-900"
            onClick={() => alert("Rewards redeemed (demo)")}
          >
            Redeem
          </button>
        </div>
      </div>

      <div id="order-history" className="mt-10">
        <h3 className="text-xl font-semibold text-slate-900">Recent Orders</h3>
        <div className="mt-4 space-y-4">
          {orders.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-500">
              No orders yet. Place your first order to see history here.
            </div>
          )}
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row md:items-center md:justify-between hover-lift">
              <div>
                <div className="text-slate-900 font-semibold">Order {order.id}</div>
                <div className="text-slate-500 text-sm">{order.date}</div>
              </div>
              <div className="text-sm text-slate-600 mt-2 md:mt-0">Status: {order.status}</div>
              <div className="text-slate-900 font-semibold mt-2 md:mt-0">${order.total}</div>
              <button
                className="mt-3 md:mt-0 px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 transition"
                onClick={() => scrollToSection("order-history")}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
