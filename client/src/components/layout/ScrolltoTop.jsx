import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

const SCROLL_KEY_PREFIX = "singgah:scroll:"
const SAVE_THROTTLE_MS = 150
const RESTORE_TIMEOUT_MS = 1500

function readSavedScroll(key) {
  try {
    const raw = sessionStorage.getItem(key)
    if (raw === null) return 0
    const value = Number(raw)
    return Number.isFinite(value) && value > 0 ? value : 0
  } catch {
    return 0
  }
}

function writeSavedScroll(key, y) {
  try {
    sessionStorage.setItem(key, String(Math.max(0, y || 0)))
  } catch (error) {
    if (error) return
  }
}

function removeSavedScroll(key) {
  try {
    sessionStorage.removeItem(key)
  } catch (error) {
    if (error) return
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()
  const firstMountRef = useRef(true)
  const handledPathRef = useRef(pathname)

  useEffect(() => {
    const key = SCROLL_KEY_PREFIX + pathname
    const previousPath = handledPathRef.current
    const isPathChange = previousPath !== pathname
    const isInitialMount = firstMountRef.current || !isPathChange
    firstMountRef.current = false

    if (isPathChange) removeSavedScroll(SCROLL_KEY_PREFIX + previousPath)
    handledPathRef.current = pathname

    let restoring = false
    let restoreFrame = 0

    const isReload =
      isInitialMount &&
      performance.getEntriesByType("navigation")[0]?.type === "reload"
    const saved = isReload ? readSavedScroll(key) : 0

    const applyRestore = () => {
      window.scrollTo({ top: saved, left: 0, behavior: "instant" })
    }

    const stopLoop = () => {
      if (restoreFrame) cancelAnimationFrame(restoreFrame)
      restoreFrame = 0
    }

    const onUserScrollIntent = () => {
      if (!restoring) return
      stopLoop()
      restoring = false
    }

    if (saved > 0) {
      restoring = true
      const started = performance.now()

      const tick = () => {
        if (!restoring) return
        applyRestore()
        if (
          document.documentElement.scrollHeight - window.innerHeight >= saved ||
          performance.now() - started >= RESTORE_TIMEOUT_MS
        ) {
          stopLoop()
          applyRestore()
          restoring = false
          return
        }
        restoreFrame = requestAnimationFrame(tick)
      }

      window.addEventListener("wheel", onUserScrollIntent, { passive: true })
      window.addEventListener("touchstart", onUserScrollIntent, { passive: true })
      window.addEventListener("keydown", onUserScrollIntent)
      restoreFrame = requestAnimationFrame(tick)
    } else {
      window.scrollTo(0, 0)
    }

    let lastSave = performance.now()
    let saveTimer = 0
    let pendingY = 0

    const saveNow = () => {
      saveTimer = 0
      lastSave = performance.now()
      writeSavedScroll(key, pendingY)
    }

    const onScroll = () => {
      if (restoring) return
      pendingY = Math.max(0, window.scrollY || 0)
      const elapsed = performance.now() - lastSave
      if (elapsed >= SAVE_THROTTLE_MS) {
        if (saveTimer) clearTimeout(saveTimer)
        saveNow()
      } else if (!saveTimer) {
        saveTimer = setTimeout(saveNow, SAVE_THROTTLE_MS - elapsed)
      }
    }

    const onPageHide = () => {
      if (saveTimer) clearTimeout(saveTimer)
      writeSavedScroll(key, Math.max(0, window.scrollY || 0))
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pagehide", onPageHide)

    return () => {
      stopLoop()
      if (saveTimer) clearTimeout(saveTimer)
      window.removeEventListener("wheel", onUserScrollIntent)
      window.removeEventListener("touchstart", onUserScrollIntent)
      window.removeEventListener("keydown", onUserScrollIntent)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pagehide", onPageHide)
    }
  }, [pathname])

  return null
}

export default ScrollToTop
