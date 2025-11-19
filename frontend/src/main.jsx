import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import "aos/dist/aos.css"; 
import AOS from "aos";    
import "./animations.css";


import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Result from "./pages/Result";
import Upload from "./pages/Upload";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword"; 


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/login", element: <Login /> },
      { path: "/result", element: <Result /> },
      { path: "/upload", element: <Upload /> },
      { path: "/signup", element: <Signup /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
    ],
  },
]);

// ✅ AOS init inside a wrapper component
function AppWithAOS() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return <RouterProvider router={router} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<AppWithAOS />);
