const express = require("express")
const cors = require("cors")
const axios = require("axios")
const PQueue = require("p-queue")
const { getCollections, saveCollections } = require("./storage")

const app = express()
app.use(cors())
app.use(express.json())

// Single request
app.post("/request", async (req, res) => {
  try {
    const { method, url, headers, body } = req.body

    const response = await axios({
      method,
      url,
      headers,
      data: body
    })

    res.json({
      status: response.status,
      data: response.data
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// High-speed runner
app.post("/runCollection", async (req, res) => {

  const queue = new PQueue({ concurrency: 50 })
  const results = []

  const { requests, data = [] } = req.body

  const runSingle = async (r, vars) => {

    let url = r.url

    // 🔥 Replace variables in URL
    Object.keys(vars).forEach(key => {
      url = url.replace(`{{${key}}}`, vars[key])
    })

    try {
      const response = await axios({
        method: r.method,
        url
      })

      return {
        name: r.name,
        status: response.status
      }

    } catch (err) {
      return {
        name: r.name,
        error: err.message
      }
    }
  }

  for (let vars of (data.length ? data : [{}])) {
    for (let r of requests) {
      queue.add(async () => {
        const result = await runSingle(r, vars)
        results.push(result)
      })
    }
  }

  await queue.onIdle()

  res.json(results)
})

// Import Postman JSON
app.post("/import", (req, res) => {

  const collection = req.body
  const requests = []

  function walk(items) {
    items.forEach(i => {
      if (i.request) {
        requests.push({
          name: i.name,
          method: i.request.method,
          url: i.request.url.raw
        })
      }
      if (i.item) walk(i.item)
    })
  }

  walk(collection.item)

  res.json(requests)
})

// Get collections
app.get("/collections", (req, res) => {
  const data = getCollections()
  console.log("📦 Returning collections:", data)
  res.json(data)
})

// Save new request
app.post("/collections", (req, res) => {
  console.log("💾 Saving:", req.body)

  const collections = getCollections()

  collections.push(req.body)

  saveCollections(collections)

  res.json({ message: "Saved" })
})

// Delete request
app.delete("/collections/:index", (req, res) => {

  const index = parseInt(req.params.index)
  const collections = getCollections()
  collections.splice(index, 1)
  saveCollections(collections)
  res.json({ message: "Deleted" })
})

//update request
app.put("/collections/:index", (req, res) => {

  const index = parseInt(req.params.index)
  const collections = getCollections()
  collections[index] = req.body
  saveCollections(collections)
  res.json({ message: "Updated" })
})

app.listen(4000, () => console.log("Backend running"))