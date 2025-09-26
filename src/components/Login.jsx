import { useState } from "react";

export default function Login({ onLogin, onReset, onAdmin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dummyUsers = [
    { code: "100", password: "dte123" },
    { code: "101", password: "college123" },
    { code: "admin", password: "admin123" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username) return alert("Enter College Code!");
    if (!password) return alert("Enter Password!");

    const found = dummyUsers.find(
      (u) => u.code === username && u.password === password
    );

    if (!found) {
      alert("Invalid credentials! Please try again.");
      return;
    }

    if (username === "admin") onAdmin();
    else onLogin(found);
  };

  return (
    <div
      className="auth-box"
      style={{
        marginTop: "14rem", // lower
        padding: "3rem", // bigger container
        maxWidth: "500px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        borderRadius: "1.5rem",
      }}
    >
      <h3
        style={{
          fontSize: "1.8rem",
          marginBottom: "2rem",
          textAlign: "center",
          color: "#1e1b4b",
        }}
      >
        Login to Access Staff Data
      </h3>

      <form style={{ width: "100%" }} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="College Code"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Buttons with scale + glow */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            marginTop: "1.5rem",
          }}
        >
          <button className="btn-scale-glow btn-green" type="submit">
            Login
          </button>
          <button
            className="btn-scale-glow btn-blue"
            type="button"
            onClick={onReset}
          >
            Reset Password
          </button>
        </div>

        {/* Developer info below buttons */}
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

      {/* Button animation CSS */}
      <style>{`
        .btn-scale-glow {
          transition: all 0.25s ease-in-out;
        }
        .btn-scale-glow:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
