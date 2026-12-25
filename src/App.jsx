import StudentDetails from "./StudentDetails";
import CourseDetails from "./CourseDetails";

function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#e0f2fe", padding: "40px 20px", fontFamily: "Arial" }}>
      <div style={{ maxWidth: "420px", margin: "auto", background: "#fff", padding: "25px", borderRadius: "14px", boxShadow: "0 6px 18px rgba(0,0,0,0.1)" }}>
        <h1 style={{ textAlign: "center", color: "#0f766e", margin: "0 0 18px" }}>Student Profile</h1>
        <StudentDetails />
        <CourseDetails />
      </div>
    </div>
  );
}

export default App;
