import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Menu from "./components/header.tsx";
import { Separator } from "./components/separator.tsx";
import News from "./components/news.tsx";
import { Dashboard } from "./components/dashboard.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Menu />
    <Separator>
      <News />
      <Dashboard />
    </Separator>
  </StrictMode>
);
