
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { ClubProvider } from "./store/ClubContext";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ClubProvider>
      <App />
    </ClubProvider>
  </React.StrictMode>
);
