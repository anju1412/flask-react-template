// frontend/src/api/commentsApi.js
const API_BASE = ""; // leave blank if using proxy in package.json

export async function getComments() {
  const res = await fetch(API_BASE + "/api/comments/");
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
}

export async function addComment(text) {
  const res = await fetch(API_BASE + "/api/comments/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("Failed to add comment");
  return res.json();
}

export async function editComment(id, text) {
  const res = await fetch(API_BASE + `/api/comments/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("Failed to edit comment");
  return res.json();
}

export async function deleteComment(id) {
  const res = await fetch(API_BASE + `/api/comments/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete comment");
  return res.json();
}
