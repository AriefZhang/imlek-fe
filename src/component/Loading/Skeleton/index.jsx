import React from "react"

export function Skeleton({
  width = "100%",
  height = 14,
  radius = 6,
  className,
}) {
  return (
    <>
      <div
        style={{
          width,
          height,
          borderRadius: radius,
          background: "linear-gradient(90deg,#eee,#f5f5f5,#eee)",
          backgroundSize: "200% 100%",
          animation: "skeleton-loading 1.4s ease infinite",
        }}
        className={className}
      />
      <style>
        {`
          @keyframes skeleton-loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}
      </style>
    </>
  )
}

export function HistoryRowSkeleton() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr auto auto",
        gap: 8,
        padding: 12,
        border: "1px solid #ddd",
        borderRadius: 6,
      }}
    >
      <Skeleton width='100%' />
      <Skeleton width='80%' />
      <Skeleton width={60} />
      <Skeleton width={80} />
    </div>
  )
}
