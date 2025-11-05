import axios from "axios";

// Setting base path for API
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default API;
