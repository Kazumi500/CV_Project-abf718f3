import { useState } from "react";

function GeneralInfo() {
  const [mode, setMode] = useState("edit");
  const [stored, setStored] = useState({ name: "", email: "", phone: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const update = (name, value) => {
    setForm({ ...form, [name]: value });
  };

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
        <h2>General Information</h2>
        <p>
          <strong>Name:</strong> {stored.name}
        </p>
        <p>
          <strong>Email:</strong> {stored.email}
        </p>
        <p>
          <strong>Phone:</strong> {stored.phone}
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
export { GeneralInfo, Education, Experience };
