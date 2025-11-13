const Overview = (props) => {
    const { currentTerm1 } = props;
    
    return (
      <div style={overviewStyle}>
        <h4 style= {overviewHeader}>Showing results from the state change in Sibling Search Bar Component</h4>
        <p style={overviewSubheader}>Currently searching for: </p>
        
        <div style={termDisplay}>
          {currentTerm1}
        </div>
      </div>
    )
  }

  export default Overview;

  const overviewStyle = {
    padding: "20px",
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.04)",
    maxWidth: "500px",
    margin: "20px auto",
    textAlign: "center",
  };
  
  const overviewHeader = {
    fontSize: "20px",
    color: "#2c3e50",
    marginBottom: "10px",
  };
  
  const overviewSubheader = {
    fontSize: "14px",
    color: "#777",
  };
  
  const termDisplay = {
    fontSize: "16px",
    color: "#333",
    marginTop: "10px",
  };
  