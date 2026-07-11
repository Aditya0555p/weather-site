import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import App from "./use effect/app";
import router from "./weathersite/router";
import { RouterProvider } from "react-router-dom";


createRoot(document.getElementById("root")).render(
 
    <RouterProvider router={router} />

);
