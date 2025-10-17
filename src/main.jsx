import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./Pages/Dashboard.jsx";
import AddTasks from "./Pages/AddTasks.jsx";
import Setting from "./Pages/Setting.jsx";
import { TaskProvider } from "./context/TaskContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  { path: "/addtask", element: <AddTasks /> },
  { path: "/setting", element: <Setting /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TaskProvider>
      <RouterProvider router={router} />
    </TaskProvider>
  </StrictMode>
);
