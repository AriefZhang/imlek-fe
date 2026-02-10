// src/pages/login/LoginForm.jsx
import { useState } from "react"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"
import { useNavigate } from "react-router-dom"

export default function LoginForm() {
  const navigate = useNavigate()
  const { actions } = useUserContext()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      await actions.handleLogin({
        email,
        password,
      })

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
        {loading ? "Logging in..." : "Login"}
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
