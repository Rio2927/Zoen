import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10 text-center md:text-left">
          <div>
            <h2 className="text-base sm:text-lg font-semibold">Get to Know Us</h2>
            <ul className="mt-3 sm:mt-4 space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white transition">About Zoen</li>
              <li className="hover:text-white transition">Careers</li>
              <li className="hover:text-white transition">Press Releases</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-semibold">Connect with Us</h2>
            <ul className="mt-3 sm:mt-4 space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white transition">Facebook</li>
              <li className="hover:text-white transition">Twitter</li>
              <li className="hover:text-white transition">Instagram</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-semibold">Be a Seller</h2>
            <ul className="mt-3 sm:mt-4 space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white transition">Your Account</li>
              <li className="hover:text-white transition">Purchase Protection</li>
              <li className="hover:text-white transition">Return Policy</li>
              <li className="hover:text-white transition">Help</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-6 sm:mt-10 pt-4 sm:pt-6 text-center text-xs sm:text-sm text-slate-500">
          © 2026 Zoen. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
