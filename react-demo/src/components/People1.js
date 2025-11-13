// List of people using map with props passed from ancestor element
import {
  mapExStyle,
  subHeadingStyle,
  headingStyle,
  listStyle,
  personStyle,
  linkStyle,
  emailStyle,
} from "../styles/peopleStyle";

function People1({ persons }) {
    return (
      <div style={mapExStyle}>
        <h3 style={headingStyle}>People example1</h3>
        <h5 style={subHeadingStyle}>Example using the Array.prototype.map()</h5>
        <ul style={listStyle}>
          
          {/* Iterate over destructured props object returning new list item for each iteration */}
          {persons.map(({id, first_name, last_name, email, ip_address}) => {
            return (
              <li key={id} style={personStyle}>
              <span><a href={`http://${ip_address}`} style={linkStyle}>{ip_address}</a></span>
              <span style={emailStyle}>{email}</span>
              <span><strong>{first_name}</strong> <strong>{last_name}</strong></span>
              </li>
              )
          })}

        </ul>
      </div> 
    )
  }

  export default People1;