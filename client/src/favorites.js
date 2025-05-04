// src/favorites.js

const BACKEND = process.env.NODE_ENV === "development"
  ? "http://127.0.0.1:5000"
  : "https://tsbackend-4qae.onrender.com";

export const saveStock = async (token, userId, ticker) => {
  const res = await fetch(`${BACKEND}/api/save-stock`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ user_id: userId, stock: ticker }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to save favorite: ${text}`);
  }
};

export const fetchFavorites = async (token, userId) => {
  const res = await fetch(`${BACKEND}/api/favorites?user_id=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch favorites: ${text}`);
  }
  return await res.json();
};

export const deleteFavorite = async (token, userId, ticker) => {
    const res = await fetch(`${BACKEND}/api/favorites`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ user_id: userId, ticker }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to delete favorite: ${text}`);
    }
    return await res.json();
  };