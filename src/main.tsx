import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"

// Стили приложения — после стилей ui-kit, чтобы могли их переопределить
import "nordmann-ui/styles.css"
import "./styles.css"

import { router } from "./router"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
