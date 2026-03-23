import React from "react"
import ColorButton from "./ColorButton"

export default function TabBar({ tabs, activeTab, setActiveTab, addTab, closeTab }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px", background: "#f4f4f4", borderBottom: "1px solid #ddd" }}>
      {tabs.map(tab => (
        <div
          key={tab.id}
          style={{
            padding: "6px 10px",
            borderRadius: "4px",
            cursor: "pointer",
            background: tab.id === activeTab ? "#d6eaff" : "#fff",
            border: tab.id === activeTab ? "1px solid #5b9cff" : "1px solid #ccc",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.url || "Untitled"}
          <span
            onClick={(e) => {
              e.stopPropagation()
              closeTab(tab.id)
            }}
            style={{ marginLeft: "4px", color: "#d00", cursor: "pointer", fontWeight: "bold" }}
          >
            ×
          </span>
        </div>
      ))}
      <ColorButton onClick={addTab} style={{ padding: "6px 10px" }}>+ Tab</ColorButton>
    </div>
  )
}
