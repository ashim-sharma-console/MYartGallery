import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const VerifyEmail = () => {
  const { token } = useParams()
  const [status, setStatus] = useState("Verifying your email...")
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const verifyEmail = async () => {
    try {

      const res = await axios.post(
        `http://localhost:8000/api/v1/user/verify`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (res.data.success) {
        setStatus("🎉 Email Verified Successfully!")
        setLoading(false)

        setTimeout(() => {
          navigate('/login')
        }, 2000)
      }
    } catch (error) {
      console.log(error)
      setStatus("❌ Verification failed. Please try again.")
      setLoading(false)
    }
  }

  useEffect(() => {
    verifyEmail()
  }, [token])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4">

      <div className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl rounded-3xl p-8 w-full max-w-md text-center transition-all duration-300">

        {/* Icon */}
        <div className="flex justify-center mb-4">
          {loading ? (
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          ) : status.includes("Successfully") ? (
            <div className="text-5xl">✅</div>
          ) : (
            <div className="text-5xl">❌</div>
          )}
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
          Email Verification
        </h2>

        {/* Status */}
        <p className="text-gray-600 text-sm sm:text-base mb-4">
          {status}
        </p>

        {/* Extra Info */}
        {!loading && status.includes("Successfully") && (
          <p className="text-green-600 text-sm">
            Redirecting to login page...
          </p>
        )}

        {!loading && !status.includes("Successfully") && (
          <button
            onClick={verifyEmail}
            className="mt-4 px-5 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white hover:scale-105 transition"
          >
            Try Again
          </button>
        )}

      </div>
    </div>
  )
}

export default VerifyEmail