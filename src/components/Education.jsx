import { useState } from "react";

function Education() {
  const [mode, setMode] = useState("edit");
  const [stored, setStored] = useState({ school: "", title: "", date: "" });
  const [form, setForm] = useState({ school: "", title: "", date: "" });

  const update = (name, value) => setForm({ ...form, [name]: value });

  const handleSubmit = () => {
    setStored({ ...form });
    setMode("view");
  };

  const handleEdit = () => {
    setForm({ ...stored });
    setMode("edit");
  };

  if (mode === "view") {
    return (
      <section>
        <h2>Education</h2>
        <p>
          <strong>School:</strong> {stored.school}
        </p>
        <p>
          <strong>Title:</strong> {stored.title}
        </p>
        <p>
          <strong>Date:</strong> {stored.date}
        </p>
        <button onClick={handleEdit}>Edit</button>
      </section>
    );
  }

  return (
    <section>
      <h2>Education</h2>
      <input
        name="school"
        placeholder="School name"
        value={form.school}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="title"
        placeholder="Title of study"
        value={form.title}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="date"
        type="month"
        value={form.date}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default Education;
