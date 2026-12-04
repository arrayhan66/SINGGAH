/* LDINTRO-START */
import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import logo from "../../assets/icons/logo.webp"
import "./LoadingIntro.css"

const LoadingIntroMotion = lazy(() => import("./LoadingIntroMotion"))
const STORAGE_KEY = "singgah:intro-seen"

function markSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1")
  } catch {
    return false
  }
  return true
}

function readSeen() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function navigationWasReload() {
  try {
    return performance.getEntriesByType("navigation")[0]?.type === "reload"
  } catch {
    return false
  }
}

function reducedMotionActive() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  } catch {
    return false
  }
}

function shouldShow(pathname) {
  if (pathname !== "/") return false
  if (readSeen()) return false
  if (navigationWasReload()) return false
  if (reducedMotionActive()) return false
  return true
}

export default function LoadingIntro() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(() => shouldShow(pathname))
  const [fading, setFading] = useState(false)
  const [startedAt] = useState(() => performance.now())
  const stageRef = useRef(null)
  const motionMountedRef = useRef(false)
  const fallbackTimerRef = useRef(0)
  const fadeTimerRef = useRef(0)

  const finish = useCallback(() => {
    setShow(false)
  }, [])

  const handleMotionReady = useCallback(() => {
    motionMountedRef.current = true
  }, [])


  useLayoutEffect(() => {
    if (!show) return
    fallbackTimerRef.current = window.setTimeout(() => {
      if (motionMountedRef.current) return
      markSeen()
      setFading(true)
      fadeTimerRef.current = window.setTimeout(finish, 350)
    }, 4000)
    return () => {
      window.clearTimeout(fallbackTimerRef.current)
      window.clearTimeout(fadeTimerRef.current)
    }
  }, [show, finish])

  if (!show) return null

  return (
    <div className={fading ? "ld-stage ld-stage--fading" : "ld-stage"} ref={stageRef} role="presentation" aria-hidden="true">
      <div className="ld-brand">
        <div className="ld-brand-inner">
          <img className="ld-brand-logo" src={logo} alt="" width="512" height="512" draggable="false" />
          <span className="ld-name-mask"><span className="ld-name">Singgah</span></span>
        </div>
      </div>
      <Suspense fallback={null}>
        <LoadingIntroMotion rootRef={stageRef} onDone={finish} onReady={handleMotionReady} startedAt={startedAt} />
      </Suspense>
    </div>
  )
}
/* LDINTRO-END */
