import axios from "axios"

const BASE = "http://localhost:4000/collections"

export const getCollectionsAPI = () =>
  axios.get(BASE)

export const saveCollectionAPI = (data) =>
  axios.post(BASE, data)

export const updateCollectionAPI = (index, data) =>
  axios.put(`${BASE}/${index}`, data)

export const deleteCollectionAPI = (index) =>
  axios.delete(`${BASE}/${index}`)