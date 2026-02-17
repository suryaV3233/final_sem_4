import { useState, useEffect } from "react";

export default function FetchUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    card: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "15px",
      margin: "10px auto",
      width: "300px",
    },
  };

  return (
    <div style={styles.container}>
      <h2>Fetch API Data</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading &&
        !error &&
        users.map((user) => (
          <div key={user.id} style={styles.card}>
            <h4>{user.name}</h4>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
          </div>
        ))}
    </div>
  );
}
