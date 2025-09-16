import React, { useRef, useEffect, useState } from 'react'
import CanvasCard from './CanvasCard'

// Reuse draw functions from original main.js by inlining minimal draws
function drawAbout(ctx){
  ctx.fillStyle = '#ffe082'; ctx.fillRect(0,0,60,100)
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.strokeRect(1,1,58,98)
  ctx.fillStyle = '#2c1810'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('👤',30,35)
  ctx.fillStyle = '#2c1810'; ctx.font='bold 8px Arial'; ctx.fillText('ABOUT',30,55); ctx.fillText('US',30,65)
}
function drawAuthor(ctx){
  ctx.fillStyle='#8e5a3c'; ctx.fillRect(0,0,60,100)
  ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98)
  ctx.fillStyle='#f7e7c1'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('📚',30,35)
  ctx.fillStyle='#f7e7c1'; ctx.font='bold 8px Arial'; ctx.fillText('AUTHOR',30,55); ctx.fillText('WORKS',30,65)
}
function drawServices(ctx){
  ctx.fillStyle='#6a4c93'; ctx.fillRect(0,0,60,100)
  ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98)
  ctx.fillStyle='#f7e7c1'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('🔮',30,35)
}
function drawSubscriptions(ctx){
  const g = ctx.createLinearGradient(0,0,60,100); g.addColorStop(0,'#ff9a9e'); g.addColorStop(.5,'#fecfef'); g.addColorStop(1,'#fecfef'); ctx.fillStyle=g; ctx.fillRect(0,0,60,100)
  ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98)
  ctx.strokeStyle='#ff6b9d'; ctx.lineWidth=1; ctx.strokeRect(3,3,54,94)
  ctx.fillStyle='#4a148c'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('💎',30,35)
}
function drawShop(ctx){
  ctx.fillStyle='#4caf50'; ctx.fillRect(0,0,60,100)
  ctx.strokeStyle='#d4af37'; ctx.lineWidth=3; ctx.strokeRect(1,1,58,98)
  ctx.fillStyle='#ffffff'; ctx.font='16px Arial'; ctx.textAlign='center'; ctx.fillText('🛍️',30,35)
  ctx.fillStyle='#ffffff'; ctx.font='bold 8px Arial'; ctx.fillText('SHOP',30,55); ctx.fillText('STORE',30,65)
}

export default function CardArc({ onCardSelect = () => {}, baselineOffset = 0.2, logoScale = 1 }){
  const containerRef = useRef(null)
  const [cards, setCards] = useState([])
  const [logoPos, setLogoPos] = useState({left: '50%', top: 200})
  const logoRef = useRef(null)


  // Use ResizeObserver to recompute positions when the container size changes
  useEffect(()=>{
    const container = containerRef.current
    if (!container) return

    const compute = () => {
      const rect = container.getBoundingClientRect()
      const centerX = rect.width/2
      // Prefer placing the arc just under the top toolbar so it's visible.
      // If a toolbar exists in the page, use its bottom as the baseline anchor.
      const toolbarEl = document.querySelector('.toolbar')
      let centerY
      if (toolbarEl) {
        const tb = toolbarEl.getBoundingClientRect()
        // tb.bottom is relative to viewport; convert to container-local Y
        centerY = (tb.bottom - rect.top) + 12 // 12px gap under toolbar
        // ensure centerY stays inside container
        centerY = Math.max(48, Math.min(centerY, rect.height - 48))
      } else {
        // fallback to fraction-based baseline
        centerY = rect.height * baselineOffset
      }
      const radius = Math.min(140, rect.width/2 - 20)
      const cfgs = [
        {type:'aboutUs', drawType:'about'},
        {type:'author', drawType:'author'},
        {type:'services', drawType:'services'},
        {type:'subscriptions', drawType:'subscriptions'},
        {type:'shop', drawType:'shop'}
      ]
      // base placement (no upward offset) so we can measure card bottoms
      const basePlaced = cfgs.map((cfg,i)=>{
        const angle = Math.PI - (i * Math.PI/4)
        const adjustedRadius = (i===1||i===3) ? radius-5 : radius
        const adjustedY = (i===1||i===3) ? centerY-20 : centerY
        const x = centerX + Math.cos(angle)*adjustedRadius - 30
        const y = adjustedY - Math.sin(angle)*adjustedRadius - 50
        return {...cfg,left:x,top:y}
      })

      // place logo centered inside the arc baseline
      const logoTopCenter = centerY

      // don't apply any upward shift; cards should sit exactly on the baseline
      const placed = basePlaced
      setCards(placed)
      setLogoPos({ left: centerX, top: logoTopCenter })
  }

    // initial compute
    compute()

  const ro = new ResizeObserver(()=> compute())
    ro.observe(container)
    window.addEventListener('load', compute)

    return ()=>{
      ro.disconnect()
      window.removeEventListener('load', compute)
    }
  },[baselineOffset])

  return (
    <div id="cards-container" ref={containerRef}>
      {/* render logo and position it using computed coordinates */}
    <div id="logo-container" ref={logoRef} style={{position:'absolute', left: logoPos.left + 'px', top: logoPos.top + 'px', transform: 'translate(-50%, -50%)'}}>
          <svg width={92 * logoScale} height={92 * logoScale} viewBox="0 0 92 92" className="circular-logo" style={{display:'block'}}>
          <circle cx="46" cy="46" r="44" fill="#efe9db" stroke="#d4af37" strokeWidth="3"></circle>
          <text x="46" y="52" textAnchor="middle" fontSize="18">💫</text>
        </svg>
      </div>
      {cards.map((c,idx)=>(
        <CanvasCard key={idx} drawType={c.drawType} style={{left:c.left+'px',top:c.top+'px'}} onClick={()=>onCardSelect(c.type)} />
      ))}
    </div>
  )
}
