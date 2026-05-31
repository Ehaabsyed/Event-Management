import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { GoogleOAuthProvider } from '@react-oauth/google';
import Home from "./components/Home";
import Generate from "./components/Generate";
import Pass from "./components/Pass";
import Payments from "./components/Payments";
import { UserProvider } from "./context/UserContext";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/generate",
    element: <Generate />,
  },
  {
    path: "/pass",
    element: <Pass />,
  },
  {
    path: "/payment",
    element: <Payments />,
  },
  {
    path: "*",
    element: (
      <h1 className="text-[100px] text-red-600 underline">
        ENTER VALID ROUTE
      </h1>
    ),
  },
]);

createRoot(document.getElementById("root")).render(
    <UserProvider>
      <GoogleOAuthProvider clientId={'1008363161384-6stdpjlltrki9oogtkgcbs3chquod65v.apps.googleusercontent.com'}>
      <RouterProvider router={router} />
      </GoogleOAuthProvider>
    </UserProvider>
);
