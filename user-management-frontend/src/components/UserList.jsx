import { Link } from "react-router-dom";

function UserList({ users }) {
  if (users.length === 0) return <p>Aucun utilisateur pour le moment.</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} className="mb-2">
          <Link to={`/users/${user.id}`} className="text-blue-600 underline">
            {user.firstname} {user.lastname} ({user.email})
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default UserList;
