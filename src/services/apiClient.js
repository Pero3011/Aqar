const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

async function parseResponse(res) {
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  return data;
}

function extractErrorMessage(data, fallback) {
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (typeof data.message === "string") return data.message;
  if (typeof data.title === "string") return data.title;
  if (data.errors && typeof data.errors === "object") {
    const first = Object.values(data.errors).flat().find((v) => typeof v === "string");
    if (first) return first;
  }
  return fallback;
}

export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    headers,
    ...rest
  } = options;

  const url = API_BASE_URL + path;
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(url, {
    method,
    credentials: "include",
    headers: {
      ...(body !== undefined && !isFormData ? { "Content-Type": "application/json" } : {}),
      ...(headers || {}),
    },
    body: body !== undefined ? (isFormData ? body : JSON.stringify(body)) : undefined,
    ...rest,
  });

  const data = await parseResponse(res);

  if (!res.ok) {
    const error = new Error(extractErrorMessage(data, "Request failed (" + res.status + ")"));
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export { API_BASE_URL };
