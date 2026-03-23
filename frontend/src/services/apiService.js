import axios from "axios"

const BASE = "http://localhost:4000"

export const sendRequestAPI = (data) =>
  axios.post(`${BASE}/request`, data)

export const runCollectionAPI = (data) =>
  axios.post(`${BASE}/runCollection`, data)

export const importCollectionAPI = (data) =>
  axios.post(`${BASE}/import`, data)