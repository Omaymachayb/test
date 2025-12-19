import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

function UsersPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      setError(true);
      setMessage("Error while loading users");
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Create user
  const createUser = async () => {
    if (!firstname || !lastname || !email) {
      setError(true);
      setMessage("Please fill in all fields");
      setShowModal(true);
      return;
    }

    try {
      await axios.post(API_URL, { firstname, lastname, email });

      setError(false);
      setMessage("User created successfully");
      setShowModal(true);

      setFirstname("");
      setLastname("");
      setEmail("");

      fetchUsers();
    } catch (err) {
      setError(true);
      setMessage(
        err.response?.data?.message || "Error while creating user"
      );
      setShowModal(true);
    }
  };

  return (
    <div className="page">
      <div className="users-container">
        {/* Title */}
        <h1 className="title">Users List</h1>

        {/* Form */}
        <div className="users-card">
          <h2 className="subtitle">Create a new user</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="First name"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Last name"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="actions">
            <button className="btn-success" onClick={createUser}>
              Create
            </button>
          </div>
        </div>

        {/* Users List */}
        <div className="users-card">
          {loading ? (
            <p className="text-center">Loading...</p>
          ) : users.length === 0 ? (
            <p className="text-center text-gray-500">No users found</p>
          ) : (
            <ul className="users-list">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="user-item"
                >
                  <div className="user-info">
                    <p>
                      <strong>Full name:</strong> {user.firstname} {user.lastname}
                    </p>
                    <p>
                      <strong>Email:</strong> {user.email}
                    </p>
                  </div>
                  <button
                    className="btn-success"
                    onClick={() => navigate(`/users/${user.id}`)}
                  >
                    View
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className={`modal ${error ? "modal-error" : "modal-success"}`}>
            <p>{message}</p>
            <button onClick={() => setShowModal(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;

