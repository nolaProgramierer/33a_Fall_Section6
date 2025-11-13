// Improved basic HTML form that renders more cleanly and with accessibility enhancements
import {
  containerStyle,
  titleStyle,
  subtitleStyle,
  formGroupStyle,
  labelStyle,
  inputStyle
} from "../styles/styles0.js";

export default function Search0() {

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>Basic Search Form</h3>
      <h5 style={subtitleStyle}>This form currently does not handle input submission.</h5>

      <div style={formGroupStyle}>
        <label htmlFor="search" style={labelStyle}>Search</label>
        <input
          id="search"
          type="text"
          placeholder="Type something..."
          aria-label="Search input"
          style={inputStyle}
        />
      </div>
    </div>
  );
  
}


