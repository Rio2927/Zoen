import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginMock } from "../../data/store";

const Login = () => {
  const navigate = useNavigate();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const demoUser = {
    email: "demo@zoen.store",
    password: "Demo@123",
  };

  function login() {
    if (!loginEmail || !loginPassword) {
      alert("Please enter all the fields");
      return;
    }

    const loginPayload = {
      email: loginEmail,
      pw: loginPassword,
    };

    const result = loginMock(loginPayload);
    if (!result.ok) {
      alert(result.message || "Login failed");
      return;
    }
    localStorage.setItem("token", result.token);
    navigate("/profile");
  }

  function loginDemo() {
    setLoginEmail(demoUser.email);
    setLoginPassword(demoUser.password);
    const result = loginMock(demoUser);
    if (result.ok) {
      localStorage.setItem("token", result.token);
      navigate("/profile");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-200 flex justify-center items-center p-6 fade-in">
      <button
        className="absolute right-7 top-7 border border-slate-300 bg-white/80 backdrop-blur px-5 py-2 rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition"
        onClick={() => navigate("/")}
      >
        Back
      </button>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 hover-lift">
          <h3 className="text-2xl font-semibold text-slate-900">Welcome back</h3>
          <p className="text-slate-500 mt-2">Log in to continue</p>

          <div className="flex flex-col mt-6 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">Email</label>
              <input
                className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-600">Password</label>
              <input
                className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            <button
              className="mt-2 w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition"
              onClick={login}
            >
              Submit
            </button>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 hover-lift">
          <h4 className="text-lg font-semibold">Why Zoen members love us</h4>
          <ul className="mt-4 space-y-3 text-slate-300 text-sm">
            <li>• Exclusive member-only offers and early access.</li>
            <li>• Faster checkout with saved preferences.</li>
            <li>• Order tracking and priority support.</li>
          </ul>
          <div className="mt-6 p-4 bg-slate-800/80 rounded-xl text-sm">
            Use a demo account to explore the experience.
          </div>
          <button
            className="mt-4 w-full bg-white text-slate-900 py-2 rounded-lg hover:bg-slate-200 transition"
            onClick={loginDemo}
          >
            Continue with Demo User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
