import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Student from "./Student";
import App from "./App";

const router = createBrowserRouter([
    { path: "/", element: <App/> },
    { path: "/student/:name", element: <Student/> },
]);

export default router;