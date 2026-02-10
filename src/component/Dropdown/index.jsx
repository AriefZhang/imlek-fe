import React from "react"

export default function Dropdown({
  value,
  options = [],
  placeholder = "Select",
  onChange,
  disabled = false,
}) {
  return (
    <select
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.value)}
      style={selectStyle}
    >
      <option value='' disabled>
        {placeholder}
      </option>

      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

const selectStyle = {
  padding: "2px 6px",
  borderRadius: 6,
  border: "1px solid #e5e7eb",
  fontSize: 14,
  outline: "none",
  background: "#fff",
  height: 32,
  width: 90,
}
