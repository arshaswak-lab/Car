import { Routes, Route, Navigate } from "react-router-dom";


import Home from "./pages/Home";


function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return isLoggedIn ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
     
     

     
    </Routes>
  );
}

export default App;