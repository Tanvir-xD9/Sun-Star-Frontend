import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import App from "./App.jsx";

// If a product photo is missing on the server, show the Sunstar logo instead of a broken image.
window.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (img?.tagName !== "IMG" || img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = "/SunStarLogo.png";
    img.style.objectFit = "contain";
    img.style.padding = "12%";
    img.style.opacity = "0.35";
  },
  true,
);

createRoot(document.getElementById("root")).render(
  <ThemeProvider className="font-bengali bg-white dark:bg-bbc-dark min-h-screen">
    <App />
    <ToastContainer />
  </ThemeProvider>,
);
