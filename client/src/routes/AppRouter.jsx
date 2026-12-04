import { lazy, Suspense, useEffect } from "react"
// ROUTEKARYA-START
import { Routes, Route, Navigate, useLocation, useParams } from "react-router-dom"
// ROUTEKARYA-END
import { useTheme } from "../context/ThemeContext"
import { ProtectedRoute } from "./ProtectedRoute"
import { GuestRoute } from "./GuestRoute"
import { ResetFlowRoute } from "./ResetFlowRoute"
import RoleSplit from "./RoleSplit"
import ScrollToTop from "../components/layout/ScrolltoTop"
import { prefetch } from "../utils/prefetch"

import Home from "../pages/Home/Home"
const Hall = lazy(() => import("../pages/Hall/Hall"))
const News = lazy(() => import("../pages/News/News"))
const NewsDetail = lazy(() => import("../pages/News/NewsDetail"))
const About = lazy(() => import("../pages/About/About"))
const Kebanggaan = lazy(() => import("../pages/Kebanggaan/Kebanggaan"))
const Faq = lazy(() => import("../pages/Faq/Faq"))
const Dosen = lazy(() => import("../pages/Dosen/DaftarDosen"))
const Visitasi = lazy(() => import("../pages/Visitasi/Visitasi"))
const TurVirtual = lazy(() => import("../pages/Akademik/TurVirtual"))
const PenelitianKegiatan = lazy(() => import("../pages/Penelitian/Kegiatan"))
const NotFound = lazy(() => import("../pages/NotFound/NotFound"))
const Karya = lazy(() => import("../pages/Karya/Karya"))
const KaryaDetail = lazy(() => import("../pages/Karya/KaryaDetail"))
const KaryaProjectDetail = lazy(() => import("../pages/Karya/KaryaProjectDetail"))
// ROUTEKARYA-START
const PublikasiIlmiah = lazy(() => import("../pages/Karya/PublikasiIlmiah"))

function RedirectKarya() {
  const { slug, projectSlug } = useParams()
  const { search, hash } = useLocation()
  if (slug === "publikasi-ilmiah") return <NotFound />
  const to = projectSlug
    ? `/karya/produk-unggulan/${slug}/${projectSlug}${search}${hash}`
    : slug
      ? `/karya/produk-unggulan/${slug}${search}${hash}`
      : `/karya/produk-unggulan${search}${hash}`
  return <Navigate to={to} replace />
}
// ROUTEKARYA-END
const Login = lazy(() => import("../pages/auth/Login/Login"))
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPassword/ForgotPassword"))
const Register = lazy(() => import("../pages/auth/Register/Register"))
const VerifyCode = lazy(() => import("../pages/auth/VerifyCode/VerifyCode"))
const ResetPassword = lazy(() => import("../pages/auth/ResetPassword/ResetPassword"))
const UserUpload = lazy(() => import("../pages/user/Upload/Upload"))
const UserEditKarya = lazy(() => import("../pages/user/EditKarya/EditKarya"))
const UserMyKarya = lazy(() => import("../pages/user/MyKarya/MyKarya"))
const UserProfile = lazy(() => import("../pages/user/Profile/Profile"))
const UserKaryaTersimpan = lazy(() => import("../pages/user/KaryaTersimpan/KaryaTersimpan"))
const AdminHome = lazy(() => import("../pages/admin/Home/Home"))
const AdminProfile = lazy(() => import("../pages/admin/Profile/Profile"))
const AdminProjects = lazy(() => import("../pages/admin/ManageProjects/Projects"))
const AdminProjectDetail = lazy(() => import("../pages/admin/ManageProjects/AdminProjectDetail"))
const ProjectForm = lazy(() => import("../pages/admin/ManageProjects/ProjectForm"))
const AdminAddProjectView = lazy(() => import("../components/sections/admin/ManageProjects/AdminAddProjectView"))
const ManageNews = lazy(() => import("../pages/admin/ManageNews/Berita"))
const BeritaForm = lazy(() => import("../pages/admin/ManageNews/BeritaForm"))
const BeritaPreview = lazy(() => import("../pages/admin/ManageNews/BeritaPreview"))
const ManageUsers = lazy(() => import("../pages/admin/ManageUsers/Users"))
const UserForm = lazy(() => import("../pages/admin/ManageUsers/UserForm"))
const UserDetail = lazy(() => import("../pages/admin/ManageUsers/UserDetail"))
const ManageCategories = lazy(() => import("../pages/admin/ManageCategories/ManageCategories"))
const MediaLibrary = lazy(() => import("../pages/admin/MediaLibrary/MediaLibrary"))
const Reports = lazy(() => import("../pages/admin/Reports/Reports"))
const Settings = lazy(() => import("../pages/admin/Settings/Settings"))

