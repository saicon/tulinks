import { useEffect, useMemo, useState } from 'react'

type SpriteState = {
  moonUrl: string
  rocketUrl: string
}

const toDataUrl = (
  image: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  transparentBg = false,
) => {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return ''
  }

  canvas.width = sw
  canvas.height = sh
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh)

  if (transparentBg) {
    const imageData = ctx.getImageData(0, 0, sw, sh)
    const data = imageData.data
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const brightness = (r + g + b) / 3
      const nearBackground = brightness > 225 || (r > 195 && g > 190 && b > 220)
      if (nearBackground) {
        data[i + 3] = 0
      }
    }
    ctx.putImageData(imageData, 0, 0)
  }

  return canvas.toDataURL('image/png')
}

export const HeroOrbit = () => {
  const [scrollY, setScrollY] = useState(0)
  const [sprites, setSprites] = useState<SpriteState>({
    moonUrl: '',
    rocketUrl: '',
  })

  useEffect(() => {
    const img = new Image()
    img.src = '/assets/reference-full.png'
    img.onload = () => {
      setSprites({
        moonUrl: toDataUrl(img, 248, 0, 328, 295),
        rocketUrl: toDataUrl(img, 45, 262, 255, 350, true),
      })
    }
  }, [])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) {
        return
      }
      ticking = true
      requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const orbit = useMemo(() => {
    const progress = Math.min(Math.max(scrollY / 900, 0), 1.2)
    const angle = -2.2 + progress * Math.PI * 1.45
    const radiusX = 168
    const radiusY = 118
    const x = Math.cos(angle) * radiusX
    const y = Math.sin(angle) * radiusY
    return { x, y, angle, moonShift: Math.min(scrollY * 0.08, 28) }
  }, [scrollY])

  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[560px] overflow-visible">
      <div
        className="absolute right-[-10px] top-[-54px] h-[300px] w-[330px] rounded-full opacity-95"
        style={{
          transform: `translateY(${orbit.moonShift * -0.2}px)`,
        }}
      >
        {sprites.moonUrl ? (
          <img src={sprites.moonUrl} alt="Moon" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full rounded-full bg-[#d7d7de]" />
        )}
      </div>

      <svg
        className="pointer-events-none absolute right-[70px] top-[82px] h-[210px] w-[340px]"
        viewBox="0 0 340 210"
        fill="none"
      >
        <path
          d="M 20 105 C 70 10, 270 15, 322 105 C 270 194, 70 200, 20 105"
          stroke="#ece37a"
          strokeWidth="2"
          strokeDasharray="8 14"
          opacity="0.8"
        />
      </svg>

      <div
        className="absolute right-[153px] top-[130px] h-[186px] w-[160px]"
        style={{
          transform: `translate(${orbit.x}px, ${orbit.y}px) rotate(${orbit.angle + Math.PI / 2}rad)`,
          transition: 'transform 40ms linear',
        }}
      >
        {sprites.rocketUrl ? (
          <img src={sprites.rocketUrl} alt="Rocket" className="h-full w-full object-contain" />
        ) : (
          <div className="h-full w-full rounded-full bg-[#4b3dd8]" />
        )}
      </div>
    </div>
  )
}
