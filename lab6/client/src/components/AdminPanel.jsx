import { useEffect, useState } from "react";
import { api } from "../api.js";

function AdminPanel() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api("/api/admin/users")
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  return (
    <section>
      <h2>Admin — Users</h2>
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Events</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.eventCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AdminPanel;