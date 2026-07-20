import { useState } from "react";

function GeneralInfo() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const update = (e) => setForm({ ...form, [e.taget.name]: e.target.value });
  return (
    <section>
      <h2>General Information</h2>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={update}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={update}
      />
      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        value={form.phone}
        onChange={update}
      />
    </section>
  );
}

export default GeneralInfo;
