import { useState } from "react";
import api from "../../api/axios";

export default function Post({ post: initialPost }) {
  const [post, setPost] = useState(initialPost);
  const [comment, setComment] = useState("");

  const handleLike = async () => {
    try {
      const { data } = await api.post(`/posts/${post._id}/like`);
      setPost(data);
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const { data } = await api.post(`/posts/${post._id}/comment`, {
        text: comment,
      });
      setPost(data);
      setComment("");
    } catch (error) {
      console.error("Error commenting:", error);
    }
  };

  // Safety check for user data
  if (!post.user) {
    return null;
  }

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px",
        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "12px" }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#e4e6eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "12px",
            fontSize: "14px",
            fontWeight: "600",
            color: "#1877f2",
          }}
        >
          {post.user.firstName?.[0]}
          {post.user.lastName?.[0]}
        </div>
        <div>
          <div style={{ fontWeight: "600" }}>
            {post.user.firstName} {post.user.lastName}
          </div>
          <div style={{ fontSize: "13px", color: "#65676b" }}>
            {new Date(post.createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      <p style={{ marginBottom: "12px" }}>{post.content}</p>

      {post.image && (
        <img
          src={`http://localhost:5000${post.image}`}
          alt="Post"
          style={{ width: "100%", borderRadius: "8px", marginBottom: "12px" }}
        />
      )}

      <div
        style={{
          borderTop: "1px solid #e4e6eb",
          paddingTop: "8px",
          display: "flex",
          gap: "12px",
        }}
      >
        <button
          onClick={handleLike}
          style={{
            flex: 1,
            padding: "8px",
            backgroundColor: "transparent",
            border: "none",
            color: post.likes.length > 0 ? "#1877f2" : "#65676b",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          👍 Like ({post.likes.length})
        </button>
        <button
          style={{
            flex: 1,
            padding: "8px",
            backgroundColor: "transparent",
            border: "none",
            color: "#65676b",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          💬 Comment ({post.comments.length})
        </button>
      </div>

      {post.comments.length > 0 && (
        <div
          style={{
            marginTop: "12px",
            borderTop: "1px solid #e4e6eb",
            paddingTop: "12px",
          }}
        >
          {post.comments.map((c, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: "8px",
                backgroundColor: "#f0f2f5",
                padding: "8px 12px",
                borderRadius: "18px",
              }}
            >
              {c.user ? (
                <>
                  <div style={{ fontWeight: "600", fontSize: "13px" }}>
                    {c.user.firstName} {c.user.lastName}
                  </div>
                  <div style={{ fontSize: "15px" }}>{c.text}</div>
                </>
              ) : (
                <div style={{ fontSize: "15px", color: "#65676b" }}>
                  [Deleted User]: {c.text}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={handleComment}
        style={{ marginTop: "12px", display: "flex", gap: "8px" }}
      >
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{
            flex: 1,
            padding: "8px 12px",
            border: "1px solid #ddd",
            borderRadius: "18px",
            fontSize: "15px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#1877f2",
            color: "white",
            border: "none",
            borderRadius: "18px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
