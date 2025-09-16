// Placeholder hook for canvas drawing lifecycle
import { useEffect } from 'react'

export default function useCanvas(ref, draw, deps=[]){
  useEffect(()=>{
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0,0,canvas.width,canvas.height)
    if (draw) draw(ctx, canvas)
  }, deps)
}
