import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:44393/api", // URL backend ASP.NET Core
});

export default api;
