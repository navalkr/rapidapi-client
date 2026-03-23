import React, { useState } from "react"
import { runCollectionAPI } from "../services/apiService"
import ColorButton from "./ColorButton"

export default function Runner({ collections }) {

  const [results, setResults] = useState([])
  const [fileData, setFileData] = useState([])
  const [preview, setPreview] = useState([])

  const handleFile = async (e) => {
    const file = e.target.files[0]
    const text = await file.text()

    let parsed = []

    if (file.name.endsWith(".json")) {
      parsed = JSON.parse(text)
    }

    if (file.name.endsWith(".csv")) {
      const [headers, ...rows] = text.split("\n")
      const keys = headers.split(",")

      parsed = rows.map(r => {
        const values = r.split(",")
        return Object.fromEntries(keys.map((k, i) => [k.trim(), values[i]?.trim()]))
      })
    }

    setFileData(parsed)
    setPreview(parsed.slice(0, 5))
  }

  const run = async () => {
    const res = await runCollectionAPI({
      requests: collections,
      data: fileData
    })

    setResults(res.data)
  }

  return (
    <div style={{ padding: "10px" }}>
      <h3>Runner</h3>

      <input type="file" onChange={handleFile} />
      <ColorButton onClick={run}>Run</ColorButton>

      <pre>{JSON.stringify(preview, null, 2)}</pre>

      {results.map((r, i) => (
        <div key={i}>
          {r.name} → {r.status || r.error}
        </div>
      ))}
    </div>
  )
}