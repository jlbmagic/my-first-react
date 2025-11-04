import App from "./App";
import React from "react";
import { createRoot } from "react-dom/client";

window.loadApp = () => {
  
  const container = document.getElementById("root");
  const root = createRoot(container);

  root.render(<App />);
};