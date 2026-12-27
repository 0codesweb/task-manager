import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskManager from "./components/TaskManager";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  const handleAuthSuccess = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (token) {
    return <TaskManager onLogout={handleLogout} />;
  }

  return showRegister ? (
    <Register
      onAuthSuccess={handleAuthSuccess}
      switchToLogin={() => setShowRegister(false)}
    />
  ) : (
    <Login
      onAuthSuccess={handleAuthSuccess}
      switchToRegister={() => setShowRegister(true)}
    />
  );
}

export default App;