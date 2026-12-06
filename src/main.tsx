
import { lazy, StrictMode } from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Link,
  Navigate,
} from "react-router-dom";

import "./index.css";

import SiteLayout from "@/components/layout/SiteLayout";
import Home from "@/pages/Home";

const Listen = lazy(() => import("@/pages/Listen"));
const Join = lazy(() => import("@/pages/Join"));
const Voice = lazy(() => import("@/pages/Voice"));
const Members = lazy(() => import("@/pages/Members"));
const Contact = lazy(() => import("@/pages/Contact"));
const ContactThanks = lazy(() => import("@/pages/ContactThanks"));
const Thanks = lazy(() => import("@/pages/Thanks"));
const AuthCallback = lazy(() => import("@/pages/AuthCallback"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },

      // Night Listener
      { path: "listen", element: <Listen /> },
      { path: "join", element: <Join /> },
      { path: "voice", element: <Voice /> },
      { path: "demos", element: <Navigate to="/voice" replace /> },
      { path: "members", element: <Members /> },

      // Contact
      { path: "contact", element: <Contact /> },
      {
        path: "contact-thanks",
        element: <ContactThanks />,
      },

      // Checkout and authentication
      { path: "thanks", element: <Thanks /> },
      {
        path: "auth/callback",
        element: <AuthCallback />,
      },
      {
        path: "*",
        element: (
          <section className="mx-auto max-w-4xl px-5 py-20">
            <h1 className="text-4xl font-semibold">Page not found</h1>
            <Link className="mt-5 inline-block underline" to="/">Return to Stabile USA</Link>
          </section>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
