import { useState } from "react";

function UserForm({ onSubmit }) {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstname || !lastname || !email) {
      alert("Tous les champs sont obligatoires !");
      return;
    }

    // Appel la fonction passée depuis UsersPage
    onSubmit({ firstname, lastname, email });

    // Réinitialise le formulaire
    setFirstname("");
    setLastname("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Prénom"
        value={firstname}
        onChange={(e) => setFirstname(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="text"
        placeholder="Nom"
        value={lastname}
        onChange={(e) => setLastname(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">
        Ajouter
      </button>
    </form>
  );
}

export default UserForm;
