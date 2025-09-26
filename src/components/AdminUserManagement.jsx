import { useEffect, useState } from "react";

export default function AdminUserManagement({ onBack }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:4000/api/admin/users", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error(`Error: ${res.status}`);
        const data = await res.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch users:", err);
        setUsers([]);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="form-box">
      <h3>Admin User Management</h3>
      {users.length === 0 ? (
        <p>No users found or unauthorized.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.code}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button onClick={onBack} className="btn-gray mt-4">
        Back
      </button>
    </div>
  );
}
