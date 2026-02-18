import "./ContactComponent.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faHome, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const ContactComponent = () => {
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "7daaebad-4d00-4894-9f95-c89eee6f8a2b"); // ✅ your Web3Forms key

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message sent successfully!");
      e.target.reset();
    } else {
      console.error("Error:", data);
      setResult("❌ Something went wrong. Try again!");
    }
  };

  return (
    <section className="contact-us">
      <div className="row">
        {/* Contact Info */}
        <div className="contact-col">
          <div>
            <FontAwesomeIcon icon={faHome} className="icon" />
            <span>
              <h5>Akash Pg, Bangalore</h5>
              <p>India</p>
            </span>
          </div>
          <div>
            <FontAwesomeIcon icon={faPhone} className="icon" />
            <span>
              <h5>+91 900000000</h5>
              <p>Mon - Sat, 10AM - 6PM</p>
            </span>
          </div>
          <div>
            <FontAwesomeIcon icon={faEnvelope} className="icon" />
            <span>
              <h5>info@edu.com</h5>
              <p>Email us your query</p>
            </span>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-col">
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Enter your name" required />
            <input type="email" name="email" placeholder="Enter email address" required />
            <input type="text" name="subject" placeholder="Enter your subject" required />
            <textarea name="message" rows="8" placeholder="Message" required></textarea>
            <button type="submit" className="hero-btn red-btn">
              Send Message
            </button>
          </form>
          <p style={{ marginTop: "10px", color: "#555" }}>{result}</p>
        </div>
      </div>
    </section>
  );
};

export default ContactComponent;
