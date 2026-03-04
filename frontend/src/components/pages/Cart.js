import React, { useMemo } from 'react'
import { useNavigate } from "react-router-dom";
import { getCartItems, removeFromCart } from "../../data/store";

const Cart = () => {
  const navigate = useNavigate();
  const items = useMemo(() => getCartItems(), []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 0;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  return (
    <div className='max-w-6xl mx-auto px-6 py-10 fade-in'>
      <div className='flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6'>
        <div>
          <h1 className='text-3xl font-semibold text-slate-900'>Your Cart</h1>
          <p className='text-slate-500 mt-2'>Review items before checkout.</p>
        </div>
        <button
          className='px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 transition'
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2 space-y-4'>
          {items.map((item) => (
            <div key={item.id} className='bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover-lift'>
              <div className='flex items-center gap-4'>
                <div className='w-20 h-20 bg-slate-100 rounded-xl overflow-hidden'>
                  <img src={item.image} alt={item.name} className='h-full w-full object-cover' />
                </div>
                <div>
                  <div className='text-slate-900 font-semibold'>{item.name}</div>
                  <div className='text-slate-500 text-sm'>In stock · Ships in 2-3 days</div>
                </div>
              </div>
              <div className='flex items-center gap-6'>
                <div className='text-slate-600 text-sm'>Qty: {item.qty}</div>
                <div className='text-slate-900 font-semibold'>${item.lineTotal}</div>
                <button
                  className='text-sm text-slate-500 hover:text-slate-900'
                  onClick={() => {
                    removeFromCart(item.id);
                    navigate(0);
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className='bg-white rounded-2xl shadow-lg border border-slate-200 p-6 h-fit hover-lift'>
          <h3 className='text-lg font-semibold text-slate-900'>Order Summary</h3>
          <div className='mt-4 space-y-2 text-sm text-slate-600'>
            <div className='flex justify-between'><span>Subtotal</span><span>${subtotal}</span></div>
            <div className='flex justify-between'><span>Shipping</span><span>${shipping}</span></div>
            <div className='flex justify-between'><span>Tax</span><span>${tax}</span></div>
            <div className='border-t border-slate-200 pt-2 flex justify-between text-slate-900 font-semibold'>
              <span>Total</span><span>${total}</span>
            </div>
          </div>
          <button
            className='mt-4 w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition'
            onClick={() => navigate("/checkout")}
          >
            Checkout
          </button>
          <p className='text-xs text-slate-400 mt-3'>Free shipping on orders over $75.</p>
        </div>
      </div>

      <div className='mt-10'>
        <h3 className='text-xl font-semibold text-slate-900'>Recommended for you</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4'>
          {["Best-sellers", "New arrivals", "Trending picks"].map((title) => (
            <button
              key={title}
              className='bg-white rounded-2xl shadow-sm border border-slate-200 p-5 hover-lift text-left'
              onClick={() => navigate("/products")}
              type="button"
            >
              <div className='h-28 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400'>Image</div>
              <div className='mt-4 text-slate-900 font-semibold'>{title}</div>
              <div className='text-slate-500 text-sm mt-1'>Discover items tailored for you.</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cart;
