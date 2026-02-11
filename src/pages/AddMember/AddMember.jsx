import React from "react"
import { useNavigate } from "react-router"
import { useAuthApi } from "../../hooks/useApi/collections"
import Spinner from "../../component/Loading/Spinner"

export default function AddMember() {
  const navigate = useNavigate()

  const { addAdmin } = useAuthApi()

  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(() => true)
    try {
      const options = {
        body: {
          email,
          password,
        },
      }
      await addAdmin(options)

      setEmail("")
      setPassword("")
      navigate("/")
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(() => false)
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f6fa",
        padding: 16,
      }}
    >
      <div
        style={{
          width: 380,
          padding: 12,
          borderRadius: 8,
          background: "#fff",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          onClick={() => navigate(-1)}
          style={{ cursor: "pointer", marginBottom: 16, fontWeight: "bold" }}
        >
          {"< Back"}
        </div>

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
            <label>Set Password</label>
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
            {loading ? <Spinner size={12} label='Creating...' /> : "Add"}
          </button>
        </form>
      </div>
    </div>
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
