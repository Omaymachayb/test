import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Fetch user
  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/${id}`);
      setUser(res.data);
      setFirstname(res.data.firstname);
      setLastname(res.data.lastname);
      setEmail(res.data.email);
    } catch (err) {
      setError(true);
      setMessage("User not found or server error.");
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  // Update user
  const updateUser = async () => {
    try {
      await axios.put(`${API_URL}/${id}`, { firstname, lastname, email });
      setError(false);
      setMessage("User updated successfully");
      setShowModal(true);
    } catch (err) {
      setError(true);
      setMessage(err.response?.data?.message || "Error while updating user");
      setShowModal(true);
    }
  };

  // Delete user
  const deleteUser = async () => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setError(false);
      setMessage("User deleted successfully");
      setShowModal(true);
      setTimeout(() => navigate("/users"), 1000);
    } catch (err) {
      setError(true);
      setMessage("Error while deleting user");
      setShowModal(true);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found.</p>;

  return (
    <div className="page">
      <div className="user-detail-container">
        <h1 className="title">User Details</h1>

        {/* Form */}
        <div className="user-detail-card">
          <div className="form-group">
            <label>First name</label>
            <input
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Last name</label>
            <input
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="actions">
            <button className="btn-success" onClick={updateUser}>
              Update
            </button>
            <button className="btn-danger" onClick={deleteUser}>
              Delete
            </button>
          </div>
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

export default UserDetailPage;

