const API_BASE_URL = "http://127.0.0.1:8000/myapp/";

export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("caresphere_token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Token ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            data?.error ||
            data?.detail ||
            "Something went wrong. Please try again."
        );
    }

    return data;
}