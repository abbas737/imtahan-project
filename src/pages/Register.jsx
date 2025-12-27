import { useState } from 'react'
import { useTokens } from '../stores/tokenStore'
import axios from 'axios'
import Headers from '../components/Headers'
import Fotters from '../components/Fotters'
import { useNavigate, Link } from 'react-router-dom'
import { useDarkmode } from "../stores/DarkModeStore";

const Register = () => {
  const { setAccessToken, setRefreshToken } = useTokens()
  const [formData, setFormData] = useState({ firstname: "", lastname: "", email: "", password: "" })
  const navigate = useNavigate()
  const {isDarkmodeActive} = useDarkmode()

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleRegister = async () => {
    try {
      const { data, statusText } = await axios.post(
        "https://ilkinibadov.com/api/b/auth/register",
        formData,
        { headers: { "Content-Type": "application/json" } }
      )

      if (statusText === "OK") {
        setAccessToken(data.accessToken)
        setRefreshToken(data.refreshToken)
        navigate("/") 
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className={`w-full h-screen flex flex-col ${isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}`}>
      <Headers />

      <p className='flex justify-center items-center font-bold text-2xl mt-10 mb-10'>Register</p>
      <div className="flex justify-center items-center">
        <div className="max-w-[300px] w-full flex flex-col gap-5 p-5">
          <input
            type="text"
            placeholder="Enter your first name"
            value={formData.firstname}
            onChange={(e) => handleInputChange("firstname", e.target.value)}
            className="border border-zinc-300 p-2 w-full"
          />

          <input
            type="text"
            placeholder="Enter your last name"
            value={formData.lastname}
            onChange={(e) => handleInputChange("lastname", e.target.value)}
            className="border border-zinc-300 p-2 w-full"
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="border border-zinc-300 p-2 w-full"
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            className="border border-zinc-300 p-2 w-full"
          />

          <Link to="/login" className='text-[#4B6BFB]'>Already have an account?</Link>

          <button
            onClick={handleRegister}
            className="bg-[#FFD050] text-[#232536] font-bold py-3 w-full mt-2"
          >
            Register
          </button>
        </div>
      </div>
      <Fotters />
    </div>
  )
}

export default Register
