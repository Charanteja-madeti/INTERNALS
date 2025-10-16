import React, { useState } from "react";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    class: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Student Data:", formData);
    alert(`Submitted: ${formData.name}, ${formData.age}, ${formData.class}`);
    setFormData({ name: "", age: "", class: "" });
  };

  return (
    <div style={styles.container}>
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="class"
          placeholder="Enter Class"
          value={formData.class}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  form: { display: "flex", flexDirection: "column", gap: "10px", width: "250px", margin: "auto" },
  input: { padding: "8px", borderRadius: "5px", border: "1px solid #ccc" },
  button: { padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" },
};

export default StudentForm;
