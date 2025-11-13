// Special children props
// Defines any content that you want between the opening and closing tags

import {
  childrenStyle,
  headingStyle,
  idStyle,
  paragraphStyle

} from "../styles/childrenStyle"
const Children = ({ id = 'default-id', children}) => {

    return (
      <div style={childrenStyle}>
        <h3 style={headingStyle}>Children Example</h3>
        <p style={paragraphStyle}><span style={idStyle}>{children} (ID: {id})</span></p>
      </div>
    )
    
  }

  export default Children;