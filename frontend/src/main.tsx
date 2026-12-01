
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";
import { ClubProvider } from "./store/ClubContext";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <ClubProvider>
        <App />
      </ClubProvider>
    </BrowserRouter>
  </React.StrictMode>
);
