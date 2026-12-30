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
// Both crops display the supplied crest. Keep the original PNG intact.
const emblem='<span class="crest" aria-hidden="true"><img src="assets/lux.png" alt=""></span>'
const wordmark='<span class="wordmark" aria-hidden="true"><img src="assets/lux.png" alt=""></span>'
// Individual colours and devices distinguish the fictional players at table size.
const pennants=[
 ['#263953','#bfcfe7','M23 6A13 13 0 1 0 32 27A15 15 0 0 1 23 6M28 11l2 3 4 1-4 2-2 4-2-4-4-2 4-1Z'],
 ['#205147','#93d5bd','M0 27 20 9 40 27V35L20 17 0 35ZM0 42 20 24 40 42Z'],
 ['#824128','#ffcc89','M20 3 23 14 32 9 27 18 38 21 27 24 32 33 23 28 20 39 17 28 8 33 13 24 2 21 13 18 8 9 17 14Z'],
 ['#483955','#d9c1df','M9 9h5v5h4V9h4v5h4V9h5v10l-4 3v6l3 3H10l3-3v-6l-4-3Z'],
 ['#59452a','#efd4a2','M2 28 11 12 16 17 22 6 38 28ZM15 21 22 13 27 21 22 18Z'],
 ['#334d62','#abd6ed','M-5 20Q4 10 14 17T35 15L45 9V15Q33 30 15 23T-5 27ZM-5 33Q4 23 14 30T35 28L45 22V28Q33 43 15 36T-5 40Z'],
 ['#253c70','#b7d9ff','M20 0H40V20H20V43H0V20H20Z'],
 ['#4c544e','#e2e0cc','M25 4 9 23H18L15 37 32 16H23Z'],
 ['#78362d','#ffc2a4','M19 3Q25 14 13 18L11 13Q2 34 21 35Q40 31 24 11L23 16Z'],
 ['#554063','#d7bde9','M4 10H34L29 16H10ZM9 20H29L24 26H14ZM15 29H24L20 35Z']
]
function avatar(id) {
  const [field,device,path]=pennants[id]
  return `<svg class="avatar" viewBox="0 0 40 44" aria-hidden="true"><rect width="40" height="44" fill="${field}"/><path fill="${device}" fill-rule="evenodd" d="${path}"/></svg>`
}
const charts=['europe','world','east-asia','mediterranean','iceland']
function mapThumb(id) {
  return `<img class="map" alt="" src="assets/${charts[id]}.svg" loading="lazy">`
}
const eventLogo=`<span class="event-logo" aria-hidden="true">${emblem}${wordmark}</span>`
function landscape(){
  return `<span class="event-art"><img class="landscape" src="assets/iceland.svg" loading="lazy" alt="">${eventLogo}</span>`
}
