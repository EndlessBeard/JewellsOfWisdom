import React, { useRef, useEffect } from 'react'

export default function CanvasCard({ draw, drawType, width = 60, height = 100, className = '', onClick, style = {} }){
  const ref = useRef(null)

  // built-in draw types (same visuals as legacy)
  const builtInDraws = {
    about: (ctx) => { ctx.fillStyle = '#ffe082'; ctx.fillRect(0,0,60,100); ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.strokeRect(1,1,58,98); ctx.fillStyle = '#2c1810'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('👤',30,35); ctx.fillStyle='#2c1810'; ctx.font='bold 8px Arial'; ctx.fillText('ABOUT',30,55); ctx.fillText('US',30,65); },
    author: (ctx) => { ctx.fillStyle='#8e5a3c'; ctx.fillRect(0,0,60,100); ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98); ctx.fillStyle='#f7e7c1'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('📚',30,35); ctx.fillStyle='#f7e7c1'; ctx.font='bold 8px Arial'; ctx.fillText('AUTHOR',30,55); ctx.fillText('WORKS',30,65); },
  services: (ctx) => { ctx.fillStyle='#6a4c93'; ctx.fillRect(0,0,60,100); ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98); ctx.fillStyle='#f7e7c1'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('🔮',30,35); ctx.fillStyle='#f7e7c1'; ctx.font='bold 8px Arial'; ctx.fillText('SERVICES',30,55); ctx.fillText('OFFERED',30,65); },
  subscriptions: (ctx) => { const g = ctx.createLinearGradient(0,0,60,100); g.addColorStop(0,'#ff9a9e'); g.addColorStop(.5,'#fecfef'); g.addColorStop(1,'#fecfef'); ctx.fillStyle=g; ctx.fillRect(0,0,60,100); ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98); ctx.strokeStyle='#ff6b9d'; ctx.lineWidth=1; ctx.strokeRect(3,3,54,94); ctx.fillStyle='#4a148c'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('💎',30,35); ctx.fillStyle='#4a148c'; ctx.font='bold 8px Arial'; ctx.fillText('SUBS',30,55); ctx.fillText('CRIBE',30,65); },
    shop: (ctx) => { ctx.fillStyle='#4caf50'; ctx.fillRect(0,0,60,100); ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98); ctx.fillStyle='#ffffff'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('🛍️',30,35); ctx.fillStyle='#ffffff'; ctx.font='bold 8px Arial'; ctx.fillText('SHOP',30,55); ctx.fillText('STORE',30,65); }
  };

  useEffect(()=>{
    const canvas = ref.current
    if (!canvas) return
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0,0,canvas.width,canvas.height)
    if (typeof draw === 'function') draw(ctx, canvas)
    else if (drawType && builtInDraws[drawType]) builtInDraws[drawType](ctx)
  }, [draw, drawType, width, height])

  return (
    <div className={`tarot-card flip-card ${className}`} style={{position:'absolute',width:`${width}px`,height:`${height}px`, ...style}} onClick={onClick}>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <canvas ref={ref} className={`tarot-card-canvas`} style={{width:`${width}px`,height:`${height}px`, display:'block'}}></canvas>
        </div>
        <div className="flip-card-back" aria-hidden="true">
          {/* Back face content - simple styled underside */}
          <div className="card-back-content">✨</div>
        </div>
      </div>
    </div>
  )
}
