import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import TaskManager from "./pages/TaskManager";

const hasToken = () => {
  const raw = localStorage.getItem("token");
  if (!raw) return false;
  const trimmed = raw.trim();
  return trimmed.length > 0 && trimmed !== "null" && trimmed !== "undefined";
};

const App = () => {
  const authed = hasToken();

  return (
    <div className="max-w-5xl mx-auto">
      <Routes>
        <Route
          path="/"
          element={
            authed ? <TaskManager /> : <Navigate to="/register" replace />
          }
        />
        <Route
          path="/register"
          element={authed ? <Navigate to="/" replace /> : <Register />}
        />
        <Route
          path="/login"
          element={authed ? <Navigate to="/" replace /> : <Login />}
        />
      </Routes>
    </div>
  );
};

export default App;
