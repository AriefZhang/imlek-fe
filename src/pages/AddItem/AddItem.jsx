import React from "react"
import { useNavigate } from "react-router"

import Dropdown from "../../component/Dropdown"
import { useItemApi } from "../../hooks/useApi/collections"
import Spinner from "../../component/Loading/Spinner"

export default function AddItem() {
  const navigate = useNavigate()

  const { addStandItem, requests } = useItemApi()
  const addItemReq = requests["addStandItem"]

  const [form, setForm] = React.useState({
    code: "",
    name: "",
    quantity: 1,
    price: 0,
    standId: 1,
  })

  const onChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleChangeStand = (id) => {
    onChange("standId", id)
  }

  const onSubmit = async (data) => {
    try {
      await addStandItem({ body: data })
    } catch (e) {
      throw new Error("Something went wrong. Please try again.")
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    try {
      onSubmit?.({
        code: form.code.trim(),
        name: form.name.trim(),
        quantity: Number(form.quantity),
        price: Number(form.price),
        standId: Number(form.standId),
      })

      setForm({
        code: "",
        name: "",
        quantity: 1,
        price: 0,
        standId: 1,
      })
    } catch (error) {
      alert(error.message)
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
        <div style={formStyle}>
          {/* code */}
          <div>
            <label style={labelStyle}>Code</label>
            <input
              type='text'
              value={form.code}
              onChange={(e) => onChange("code", e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          {/* name */}
          <div>
            <label style={labelStyle}>Name</label>
            <input
              type='text'
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          {/* quantity */}
          <div>
            <label style={labelStyle}>Quantity</label>
            <input
              type='number'
              min={0}
              value={form.quantity}
              onChange={(e) => onChange("quantity", e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          {/* price */}
          <div>
            <label style={labelStyle}>Price</label>
            <input
              type='number'
              min={0}
              value={form.price}
              onChange={(e) => onChange("price", e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          <Dropdown
            options={[
              { label: "Stand 1", value: 1 },
              { label: "Stand 2", value: 2 },
              { label: "Stand 3", value: 3 },
              { label: "Stand 4", value: 4 },
              { label: "Stand 5", value: 5 },
            ]}
            value={form.standId}
            onChange={handleChangeStand}
          />

          <button
            style={buttonStyle}
            disabled={addItemReq?.loading}
            onClick={handleSubmit}
          >
            {addItemReq?.loading ? (
              <Spinner size={12} label='Saving...' />
            ) : (
              "Add"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 12,
  maxWidth: 600,
}

const labelStyle = {
  fontSize: 12,
  color: "#6b7280",
}

const inputStyle = {
  width: "100%",
  padding: "4px 6px",
  marginTop: 4,
  borderRadius: 6,
  border: "1px solid #e5e7eb",
  boxSizing: "border-box",
}

const buttonStyle = {
  gridColumn: "1 / -1",
  padding: "10px",
  borderRadius: 6,
  border: "none",
  background: "#2563eb",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 500,
}
