import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Myapp from "./Myapp.jsx";
import List from "./list.jsx";
import Page from "./Page.jsx";
import Pagetwo from "./page2.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Pagetwo />
  </StrictMode>,
);
