import React from 'react'

export default function Toolbar({ baselineOffset = 0.62 }){
  return (
    <div className="toolbar">
      <h1>JewellsOfWisdom</h1>
      <div className="toolbar-buttons">
        <button className="toolbar-btn">☰</button>
      </div>
    </div>
  )
}
