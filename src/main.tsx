import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import LanguageSwitch from "./components/LanguageSwitch.tsx"
import { LangProvider } from "./i18n/context.tsx"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <LanguageSwitch />
      <App />
    </LangProvider>
  </StrictMode>,
)
