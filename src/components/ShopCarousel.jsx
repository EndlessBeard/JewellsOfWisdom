import React, { useRef } from 'react'

const shopCategories = {
  'T-Shirts': [
    { name: 'Mystical Oracle Tee', price: '$24.99', image: '👕' },
    { name: 'Cosmic Journey Shirt', price: '$26.99', image: '👕' },
    { name: 'Ancient Wisdom Tee', price: '$23.99', image: '👕' },
    { name: 'Spiritual Awakening Shirt', price: '$25.99', image: '👕' },
    { name: 'Divine Connection Tee', price: '$24.99', image: '👕' }
  ],
  'Stickers': [
    { name: 'Crystal Collection Pack', price: '$8.99', image: '🔮' },
    { name: 'Mystical Symbols Set', price: '$7.99', image: '✨' },
    { name: 'Tarot Card Stickers', price: '$9.99', image: '🃏' },
    { name: 'Moon Phases Pack', price: '$6.99', image: '🌙' },
    { name: 'Chakra Energy Stickers', price: '$8.99', image: '🕉️' }
  ],
  'Books': [
    { name: 'The Oracle\'s Guide', price: '$19.99', image: '📚' },
    { name: 'Mystical Teachings', price: '$24.99', image: '📖' },
    { name: 'Ancient Wisdom Journal', price: '$16.99', image: '📝' },
    { name: 'Spiritual Awakening Guide', price: '$21.99', image: '📚' },
    { name: 'Crystal Healing Handbook', price: '$18.99', image: '📖' }
  ],
  'Stuff': [
    { name: 'Crystal Meditation Set', price: '$34.99', image: '💎' },
    { name: 'Sage Cleansing Bundle', price: '$12.99', image: '🌿' },
    { name: 'Mystical Candle Collection', price: '$28.99', image: '🕯️' },
    { name: 'Oracle Card Deck', price: '$22.99', image: '🃏' },
    { name: 'Chakra Stone Set', price: '$29.99', image: '🔮' }
  ]
}

export default function ShopCarousel(){
  const refs = useRef({})

  function move(category, dir){
    const track = refs.current[category]
    if (!track) return
    const itemWidth = 215
    const style = window.getComputedStyle(track)
    const matrix = new WebKitCSSMatrix(style.transform)
    const currentX = matrix.m41 || 0
    const items = track.children.length
    const maxOffset = -(items - 1) * itemWidth
    const newOffset = Math.max(maxOffset, Math.min(0, currentX + dir * itemWidth))
    track.style.transform = `translateX(${newOffset}px)`
  }

  return (
    <div>
      {Object.entries(shopCategories).map(([category, items])=> (
        <div key={category} style={{marginBottom:20}}>
          <h3 style={{marginBottom:10}}>{category}</h3>
          <div style={{position:'relative', overflow:'hidden', borderRadius:8, background:'rgba(0,0,0,0.03)'}}>
            <div ref={el=>refs.current[category]=el} style={{display:'flex', transition:'transform 0.3s ease', padding:'15px 0'}}>
              {items.map((it,idx)=> (
                <div key={idx} style={{minWidth:200, marginRight:15, background:'rgba(255,255,255,0.9)', borderRadius:8, padding:12, textAlign:'center', border:'1px solid rgba(0,0,0,0.08)'}}>
                  <div style={{fontSize:36}}>{it.image}</div>
                  <div style={{fontWeight:'bold', marginTop:6}}>{it.name}</div>
                  <div style={{color:'#444', fontWeight:'700', marginTop:6}}>{it.price}</div>
                </div>
              ))}
            </div>
            <button onClick={()=>move(category, -1)} style={{position:'absolute', left:8, top:'50%', transform:'translateY(-50%)'}}>‹</button>
            <button onClick={()=>move(category, 1)} style={{position:'absolute', right:8, top:'50%', transform:'translateY(-50%)'}}>›</button>
          </div>
        </div>
      ))}
    </div>
  )
}
