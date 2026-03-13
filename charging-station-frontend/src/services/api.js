import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.1.4:5000"
});

export const getStations = () => API.get("/api/stations");
export const createStation = (data) => API.post("/api/stations", data);
export const updateStation = (id, data) => API.put(`/api/stations${id}`, data);
export const deleteStation = (id) => API.delete(`/api/stations${id}`);