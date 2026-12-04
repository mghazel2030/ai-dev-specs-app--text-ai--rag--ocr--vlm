/**
 * @file main.jsx
 * @overview Existing frontend/src/main.jsx module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file main.jsx
 * @overview Browser entry point for the Step-01 React application.
 * @author M. Ghazel
 * @updated 2026-10-04
 * Flow: locate root DOM node -> create React root -> render App in StrictMode.
 */
import React, {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
createRoot(document.getElementById("root")).render(<StrictMode><App/></StrictMode>);
