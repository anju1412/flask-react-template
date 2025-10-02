import React, { useState, useEffect } from "react";

import {
  getComments as apiGetComments,
  addComment as apiAddComment,
  editComment as apiEditComment,
  deleteComment as apiDeleteComment
} from "./api/commentsApi";

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [newText, setNewText] = useState("");

  // Fetch comments on load
  useEffect(() => {
    apiGetComments()
    .then(data => setComments(data))
    .catch(err => { console.error("getComments error:", err); setComments([]); });
  }, []);

  // Add a comment
  const handleAdd = async () => {
    const text = (newText || "").trim();
    if (!text) return alert("Type a comment first.");
    try {
      const created = await apiAddComment(text);
      setComments(prev => [...prev, created]);
      setNewText("");
    } catch (err) {
      console.error("Add failed:", err);
      alert("Failed to add comment — check console for details.");
    }
  };
  // const addComment = () => {
  //   if (!newText) return;
  //   fetch("/api/comments/", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ text: newText }),
  //   })
  //     .then(res => res.json())
  //     .then(newComment => {
  //       setComments([...comments, newComment]);
  //       setNewText("");
  //     });
  // };



  // Edit a comment
 const handleEdit = async (id) => {
    const oldText = comments.find(c => c.id === id)?.text || "";
    const newVal = prompt("Edit comment:", oldText);
    if (!newVal) return;
    try {
      const updated = await apiEditComment(id, newVal);
      setComments(prev => prev.map(c => (c.id === id ? updated : c)));
    } catch (err) {
      console.error("Edit failed:", err);
      alert("Failed to edit comment.");
    }
  };
  // const editComment = (id) => {
  //   const updatedText = prompt("Edit comment:", comments.find(c => c.id === id).text);
  //   if (!updatedText) return;
  //   fetch(`/api/comments/${id}`, {
  //     method: "PUT",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ text: updatedText }),
  //   })
  //     .then(res => res.json())
  //     .then(updated => {
  //       setComments(comments.map(c => (c.id === id ? updated : c)));
  //     });
  // };

  // Delete a comment
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await apiDeleteComment(id);
      setComments(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete comment.");
    }
  };

  if (comments === null) return <p>Loading comments...</p>;
  if (comments.length === 0) return <p>No comments yet</p>;
  // const deleteComment = (id) => {
  //   fetch(`/api/comments/${id}`, { method: "DELETE" })
  //     .then(() => setComments(comments.filter(c => c.id !== id)));
  // };

  return (
    <div style={{ maxWidth: 700, margin: "2rem auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Comments</h2>
      <ul>
        {comments.map(c => (
          <li key={c.id} style={{ marginBottom: 8 }}>
            {c.text}{" "}
            <button onClick={() => handleEdit(c.id)}>Edit</button>{" "}
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 12 }}>
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          placeholder="Type new comment"
          style={{ padding: 8, width: "70%" }}
        />
        <button onClick={handleAdd} style={{ padding: "8px 12px", marginLeft: 8 }}>Add Comment</button>
      </div>
    </div>
  );
}
