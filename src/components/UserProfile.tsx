import React from "react";

interface UserProfileProps {
  username: string;
  score?: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ username, score = 0 }) => {
  const statusColor = score > 80
    ? "green"
    : score > 50
      ? "orange"
      : score > 30
        ? "purple"
        : "red";

  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem" }}>
      <h2>{username}</h2>
      <p style={{ color: statusColor }}>Score: {score}</p>
    </div>
  );
};

export default UserProfile;
