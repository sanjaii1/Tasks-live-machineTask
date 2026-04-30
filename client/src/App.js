import React, { useEffect, useState, lazy, Suspense } from "react";

// Lazy loading components for code splitting
const Auth = lazy(() => import("./components/Auth"));
const TaskList = lazy(() => import("./components/TaskList"));

// Loading fallback component
const LoadingSpinner = () => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
    <div style={{ width: "40px", height: "40px", border: "4px solid #f3f3f3", borderTop: "4px solid #4f46e5", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Suspense fallback={<LoadingSpinner />}>
      {!user ? (
        <Auth onLoginSuccess={setUser} />
      ) : (
        <TaskList user={user} onLogout={handleLogout} />
      )}
    </Suspense>
  );
}

export default App;