import { useState, useEffect } from "react";

export default function Greeting() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const currentHour = new Date().getHours();
    updateGreeting(currentHour);

    // Optional: update every minute
    const interval = setInterval(() => {
      const hour = new Date().getHours();
      updateGreeting(hour);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const updateGreeting = (hour) => {
    if (hour < 12) {
      setGreeting("Good Morning ☀️");
    } else if (hour < 18) {
      setGreeting("Good Afternoon 🌤️");
    } else {
      setGreeting("Good Evening 🌙");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{greeting}</h2>
    </div>
  );
}
