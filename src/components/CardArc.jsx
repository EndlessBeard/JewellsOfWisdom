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

export default function CardArc({ children, onCardSelect = () => {}, baselineOffset = 0.2, logoScale = 1, onLogoRect, cardScale = 1.44, scrollY = 0 }){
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
  // increase radius a bit to accommodate larger scaled cards
  const radius = Math.min(160, rect.width/2 - 20)
      const cfgs = [
        {type:'aboutUs', drawType:'about'},
        {type:'author', drawType:'author'},
        {type:'services', drawType:'services'},
        {type:'subscriptions', drawType:'subscriptions'},
        {type:'shop', drawType:'shop'}
      ]
      // base placement (no upward offset) so we can measure card bottoms
      // cardScale controls the visual size scaling (e.g. 1.2 for 20% larger)
      const baseCardW = 60
      const baseCardH = 100
      // For layout, use the original (unscaled) half sizes because applying
      // CSS transform: scale() will visually scale the element but its layout
      // box remains the unscaled size. Position based on the unscaled half
      // size so the visual center matches the arc.
      const halfW = baseCardW / 2
      const halfH = baseCardH / 2
      // Distribute cards evenly along a semicircle (from PI to 0)
      const count = cfgs.length
  // Use an ellipse for placement: decrease X radius by 5% and make the
  // Y radius slightly taller. The y-radius was reduced by 15% per
  // recent visual tuning requests to tighten the vertical spread.
  const xRadius = radius * 0.95
  const yRadius = radius * 1.2
  const basePlaced = cfgs.map((cfg,i)=>{
    const angle = Math.PI - (i * Math.PI / (count - 1))
    const x = centerX + Math.cos(angle) * xRadius - halfW
  let y = centerY - Math.sin(angle) * yRadius - halfH + 70
    // Slight vertical nudge for 2nd and 4th cards (index 1 and 3)
    if (i === 1 || i === 3) y += -25
    return {...cfg,left:x,top:y}
  })

      // place logo centered inside the arc baseline
  const logoTopCenter = centerY + 70

      // don't apply any upward shift; cards should sit exactly on the baseline
      const placed = basePlaced
      setCards(placed)
      setLogoPos({ left: centerX, top: logoTopCenter })

      // If a callback was provided, report the logo's viewport rect so callers
      // (e.g. App) can position things like InfoWindows centered under the logo.
      if (onLogoRect && logoRef.current) {
        // allow DOM to update then read bounding rect
        requestAnimationFrame(() => {
          try {
            const rect = logoRef.current.getBoundingClientRect()
            onLogoRect(rect)
          } catch (e) {
            // ignore
          }
        })
      }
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
  },[baselineOffset, cardScale, onLogoRect])

  return (
    <div id="cards-container" ref={containerRef}>
      {/* wrap the visual cards/logo so we can translate them up while leaving
          the InfoWindow (children) unaffected; scrollY is a positive px value */}
      <div className="cards-wrap" style={{transform: `translateY(${ -scrollY }px)`, transition: 'transform 420ms ease'}}>
        {/* render logo and position it using computed coordinates */}
        <div id="logo-container" ref={logoRef} style={{position:'absolute', left: logoPos.left + 'px', top: logoPos.top + 'px', transform: 'translate(-50%, -50%)'}}>
          <svg width={92 * logoScale} height={92 * logoScale} viewBox="0 0 92 92" className="circular-logo" style={{display:'block'}}>
            <circle cx="46" cy="46" r="44" fill="#efe9db" stroke="#d4af37" strokeWidth="3"></circle>
            <text x="46" y="52" textAnchor="middle" fontSize="18">💫</text>
          </svg>
        </div>
        {cards.map((c,idx)=>(
          <CanvasCard
            key={idx}
            drawType={c.drawType}
            style={{left:c.left+'px',top:c.top+'px', transform:`scale(${cardScale})`, transformOrigin:'center center'}}
            onClick={()=>onCardSelect(c.type)}
          />
        ))}
      </div>
      {/* Render any children (e.g. InfoWindow) inside the same #cards-container so
          absolute positioning aligns with measurements taken from this container. */}
      {children}
    </div>
  )
}
