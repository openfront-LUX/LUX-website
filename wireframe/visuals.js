// All wireframe artwork is local. No fonts, tiles or icon packages are fetched.
const symbols = {
  search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
  calendar:'M5 5h14q2 0 2 2v13H3V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
  right:'M4 12h16m-6-6 6 6-6 6', down:'M6 9l6 6 6-6', back:'M20 12H4m6 6-6-6 6-6',
  up:'M4 16l6-6 4 4 7-8m-7 0h7v7', fall:'M4 8l6 6 4-4 7 8m-7 0h7v-7',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5',
  cup:'M7 3h10v6c0 8-10 8-10 0ZM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 3v5m-4 1h8',
  results:'M2 12a10 10 0 1 0 3-7l-3 3m0-6v6h6m4-1v6l4 2',
  flag:'M4 22V3m0 1c5-5 10 5 16 0v11c-6 5-11-5-16 0',
  close:'M5 5l14 14M5 19 19 5', menu:'M3 5h18M3 12h18M3 19h18',
  check:'M4 12l5 5L20 6', plus:'M12 4v16M4 12h16', person:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-2a8 6 0 0 1 16 0v2',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M12 12h.1',
  chart:'M4 20V10m6 10V4m6 16v-7m5 7H2', shield:'M12 2L3 5v7q0 6 9 10 9-4 9-10V5ZM8 12l3 3 5-6',
  medal:'M6 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0M8 11 3 2h6l4 8m-1-4 3-4h6l-5 9',
  book:'M4 3h16v18H4ZM8 3v18m4-13h5m-5 4h5'
}
function icon(name,size=17) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols[name]}"/></svg>`
}
const wordmark = `<svg width="86" height="29" viewBox="0 0 92 30" fill="currentColor" aria-hidden="true">
  <path d="M7 1H17L12 21H26L24 29H0ZM32 1H42L37 21H47L52 1H62L56 25L51 29H30L27 25ZM64 1H75L78 9L85 1H92L81 15L87 29H76L73 21L66 29H56L70 14Z"/>
</svg>`
const palettes = ['#ffce55','#8c9dff','#61d5bb','#ef8466','#d194ef','#89b7f9','#eb99bc','#cad477','#47ccd7','#e7b696']
function avatar(id) {
  const c=palettes[id%palettes.length]
  const forms=[
    'M2 3h2v2h2V3h4v2h2V3h2v6h-2v3h-2v2H6v-2H4V9H2Z',
    'M2 2h2v2h2v1h4V4h2V2h2v10h-3v2H5v-2H2Z',
    'M2 6h2V4h2V2h4v2h2v2h2v7h-3v-2H5v2H2Z',
    'M1 4h3v2h2V3h4v3h2V4h3v5h-2v3h-2v2H5v-2H3V9H1Z',
    'M2 5h2V3h8v2h2v6h-2v2h-2v-2H6v2H4v-2H2Z'
  ]
  return `<svg class="avatar" style="background:${c}20" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="${c}" d="${forms[id%5]}"/><path fill="#12161b" d="M4 7h8v3H9v2H7v-2H4Z"/><path fill="white" d="M5 8h2v1H5Zm4 0h2v1H9Z"/></svg>`
}
// Small schematic territory thumbnails for sample match rows.
const land = [
 'M0 0H16L15 5 9 7 13 12 8 16 11 18 18 15 17 10 22 6 23 0H32L29 5 32 9 36 4 39 0H56V32H43L46 26 39 23 35 27 31 19 29 22 31 27 25 24 20 27 15 32H0Z',
 'M0 0H56V9L50 13 46 10 43 15 47 19 44 23 35 20 29 25 33 28 30 32H21L24 23 19 16 23 15 29 18 34 14 27 11 25 5 17 4 13 13 7 15 0 9Z',
 'M0 0H28L31 5 27 8 33 10 32 15 39 18 34 23 35 32H0ZM44 2L49 7 42 12 45 18 39 13Z M43 26L50 17 55 18 51 28Z',
 'M0 0H13L9 5 14 8 9 16 3 16 0 21ZM23 0H56V32H48L45 26 49 21 41 23 34 20 30 26 24 23 30 17 26 12 30 8Z M16 16l4-9 4 3-2 9Z',
 'M7 8L20 2 33 4 38 1 48 7 43 14 53 18 46 24 35 23 29 30 19 27 20 21 8 22 3 17 10 13Z'
]
function mapThumb(id) {
  const tiles=['#928859','#5e9571','#73948a','#7d8fa4','#a48c73']
  const x=12+(id*7)%26
  return `<svg viewBox="0 0 56 32" class="map" aria-hidden="true">
  <rect width="56" height="32" fill="#263f55"/><path d="${land[id%5]}" fill="${tiles[id%5]}" stroke="#aec1a7" stroke-width=".7"/>
  <path d="M${x} 6l6 3-1 5 4 2-5 5-5-1-4 6-4-6 5-4-2-6Z" fill="#374f44" opacity=".72"/>
  <path d="M0 12h56M0 24h56M14 0v32M28 0v32M42 0v32" stroke="#fff" stroke-opacity=".13" stroke-width=".5"/>
  </svg>`
}
// Original pixel landscape used only to reserve an event artwork slot.
function landscape(){
  let seed=431
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  let art='<rect width="240" height="72" fill="#efb343"/><circle cx="167" cy="32" r="24" fill="#ffe796"/>'
  for(let n=0;n<32;n++){
    art+=`<rect x="${Math.floor(rand()*240)}" y="${Math.floor(rand()*32)}" width="${Math.floor(rand()*23)+2}" height="${n%4?1:2}" fill="#ffe294" opacity=".55"/>`
  }
  const layers=[
    [38,31,34,28,39,34,31,40,27,16,25,33,38,23,34,25,15],
    [49,42,46,33,24,37,41,43,36,44,41,45,32,37,25,31,26],
    [49,48,37,44,40,45,52,49,55,53,47,51,46,45,37,30,37],
    [44,48,52,50,56,55,58,60,62,60,58,55,51,47,34,36,39],
    [47,50,58,61,60,63,66,69,68,65,63,60,60,55,49,47,43]
  ]
  layers.forEach((heights,k)=>{
    let ridge=''
    for(let x=0;x<240;x++){
      const i=Math.floor(x/15)
      let y=Math.round(heights[i]+(heights[i+1]-heights[i])*(x%15)/15+rand()*3)
      if(k>=3 && rand()<.36) {
        const h=Math.floor(rand()*9)+4
        ridge+=`M${x} ${y-h}v3h-1v3h-1v3h-1v${h}h7v-${h}h-1v-3h-1v-3h-1v-3Z`
      }
      ridge+=`M${x} ${y}h1V72h-1Z`
    }
    art+=`<path d="${ridge}" fill="${['#ce8733','#a2612e','#6f452b','#42312a','#191d21'][k]}"/>`
  })
  art+='<path fill="#171b20" d="M197 52V13h2v1h10v2h10v11h-9v-2h-11v28ZM185 51h5V36h4v2h5v-2h4v2h4v-2h4v10h7v12h-33Z"/>'
  return `<svg class="landscape" viewBox="0 0 240 72" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">${art}</svg>`
}
