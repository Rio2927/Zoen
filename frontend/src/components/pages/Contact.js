import React from "react";
import { useState } from "react";
import { addLead } from "../../data/store";

const Contact = () => {
  const [formData, setformData] = useState({ email: "", phone: "" });

  function handleChange(e) {
    setformData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  }

  // function handleChange(e) {
  //   setformData((prevData) => ({
  //     ...prevData,
  //     [e.target.name]: e.target.value
  //   }));
  // }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("FormData : ", formData);

    if (formData.email === "" || formData.phone === "") {
      alert("Please enter all the fields");
      return;
    }

    addLead(formData);
    alert("Thanks! We will reach out shortly.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-200 flex justify-center items-center p-6 fade-in">
        <button
          type="button"
          className="absolute right-7 top-7 border border-slate-300 bg-white/80 backdrop-blur px-5 py-2 rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition"
          onClick={() => (window.location.href = "/")}
        >
          Back
        </button>
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover-lift">
            <h3 className="text-2xl font-semibold text-slate-900">Contact Us</h3>
            <p className="text-slate-500 mt-2">We will get back to you shortly.</p>

            <div className="flex flex-col mt-6 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-slate-600">Email</label>
                <input
                  className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  id="leadEmail"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                ></input>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-slate-600">Phone No.</label>
                <input
                  className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  id="leadContact"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  minLength={10}
                  maxLength={15}
                ></input>
              </div>
              <button className="mt-2 w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition">
                Request Callback
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 hover-lift">
            <h4 className="text-lg font-semibold">Support</h4>
            <p className="text-slate-300 mt-2">Have questions? We are here to help.</p>
            <div className="mt-6 space-y-4 text-sm">
              <div>
                <div className="text-slate-400">Email</div>
                <div>support@zoen.store</div>
              </div>
              <div>
                <div className="text-slate-400">Phone</div>
                <div>+1 (555) 120-9000</div>
              </div>
              <div>
                <div className="text-slate-400">Hours</div>
                <div>Mon–Sun, 9am–9pm</div>
              </div>
            </div>
            <div className="mt-8 p-4 bg-slate-800/80 rounded-xl text-slate-200">
              Tip: For faster help, include your order ID in the message.
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Contact;
