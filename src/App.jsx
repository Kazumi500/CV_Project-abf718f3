import Experience from "./components/Experience";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import { useState } from "react";
import "./App.css";

function App() {
  const [general, setGeneral] = useState({
    mode: "edit",
    data: { name: "", email: "", phone: "" },
  });
  const [education, setEducation] = useState({
    mode: "edit",
    data: { school: "", title: "", date: "" },
  });
  const [experience, setExperience] = useState({
    mode: "edit",
    data: {
      company: "",
      position: "",
      responsibilities: "",
      dateFrom: "",
      dateTo: "",
    },
  });

  const submitAll = () => {
    setGeneral((prev) => ({ ...prev, mode: "view" }));
    setEducation((prev) => ({ ...prev, mode: "view" }));
    setExperience((prev) => ({ ...prev, mode: "view" }));
  };

  const editAll = () => {
    setGeneral((prev) => ({ ...prev, mode: "edit" }));
    setEducation((prev) => ({ ...prev, mode: "edit" }));
    setExperience((prev) => ({ ...prev, mode: "edit" }));
  };

  return (
    <>
      <GeneralInfo state={general} setState={setGeneral} />
      <Experience state={experience} setState={setExperience} />
      <Education state={education} setState={setEducation} />
      <button onClick={submitAll}>Submit All</button>
      <button onClick={editAll}>Edit All</button>
    </>
  );
}

export default App;
