// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;





// import React, { useEffect, useState } from "react";

// function App() {
//   const [comments, setComments] = useState([]);

//   // Fetch comments from Flask API
//   useEffect(() => {
//     fetch("/api/comments/")
//       .then((res) => {
//         if (!res.ok) {
//         throw new Error("Network response was not ok " + res.status);
//       }
//       return res.json();
//     })
//     .then((data) => setComments(data))
//     .catch((err) => console.error("Error fetching comments:", err));
//   }, []);

//   return (
//     <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
//       <h1>Comments</h1>
//       {comments === null ? (
//       <p>Loading comments...</p>
//     ) : comments.length === 0 ? (
//       <p>No comments yet</p>
//     ) : (
//       <ul>
//         {comments.map((c) => (
//           <li key={c.id}>{c.text}</li>
//         ))}
//       </ul>
//     )}
//     </div>
//   );
// }
// export default App;




import React from "react";
import Comments from "./Comments";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", fontFamily: "Arial, sans-serif", marginTop: "1rem" }}>Flask + React Comments</h1>
      <Comments />
    </div>
  );
}

export default App;

