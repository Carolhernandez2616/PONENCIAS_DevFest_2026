import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components.tsx/Navbar";
import Footer from "./components.tsx/Footer";
import Home from "./components.tsx/Home";
import SessionPage from "./components.tsx/SessionPage";
import Conclusions from "./components.tsx/Conclusions";

/** Define las rutas de la SPA. Cada página vive en src/components.tsx/ */
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0); // vuelve arriba al cambiar de página
  }, [pathname]);
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sesion/:id" element={<SessionPage />} />
          <Route path="/conclusiones" element={<Conclusions />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
