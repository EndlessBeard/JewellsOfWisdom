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

  return (
    <div className="app-container">
      <Toolbar baselineOffset={baselineOffset} />
      <div className="main-content">
        <CardArc onCardSelect={onCardSelect} baselineOffset={baselineOffset} />

        <div id="window-container">
          {activeWindow === 'shop' && <InfoWindow type={'shop'} />}
          {activeWindow === 'aboutUs' && <InfoWindow type={'aboutUs'} />}
          {activeWindow === 'author' && <InfoWindow type={'author'} />}
          {activeWindow === 'services' && <InfoWindow type={'services'} />}
          {activeWindow === 'subscriptions' && <InfoWindow type={'subscriptions'} />}
          {/* tarot card example: if tarotCard is numeric, show InfoWindow with that data */}
          {typeof tarotCard === 'number' && <InfoWindow type={tarotCard} data={cardData[tarotCard]} />}
        </div>
      </div>
    </div>
  )
}
