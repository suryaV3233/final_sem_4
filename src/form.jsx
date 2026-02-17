import { useState } from "react";

export default function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [users, setUsers] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) return;

    const newUser = {
      id: Date.now(),
      ...formData,
      marked: false,
    };

    setUsers([...users, newUser]);
    setFormData({ name: "", email: "" });
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const toggleMark = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, marked: !user.marked } : user
      )
    );
  };

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    form: {
      marginBottom: "20px",
    },
    input: {
      padding: "8px",
      margin: "5px",
    },
    listItem: {
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px auto",
      width: "300px",
      borderRadius: "5px",
    },
    marked: {
      backgroundColor: "#d4edda",
      textDecoration: "line-through",
    },
  };

  return (
    <div style={styles.container}>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit">Add</button>
      </form>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            ...styles.listItem,
            ...(user.marked ? styles.marked : {}),
          }}
        >
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <button onClick={() => toggleMark(user.id)}>
            {user.marked ? "Unmark" : "Mark"}
          </button>

          <button onClick={() => deleteUser(user.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
