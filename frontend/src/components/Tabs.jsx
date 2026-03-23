import React, { useState } from "react"

export default function Tabs({ headers, setHeaders, body, setBody }) {

  const [tab, setTab] = useState("headers")

  return (
    <div style={{ padding: "10px" }}>
      <div style={{ display: "flex", gap: "15px" }}>
        {["headers", "body"].map(t => (
          <div key={t} onClick={() => setTab(t)}>
            {t}
          </div>
        ))}
      </div>

      {tab === "headers" && headers?.map((h, i) => (
        <div key={i}>
          <input
  value={h.key}
  onChange={(e) => {
    const copy = [...headers]
    copy[i].key = e.target.value
    setHeaders(copy)
  }}
/>

<input
  value={h.value}
  onChange={(e) => {
    const copy = [...headers]
    copy[i].value = e.target.value
    setHeaders(copy)
  }}
/>
        </div>
      ))}

      {tab === "body" && (
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      )}
    </div>
  )
}