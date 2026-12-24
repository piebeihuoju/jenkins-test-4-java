import { stats } from './stats.js'
import prettyBytes from 'pretty-bytes'
const parts=[
  {name:'JavaScript',color:'#2157d5',size:185000,compressed:59000},
  {name:'CSS',color:'#19aa86',size:48000,compressed:15000},
  {name:'HTML',color:'#faad36',size:17000,compressed:6000}
]
const select=s=>document.querySelector(s)
function show(compressed){
 const items=parts.map(part=>({...part,size:compressed?part.compressed:part.size}))
 const {size,shares}=stats(items)
 select('strong').textContent=size
 select('#bar').replaceChildren()
 select('ul').replaceChildren()
 items.forEach(({name,color,size},i)=>{
   const segment=document.createElement('div')
   segment.style.cssText=`background:${color};flex:${size}`
   select('#bar').append(segment)
   const row=document.createElement('li')
   row.innerHTML=`<i style="background:${color}"></i><b>${name}</b><span>${prettyBytes(size)}</span><em>${shares[i]}%</em>`
   select('ul').append(row)
 })
 document.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(compressed))))
}
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(!!i))
show(false)
