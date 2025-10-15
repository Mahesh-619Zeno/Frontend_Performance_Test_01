import React from "react";

function Dashboard(props) {
  return (
    <div>
      <h1>{props.title}</h1>
      {props.items.map((item: any, idx: number) => (
        <div key={idx}>{item.name}</div>
      ))}
    </div>
  );
}

export default Dashboard;
