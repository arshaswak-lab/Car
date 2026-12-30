import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import ServiceReport from "./Servicereport";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/service-report" element={<ServiceReport />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
