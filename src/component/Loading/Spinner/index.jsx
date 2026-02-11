import React from "react"

export default function Spinner({
  size = 24,
  color = "#2563eb",
  label = "Loading...",
}) {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: size,
            height: size,
            border: `3px solid #e5e7eb`,
            borderTop: `3px solid ${color}`,
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <span style={{ fontSize: 12 }}>{label}</span>
      </div>

      <style>
        {`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </>
  )
}
