// A Form that console logs what is typed into the input form
import {
  containerStyle,
  titleStyle,
  subtitleStyle,
  formGroupStyle,
  labelStyle,
  inputStyle
} from "../styles/styles0.js";

export default function Search1() {
    
  const handleChange = (e) => {
    const value = e.target.value
    // Value of target (here: the input element)
    console.log("Input changed:", value);
  }

  return (
    <div style={containerStyle}>
      
      <h3 style={titleStyle}>Basic Search Form1</h3>
      <h5 style={subtitleStyle}>Handling text change in the browser console</h5>
      <div style={formGroupStyle}>
        <label style={labelStyle} htmlFor="search1">Search1: </label>
        <input 
          id="search1" 
          type="text" 
          onChange={handleChange}
          style={inputStyle} />
      </div>
      
    </div>
    
  )
}

