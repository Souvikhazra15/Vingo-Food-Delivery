import React, { use } from 'react'
import { useState } from 'react'
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import { ClipLoader } from "react-spinners"

function SignUp() {

    const primeColor = "#ff4d2d";
    const hoverColor = "#e64323";
    const bgColor = "#fff9f6";
    const borderColor = "#ddd";

    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("user");
    const navigate = useNavigate()
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignUp = async () => {
        setLoading(true);
        try {
            const result = await axios.post(`${serverUrl}/api/auth/signup`, {
                fullname,
                email,
                mobile,
                password,
                role
            }, {
                withCredentials: true
            })
            console.log(result)
            setErr("")
            setLoading(false)
        } catch (error) {
            setErr(error.response.data.message);
            console.log("Error while signup ", error);
        }
    }

    //   google authentication

    const handleGoogleAuth = async () => {
        if (!mobile) {
            return setErr("Mobile number is required !!")
        }
        const provider = new GoogleAuthProvider()
        const result = await signInWithPopup(auth, provider)

        try {
            const { data } = await axios.post(`${serverUrl}/api/auth/google-auth`, {
                fullName: result.user.displayName,
                email: result.user.email,
                role,
                mobile
            }, {
                withCredentials: true
            })
            console.log(data)
        } catch (error) {
            console.log("Error while Google Auth ", error);
        }
    }

    return (
        <div className='min-h-screen flex justify-center items-center p-4' style={{ backgroundColor: bgColor }}>
            <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8`} style={{ border: `1px solid ${borderColor}` }}>
                <h1 className={`text-3xl font-bold mb-6`} style={{ color: primeColor }}> Vingo </h1>
                <p className='text-gray-600 mb-8'> Create your account to get started with delicious food</p>

                {/* fullname input */}

                <div className='mb-4'>
                    <label htmlFor="fullname" className='block text-gray-700 font-medium mb-2'>Full Name</label>
                    <input type="text" id="fullname" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                        placeholder='Enter your full name' style={{ border: `1px solid ${borderColor}` }} onChange={(e) => setFullname(e.target.value)} value={fullname} required />
                </div>

                {/* email */}

                <div className='mb-4'>
                    <label htmlFor="email" className='block text-gray-700 font-medium mb-2'>Email</label>
                    <input type="email" id="email" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                        placeholder='Enter your email' style={{ border: `1px solid ${borderColor}` }} onChange={(e) => setEmail(e.target.value)} value={email} required />
                </div>

                {/* mobile */}

                <div className='mb-4'>
                    <label htmlFor="mobile" className='block text-gray-700 font-medium mb-2'>Mobile</label>
                    <input type="text" id="mobile" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                        placeholder='Enter your mobile number' style={{ border: `1px solid ${borderColor}` }} onChange={(e) => setMobile(e.target.value)} value={mobile} required />
                </div>

                {/* password */}

                <div className='mb-4'>
                    <label htmlFor="password" className='block text-gray-700 font-medium mb-2'>Password</label>
                    <div className='relative'>
                        <input type={`${showPassword ? "text" : "password"}`} id="password" className='border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:border-orange-400'
                            placeholder='Enter your password' style={{ border: `1px solid ${borderColor}` }} onChange={(e) => setPassword(e.target.value)} value={password} required />

                        <button className='absolute right-3 top-[14px] cursor-pointer text-gray-500' onClick={() => setShowPassword(!showPassword)}>{!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}</button>
                    </div>
                </div>

                {/* role */}

                <div className='mb-4'>
                    <label htmlFor="role" className='block text-gray-700 font-medium mb-2'>Role</label>
                    <div className='flex gap-2'>
                        {['user', 'owner', 'deliveryBoy'].map((r) => (
                            <button className='flex-1 cursor-pointer border rounded-lg px-3 py-2 text-center font-medium transition-colors duration-200 hover:bg-gray-100'
                                onClick={() => setRole(r)}
                                style={
                                    role == r ?
                                        { backgroundColor: primeColor, color: 'white' }
                                        : { border: `1px solid ${primeColor}`, color: '#333' }
                                }>{r}</button>
                        ))}
                    </div>
                </div>

                <button className='w-full cursor-pointer bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200 mt-4' onClick={handleSignUp} disabled={loading}>
                    {loading? <ClipLoader size={24} color="white" /> : "Sign Up"}
                </button>

                {err  && <p className='text-red-500 text-center my-[10px]'>{err}</p>}

                <button className='w-full cursor-pointer border border-gray-300 text-gray-700 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200 mt-4 flex items-center justify-center gap-2' onClick={handleGoogleAuth}>
                    <FcGoogle />
                    <span>Sign Up with Google</span>
                </button>

                <p className='text-center mt-6 cursor-pointer' onClick={() => navigate('/signin')}>Already have an account ? <span className='text-orange-500'>Sign In </span></p>

            </div>

        </div >
    )
}

export default SignUp
