import axios from "axios";

export const allowedDomains = "https://jsonplaceholder.typicode.com";

const apiClient = axios.create({
  baseURL: allowedDomains,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error("Request to unallowed domain");
  }

  return config;
});

export default apiClient;
