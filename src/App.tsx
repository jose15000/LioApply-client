import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "@/pages/Home";

const QuickStart = lazy(() => import("@/pages/QuickStart"));
const ApiReference = lazy(() => import("@/pages/ApiReference"));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-screen bg-[#050B1F] flex items-center justify-center font-mono text-xs text-[#8DB8FF]">
      [ Carregando documentação... ]
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guia" element={<QuickStart />} />
          <Route path="/api" element={<ApiReference />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
