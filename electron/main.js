const { app, BrowserWindow } = require("electron")
const path = require("path")

let mainWindow

function createWindow() {

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  const startURL = "http://localhost:5173"

  // 🔥 Load frontend
  mainWindow.loadURL(startURL)

  // 🔥 Open DevTools ALWAYS (for debugging)
  mainWindow.webContents.openDevTools()

  // 🔥 Log if page fails to load
  mainWindow.webContents.on("did-fail-load", (event, errorCode, errorDescription) => {
    console.error("❌ Failed to load:", errorDescription)
  })

  // 🔥 Log when page is ready
  mainWindow.webContents.on("did-finish-load", () => {
    console.log("✅ UI Loaded Successfully")
  })
}

app.whenReady().then(() => {

  // 🔥 Add slight delay to ensure Vite is ready
  setTimeout(createWindow, 2000)

})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})