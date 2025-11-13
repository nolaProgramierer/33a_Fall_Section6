import {
  containerStyle,
  titleStyle,
  formGroupStyle,
  labelStyle,
  inputStyle
} from "../styles/styles0.js";

import { useState } from 'react';
export const Search2 = () => {

    // Destructuring useState hook into state variable and state setter function
    const [searchTerm, setSearchTerm] = useState("");

    // Defining event handler
    const handleChange = (e) => {
      setSearchTerm(e.target.value)
    }
    
    return (
      <div style={containerStyle}>
        <h3 style={titleStyle}>Basic Search Form2</h3>

        <div style={formGroupStyle}>
          <label style={labelStyle} htmlFor="search2">Search2: </label>
          <input 
            id="search2" 
            type="text"
            placeholder="Type your search term" 
            onChange={handleChange}
            aria-label="Search input"
            style={inputStyle} />
        </div>
        
        {searchTerm && (
          <div>
            <p>Searching for:</p>
            <p>{searchTerm}</p>
          </div>
        )}
      
    </div>
    )
  }

  export default Search2;