const API_BASE = "http://localhost:8080/api";

// Centralized helper
async function request(endpoint) {
  const response = await fetch(`${API_BASE}${endpoint}`);
  if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
  return response.json();
}

// Ensure both are exported explicitly
export const getBrand = () => request('/brand');
export const getMenu = () => request('/menu');