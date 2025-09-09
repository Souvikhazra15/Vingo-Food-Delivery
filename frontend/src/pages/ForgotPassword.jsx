import React, { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(`${serverUrl}/api/auth/send-otp`,
        { email, withCredentials: true }
      )
      console.log(result)
      setErr("")
      setStep(2)
      setLoading(false);
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  }

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(`${serverUrl}/api/auth/verify-otp`,
        { email, otp, withCredentials: true }
      )
      console.log(result)
      setErr("")
      setStep(3)
            setLoading(false);

    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  }

  const handleResetPassword = async () => {
    setLoading(true);
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      const result = await axios.post(`${serverUrl}/api/auth/reset-password`,
        { email, newPassword, withCredentials: true }
      )
      console.log(result)
      navigate("/signin")
      setLoading(false);
    } catch (error) {
      console.log("Error while resetting password ", error);
      setLoading(false);
    }
  }

  return (
    <div className='flex w-full justify-center p-4 min-h-screen items-center
    bg-[#fff9f6]'>
      <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8'>
        <div className='flex items-center gap-4 mb-4'>
          <IoIosArrowRoundBack size={24} className='text-[#ff4d2d] cursor-pointer' onClick={() => navigate("/signin")} />
          <h1 className='text-2xl font-bold text-center text-[#ff4d2d]'>Forgot Password</h1>
        </div>
        {step == 1 &&
          <div>
            <div className='mb-4'>
              <label htmlFor="email" className='block text-gray-700 font-medium mb-2'>Email</label>
              <input type="email" id="email" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} value={email} />
            </div>
            <button className='w-full cursor-pointer bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200 mt-4
            ' onClick={handleSendOtp} disabled={loading}>
              {loading ? <ClipLoader size={24} color="white" /> : "Send OTP"}
            </button>
            {err && <p className='text-red-500 text-center my-[10px]'>{err}</p>}


          </div>}

        {step == 2 &&
          <div>
            <div className='mb-4'>
              <label htmlFor="otp" className='block text-gray-700 font-medium mb-2'>OTP</label>
              <input type="text" id="otp" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                placeholder='Enter your OTP' onChange={(e) => setOtp(e.target.value)} value={otp} />
            </div>
            <button className='w-full cursor-pointer bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200 mt-4
            ' onClick={handleVerifyOtp} disabled={loading}>
              {loading ? <ClipLoader size={24} color="white" /> : "Verify OTP"}
            </button>
            {err && <p className='text-red-500 text-center my-[10px]'>{err}</p>}


          </div>}

        {step == 3 &&
          <div>
            <div className='mb-4'>
              <label htmlFor="new-password" className='block text-gray-700 font-medium mb-2'>New Password</label>
              <input type="password" id="new-password" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                placeholder='Enter your new password' onChange={(e) => setNewPassword(e.target.value)} value={newPassword} />
            </div>

            <div className='mb-4'>
              <label htmlFor="confirm-password" className='block text-gray-700 font-medium mb-2'>Confirm Password</label>
              <input type="password" id="confirm-password" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                placeholder='Confirm your new password' onChange={(e) => setConfirmPassword(e.target.value)} value={confirmPassword} />
            </div>
            <button className='w-full cursor-pointer bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200 mt-4'
              onClick={handleResetPassword} disabled={loading}>
              {loading ? <ClipLoader size={24} color="white" /> : "Reset Password"}
            </button>
            {err && <p className='text-red-500 text-center my-[10px]'>{err}</p>}


          </div>}

      </div>
    </div>
  )
}

export default ForgotPassword
