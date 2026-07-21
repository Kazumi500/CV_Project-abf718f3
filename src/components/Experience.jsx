import { useState } from "react";

function Experience({ state, setState }) {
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
        <h2>Experience</h2>
        <p>
          <strong>Company:</strong> {data.company}
        </p>
        <p>
          <strong>Position:</strong> {data.position}
        </p>
        <p>
          <strong>Responsibilities:</strong> {data.responsibilities}
        </p>
        <p>
          <strong>From:</strong> {data.dateFrom} <strong>To:</strong>{" "}
          {data.dateTo}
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
