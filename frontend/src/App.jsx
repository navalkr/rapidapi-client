import React, { useState, useEffect } from "react"

import Sidebar from "./components/Sidebar"
import TabBar from "./components/TabBar"
import RequestBar from "./components/RequestBar"
import Tabs from "./components/Tabs"
import ResponseViewer from "./components/ResponseViewer"
import Runner from "./components/Runner"

import {
  getCollectionsAPI,
  saveCollectionAPI,
  updateCollectionAPI,
  deleteCollectionAPI
} from "./services/collectionService"

import {
  sendRequestAPI,
  importCollectionAPI
} from "./services/apiService"

export default function App() {

  const [tabs, setTabs] = useState([
    {
      id: Date.now(),
      method: "GET",
      url: "",
      headers: [{ key: "", value: "" }],
      body: ""
    }
  ])

  const [response, setResponse] = useState("")
  const [collections, setCollections] = useState([])
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const [editIndex, setEditIndex] = useState(null)
  const [selected, setSelected] = useState([])

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0]

  useEffect(() => {
    fetchCollections()
  }, [])

  const fetchCollections = async () => {
    try {
      const res = await getCollectionsAPI()
      setCollections(res.data)
    } catch (err) {
      console.error(err)
      setCollections([])
    }
  }

  const deleteRequest = async (index) => {
    await deleteCollectionAPI(index)
    fetchCollections()
  }

  const handleSelect = (item) => {
    updateTab({
      method: item.method || "GET",
      url: item.url || "",
      headers: Object.entries(item.headers || {}).map(([k, v]) => ({ key: k, value: v })),
      body: item.body ? JSON.stringify(item.body, null, 2) : ""
    })
  }

  const handleEdit = (item, index) => {
    setEditIndex(index)

    updateTab({
      method: item.method,
      url: item.url,
      headers: Object.entries(item.headers || {}).map(([k, v]) => ({ key: k, value: v })),
      body: item.body ? JSON.stringify(item.body, null, 2) : ""
    })
  }

  const sendRequest = async () => {

    const headersObj = {}
    currentTab.headers.forEach(h => {
      if (h.key) headersObj[h.key] = h.value
    })

    let parsedBody = null
    try {
      parsedBody = currentTab.body ? JSON.parse(currentTab.body) : null
    } catch {
      alert("Invalid JSON body")
      return
    }

    try {
      const res = await sendRequestAPI({
        method: currentTab.method,
        url: currentTab.url,
        headers: headersObj,
        body: parsedBody
      })

      setResponse(JSON.stringify(res.data, null, 2))
    } catch (err) {
      setResponse(JSON.stringify(err.response?.data || err.message, null, 2))
    }
  }

  const saveRequest = async () => {

    if (!currentTab) return

    const headersObj = {}
    currentTab.headers?.forEach(h => {
      if (h.key) headersObj[h.key] = h.value
    })

    let parsedBody = null
    try {
      parsedBody = currentTab.body ? JSON.parse(currentTab.body) : null
    } catch {
      alert("Invalid JSON")
      return
    }

    const payload = {
      name: currentTab.url || "Untitled",
      method: currentTab.method,
      url: currentTab.url,
      headers: headersObj,
      body: parsedBody
    }

    if (editIndex !== null && editIndex >= 0) {
      await updateCollectionAPI(editIndex, payload)
      setEditIndex(null)
    } else {
      await saveCollectionAPI(payload)
    }

    fetchCollections()
  }

  const handleImport = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const text = await file.text()
    const json = JSON.parse(text)

    const res = await importCollectionAPI(json)

    for (let req of res.data) {
      await saveCollectionAPI(req)
    }

    fetchCollections()
    alert("Collection imported successfully!")
  }

  const updateTab = (updates) => {
    setTabs(tabs.map(t =>
      t.id === activeTab ? { ...t, ...updates } : t
    ))
  }

  const addTab = () => {
    const newTab = {
      id: Date.now(),
      method: "GET",
      url: "",
      headers: [{ key: "", value: "" }],
      body: ""
    }

    setTabs([...tabs, newTab])
    setActiveTab(newTab.id)
  }

  const closeTab = (id) => {
    const newTabs = tabs.filter(t => t.id !== id)
    setTabs(newTabs)

    if (id === activeTab && newTabs.length) {
      setActiveTab(newTabs[0].id)
    }
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      <Sidebar
        collections={collections}
        onSelect={handleSelect}
        onDelete={deleteRequest}
        onEdit={handleEdit}
        selected={selected}
        setSelected={setSelected}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

        <TabBar
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          addTab={addTab}
          closeTab={closeTab}
        />

        <RequestBar
          method={currentTab?.method || "GET"}
          setMethod={(val) => updateTab({ method: val })}
          url={currentTab?.url || ""}
          setUrl={(val) => updateTab({ url: val })}
          send={sendRequest}
          save={saveRequest}
          handleImport={handleImport}
        />

        <Tabs
          headers={currentTab?.headers || [{ key: "", value: "" }]}
          setHeaders={(val) => updateTab({ headers: val })}
          body={currentTab?.body || ""}
          setBody={(val) => updateTab({ body: val })}
        />

        <ResponseViewer response={response} />

        <Runner
          collections={collections.filter((_, i) => selected.includes(i))}
        />

      </div>
    </div>
  )
}