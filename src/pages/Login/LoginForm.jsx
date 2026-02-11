// src/pages/login/LoginForm.jsx
import { useState } from "react"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"
import { useNavigate } from "react-router-dom"
import { useAuthApi } from "../../hooks/useApi/collections"
import { IS_LOGIN } from "../../constants"
import Spinner from "../../component/Loading/Spinner"
import useSessionStorage from "../../hooks/useSessionStorage"

export default function LoginForm() {
  const navigate = useNavigate()
  const { setState } = useUserContext()

  const { login, requests } = useAuthApi()
  const reqLogin = requests["login"]

  const [email, setEmail] = useSessionStorage("loginEmail", "")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async ({ email, password }) => {
    try {
      const options = {
        body: {
          email,
          password,
        },
      }

      const res = await login(options)
      if (!res.data) return
      setState.setIsLogin(true)
      localStorage.setItem(IS_LOGIN, true)
      setState.setUserLoginData(res.data)
    } catch (err) {
      alert(err.message)
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      await handleLogin({ email, password })

      setEmail("")
      setPassword("")
      navigate("/")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div style={{ marginBottom: 12 }}>
        <label>Email</label>
        <input
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
          className='border-2 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-lg'
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label>Password</label>
        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              ...inputStyle,
              paddingRight: 36,
            }}
            className='border-2 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-lg'
          />

          <button
            type='button'
            onClick={() => setShowPassword((v) => !v)}
            style={eyeButtonStyle}
            aria-label='toggle password'
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
      </div>

      <button type='submit' disabled={loading} style={buttonStyle}>
        {loading ? <Spinner size={12} label='Logging in...' /> : "Login"}
      </button>
    </form>
  )
}

const inputStyle = {
  width: "100%",
  padding: "8px 10px",
  marginTop: 4,
  boxSizing: "border-box",
}

const buttonStyle = {
  width: "100%",
  padding: 10,
  border: "none",
  borderRadius: 4,
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
}

const eyeButtonStyle = {
  position: "absolute",
  right: 8,
  top: "50%",
  transform: "translateY(-50%)",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontSize: 16,
}
