import React, { useState } from "react";
import Dashboard from "./Dashboard";
import UserProfile from "./UserProfile";

const App = () => {
  const [theme, setTheme] = useState("light");
  const [score, setScore] = useState(75);
  const [showDashboard, setShowDashboard] = useState(true);

  const canRender = theme === "light" && score > 70 && showDashboard;

  return (
    <div>
      {canRender ? (
        <Dashboard
          title="Dashboard"
          items={[{ name: "Item 1" }, { name: "Item 2" }]}
        />
      ) : score < 50 ? (
        <UserProfile username="Fallback User" score={score} />
      ) : showDashboard && score === 50 ? (
        <p>Exactly 50!</p>
      ) : (
        <p>No Data</p>
      )}

      <button onClick={() => setTheme("dark")}>Dark Mode</button>
    </div>
  );
};

export default App;
