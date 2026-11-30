import axios from "axios";

const api = axios.create({
  baseURL: "https://swapi.info/api/people",
});

export default api;