function AppRouter() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  useEffect(() => {
    prefetch(
      () => import("../pages/Karya/Karya"),
      () => import("../pages/News/News"),
      () => import("../pages/About/About"),
      () => import("../pages/Hall/Hall"),
      () => import("../pages/user/Profile/Profile"),
      () => import("../pages/admin/ManageProjects/Projects"),
      () => import("../pages/Karya/KaryaDetail"),
      () => import("../pages/News/NewsDetail")
    )
  }, [])
  const hallFallback = (
    <div
      className={`flex h-screen w-screen items-center justify-center ${
        isDark ? "bg-night" : "bg-paper"
      }`}
    >
      <div
        className={`h-8 w-8 animate-spin rounded-full border-2 border-t-transparent ${
          isDark ? "border-sky-400" : "border-sky-600"
        }`}
      />
    </div>
  )

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
        {/* === VISITOR ROUTES === */}
        <Route path="/" element={<Home />} />
        {/* ROUTEKARYA */}
        <Route path="/karya" element={<RedirectKarya />} />
        <Route path="/karya/produk-unggulan" element={<Karya />} />
        <Route path="/karya/produk-unggulan/:slug" element={<KaryaDetail />} />
        <Route
          path="/karya/produk-unggulan/:slug/:projectSlug"
          element={<KaryaProjectDetail />}
        />
        <Route path="/karya/publikasi-ilmiah" element={<PublikasiIlmiah />} />
        <Route path="/karya/:slug" element={<RedirectKarya />} />
        <Route path="/karya/:slug/:projectSlug" element={<RedirectKarya />} />
        {/* ROUTEKARYA */}
        <Route path="/about" element={<About />} />
        <Route path="/kebanggaan" element={<Kebanggaan />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/dosen" element={<Dosen />} />
        <Route path="/visitasi" element={<Visitasi />} />
        <Route path="/akademik/tur-virtual" element={<TurVirtual />} />
        <Route path="/akademik/dosen" element={<Dosen />} />
        <Route path="/penelitian/kegiatan" element={<PenelitianKegiatan />} />
        <Route
          path="/hall"
          element={
            <Suspense fallback={hallFallback}>
              <Hall />
            </Suspense>
          }
        />
        <Route
          path="/hall/:categorySlug"
          element={
            <Suspense fallback={hallFallback}>
              <Hall />
            </Suspense>
          }
        />
        <Route path="/berita" element={<News />} />
        <Route path="/berita/:slug" element={<NewsDetail />} />

        {/* === AUTH ROUTES === */}
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        {/* DIKUNCI: Hanya bisa masuk kalau ada resetEmail */}
        <Route
          path="/verify-code"
          element={
            <ResetFlowRoute step="verify">
              <VerifyCode />
            </ResetFlowRoute>
          }
        />

        {/* DIKUNCI: Hanya bisa masuk kalau OTP sudah diverifikasi */}
        <Route
          path="/reset-password"
          element={
            <ResetFlowRoute step="reset">
              <ResetPassword />
            </ResetFlowRoute>
          }
        />

        {/* === USER-ONLY ROUTES === */}
        <Route
          path="/upload"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin"]}
              allowedTypes={["mahasiswa", "dosen"]}
            >
              <UserUpload />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-karya/:slug"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <UserEditKarya />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-karya"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <UserMyKarya />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <RoleSplit
                admin={<AdminProfile />}
                visitor={<UserProfile />}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/karya-tersimpan"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <UserKaryaTersimpan />
            </ProtectedRoute>
          }
        />

        {/* === ADMIN ROUTES === */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/berita"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageNews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/berita/tambah"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <BeritaForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/berita/edit/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <BeritaForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/berita/preview/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <BeritaPreview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/karya"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminProjects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/karya/detail/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminProjectDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/karya/tambah"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminAddProjectView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/karya/edit/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ProjectForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pengguna"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pengguna/tambah"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pengguna/edit/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pengguna/:slug"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/kategori"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageCategories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/media"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <MediaLibrary />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/laporan"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pengaturan"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Settings />
            </ProtectedRoute>
          }
        />
        {/* === NOT FOUND === */}
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default AppRouter
