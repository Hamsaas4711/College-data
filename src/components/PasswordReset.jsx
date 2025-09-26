import { useState } from "react";

export default function PasswordReset({ onBack }) {
  const [collegeCode, setCollegeCode] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!collegeCode || !currentPassword || !newPassword || !confirmPassword) {
      return alert("Please fill all fields!");
    }
    if (newPassword !== confirmPassword) {
      return alert("New passwords do not match!");
    }

    try {
      const res = await fetch("http://localhost:4000/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: collegeCode,
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Error resetting password!");
      }

      alert("Password changed successfully!");
      onBack();
    } catch (err) {
      console.error(err);
      alert("Server error!");
    }
  };

  return (
    <div className="auth-box">
      <h3>Reset Password</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="College Code"
          value={collegeCode}
          onChange={(e) => setCollegeCode(e.target.value)}
        />
        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button type="submit" className="btn-green">
            Change Password
          </button>
          <button type="button" onClick={onBack} className="btn-gray">
            Cancel
          </button>
        </div>
        <div
          className="developer-info"
          style={{
            marginTop: "2.5rem",
            paddingTop: "1rem",
            borderTop: "1px solid #e2e8f0",
            textAlign: "center",
            fontSize: "0.95rem",
            color: "#374151",
            lineHeight: "1.6",
          }}
        >
          <p>
            <strong>Developed by:</strong> Harsha K R
          </p>
          <p>
            <strong>Role:</strong> Office Superintendent
          </p>
          <p>
            <strong>Department:</strong> DTE Karnataka
          </p>
          <p>
            <strong>For modifications, contact:</strong>{" "}
            <a
              href="mailto:dteswv@gmail.com"
              style={{
                color: "#2563eb",
                fontWeight: "600",
                textDecoration: "underline",
              }}
            >
              dteswv@gmail.com
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
