import { useState } from "react";

function Education({ state, setState }) {
  const { mode, data } = state;
  const [form, setForm] = useState(data);

  const update = (name, value) => setForm({ ...form, [name]: value });

  const handleSubmit = () => {
    setState({ mode: "view", data: { ...form } });
  };

  const handleEdit = () => {
    setForm({ ...data });
    setState({ mode: "edit", data: { ...data } });
  };

  if (mode === "view") {
    return (
      <section>
        <h2>Education</h2>
        <p>
          <strong>School:</strong> {data.school}
        </p>
        <p>
          <strong>Title:</strong> {data.title}
        </p>
        <p>
          <strong>Date:</strong> {data.date}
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
