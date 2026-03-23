const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "collections.json")

function getCollections() {
  if (!fs.existsSync(filePath)) return []
  return JSON.parse(fs.readFileSync(filePath))
}

function saveCollections(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

module.exports = { getCollections, saveCollections }