// import React from "react";
// import RouteBar from "../individualcomp/RouteBar";
// import Slider from "../individualcomp/Slider";
// import Navbar from "../../Navbar";
// import Footer from "../../Footer";

// const baseUrl = process.env.REACT_APP_BASEURL;

// const HomePage = () => {
//   return (
//     <div>
//       <Navbar></Navbar>
//       <RouteBar></RouteBar>
//       <Slider api_url={baseUrl + "/api/mobiles"}></Slider>
//       <Slider api_url={baseUrl + "/api/footwear"}></Slider>
//       <Footer></Footer>
//     </div>
//   );
// };

// export default HomePage;


import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "../individualcomp/Slider";
import { getProductsByCategory } from "../../data/store";

const HomePage = () => {
  const navigate = useNavigate();
  const mobiles = useMemo(() => getProductsByCategory("Mobiles"), []);
  const footwear = useMemo(() => getProductsByCategory("Footwear"), []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative w-full fade-in">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        <div className="h-[300px] sm:h-[420px] bg-[url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center">
          <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center">
            <div className="relative text-white max-w-xl slide-up">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold leading-tight">
                Discover.. products that fit your life
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-200">
                Curated collections, fast delivery, and premium support.
              </p>
              <div className="mt-4 sm:mt-6 flex gap-2 sm:gap-3">
                <button
                  className="px-3 sm:px-5 py-2 rounded-full bg-white text-slate-900 hover:bg-slate-200 transition text-xs sm:text-sm"
                  onClick={() => navigate("/products")}
                >
                  Shop Now
                </button>
                <button
                  className="px-3 sm:px-5 py-2 rounded-full border border-white/40 hover:bg-white/10 transition text-xs sm:text-sm"
                  onClick={() => navigate("/products")}
                >
                  Explore Deals
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 slide-up">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Shop by Category</h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">Browse our most popular collections.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mt-4 sm:mt-6">
          {[
            { name: "Mobiles", color: "from-blue-500 to-indigo-600" },
            { name: "Footwear", color: "from-emerald-500 to-teal-600" },
            { name: "Fashion", color: "from-fuchsia-500 to-pink-600" },
            { name: "Electronics", color: "from-amber-500 to-orange-600" },
          ].map((item) => (
            <div
              key={item.name}
              className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl text-white shadow-lg bg-gradient-to-br ${item.color} hover-lift shine`}
            >
              <h3 className="text-sm sm:text-lg font-semibold">{item.name}</h3>
              <p className="text-white/80 mt-1 sm:mt-2 text-xs sm:text-base">Top picks and new arrivals</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sliders */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-10 sm:pb-14 slide-up">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Trending Now</h2>
            <p className="text-sm sm:text-base text-slate-500">Fresh arrivals from top brands.</p>
          </div>
        </div>
        <div className="space-y-10">
          <Slider data={mobiles} />
          <Slider data={footwear} />
        </div>
      </section>

      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-10 sm:pb-14 slide-up">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {[
            { title: "Fast delivery", text: "Same-week delivery on 5,000+ items." },
            { title: "Secure payments", text: "256-bit encryption and trusted providers." },
            { title: "Easy returns", text: "30-day hassle-free returns." }
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 text-center hover-lift">
              <div className="text-sm sm:text-base text-slate-900 font-semibold">{item.title}</div>
              <p className="text-xs sm:text-base text-slate-500 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-10 sm:pb-14 slide-up">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">What customers say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
          {[
            { name: "Priya", quote: "Fast shipping and the product quality is excellent." },
            { name: "Mark", quote: "Clean UI, easy checkout, and great support." },
            { name: "Sofia", quote: "Loved the curated selection and honest pricing." }
          ].map((review) => (
            <div key={review.name} className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 hover-lift">
              <div className="text-sm sm:text-base text-slate-900 font-semibold">{review.name}</div>
              <p className="text-xs sm:text-base text-slate-500 mt-2">"{review.quote}"</p>
              <div className="text-amber-500 mt-3">★★★★★</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-12 sm:pb-16 slide-up">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">FAQs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
          {[
            { q: "How long does shipping take?", a: "Most orders arrive in 3–5 business days." },
            { q: "Can I return an item?", a: "Yes, returns are accepted within 30 days." },
            { q: "Do you offer warranty?", a: "All electronics include a standard 1-year warranty." },
            { q: "Is my payment secure?", a: "We use industry-standard encryption to protect your data." }
          ].map((faq) => (
            <div key={faq.q} className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 hover-lift">
              <div className="text-sm sm:text-base text-slate-900 font-semibold">{faq.q}</div>
              <p className="text-xs sm:text-base text-slate-500 mt-2">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HomePage;
