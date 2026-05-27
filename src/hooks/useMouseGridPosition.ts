import { useState, useEffect } from 'react'
import type { RefObject } from 'react'

interface MousePos {
  x: number
  y: number
}

export function useMouseGridPosition(containerRef: RefObject<HTMLElement | null>): MousePos {
  const [pos, setPos] = useState<MousePos>({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setPos({ x, y })
    }

    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [containerRef])

  return pos
}
