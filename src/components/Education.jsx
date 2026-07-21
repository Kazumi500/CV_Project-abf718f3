function Education({ state, setState }) {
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
        value={data.school}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="title"
        placeholder="Title of study"
        value={data.title}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <input
        name="date"
        type="month"
        value={data.date}
        onChange={(e) => update(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </section>
  );
}

export default Education;
