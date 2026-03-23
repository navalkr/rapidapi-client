import React, { useState } from "react"

// Utility
const getRandomColor = () => {
  const letters = "0123456789ABCDEF"
  let color = "#"
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

export default function ColorButton({ children, onClick }) {

  const [bgColor, setBgColor] = useState("#3498db")

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setBgColor(getRandomColor())}
      onMouseLeave={() => setBgColor("#3498db")}
      style={{
        backgroundColor: bgColor,
        color: "#fff",
        padding: "6px 10px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        transition: "0.3s"
      }}
    >
      {children}
    </button>
  )
}