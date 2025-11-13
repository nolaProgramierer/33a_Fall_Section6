// Count number of characters by counting the length of a string
import { useState } from "react";

const CharCounter = () => {
    // Setting state variables
    const [userInput, setUserInput] = useState("");
  
   const inputHandler = (e) => setUserInput(e.target.value)
  
    return (
      <div style={counterStyle}>
        <h3 style={headingStyle}>CharCounter</h3>
        <input style={inputStyle} type='text' onChange={inputHandler} />
        <p style={infoStyle}>Number of characters entered:</p>
        <p style={countStyle}>{userInput.length}</p>
      </div>
    )
  }
  
  const counterStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "350px",
    margin: "60px auto",
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: "#fef9e7", // a soft, creamy yellow
    border: "1px solid #e0c97f",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.08)",
    fontFamily: "'Segoe UI', sans-serif",
  };
  
  const headingStyle = {
    marginBottom: "16px",
    fontSize: "22px",
    color: "#6e5806",
  };
  
  const inputStyle = {
    padding: "10px 12px",
    fontSize: "16px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px",
    outline: "none",
    transition: "border-color 0.3s ease",
  };
  
  const infoStyle = {
    fontSize: "14px",
    color: "#555",
    marginBottom: "4px",
  };
  
  const countStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#2e4053",
  };
  export default CharCounter;