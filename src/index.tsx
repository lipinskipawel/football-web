import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
if (root === null) {
  throw new Error('Missing <div id="root"> in index.html');
}

createRoot(root).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
);
