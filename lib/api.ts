const API_URL = "http://localhost:8000/api";



export const registerUser = async (data: any) => {
  const res = await fetch(`${API_URL}/register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const loginUser = async (data: any) => {
  const res = await fetch(`${API_URL}/token/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getUserDetails = async () => {

  const res = await fetch(`${API_URL}/me/`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Unauthorized");
  }

  return res.json();
};

export const logoutUser = async () => {
  await fetch(`${API_URL}/logout/`, {
    method: "POST",
    credentials: "include", // 🔥 MUST include
  });
};


export const getTasks = async (page=1) => {
  const res = await fetch(`${API_URL}/tasks/?page=${page}`, {
    credentials: "include"
  });

  return res.json();
};

export const createTask = async (data: any) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/tasks/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return res.json();
};

export const toggleTask = async (id: number, is_done: boolean) => {
  const token = localStorage.getItem("token");

  await fetch(`${API_URL}/tasks/${id}/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    credentials: "include",    
    body: JSON.stringify({ is_done }),
  });
};

export const getPublicData = async ( page=1 ) => {
  const res = await fetch(`${API_URL}/public-tasks?page=${page}`, {
    cache: "no-store", // always fresh
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
};