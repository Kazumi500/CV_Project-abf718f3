function Experience({ state, setState }) {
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
        value={data.company}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="position"
        placeholder="Position title"
        value={data.position}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <textarea
        name="responsibilities"
        placeholder="Main responsibilities"
        value={data.responsibilities}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="dateFrom"
        type="month"
        value={data.dateFrom}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="dateTo"
        type="month"
        value={data.dateTo}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default Experience;
