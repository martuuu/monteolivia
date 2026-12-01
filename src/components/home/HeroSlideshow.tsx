'use client'

import { useEffect, useState, type ReactNode } from 'react'

type Props = {
  /** Foto 1 (LCP), ya renderizada en servidor */
  first: ReactNode
  /** Fotos 2…n: se montan recién después del `load` + tiempo ocioso, para no competir con el LCP */
  rest: ReactNode[]
  labels: { group: string; slide: string; pause: string; play: string }
  /** ms entre fotos */
  interval?: number
}

const FADE_MS = 1600

/**
 * Fondo del hero: fotos con fundido cruzado y el zoom lento de siempre, que arranca de nuevo con cada foto.
 * - Se pausa con la pestaña oculta y con el botón de pausa (WCAG 2.2.2).
 * - Con `prefers-reduced-motion` no avanza solo (las flechas numeradas siguen funcionando).
 * - Con una sola foto no muestra controles.
 */
export function HeroSlideshow({ first, rest, labels, interval = 7000 }: Props) {
  const total = rest.length + 1
  const [active, setActive] = useState(0)
  // la que se está desvaneciendo: sigue con su zoom hasta que termina el fundido
  const [prev, setPrev] = useState(-1)
  const [mounted, setMounted] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [hidden, setHidden] = useState(false)
  // cuántas veces se activó cada foto: cambia la key de la capa y reinicia el zoom
  const [runs, setRuns] = useState<number[]>(() => Array.from({ length: total }, () => 0))

  useEffect(() => {
    if (total < 2) return
    let idle = 0
    let timer = 0
    const mount = () => {
      const ric = window.requestIdleCallback
      if (ric) idle = ric(() => setMounted(true), { timeout: 2500 })
      else timer = window.setTimeout(() => setMounted(true), 1200)
    }
    if (document.readyState === 'complete') mount()
    else window.addEventListener('load', mount, { once: true })
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMq = () => setReduced(mq.matches)
    onMq()
    mq.addEventListener('change', onMq)
    const onVis = () => setHidden(document.visibilityState === 'hidden')
    onVis()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('load', mount)
      if (idle) window.cancelIdleCallback?.(idle)
      window.clearTimeout(timer)
      mq.removeEventListener('change', onMq)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [total])

  const go = (i: number) => {
    if (i === active) return
    setRuns((r) => r.map((n, k) => (k === i ? n + 1 : n)))
    setPrev(active)
    setActive(i)
  }

  useEffect(() => {
    if (!mounted || paused || reduced || hidden) return
    const id = window.setTimeout(() => {
      const next = (active + 1) % total
      setRuns((r) => r.map((n, k) => (k === next ? n + 1 : n)))
      setPrev(active)
      setActive(next)
    }, interval)
    return () => window.clearTimeout(id)
  }, [mounted, paused, reduced, hidden, active, total, interval])

  const slides = [first, ...rest]
  return (
    <>
      {slides.map((slide, i) =>
        i > 0 && !mounted ? null : (
          <div
            key={i}
            aria-hidden={i !== active}
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{ opacity: i === active ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
          >
            {/* Solo anima la foto visible y la que se va: las ocultas no gastan GPU */}
            <div
              key={runs[i]}
              className={`absolute inset-0 ${i === active || i === prev ? 'animate-mo-zoom' : ''}`}
            >
              {slide}
            </div>
          </div>
        ),
      )}
      {total > 1 && mounted && (
        <div
          role="group"
          aria-label={labels.group}
          className="bg-night/55 absolute top-[92px] right-3 z-3 flex items-center gap-1 rounded-full border border-white/20 p-1 backdrop-blur-sm sm:top-[100px] sm:right-[clamp(16px,3vw,40px)]"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={labels.slide.replace('{i}', String(i + 1)).replace('{total}', String(total))}
              aria-current={i === active ? 'true' : undefined}
              className={`flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-semibold transition-colors ${
                i === active ? 'text-ink bg-white' : 'text-white hover:bg-white/15'
              }`}
              data-track="hero_slide"
              data-track-slide={i + 1}
            >
              {i + 1}
            </button>
          ))}
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? labels.play : labels.pause}
              className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/15"
            >
              {paused ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4.5" width="4" height="15" rx="1" />
                  <rect x="14" y="4.5" width="4" height="15" rx="1" />
                </svg>
              )}
            </button>
          )}
        </div>
      )}
    </>
  )
}
