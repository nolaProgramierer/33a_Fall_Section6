// Two sibling components with props passed between them
const SearchBar = (props) => {
// Destructure props
 const {onUpdateSearch} = props;
 
    return (
      <div style={searchBarContainer}>
        <h3 style={headerStyle}>Sibling Search Bar</h3>
        <input style={inputStyle} type="search" onChange={onUpdateSearch} />
      </div>
    ) 
  }

export default SearchBar;

const searchBarContainer = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "10px",
  backgroundColor: "#f0f4f8",
  boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
  marginBottom: "20px",
  width: "100%",
  maxWidth: "400px",
  margin: "0 auto 20px",
};

const headerStyle = {
  marginBottom: "10px",
  color: "#333",
};

const inputStyle = {
  padding: "10px 14px",
  fontSize: "16px",
  border: "1px solid #bbb",
  borderRadius: "6px",
  width: "100%",
  boxSizing: "border-box",
  outline: "none",
  transition: "border-color 0.3s ease",
};