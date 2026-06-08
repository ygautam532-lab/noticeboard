import React, { useState, useEffect } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notices, setNotices] = useState([]);
  const [editingId, setEditingId] = useState(null);
  
  const fetchNotices = async () => {
    try {
      const res = await fetch("/api/notices");
      const data = await res.json();
      setNotices(data);
    } catch (error) {
      console.error("Error fetching notices:", error);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/addNotice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Notice Added Successfully!");

        setTitle("");
        setContent("");

        // Refresh notices after insert
        fetchNotices();
      } else {
        alert(data.error || "Failed to add notice");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };
  
  const handleDelete = async (id) => {
  try {
    const res = await fetch(`/api/deleteNotice?id=${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      fetchNotices();
    }
  } catch (error) {
    console.error(error);
  }
};
  
const handleUpdate = async (id) => {
  try {
    const res = await fetch("/api/updateNotice", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        title,
        content,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Notice Updated Successfully");

      setTitle("");
      setContent("");
      setEditingId(null);

      fetchNotices();
    } else {
      alert(data.error);
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="container">
      <h1 className="heading">Notice Board</h1>

      <form className="notice-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-add">
          Add Notice
        </button>
      </form>
         
      {/* Notices from Database */}
      {notices.length === 0 ? (
        <p>No notices found.</p>
      ) : (
        notices.map((notice) => (
          <div key={notice.id} className="notice-card">
            <h2 className="notice-title">{notice.title}</h2>

            <p className="notice-content">
              {notice.content}
            </p>

            <button
                className="btn btn-update"
                onClick={() => {
                   setTitle(notice.title);
                   setContent(notice.content);
                   setEditingId(notice.id);
                  }}>
                    Update
                  </button>
              <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(notice.id)}>
                 Delete
              </button>
            </div>
        ))
      )}
    </div>
  );
}