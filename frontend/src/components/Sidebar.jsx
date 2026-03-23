import React, { useState } from "react"
import Section from "./Section"
import ColorButton from "./ColorButton"

const getRandomColor = () => {
  const letters = "0123456789ABCDEF"
  let color = "#"
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

export default function Sidebar({
  collections,
  onSelect,
  onDelete,
  onEdit,
  selected,
  setSelected
}) {

  const [open, setOpen] = useState({
    collections: true,
    env: false,
    specs: false,
    flows: false
  })

  return (
    <div style={{
      width: "260px",
      background: "#1e1e1e",
      color: "white",
      padding: "10px"
    }}>

      <Section
        title="Collections"
        open={open.collections}
        toggle={() => setOpen({ ...open, collections: !open.collections })}
      >

        {collections.map((item, i) => (
  <div
    key={i}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "5px",
      padding: "6px",
      borderRadius: "6px",
      transition: "0.2s",
      cursor: "pointer",
      background: selected.includes(i) ? "#444" : "#1e1e1e"
    }}
    onMouseEnter={(e) => {
      if (!selected.includes(i)) {
        e.currentTarget.style.background = "#2a4a7a"
      }
      e.currentTarget.style.transform = "scale(1.02)"
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = selected.includes(i) ? "#444" : "#1e1e1e"
      e.currentTarget.style.transform = "scale(1)"
    }}
  >

    {/* Checkbox */}
    <input
      type="checkbox"
      checked={selected.includes(i)}
      onChange={(e) => {
        e.stopPropagation()
        if (e.target.checked) {
          setSelected([...selected, i])
        } else {
          setSelected(selected.filter(x => x !== i))
        }
      }}
    />

    {/* API Name */}
    <span
      style={{ flex: 1, color: "#ddd", fontSize: "13px" }}
      onClick={() => onSelect(item)}
    >
      <b style={{ color: "#61affe" }}>{item.method}</b> {item.name}
    </span>

    {/* Edit */}
    <ColorButton
      onClick={(e) => {
        e.stopPropagation()
        onEdit(item, i)
      }}
    >
      ✏
    </ColorButton>

    {/* Delete */}
    <ColorButton
      onClick={(e) => {
        e.stopPropagation()
        onDelete(i)
      }}
    >
      🗑
    </ColorButton>

  </div>
))}

      </Section>

      <Section title="Environments" open={open.env}
        toggle={() => setOpen({ ...open, env: !open.env })} />

      <Section title="Specs" open={open.specs}
        toggle={() => setOpen({ ...open, specs: !open.specs })} />

      <Section title="Flows" open={open.flows}
        toggle={() => setOpen({ ...open, flows: !open.flows })} />

    </div>
  )
}