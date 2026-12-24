import prettyBytes from 'pretty-bytes'
export function stats(list) {
  const total=list.reduce((n,part)=>n+part.size,0)
  return { size: prettyBytes(total), shares:list.map(part=>total?Math.round(part.size/total*100):0) }
}
