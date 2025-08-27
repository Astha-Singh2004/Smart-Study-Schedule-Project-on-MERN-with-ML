import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  const handleViewSchedule = (user) => {
    setSelectedUser(user);
    axios
      .get(`http://localhost:5000/api/admin/subjectschedule?email=${user.email}`)
      .then((res) => setSchedules(res.data))
      .catch((err) => console.error("Error fetching schedules:", err));
  };

  const handleDeleteUser = (id) => {
    axios
      .delete(`http://localhost:5000/api/admin/users/${id}`)
      .then(() => {
        setUsers(users.filter((user) => user._id !== id));
        if (selectedUser && selectedUser._id === id) {
          setSelectedUser(null);
          setSchedules([]);
        }
      })
      .catch((err) => console.error("Error deleting user:", err));
  };

  const handleEditUser = (user) => {
    setEditUser(user);
    setEditEmail(user.email);
  };

  const handleSaveUser = () => {
    axios
      .put(`http://localhost:5000/api/admin/users/${editUser._id}`, {
        email: editEmail,
      })
      .then(() => {
        setUsers(
          users.map((u) =>
            u._id === editUser._id ? { ...u, email: editEmail } : u
          )
        );
        setEditUser(null);
      })
      .catch((err) => console.error("Error updating user:", err));
  };

  return (
    <div
      className="min-h-screen p-4 md:px-8 md:py-12"
      style={{
        backgroundImage:
          "url('https://www.imageshine.in/uploads/gallery/Blue-Wallpaper-With-dotted-texture-background-Wallpaper.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-white bg-opacity-90 rounded-lg shadow-lg p-6 md:p-10">
        <div className="md:flex md:gap-6">
          <table className="table-auto md:w-1/2 border-collapse border border-gray-300 w-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Email</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border bg-white">
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-2 py-2 flex flex-wrap gap-2 justify-start">
                    <button
                      onClick={() => handleViewSchedule(user)}
                      className="bg-green-600 text-white rounded px-3 py-1 md:px-2 md:py-1 hover:bg-green-700 transition"
                    >
                      View Subject
                    </button>
                    <button
                      onClick={() => handleEditUser(user)}
                      className="bg-blue-600 text-white rounded px-3 py-1 md:px-2 md:py-1 hover:bg-blue-700 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="bg-red-600 text-white rounded px-3 py-1 md:px-2 md:py-1 hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedUser && (
            <div className="md:w-1/2 w-full bg-white rounded-lg shadow p-4 mt-4 md:mt-0">
              <h2 className="md:text-xl text-lg font-bold mb-4">
                Subjects for {selectedUser.email}
              </h2>
              {schedules.length === 0 ? (
                <p>No subjects found.</p>
              ) : (
                schedules.map((sch, idx) => (
                  <div key={idx} className="border p-2 mb-2 rounded">
                    <p>
                      <strong>Subject:</strong> {sch.name}
                    </p>
                    <p>
                      <strong>Start:</strong>{" "}
                      {new Date(sch.startDate).toDateString()}
                    </p>
                    <p>
                      <strong>End:</strong>{" "}
                      {new Date(sch.endDate).toDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {editUser && (
          <div className="mt-6 p-4 border rounded bg-gray-100 w-full md:w-1/2">
            <h3 className="font-bold text-lg mb-2">Edit User</h3>
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleSaveUser}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
              >
                Save
              </button>
              <button
                onClick={() => setEditUser(null)}
                className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
