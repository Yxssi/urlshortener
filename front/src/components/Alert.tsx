import React from "react";
import { AlertProps } from "../types/props";
import "./Alert.css";

const Alert: React.FC<AlertProps> = ({ message, onDismiss, type = "error" }) => {
  return (
    <div className={`alert alert-${type}`} role="alert">
      <span>{message}</span>
      {onDismiss && <button onClick={onDismiss}>Dismiss</button>}
    </div>
  );
};

export default Alert;
