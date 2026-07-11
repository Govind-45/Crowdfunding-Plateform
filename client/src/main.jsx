import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";

import "./styles/global.css";
import "./styles/variables.css";
import "./styles/animations.css";
import "./styles/hero-utilities.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#ffffff",
            color: "#1E293B",
            borderRadius: "12px",
            border: "1px solid #E5E7EB",
            fontWeight: "600",
          },
          success: {
            iconTheme: {
              primary: "#22C55E",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#ffffff",
            },
          },
        }}
      />

      <App />

    </BrowserRouter>

  </React.StrictMode>
);