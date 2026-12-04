import { useEffect, useState } from "react"
import api from "../services/api"
import { useAuth } from "../context/AuthContext"
import Maintenance from "../pages/Maintenance/Maintenance"

const AUTH_PATHS = [
  "/login",
  "/register",
  "/forgot-password",
  "/verify-code",
  "/reset-password",
]

function isAuthPath() {
  return AUTH_PATHS.some((p) => window.location.pathname.startsWith(p))
}

function MaintenanceGate({ children }) {
  const { user } = useAuth()
  const [state, setState] = useState({ loading: true, maintenance: false })

  useEffect(() => {
    let cancelled = false

    // Dulu ada dua request /settings yang identik di dalam useEffect yang
    // sama (satu lewat check(), satu inline). Cukup satu.
    const check = () =>
      api
        .get("/settings")
        .then((res) => {
          if (cancelled) return
          setState({
            loading: false,
            maintenance: Boolean(res.data.data?.maintenanceMode),
          })
        })
        .catch(() => {
          if (cancelled) return
          setState({ loading: false, maintenance: false })
        })

    check()

    const onPop = () => check()

    window.addEventListener("popstate", onPop)

    return () => {
      cancelled = true
      window.removeEventListener("popstate", onPop)
    }
  }, [])

  if (state.maintenance && user?.role !== "admin" && !isAuthPath()) {
    return <Maintenance />
  }

  return children
}

export default MaintenanceGate
