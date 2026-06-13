import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px"
      }}
    >
      <h1>🎓 Student Management System</h1>

      <div style={{ marginTop: "40px" }}>
        <Link
          to="/create"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            backgroundColor: "#4CAF50",
            color: "white",
            textDecoration: "none",
            borderRadius: "10px",
            marginRight: "20px"
          }}
        >
          ➕ Create Student
        </Link>

        <Link
          to="/students"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            backgroundColor: "#2196F3",
            color: "white",
            textDecoration: "none",
            borderRadius: "10px"
          }}
        >
          📋 View Students
        </Link>
      </div>
    </div>
  );
}

export default Home;