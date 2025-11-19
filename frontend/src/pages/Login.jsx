import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const loginData = {
      email: emailRef.current.value,
      password: passwordRef.current.value
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });
      
      if (!response.ok) {
        throw new Error(await response.text());
      }
      
      const result = await response.json();
      
      // Token store karo (agar backend se mile)
      if (result.token) {
        localStorage.setItem('token', result.token);
      }
      
      alert("Login successful!");
      navigate("/upload"); // Ya jaha bhi redirect karna ho
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen -mt-4 flex justify-center items-center bg-gradient-to-br from-blue-300 via-sky-200 to-white animate-fadeIn">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-2xl animate-slideUp border border-blue-300">
        
        <h1 className="text-3xl font-extrabold text-center text-blue-700 mb-6">
          Welcome Back 🌊
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              ref={emailRef}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
              required
              autoComplete="username"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              ref={passwordRef}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          {/* ✅ Forgot Password */}
          <div className="text-right -mt-2">
            <a
              href="/forgot-password"
              className="text-sm text-blue-600 font-medium hover:underline hover:text-blue-700 transition-all"
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:scale-[1.04] hover:bg-blue-700 transition-all duration-300 shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-gray-600">
          Don't have an account?{" "}
          
           <a href="/signup"
            className="text-blue-600 font-semibold hover:underline hover:text-blue-700 transition-all"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}