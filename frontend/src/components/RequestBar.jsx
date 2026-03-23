import React from "react"

import ColorButton from "./ColorButton"

export default function RequestBar({
  method,
  setMethod,
  url,
  setUrl,
  send,
  save,
  handleImport
}) {

  const getColor = () => {
    switch (method) {
      case "GET": return "#61affe"
      case "POST": return "#49cc90"
      case "PUT": return "#fca130"
      case "DELETE": return "#f93e3e"
      default: return "#ccc"
    }
  }

  return (
    <div style={{
      display: "flex",
      gap: "10px",
      padding: "10px",
      borderBottom: "1px solid #ddd",
      alignItems: "center"
    }}>

      {/* METHOD */}
      <select
        value={method}
        onChange={e => setMethod(e.target.value)}
        style={{
          padding: "6px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          color: getColor(),
          fontWeight: "bold"
        }}
      >
        <option>GET</option>
        <option>POST</option>
        <option>PUT</option>
        <option>DELETE</option>
      </select>

      {/* URL */}
      <input
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
        value={url}
        placeholder="Enter request URL"
        onChange={e => setUrl(e.target.value)}
      />

      {/* SEND */}
      <ColorButton
        onClick={send}
        style={{
          background: "#007bff",
          color: "white",
          border: "none",
          padding: "6px 10px",
          cursor: "pointer",
          borderRadius: "4px",
          transition: "0.2s"
        }}
onMouseEnter={(e) => e.target.style.background = "#0056b3"}
onMouseLeave={(e) => e.target.style.background = "#007bff"}
      >
        Send
      </ColorButton>

      {/* SAVE (optional) */}
      {save && (
        <ColorButton
          onClick={save}
        style={{
          background: "#007bff",
          color: "white",
          border: "none",
          padding: "6px 10px",
          cursor: "pointer",
          borderRadius: "4px",
          transition: "0.2s"
        }}
onMouseEnter={(e) => e.target.style.background = "#random"}
onMouseLeave={(e) => e.target.style.background = "#random"}
        >
          Save
        </ColorButton>
      )}

      {/* IMPORT (optional) */}
      {handleImport && (
        <input
          type="file"
          onChange={handleImport}
          style={{ fontSize: "12px" }}
        />
      )}

    </div>
  )
}