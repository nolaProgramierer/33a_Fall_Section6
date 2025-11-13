import useHover from "../hooks/useHover";

const List = ({ persons }) => {
  return (
    <div style={listContainerStyle}>
      <h3 style={headingStyle}>📄 People Listing</h3>
      <h5 style={subheadingStyle}>Mapping over people and rendering each with a child component</h5>

      <ul style={listStyle}>
        {/* Iterate over JS object passing in iterator to Item component */}
        {persons.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
};

const Item = ({ item }) => {
  // Import custom hook
  const [isHovered, hoverHandlers] = useHover();

  const style = {
    ...personStyle,
    // Returns the second operand if first one is truthy
    ...(isHovered && { backgroundColor: "#f0f8ff"})

  }

  return (
    <li
    // See ../hooks.useHover.js 
      {...hoverHandlers}
      style={style}
    >
      <div>
        <div style={nameStyle}>{item.first_name} {item.last_name}</div>
        <div style={emailStyle}>{item.email}</div>
      </div>
      <a
        href={`http://${item.ip_address}`}
        target="_blank"
        rel="noopener noreferrer"
        style={linkStyle}
      >
        {item.ip_address}
      </a>
    </li>
  );
};

const listContainerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "30px",
  margin: "40px auto",
  borderRadius: "12px",
  backgroundColor: "#f8f9fa",
  width: "90%",
  maxWidth: "700px",
  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.08)",
  fontFamily: "'Segoe UI', sans-serif",
};

const headingStyle = {
  fontSize: "24px",
  marginBottom: "8px",
  color: "#2c3e50",
};

const subheadingStyle = {
  color: "#7f8c8d",
  marginBottom: "20px",
};

const listStyle = {
  listStyleType: "none",
  padding: 0,
  margin: 0,
  width: "100%",
};

const personStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 20px",
  borderBottom: "1px solid #e0e0e0",
  backgroundColor: "#ffffff",
  borderRadius: "6px",
  marginBottom: "12px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
};

const nameStyle = {
  fontSize: "16px",
  fontWeight: "500",
  color: "#2c3e50",
};

const emailStyle = {
  fontSize: "14px",
  color: "#7f8c8d",
};

const linkStyle = {
  fontSize: "14px",
  color: "#3498db",
  textDecoration: "none",
};

export default List;
