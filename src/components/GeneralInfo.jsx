import { useState } from "react";

function GeneralInfo({ state, setState }) {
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
        <h2>General Information</h2>
        <p>
          <strong>Name:</strong> {data.name}
        </p>
        <p>
          <strong>Email:</strong> {data.email}
        </p>
        <p>
          <strong>Phone:</strong> {data.phone}
        </p>
        <button onClick={handleEdit}>Edit</button>
      </section>
    );
  }

  return (
    <section>
      <h2>General Information</h2>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default GeneralInfo;
