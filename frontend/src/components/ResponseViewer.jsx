import React from "react"

export default function ResponseViewer({ response }) {

  let formatted = response

  // Try formatting JSON nicely
  try {
    formatted = JSON.stringify(JSON.parse(response), null, 2)
  } catch {
    // keep raw if not JSON
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100%",
      borderTop: "1px solid #ddd"
    }}>

      {/* HEADER */}
      <div style={{
        padding: "8px 10px",
        background: "#f5f5f5",
        borderBottom: "1px solid #ddd",
        fontWeight: "bold"
      }}>
        Response
      </div>

      {/* BODY */}
      <pre style={{
        flex: 1,
        background: "#111",
        color: "#0f0",
        padding: "10px",
        margin: 0,
        overflow: "auto",
        fontSize: "13px"
      }}>
        {response ? formatted : "No response yet..."}
      </pre>

    </div>
  )
}