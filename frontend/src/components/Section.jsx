import React, { useState } from "react"

export default function Section({
  title,
  defaultOpen = true,
  children
}) {

  const [open, setOpen] = useState(defaultOpen)

  return (
    <div style={{ marginBottom: "10px" }}>

      {/* HEADER */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          cursor: "pointer",
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          gap: "6px"
        }}
      >
        <span style={{
          transform: open ? "rotate(90deg)" : "rotate(0deg)",
          transition: "0.2s"
        }}>
          ▶
        </span>

        {title.toUpperCase()}
      </div>

      {/* CONTENT */}
      {open && (
        <div style={{ marginLeft: "12px", marginTop: "5px" }}>
          {children}
        </div>
      )}

    </div>
  )
}