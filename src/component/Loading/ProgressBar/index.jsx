import React from "react"

export default function ProgressBar({ progress }) {
  return (
    <div style={loadingWrapperStyle}>
      <div style={loadingTextStyle}>Loading… {progress ?? 0}%</div>

      <div style={progressTrackStyle}>
        <div
          style={{
            ...progressBarStyle,
            width: `${Math.min(progress ?? 0, 100)}%`,
          }}
        />
      </div>
    </div>
  )
}

const loadingWrapperStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
  maxWidth: 320,
}

const loadingTextStyle = {
  fontSize: 12,
  color: "#374151",
}

const progressTrackStyle = {
  width: "100%",
  height: 8,
  background: "#e5e7eb",
  borderRadius: 999,
  overflow: "hidden",
}

const progressBarStyle = {
  height: "100%",
  background: "#2563eb",
  borderRadius: 999,
  transition: "width 0.25s ease",
}
