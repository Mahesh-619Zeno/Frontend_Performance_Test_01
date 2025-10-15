import React from "react";
import PropTypes from "prop-types";

function SimpleWidget(props) {
  const { title, stats, theme } = props;

  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {stats.map((item, i) => (
          <li key={i}>{item.label}: {item.value}</li>
        ))}
      </ul>
    </div>
  );
}

SimpleWidget.propTypes = {
  title: PropTypes.string,
  stats: PropTypes.array,
  theme: PropTypes.any
};

export default SimpleWidget;
