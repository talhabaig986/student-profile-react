function StudentDetails() {
  return (
    <div>
      <svg viewBox="0 0 100 100" style={{ width: "75px", display: "block", margin: "0 auto 12px" }}>
        <circle cx="50" cy="50" r="50" fill="#ccfbf1" />
        <circle cx="50" cy="38" r="18" fill="#0f766e" />
        <path d="M18 86 C18 66, 82 66, 82 86" fill="#0f766e" />
      </svg>

      <h2 style={{ color: "#2563eb", fontSize: "17px", margin: "12px 0 8px" }}>Student Details</h2>
      <p style={{ margin: "6px 0", color: "#334155" }}><b>Name:</b> Hamza Ahmed</p>
      <p style={{ margin: "6px 0", color: "#334155" }}><b>Roll No:</b> 90663</p>
      <p style={{ margin: "6px 0", color: "#334155" }}><b>Age:</b> 17</p>
      <p style={{ margin: "6px 0", color: "#334155" }}><b>Email:</b> hamza22@gmail.com</p>
    </div>
  );
}

export default StudentDetails;
