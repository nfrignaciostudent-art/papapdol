import React, { useState } from "react";
import "./App.css";

// Sample comments pool
const sampleComments = [
  { author: "Alice", text: "Wow, beautiful shot!" },
  { author: "Bob", text: "I love this!" },
  { author: "Charlie", text: "Great picture! Where was this taken?" },
  { author: "Diana", text: "Amazing view, thanks for sharing." },
  { author: "Ethan", text: "Looks awesome!" },
];

// Function to pick 1-3 random comments
function getRandomComments() {
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = sampleComments.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export default function App() {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Nhico Francis R. Ignacio",
      content: "Nature",
      image:
        "https://s3-eu-west-1.amazonaws.com/blog-ecotree/blog/0001/01/ad46dbb447cd0e9a6aeecd64cc2bd332b0cbcb79.jpeg",
      createdAt: new Date().toLocaleString(),
      comments: getRandomComments(),
    },
    {
      id: 2,
      author: "Nhico Francis R. Ignacio",
      content: "University of the Assumption",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Pampangajf3325a_04.JPG/1280px-Pampangajf3325a_04.JPG",
      createdAt: new Date().toLocaleString(),
      comments: getRandomComments(),
    },
  ]);

  const handlePost = () => {
    if (!author || !content) {
      alert("Please fill in both author and content!");
      return;
    }

    const newPost = {
      id: Date.now(),
      author,
      content,
      image,
      createdAt: new Date().toLocaleString(),
      comments: getRandomComments(),
    };

    setPosts([newPost, ...posts]);
    setAuthor("");
    setContent("");
    setImage("");
  };

  return (
    <div className="app">
      <h1>News Feed</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button onClick={handlePost}>Post</button>
      </div>

      <div className="feed">
        {posts.map((post) => (
          <div className="card" key={post.id}>
            <p className="author">{post.author}</p>
            <p className="content">{post.content}</p>
            {post.image && <img src={post.image} alt="Post" />}
            <p className="timestamp">Created At: {post.createdAt}</p>

            {/* Comments */}
            <div className="comments">
              {post.comments.map((comment, idx) => (
                <div className="comment" key={idx}>
                  <p className="comment-author">{comment.author}</p>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
