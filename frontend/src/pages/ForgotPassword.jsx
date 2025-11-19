export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-300 via-sky-200 to-white animate-fadeIn">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-2xl animate-slideUp border border-blue-300">
        
        <h1 className="text-3xl font-extrabold text-center text-blue-700 mb-6">
          Reset Password 🔐
        </h1>

        <form className="space-y-5">
          <div>
            <label className="block font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:scale-[1.04] hover:bg-blue-700 transition-all duration-300 shadow-lg"
          >
            Send Reset Link
          </button>
        </form>

        <p className="mt-5 text-center text-gray-600">
          Remembered your password?{" "}
          <a href="/login" className="text-blue-600 font-semibold hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}
