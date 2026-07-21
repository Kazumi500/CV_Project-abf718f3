import { useState } from "react";

function Experience() {
  const [mode, setMode] = useState("edit");
  const [stored, setStored] = useState({
    company: "",
    position: "",
    responsibilities: "",
    dateFrom: "",
    dateTo: "",
  });
  const [form, setForm] = useState({
    company: "",
    position: "",
    responsibilities: "",
    dateFrom: "",
    dateTo: "",
  });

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
        <h2>Experience</h2>
        <p>
          <strong>Company:</strong> {stored.company}
        </p>
        <p>
          <strong>Position:</strong> {stored.position}
        </p>
        <p>
          <strong>Responsibilities:</strong> {stored.responsibilities}
        </p>
        <p>
          <strong>From:</strong> {stored.dateFrom} <strong>To:</strong>{" "}
          {stored.dateTo}
        </p>
        <button onClick={handleEdit}>Edit</button>
      </section>
    );
  }

  return (
    <section>
      <h2>Experience</h2>
      <input
        name="company"
        placeholder="Company name"
        value={form.company}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="position"
        placeholder="Position title"
        value={form.position}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <textarea
        name="responsibilities"
        placeholder="Main responsibilities"
        value={form.responsibilities}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="dateFrom"
        type="month"
        value={form.dateFrom}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="dateTo"
        type="month"
        value={form.dateTo}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default Experience;
