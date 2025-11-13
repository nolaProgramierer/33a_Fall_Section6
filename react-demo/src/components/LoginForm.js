// Login form using State
import { useState } from "react";

const LoginForm = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });

    // Function to handle input changes
    const handleChange = (e) => {
        // Destructure the target element attributes
        const { name, value } = e.target;
        // Passing a callback function to the state setter w/ argument representing the most recent state
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    // Function to handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", formData.email);
        console.log("Password:", formData.password);
    };

    return (
        <div style={loginFormStyle}>
            <h3 style={titleStyle}>Login Form</h3>
            <form style={formStyle} onSubmit={handleSubmit}>
                <label style={labelStyle} htmlFor="email">Email:</label><br />
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    style={inputStyle}
                /><br />

                <label htmlFor="password">Password:</label><br />
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Your password"
                    value={formData.password}
                    onChange={handleChange}
                /><br />

                <button style={buttonStyle} type="submit">Login</button>
            </form>

            <div style={previewStyle}>

            </div>
            <p><strong>Email:</strong> {formData.email || <em>Not entered</em>}</p>
            <p><strong>Password:</strong> {formData.password ? formData.password.replace(/./g, "•") : <em>Not entered</em>}</p>
        </div>
    );
};

const loginFormStyle = {
    maxWidth: "350px",
    margin: "60px auto",
    padding: "30px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#333",
  };
  
  const titleStyle = {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "24px",
    color: "#2c3e50",
  };
  
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };
  
  const labelStyle = {
    fontWeight: "500",
    marginBottom: "4px",
  };
  
  const inputStyle = {
    padding: "10px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.3s ease",
  };
  
  const buttonStyle = {
    marginTop: "12px",
    padding: "10px 14px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
  };
  
  const previewStyle = {
    marginTop: "20px",
    fontSize: "14px",
    textAlign: "left",
  };

export default LoginForm;
