import { Navigate } from "react-router-dom"
import Footer from "../components/layout/Footer"
import { useAuth } from "../context/AuthContext"

function MainLayout({ children }) {
  const { user } = useAuth()

  if (user?.role === "admin") {
    return <Navigate to="/admin" replace />
  }


  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default MainLayout
