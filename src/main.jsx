import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Stairs from "./components/common/Stairs.jsx";
import NavbarContext from "./context/NavbarContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <NavbarContext>
        <Stairs>
          <App />
        </Stairs>
      </NavbarContext>
    </BrowserRouter>
  </StrictMode>
);
