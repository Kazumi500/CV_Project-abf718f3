function GeneralInfo({ state, setState }) {
  const { mode, data } = state;

  const update = (name, value) => {
    setState((prev) => ({
      mode: "edit",
      data: { ...prev.data, [name]: value },
    }));
  };

  const handleSubmit = () => {
    setState((prev) => ({ ...prev, mode: "view" }));
  };

  const handleEdit = () => {
    setState((prev) => ({ ...prev, mode: "edit" }));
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
        value={data.name}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        value={data.phone}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default GeneralInfo;
