import { useState, type ChangeEvent, type FormEvent } from "react";

export default function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [success, setSuccess] = useState(false);

  // Validation functions (Task 2)
  const validateName = (v: string): string => {
    if (!v) return "Name is required";
    if (v.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateEmail = (v: string): string => {
    if (!v) return "Email is required";
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!ok) return "Email format is invalid";
    return "";
  };

  const validateAge = (v: string): string => {
    if (v === "") return "Age is required";
    const n = Number(v);
    if (Number.isNaN(n)) return "Age must be a number";
    if (n < 18) return "Age must be 18 or older";
    return "";
  };

  // Submit (Task 3)
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // preventDefault міндетті :contentReference[oaicite:5]{index=5}

    const ne = validateName(name);
    const ee = validateEmail(email);
    const ae = validateAge(age);

    setNameError(ne);
    setEmailError(ee);
    setAgeError(ae);

    if (ne || ee || ae) {
      setSuccess(false);
      return;
    }

    setSuccess(true);
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <h1>Registration</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          const v = e.target.value;
          setName(v);
          setNameError(validateName(v));
          setSuccess(false);
        }}
      />
      {nameError && <p style={{ color: "red" }}>{nameError}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          const v = e.target.value;
          setEmail(v);
          setEmailError(validateEmail(v));
          setSuccess(false);
        }}
      />
      {emailError && <p style={{ color: "red" }}>{emailError}</p>}

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          const v = e.target.value;
          setAge(v);
          setAgeError(validateAge(v));
          setSuccess(false);
        }}
      />
      {ageError && <p style={{ color: "red" }}>{ageError}</p>}

      <button type="submit">Submit</button>

      {success && (
        <p style={{ color: "green" }}>Registration successful!</p>
      )}
    </form>
  );
}
