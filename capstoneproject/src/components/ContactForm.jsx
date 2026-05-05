import { useState } from "react";

const ContactForm = ({ refProp }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const response = await fetch(
      "https://whitebricks.com/tsacademy.php",
      {
        method: "POST",
        body: formData,
      }
    );

    if (response.ok) {
      setMessage("Form submitted successfully!");
      e.target.reset();
    } else {
      setMessage("Submission failed.");
    }
  };

  return (
    <section ref={refProp} className="form-section">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <textarea name="message" required></textarea>

        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
};

export default ContactForm;