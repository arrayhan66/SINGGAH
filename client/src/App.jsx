import AppRoutes from "./routes/AppRouter"
import { useLocation } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import NavbarVisitor from "./components/layout/NavbarVisitor"
import NavbarUser from "./components/layout/NavbarUser"
import { BeritaProvider } from "./context/BeritaContext"
import { UserProvider } from "./context/UserContext"
import { ProjectProvider } from "./context/ProjectContext"
import MaintenanceGate from "./components/MaintenanceGate"
import LoadingIntro from "./components/LoadingIntro/LoadingIntro"
import ToastHost from "./components/ui/ToastHost"
import { useEffect } from "react"
import api from "./services/api"

let visitSent = false

const SHELL_EXCLUDED_PREFIXES = [
  "/admin",
  "/login",
  "/register",
  "/forgot-password",
  "/verify-code",
  "/reset-password",
  "/upload",
  "/edit-karya",
  "/profile",
  "/karya-tersimpan",
  "/hall",
]

function usesVisitorShell(pathname) {
  return !SHELL_EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/")
  )
}

function VisitorShell() {
  const { user } = useAuth()
  const { pathname } = useLocation()

  if (!usesVisitorShell(pathname) || user?.role === "admin") return null
  return user ? <NavbarUser /> : <NavbarVisitor />
}

function App() {
  useEffect(() => {
    if (visitSent) return
    visitSent = true
    api.post("/stats/visit").catch(() => {})
  }, [])

  return (
    <UserProvider>
      <ProjectProvider>
        <BeritaProvider>
          <VisitorShell />
          <MaintenanceGate>
            <AppRoutes />
          </MaintenanceGate>
          <LoadingIntro />
        </BeritaProvider>
      </ProjectProvider>
      <ToastHost />
    </UserProvider>
  )
}

export default App
