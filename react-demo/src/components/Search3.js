// Importing state from another ancestor component
import {
  containerStyle,
  titleStyle,
  subtitleStyle,
  formGroupStyle,
  labelStyle,
  inputStyle
} from "../styles/styles0.js";

import { useState } from 'react';
const Search3 = (props) => {
    // Destructuring props object
    const { onSearch } = props;

    // Setting state variables
    const [searchTerm, setSearchTerm] = useState("");
    
    // Defining an event handler
    const handleChange = ({target: {value}}) => {
      // Same as: const value = event.target.value
      
      // Set local state and re-render component (line 17)
      setSearchTerm(value)
      
      // Function passed via props from App component (line 14)
      onSearch(value)
    }

    return (
      <div style={containerStyle}>

        <h3 style={titleStyle}>Basic Search Form 3</h3>
        <div style={formGroupStyle}>
          <label style={labelStyle} htmlFor="search3">Search3: </label>
          <input 
            id="search3"
            type="text"
            placeholder="Type to search..."
            value={searchTerm}
            onChange={handleChange}
            aria-label="Search input"
            style={inputStyle} 
            />
        </div>
        <div style={subtitleStyle}>
          <p>Searching for:</p>
          {/* Render current state */}
          <strong>{searchTerm}</strong>
        </div>

    </div>
    )
  }

  // Make available for export
  export default Search3;
