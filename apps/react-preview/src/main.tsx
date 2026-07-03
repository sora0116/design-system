import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ExamplePage } from "@personal-ds/react/example";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ExamplePage />
  </StrictMode>
);
