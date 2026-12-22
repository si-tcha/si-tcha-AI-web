
  import { createRoot } from "react-dom/client";
  import App from "./app/App";
  import "./styles/index.css";

  // The build includes static HTML for discovery and no-JavaScript access.
  // Mount interactive content over the static discovery fallback.
  createRoot(document.getElementById("root")!).render(<App path={window.location.pathname} />);
  
