import React from 'react'

function Verify() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4">

      {/* Card */}
      <div className="backdrop-blur-lg bg-white/30 border border-white/40 shadow-xl rounded-3xl p-8 sm:p-10 w-full max-w-md text-center transition-all duration-300 hover:scale-[1.02]">

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-4 rounded-full animate-bounce">
            ✉️
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-3">
          Check Your Email
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          We've sent a verification link to your email. <br />
          Please check your inbox and click the link to activate your account.
        </p>

        {/* Button */}
        <button
          onClick={() => window.location.href = "https://mail.google.com"}
          className="mt-6 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-2.5 rounded-lg hover:scale-105 transition duration-300 shadow-md"
        >
          Open Gmail
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-4">
          Didn’t receive the email? <span className="text-blue-500 cursor-pointer hover:underline">Resend</span>
        </p>
      </div>
    </div>
  )
}

export default Verify