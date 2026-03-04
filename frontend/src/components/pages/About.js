import React from 'react'

const About = () => {
    return (
      <div className="bg-slate-50 fade-in">
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900">About Zoen</h1>
            <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
              We curate trusted brands and modern essentials so you can shop confidently. Zoen is built on fast delivery, honest pricing, and customer-first support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              { label: "Happy Customers", value: "25K+" },
              { label: "Products Delivered", value: "180K+" },
              { label: "Avg. Rating", value: "4.8/5" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-center hover-lift">
                <div className="text-3xl font-semibold text-slate-900">{stat.value}</div>
                <div className="text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover-lift">
              <h2 className="text-2xl font-semibold text-slate-900">Our Mission</h2>
              <p className="text-slate-600 mt-2">
                Deliver high-quality products with a seamless, secure, and delightful shopping experience from discovery to checkout.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover-lift">
              <h2 className="text-2xl font-semibold text-slate-900">Our Vision</h2>
              <p className="text-slate-600 mt-2">
                Become the most customer-centric online store by combining innovation, transparency, and reliable service.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-14">
          <h2 className="text-2xl font-semibold text-slate-900 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {["Quality Products", "Fast Delivery", "24/7 Support"].map((title) => (
              <div key={title} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center hover-lift">
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="text-slate-600 mt-2">
                  {title === "Quality Products" && "We handpick only the best products for durability and value."}
                  {title === "Fast Delivery" && "Reliable shipping with real-time order updates."}
                  {title === "24/7 Support" && "Friendly support whenever you need a hand."}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };
  
  export default About;
