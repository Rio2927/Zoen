import React from "react";

const Button = ({ text, BGColor, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{ backgroundColor: BGColor, color: "white", padding: "10px", border: "none", borderRadius: "5px"}}
    >
      {text}
    </button>
  );
};

export default Button;
