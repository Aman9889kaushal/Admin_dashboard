import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export function authHeaders(token) {
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
}

export async function fetchProtected(path, token) {
  return axios.get(`${API_BASE}${path}`, authHeaders(token));
}
