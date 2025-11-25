import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../api/axios";

export default function Post({ post: initialPost }) {
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(initialPost);
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);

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
      setShowComments(true);
    } catch (error) {
      console.error("Error commenting:", error);
    }
  };

  if (!post.user) return null;

  const isLiked = post.likes.includes(user?.id);

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "box-shadow 0.2s",
      }}
      onMouseOver={(e) =>
        (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)")
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)")
      }
    >
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "12px",
            fontSize: "16px",
            fontWeight: "600",
            color: "white",
          }}
        >
          {post.user.firstName?.[0]}
          {post.user.lastName?.[0]}
        </div>
        <div>
          <div style={{ fontWeight: "600", fontSize: "15px" }}>
            {post.user.firstName} {post.user.lastName}
          </div>
          <div style={{ fontSize: "13px", color: "#65676b" }}>
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>

      <p
        style={{
          marginBottom: "16px",
          fontSize: "15px",
          lineHeight: "1.6",
          color: "#050505",
        }}
      >
        {post.content}
      </p>

      {post.image && (
        <img
          src={`http://localhost:5000${post.image}`}
          alt="Post"
          style={{
            width: "100%",
            borderRadius: "12px",
            marginBottom: "16px",
            cursor: "pointer",
          }}
        />
      )}

      {(post.likes.length > 0 || post.comments.length > 0) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid #e4e6eb",
            marginBottom: "8px",
            fontSize: "14px",
            color: "#65676b",
          }}
        >
          {post.likes.length > 0 && (
            <span>
              👍 {post.likes.length}{" "}
              {post.likes.length === 1 ? "like" : "likes"}
            </span>
          )}
          {post.comments.length > 0 && (
            <span
              style={{ cursor: "pointer" }}
              onClick={() => setShowComments(!showComments)}
            >
              {post.comments.length}{" "}
              {post.comments.length === 1 ? "comment" : "comments"}
            </span>
          )}
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: "8px",
          paddingBottom: "12px",
          borderBottom: "1px solid #e4e6eb",
        }}
      >
        <button
          onClick={handleLike}
          style={{
            flex: 1,
            padding: "10px",
            backgroundColor: "transparent",
            border: "none",
            color: isLiked ? "#667eea" : "#65676b",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
            borderRadius: "8px",
            transition: "background-color 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#f0f2f5")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          <span>{isLiked ? "👍" : "👍🏻"}</span> Like
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          style={{
            flex: 1,
            padding: "10px",
            backgroundColor: "transparent",
            border: "none",
            color: "#65676b",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
            borderRadius: "8px",
            transition: "background-color 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#f0f2f5")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          <span>💬</span> Comment
        </button>
      </div>
      {showComments && post.comments.length > 0 && (
        <div style={{ marginTop: "16px" }}>
          {post.comments.map((c, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: "12px",
                display: "flex",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "white",
                  flexShrink: 0,
                }}
              >
                {c.user?.firstName?.[0]}
                {c.user?.lastName?.[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    backgroundColor: "#f0f2f5",
                    padding: "10px 14px",
                    borderRadius: "18px",
                    display: "inline-block",
                  }}
                >
                  {c.user ? (
                    <>
                      <div
                        style={{
                          fontWeight: "600",
                          fontSize: "13px",
                          marginBottom: "2px",
                        }}
                      >
                        {c.user.firstName} {c.user.lastName}
                      </div>
                      <div style={{ fontSize: "15px", lineHeight: "1.4" }}>
                        {c.text}
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize: "15px", color: "#65676b" }}>
                      [Deleted User]: {c.text}
                    </div>
                  )}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#65676b",
                    marginTop: "4px",
                    marginLeft: "14px",
                  }}
                >
                  Just now
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={handleComment}
        style={{
          marginTop: "12px",
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            fontWeight: "600",
            color: "white",
            flexShrink: 0,
          }}
        >
          {user?.firstName?.[0]}
          {user?.lastName?.[0]}
        </div>
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 16px",
            border: "none",
            backgroundColor: "#f0f2f5",
            borderRadius: "20px",
            fontSize: "15px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "transform 0.2s",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          Send
        </button>
      </form>
    </div>
  );
}
