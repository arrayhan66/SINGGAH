/* LDINTRO-START */
import { useLayoutEffect } from "react"
import gsap from "gsap"
import heroFirst from "../../assets/images/hero/poliban.jpg"

gsap.config({ force3D: true, autoSleep: 60 })
gsap.ticker.lagSmoothing(500, 33)

const STORAGE_KEY = "singgah:intro-seen"

function markSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1")
  } catch {
    return false
  }
  return true
}

function decodeImage(img, signal) {
  if (!img) return Promise.resolve()
  return new Promise((resolve) => {
    const done = () => resolve()
    if (signal.aborted) return done()
    if (typeof img.decode === "function") {
      img.decode().then(done, done)
      return
    }
    if (img.complete) return done()
    const finish = () => {
      img.removeEventListener("load", finish)
      img.removeEventListener("error", finish)
      signal.removeEventListener("abort", finish)
      done()
    }
    img.addEventListener("load", finish, { once: true })
    img.addEventListener("error", finish, { once: true })
    signal.addEventListener("abort", finish, { once: true })
  })
}

export default function LoadingIntroMotion({ rootRef, onDone, onReady, startedAt }) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (onReady) onReady()

    const controller = new AbortController()
    let capTimeout = 0
    let holdTimeout = 0
    let started = false
    let timeline
    const proxy = { v: 0 }

    const complete = () => {
      root.classList.remove("is-moving")
      markSeen()
      onDone()
    }

    const windowReady = () => {
      if (document.readyState === "complete") return Promise.resolve()
      return new Promise((resolve) => {
        const done = () => {
          window.removeEventListener("load", done)
          controller.signal.removeEventListener("abort", done)
          resolve()
        }
        window.addEventListener("load", done, { once: true })
        controller.signal.addEventListener("abort", done, { once: true })
      })
    }

    const fontsReady = () => {
      if (document.fonts?.ready) return document.fonts.ready
      return Promise.resolve()
    }

    const nextFrames = () => new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    })

    const hero = new Image()
    hero.src = heroFirst

    const start = () => {
      if (started || controller.signal.aborted) return
      started = true
      window.clearTimeout(capTimeout)
      root.classList.add("is-moving")
      timeline = gsap.timeline({ onComplete: complete })
      timeline.to(proxy, {
        v: 160,
        duration: 2.4,
        ease: "power2.inOut",
        onUpdate: () => root.style.setProperty("--ld-r", proxy.v.toFixed(1) + "%"),
      })
    }

    const startWhenReady = () => {
      if (started || controller.signal.aborted) return
      const elapsed = performance.now() - startedAt
      window.clearTimeout(holdTimeout)
      holdTimeout = window.setTimeout(start, Math.max(0, 1800 - elapsed))
    }

    Promise.all([decodeImage(hero, controller.signal), fontsReady(), windowReady()])
      .then(nextFrames)
      .then(startWhenReady, startWhenReady)

    const elapsedAtMount = performance.now() - startedAt
    capTimeout = window.setTimeout(startWhenReady, Math.max(0, 2500 - elapsedAtMount))

    return () => {
      controller.abort()
      window.clearTimeout(capTimeout)
      window.clearTimeout(holdTimeout)
      if (timeline) timeline.kill()
      root.classList.remove("is-moving")
    }
  }, [rootRef, onDone, onReady, startedAt])

  return null
}
/* LDINTRO-END */

