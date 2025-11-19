import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const result = await response.json();
      alert("Signup successful!");
      navigate("/login");
    } catch (error) {
      alert("Signup failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen -mt-4 flex justify-center items-center bg-gradient-to-br from-blue-300 via-sky-200 to-white animate-fadeIn">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-2xl animate-slideUp border border-blue-300">

        <h1 className="text-3xl font-extrabold text-center text-blue-700 mb-6">
          Create an Account ✨
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              ref={nameRef}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Your full name"
              required
              autoComplete="name"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              ref={emailRef}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
              required
              autoComplete="email"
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
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:scale-[1.04] hover:bg-blue-700 transition-all duration-300 shadow-lg"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-5 text-center text-gray-600">
          Already have an account?{" "}

          <a href="/login"
            className="text-blue-600 font-semibold hover:underline hover:text-blue-700 transition-all"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}