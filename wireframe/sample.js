// Illustrative content only. Only the design review checklist saves decisions.
const people=['Vesper','Kairo','Solstice','Rook','Atlas','Nori','Cobalt','Flint','Ember','Zephyr']
const maps=['Europe','World','East Asia','Mediterranean','Iceland']
const playerModes=['Public FFA','Ranked FFA','1v1','2v2']
const modes=[...playerModes,'Teams']
const isTeam=()=>state.mode===playerModes.length
const eloMode=()=>state.mode||1
const eloLabel=()=>playerModes[eloMode()]+' Elo'
const sampleTime='20 Dec 2026 · 18:00 UTC'
const cupDeadline='18:30 UTC'
const memberSince=['Jan','Jan','Feb','Mar','Mar','Apr','Jun','Jul','Aug','Oct']
const memberRole=id=>['Leader','Officer','Officer'][id]||'Member'
const periods=['This week','This month','All time']
const dates=['14–20 Dec 2026','1–20 Dec 2026','Jan–Dec 2026']
const metrics=['Wins','Lobbies','Player entries','Win rate']
const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const historyRows=[
  [0,0,1,'12:48','8 min'],[1,3,0,'18:22','24 min'],[0,1,1,'09:36','41 min'],
  [3,2,0,'15:07','1 hr'],[4,4,0,'11:39','1 hr'],[2,5,1,'14:51','2 hr'],
  [1,2,1,'17:08','3 hr'],[3,6,0,'08:18','4 hr'],[2,7,0,'13:32','5 hr'],[4,9,1,'19:24','6 hr']
]
const activities=[
  ['Winter FFA Cup','22','Tue','19:00','Tournament','Three qualifying lobbies and a final. Each heat winner advances.','16 / 24 places'],
  ['Iceland speedrun','27','Sun','16:00','Speedrun','Race the clock on Iceland. Submit a complete run for review before the contest closes.','8 / 20 places'],
  ['LUX vs AUR','30','Wed','20:00','Clan fixture','A scheduled team fixture against AUR. The organiser confirms the roster before play.','10 / 16 places'],
  ['1v1 night','23','Wed','18:00','Knockout','Play a single-elimination bracket. A draw determines the opening opponents.','6 / 8 places'],
  ['2v2 practice','29','Tue','19:00','Practice','Register individually. The organiser pairs players for three practice games.','10 / 12 places']
]
const eventOrder=()=>activities.map((_,i)=>i).sort((a,b)=>Number(activities[a][1])-Number(activities[b][1]))
const runs=['09:36','09:51','10:14','10:30','10:44','11:12','11:40','12:08']
const quests=[
  ['Daily','Win a Public FFA game',1,1,20,'Resets at midnight UTC'],
  ['Daily','Play on three different maps',2,3,15,'Resets at midnight UTC'],
  ['Weekly','Finish 20 Ranked FFA games',14,20,70,'Resets Monday at midnight UTC'],
  ['Challenge','Win on five different maps',3,5,100,'Ends 31 Dec']
]
// Fictional posts for the 20 December preview. Use member IDs for bylines.
const headlines=[
  {title:'Kairo sets a new Europe record',date:'20 Dec',author:2,
   body:'9:36. I had to check the clock twice. Kairo took 15 seconds off my time on Europe this afternoon. The next target in chat is 9:30.',
   route:'speedruns/0',label:'Europe times'},
  {title:'Eight places left for Tuesday’s cup',date:'19 Dec',author:0,
   body:'We’ve got two full heats so far. If you fancy the third, put your name down before 18:30 UTC on Tuesday. Each heat winner gets a seat in the final.',
   route:'tournament/0',label:'Enter the cup'},
  {title:'Iceland won the map vote',date:'15 Dec',author:1,
   body:'We’re heading north for the last speedrun of December. You’ve got four hours on the 27th to post a winning time. Save the game ID, even if it’s only a practice run.',
   route:'tournament/1',label:'Iceland rules'}
]
const prior=[8,15,12,23,17,26,21]
const current=[11,24,16,30,22,36,29]
const total=a=>a.reduce((s,v)=>s+v,0)
function series(mode,period,previous=false){
  const labels=[weekdays,['1–3','4–6','7–9','10–12','13–15','16–18','19–20'],['Jan–Feb','Mar–Apr','May–Jun','Jul–Aug','Sep–Oct','Nov','Dec']][period]
  const factor=[1,.56,.28,.19,.32][mode]*[1,2.9,47][period]
  const wins=(previous?prior:current).map((n,i)=>Math.round(n*factor*(mode===1 && i%2?.8:1)))
  const games=wins.map((n,i)=>Math.round(n*[5.3,7.5,1.8,1.5,2.4][mode]*(1+.18*Math.sin(i*3.8+(previous?1:0)))))
  const entries=games.map((n,i)=>mode===4?n:Math.round(n*([1.16,1.16,1,1.38][mode]+(i%3)*.08)))
  const rate=wins.map((n,i)=>100*n/entries[i])
  return {labels,values:[wins,games,entries,rate],totals:[total(wins),total(games),total(entries),100*total(wins)/total(entries)]}
}
function portions(n,weights){
  let cursor=0
  return weights.map(w=>{
    const before=Math.round(n*cursor/total(weights))
    cursor+=w
    return Math.round(n*cursor/total(weights))-before
  })
}
function roster(mode,period){
  const data=series(mode,period).totals
  const wins=portions(data[0],[34,29,25,21,17,14,11,8,6,3])
  const entries=portions(data[2],[161,124,149,104,96,113,89,85,93,72])
  return people.map((name,id)=>{
    const j=(id+[0,3,6,8,0][mode])%people.length
    return {id,name,wins:wins[j],entries:entries[j],rate:wins[j]*100/entries[j],
      elo:ratings[mode||1]?.[id]??null,
      gain:[3.2,1.4,4.6,-1.2,1.8,2.5,-.8,1.1,.6,.9][j],
      points:[890,730,660,910,570,410,280,235,175,105][id]}
  }).sort((a,b)=>b.wins-a.wins)
}
const ratings={
  1:[1816,1785,1702,1690,1651,null,1604,null,null,1843],
  2:[1524,null,1654,1720,1849,1710,1640,1550,null,1608],
  3:[1624,1760,1830,1802,1612,null,1550,1580,null,1679]
}
// Game day in December, map, mode, opposing players, winner (null for a third party).
const encounters=[
  [20,0,0,0,1,0],[19,1,0,0,1,1],[18,2,0,0,1,0],[17,3,0,0,1,null],[16,4,0,0,1,null],
  [15,3,0,0,2,2],[14,0,0,0,2,null],[10,4,0,0,1,1],[17,2,1,0,1,1],[16,3,1,1,2,2],
  [20,1,2,0,1,1],[19,4,2,0,1,0],[16,3,2,0,1,1],[15,2,2,1,4,4],
  [19,1,3,0,1,0],[16,2,3,0,1,0],[14,0,3,0,2,2]
]
function sharedGames(){
  const [first,second]=state.pair
  const games=encounters.filter(([day,,mode,a,b])=>mode===state.mode && (state.period||day>=14)
    && ((a===first&&b===second)||(a===second&&b===first)))
  const score=state.pair.map(id=>games.filter(game=>game[5]===id).length)
  return {games,score,others:games.length-total(score)}
}
function sampleMatches(id){
  const offset=state.mode*3
  const matches=offset?historyRows.map(([map,p,,,ago],i)=>{
    const [, ,won,time]=historyRows[(i+offset)%historyRows.length]
    return [(map+offset)%maps.length,(p+offset)%people.length,won,time,ago]
  }):historyRows
  if(id===null)return matches
  const current=matches.filter(row=>row[1]===id)
  const playerStats=roster(state.mode,state.period).find(row=>row.id===id)
  const extra=Math.max(0,Math.min(6,playerStats.entries)-current.length)
  const winsLeft=playerStats.wins-current.filter(row=>row[2]).length
  for(let i=0;i<extra;i++){
    const won=i%3===1&&winsLeft>Math.floor(i/3)
    const time=won?'16:08':historyRows[(i+id)%historyRows.length][3]
    current.push([(i+id+offset)%maps.length,id,Number(won),time,(8+i*2)+' hr'])
  }
  return current
}
