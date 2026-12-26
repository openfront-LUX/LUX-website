// Illustrative content only. Only the design review checklist saves decisions.
const people=['Vesper','Kairo','Solstice','Rook','Atlas','Nori','Cobalt','Flint','Ember','Zephyr']
const maps=['Europe','World','East Asia','Mediterranean','Iceland']
const modes=['Public FFA','Ranked FFA','Teams']
const periods=['This week','This month','All time']
const dates=['14–20 Dec 2026','1–20 Dec 2026','Jan–Dec 2026']
const metrics=['Wins','Lobbies','Player entries','Win rate']
const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const historyRows=[
  [0,0,1,'12:48','8 min'],[1,3,0,'18:22','24 min'],[2,1,1,'09:36','41 min'],
  [3,2,0,'15:07','1 hr'],[4,4,0,'11:39','1 hr'],[0,5,1,'14:51','2 hr'],
  [1,2,1,'17:08','3 hr'],[3,6,0,'08:18','4 hr'],[2,7,0,'13:32','5 hr'],[4,9,1,'19:24','6 hr']
]
const activities=[
  ['Winter FFA Cup','22','Tue','19:00','Tournament','Three qualifying lobbies and a final. Each heat winner advances.','16 / 24 places'],
  ['Iceland speedrun','27','Sun','16:00','Speedrun','Race the clock on Iceland. Submit a complete run for review before the contest closes.','8 / 20 places'],
  ['LUX vs AUR','30','Wed','20:00','Clan fixture','A scheduled team fixture against AUR. The organiser confirms the roster before play.','10 / 16 places']
]
const runs=['09:36','09:51','10:14','10:30','10:44','11:12','11:40','12:08']
const quests=[
  ['Daily','Win a Public FFA game',1,1,20,'Resets at midnight UTC'],
  ['Daily','Play on three different maps',2,3,15,'Resets at midnight UTC'],
  ['Weekly','Finish 20 Ranked FFA games',14,20,70,'Resets Monday at midnight UTC'],
  ['Challenge','Win on five different maps',3,5,100,'Ends 31 Dec']
]
const headlines=[
  ['Winter FFA Cup registration opens','19 Dec','Entries are open for three qualifying heats. Pick your spot before the first lobby fills.'],
  ['December speedrun map selected','15 Dec','Iceland is the featured map. Review the sample rules and timing method before competing.'],
  ['A new season of ranked play','01 Dec','Season standings now sit alongside Public FFA and Ranked FFA leaderboards.']
]
const prior=[8,15,12,23,17,26,21]
const current=[11,24,16,30,22,36,29]
const total=a=>a.reduce((s,v)=>s+v,0)
function series(mode,period,previous=false){
  const labels=[weekdays,['1–3','4–6','7–9','10–12','13–15','16–18','19–20'],['Jan–Feb','Mar–Apr','May–Jun','Jul–Aug','Sep–Oct','Nov','Dec']][period]
  const factor=[1,.56,.32][mode]*[1,2.9,47][period]
  const wins=(previous?prior:current).map((n,i)=>Math.round(n*factor*(mode===1 && i%2?.8:1)))
  const games=wins.map((n,i)=>Math.round(n*[5.3,7.5,2.4][mode]*(1+.18*Math.sin(i*3.8+(previous?1:0)))))
  const entries=games.map((n,i)=>mode===2?n:Math.round(n*(1.16+(i%3)*.08)))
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
    const j=mode===1?(id+3)%people.length:id
    return {id,name,wins:wins[j],entries:entries[j],rate:wins[j]*100/entries[j],
      elo:[1816,1785,1702,1690,1651,null,1604,null,null,1843][id],
      gain:[3.2,1.4,4.6,-1.2,1.8,2.5,-.8,1.1,.6,.9][id],
      points:[890,730,660,910,570,410,280,235,175,105][id]}
  }).sort((a,b)=>b.wins-a.wins)
}
