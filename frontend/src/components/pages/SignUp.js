import React, { useState } from 'react';
import { signUp as signUpMock } from "../../data/store";

const SignUp = () => {
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  function emailValidation(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailPattern.test(email.trim())) {
      return true;
    } else {
      alert("Incorrect Email");
      return false;
    }
  }

  function signup() {
    if (!signupEmail || !signupPassword) {
      alert("All fields are required");
      return;
    }

    if (!emailValidation(signupEmail)) {
      return;
    }

    const signupData = { email: signupEmail, password: signupPassword };

    const result = signUpMock(signupData);
    if (!result.ok) {
      alert(result.message || "Signup failed");
      return;
    }
    alert(result.message);
  }

  return (
    <div className='min-h-screen bg-gradient-to-b from-slate-50 to-slate-200 flex justify-center items-center p-6 fade-in'>
      <button 
        type="button" 
        className='absolute right-7 top-7 border border-slate-300 bg-white/80 backdrop-blur px-5 py-2 rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition'
        onClick={() => (window.location.href = "/")}
      >
        Back
      </button>
      <div className='w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div className='bg-white rounded-2xl shadow-xl p-8 hover-lift'>
          <h3 className='text-2xl font-semibold text-slate-900'>Create your account</h3>
          <p className='text-slate-500 mt-2'>Join in under a minute</p>

          <div className='flex flex-col mt-6 gap-4'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm text-slate-600'>Email</label>
              <input 
                className='border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900'
                value={signupEmail} 
                onChange={(e) => setSignupEmail(e.target.value)} 
              />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-sm text-slate-600'>Password</label>
              <input 
                className='border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-900'
                type='password' 
                value={signupPassword} 
                onChange={(e) => setSignupPassword(e.target.value)}
              />
            </div>
            <button 
              className='mt-2 w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition'
              onClick={signup}
            >
              Submit
            </button>
          </div>
        </div>

        <div className='bg-slate-900 text-white rounded-2xl shadow-xl p-8 hover-lift'>
          <h4 className='text-lg font-semibold'>Membership benefits</h4>
          <ul className='mt-4 space-y-3 text-slate-300 text-sm'>
            <li>• Early access to new drops.</li>
            <li>• Personalized recommendations.</li>
            <li>• Faster returns and order support.</li>
          </ul>
          <div className='mt-8 p-4 bg-slate-800/80 rounded-xl'>
            “Zoen feels premium without the premium price tag.” — Priya
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
