import { useState } from "react";
import Header from "./components/Header";
import Login from "./components/Login";
import PasswordReset from "./components/PasswordReset";
import StaffForm from "./components/StaffForm";
import AdminUserManagement from "./components/AdminUserManagement";

function App() {
  const [page, setPage] = useState("login");
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <div>
      {/* Always visible header */}
      <Header />

      <div className="page-container">
        {page === "login" && (
          <Login
            onLogin={(user) => {
              setCurrentUser(user);
              setPage("form");
            }}
            onReset={() => setPage("reset")}
            onAdmin={() => {
              setCurrentUser({ code: "admin", role: "admin" });
              setPage("admin");
            }}
          />
        )}
        {page === "reset" && <PasswordReset onBack={() => setPage("login")} />}
        {page === "form" && (
          <StaffForm
            user={currentUser}
            onLogout={() => {
              setCurrentUser(null);
              setPage("login");
            }}
          />
        )}
        {page === "admin" && (
          <AdminUserManagement onBack={() => setPage("login")} />
        )}
      </div>
    </div>
  );
}

export default App;
