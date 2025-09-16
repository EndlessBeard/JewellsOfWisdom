import React from 'react'
import Toolbar from './components/Toolbar'
import CardArc from './components/CardArc'
import InfoWindow from './components/InfoWindow'
import ShopCarousel from './components/ShopCarousel'
import './index.css'
import { useEffect, useState } from 'react'
import { cardData } from './data/cardData'

export default function App(){
  const [activeWindow, setActiveWindow] = useState('aboutUs')
  const [tarotCard, setTarotCard] = useState(null)
  const [baselineOffset, setBaselineOffset] = useState(0.62)
  const [logoRect, setLogoRect] = useState(null)
  // logoScale removed; logo is static again

  useEffect(()=>{
    // on first mount, ensure About Us is active
    setActiveWindow('aboutUs')
  },[])

  function onCardSelect(type){
    // If numeric tarot id
    if (typeof type === 'number' || (typeof type === 'string' && type.startsWith('tarot:'))){
      const num = typeof type === 'number' ? type : parseInt(type.split(':')[1],10)
      if (tarotCard === num) return
      setTarotCard(num)
      setActiveWindow(null)
      return
    }
    // ignore if same
    if (activeWindow === type) return
    setTarotCard(null)
    setActiveWindow(type)
  }

  // Determine which window (if any) should be visible. We render a single InfoWindow
  // and control its visibility with the `show` prop so portal + slide animations work
  // consistently. Closing clears both activeWindow and tarotCard.
  const windowType = activeWindow ?? (typeof tarotCard === 'number' ? tarotCard : null)
  const isShown = windowType !== null

  return (
    <div className="app-container">
      <Toolbar baselineOffset={baselineOffset} />
      <div className="main-content">
        <CardArc onCardSelect={onCardSelect} baselineOffset={baselineOffset} onLogoRect={setLogoRect} />

        <div id="window-container">
          <InfoWindow
            type={windowType}
            data={typeof tarotCard === 'number' ? cardData[tarotCard] : undefined}
            show={isShown}
            style={(() => {
              // If we have the logo's bounding rect, position the window so it is
              // horizontally centered under the logo and placed just below it.
              // The portal is fixed, so use viewport coords. We'll clamp to viewport edges.
              if (!logoRect) return undefined
              const winWidth = 280
              const winHeight = Math.min(window.innerHeight * 0.5, 420) // approximate
              const left = Math.max(10, Math.min(window.innerWidth - winWidth - 10, Math.round(logoRect.left + logoRect.width/2 - winWidth/2)))
              const gap = 32
              // place top just below the logo bottom, clamped so window stays on-screen
              const desiredTop = Math.round(logoRect.bottom + gap)
              const top = Math.max(10, Math.min(window.innerHeight - winHeight - 10, desiredTop))
              return { left: left + 'px', top: top + 'px', right: 'auto' }
            })()}
            onClose={() => {
              setActiveWindow(null)
              setTarotCard(null)
            }}
          />
        </div>
      </div>
    </div>
  )
}
