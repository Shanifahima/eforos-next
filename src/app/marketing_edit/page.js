"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminPage() {
  const [form, setForm] = useState({ name: "", status: "", summary: "" });
  const [file, setFile] = useState(null);
  const [done, setDone] = useState(false);
  const [projects, setProjects] = useState([]);
  const [editId, setEditId] = useState(null);

  /* ───────── Load projects ───────── */
  useEffect(() => {
    fetchProjects();
  }, [done]);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error(`status ${res.status}`);
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch projects failed:", err);
      setProjects([]);
    }
  };

  /* ───────── Helpers ───────── */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleDelete = async (id) => {
    if (!confirm("האם אתה בטוח שברצונך למחוק את הפרויקט?")) return;
    const res = await fetch("/api/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setDone((d) => !d);
      alert("הפרויקט נמחק בהצלחה");
    } else {
      alert("שגיאה במחיקה");
    }
  };

  const handleEdit = (project) => {
    setForm({
      name: project.name,
      status: project.status,
      summary: project.summary,
    });
    setEditId(project._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ───────── Submit form ───────── */
  const submit = async (e) => {
    e.preventDefault();
    setDone(false);

    let imageUrl = "";
    /* upload file → GridFS */
    if (file) {
      const fd = new FormData();
      fd.append("file", file);
      const upRes = await fetch("/api/upload", { method: "POST", body: fd });
      const { id, error } = await upRes.json();
      if (error || !id) {
        alert("שגיאת העלאה");
        return;
      }
      imageUrl = `/api/upload/${id}`;
    }

    const method = editId ? "PUT" : "POST";
    const body = {
      ...form,
      ...(imageUrl && { image: imageUrl }),
      ...(editId && { id: editId }),
    };

    await fetch("/api/projects", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    /* reset */
    setForm({ name: "", status: "", summary: "" });
    setFile(null);
    setEditId(null);
    setDone((d) => !d); // יגרום ל-useEffect לקרוא שוב fetchProjects
  };

  /* ───────── UI ───────── */
  return (
    <>
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold mb-6">
          {editId ? "עריכת פרויקט" : "הוספת פרויקט חדש"}
        </h1>

        {done && (
          <p className="mb-4 text-green-600">✔️ הפעולה הושלמה בהצלחה</p>
        )}

        <form onSubmit={submit} className="space-y-4 mb-8">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="שם"
            className="w-full border p-2 rounded"
            required
          />
          <input
            name="status"
            value={form.status}
            onChange={handleChange}
            placeholder="סטטוס (שיווק/תכנון)"
            className="w-full border p-2 rounded"
            required
          />
          <textarea
            name="summary"
            value={form.summary}
            onChange={handleChange}
            placeholder="תקציר"
            className="w-full border p-2 rounded h-32"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full border p-2 rounded"
          />
          <button className="bg-teal-700 text-white px-6 py-2 rounded">
            {editId ? "עדכן" : "שמור"}
          </button>
        </form>

        <h2 className="text-xl font-bold mb-4">📋 פרויקטים קיימים</h2>
        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project._id} className="border p-4 rounded shadow">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-48 mb-2 rounded"
                />
              )}
              <p>
                <strong>שם:</strong> {project.name}
              </p>
              <p>
                <strong>סטטוס:</strong> {project.status}
              </p>
              <p>
                <strong>תקציר:</strong> {project.summary}
              </p>
              <div className="mt-2 space-x-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="bg-yellow-500 text-white px-4 py-1 rounded"
                >
                  ערוך
                </button>
                <button
                  onClick={() => handleDelete(project._id)}
                  className="bg-red-600 text-white px-4 py-1 rounded"
                >
                  מחק
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </>
  );
}
