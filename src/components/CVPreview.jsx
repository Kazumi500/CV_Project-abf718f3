function CVPreview({ general, education, experience }) {
  return (
    <div id="cv-preview">
      <h1>{general.data.name || "Your Name"}</h1>
      <p>
        {general.data.email} {general.data.phone && `| ${general.data.phone}`}
      </p>

      <hr />
      <h2>Education</h2>
      <p>
        <strong>{education.data.school || "-"}</strong>
      </p>
      <p>
        {education.data.title} — {education.data.date}
      </p>

      <hr />
      <h2>Experience</h2>
      <p>
        <strong>{experience.data.position || "-"}</strong> at{" "}
        {experience.data.company}
      </p>
      <p>
        {experience.data.dateFrom} – {experience.data.dateTo}
      </p>
      <p>{experience.data.responsibilities}</p>
    </div>
  );
}

export default CVPreview;
