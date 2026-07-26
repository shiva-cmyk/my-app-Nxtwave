import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import WatchLaterProvider from "./context/WatchLaterContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <WatchLaterProvider>
      <App />
    </WatchLaterProvider>
  </BrowserRouter>
);