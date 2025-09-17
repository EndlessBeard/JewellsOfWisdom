import React from 'react'
import Toolbar from './components/Toolbar'
import CardArc from './components/CardArc'
import InfoWindow from './components/InfoWindow'
import ShopCarousel from './components/ShopCarousel'
import './index.css'
import { useEffect, useState } from 'react'
import { cardData } from './data/cardData'
//uncessary
export default function App(){
  const [activeWindow, setActiveWindow] = useState('aboutUs')
  const [tarotCard, setTarotCard] = useState(null)
  const [baselineOffset, setBaselineOffset] = useState(0.62)
  const [logoRect, setLogoRect] = useState(null)
  const cardScale = 1.44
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
  // scrollY: how many pixels to lift the CardArc/logo upward when InfoWindow shows
  const [scrollY, setScrollY] = useState(0)

  return (
    <div className="app-container">
      <Toolbar baselineOffset={baselineOffset} />
      <div className="main-content">
  <CardArc onCardSelect={onCardSelect} baselineOffset={baselineOffset} onLogoRect={setLogoRect} cardScale={cardScale} scrollY={scrollY}>
          <InfoWindow
            type={windowType}
            data={typeof tarotCard === 'number' ? cardData[tarotCard] : undefined}
            show={isShown}
            style={(() => {
              // Compute window size/position relative to the #cards-container
              const baseCardH = 100
              // If InfoWindow is shown, allocate extra height to fill the gap
              const winHeight = isShown ? Math.round(window.innerHeight * 0.6) : 350
              const width = 355
              const styleObj = { ['--win-h']: winHeight + 'px', width: width + 'px' }
              if (!logoRect) {
                // center by percent if logo not yet measured
                styleObj.left = '50%'
                return styleObj
              }
              try {
                const container = document.getElementById('cards-container')
                if (container) {
                  const crect = container.getBoundingClientRect()
                  // center window on logo and place it slightly below the logo
                  const leftPx = Math.round((logoRect.left + logoRect.width/2) - crect.left - (width/2))
                  // compute a scroll target so the logo sits at the top edge of the canvas
                  const desiredLogoTop = 40 // px from top of cards-container
                  const logoTopInContainer = Math.round(logoRect.top - crect.top + (logoRect.height/2))
                  const neededScroll = Math.max(0, logoTopInContainer - desiredLogoTop)
                  // update scrollY (lift cards by neededScroll)
                  requestAnimationFrame(()=> setScrollY(neededScroll))
                  const topPx = Math.round(logoRect.bottom - crect.top + 50 - neededScroll)
                  styleObj.left = leftPx + 'px'
                  styleObj.top = topPx + 'px'
                } else {
                  styleObj.left = '50%'
                }
              } catch (e) {
                styleObj.left = '50%'
              }
              return styleObj
            })()}
            onClose={() => {
              setActiveWindow(null)
              setTarotCard(null)
            }}
          />
        </CardArc>
          </div>
        </div>
  )
}
