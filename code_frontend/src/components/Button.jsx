import React from "react";
import "../styles/Button.css";

function Button({ children, onClick, type = "button" }) {
  return (
    <button className="cg-button" type={type} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;