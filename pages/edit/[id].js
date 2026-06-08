import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Edit() {

  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState(null);

  useEffect(() => {

    if (id) {
      fetch("/api/notices")
        .then(res => res.json())
        .then(data => {
          const notice = data.find(n => n.id == id);
          setForm(notice);
        });
    }

  }, [id]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();

    await fetch(`/api/notices/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    router.push("/");
  }

  if (!form) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">

      <h1 className="text-2xl font-bold mb-4">
        Edit Notice
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full border p-2"
        />

        <textarea
          name="body"
          value={form.body}
          onChange={handleChange}
          className="w-full border p-2"
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-2"
        >
          <option>Exam</option>
          <option>Event</option>
          <option>General</option>
        </select>

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="w-full border p-2"
        >
          <option>Normal</option>
          <option>Urgent</option>
        </select>

        <input
          type="date"
          name="publishDate"
          value={form.publishDate?.split("T")[0]}
          onChange={handleChange}
          className="w-full border p-2"
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Update
        </button>

      </form>
    </div>
  );
}