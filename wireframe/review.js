// This is a private design review aid, separate from simulated clan actions.
const reviewGroups=[
  ['Statistics and leaderboards',[
    ['S1','Weekly, monthly and lifetime totals','overview'],
    ['S2','Historical statistics and clan records','archive','records'],
    ['S3','Profiles, Elo, history and personal bests','profile','history'],
    ['S4','FFA, 1v1 and 2v2 leaderboards','rankings'],
    ['S5','Most improved players','improvement'],
    ['S6','Speedrun rankings and record history','speedruns'],
    ['S7','Hall of Fame','fame']]],
  ['Competition and progression',[
    ['P1','Daily and weekly quests','progress'],
    ['P2','Challenges, achievements and badges','achievements','progress'],
    ['P3','Speedrun contests, submissions and appeals','speedruns','submit'],
    ['P4','Speedrun role rewards','settings'],
    ['P5','Tournaments, entries, calendar and results','events','calendar','tournament','results'],
    ['P6','Player rivalries and shared lobbies','rivalries'],
    ['P7','Bounties for breaking records','bounties'],
    ['P8','Seasonal standings, points and rewards','season','rewards']]],
  ['Community and recruitment',[
    ['C1','Homepage, recruitment and history','index','join','heritage'],
    ['C2','Applications and recruitment review','apply','staff','roster'],
    ['C3','Role, announcement and notification layouts','settings','moderation'],
    ['C4','News and upcoming activities','clan','events'],
    ['C5','Suggestions and polls','suggestions','polls'],
    ['C6','Clan fixtures and historical rivalries','fixtures']]],
  ['Technical and quality of life',[
    ['T1','Automatic imports and standings','operations','rankings'],
    ['T2','Player search and comparisons','rankings','compare'],
    ['T3','Charts, trends and personal progress','profile','progress'],
    ['T4','Responsive layout, performance and updates','index','operations'],
    ['T5','Historical storage and recovery','operations']]]
]
const reviewItems=reviewGroups.flatMap(([,items])=>items)
const reviewFilters=['All','Undecided','Keep','Later','Cut']
const storageKey='lux-wireframe-review-v1'
let decisions={},canSave=true
if(page==='review'){
  try{
    const cached=JSON.parse(localStorage.getItem(storageKey)||'{}')
    for(const [id] of reviewItems)if(reviewFilters.slice(2).includes(cached[id]))decisions[id]=cached[id]
  }catch{canSave=false}
}
function setChoice(id,value){
  if(decisions[id]===value)delete decisions[id]
  else decisions[id]=value
  try{localStorage.setItem(storageKey,JSON.stringify(decisions))}catch{canSave=false}
  main.innerHTML=featureReview()
  main.querySelector('[data-id="'+id+'"][data-value="'+value+'"]')?.focus({preventScroll:true})
  byId('notice').textContent=''
  if(!canSave)notify('Download your list before leaving this page.')
}
function exportChoices(){
  const text=reviewGroups.map(([name,rows])=>name+'\n'+rows.map(([id,label])=>id+' · '+(decisions[id]||'Undecided')+' · '+label).join('\n')).join('\n\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['LUX feature review\n\n'+text],{type:'text/plain;charset=utf-8'}))
  a.download='LUX-feature-review.txt'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function featureReview(){
  const filter=state.reviewFilter
  const counts=reviewFilters.map(f=>reviewItems.filter(([id])=>f==='All'||(decisions[id]||'Undecided')===f).length)
  const items=reviewGroups.map(([name,rows])=>{
    const visible=rows.filter(([id])=>filter==='All'||(decisions[id]||'Undecided')===filter)
    if(!visible.length)return ''
    return panel(name,'book',visible.map(([id,label,...destinations])=>{
      const links=destinations.map(key=>{
        const [,pages]=Object.values(sections).find(([,pages])=>Object.hasOwn(pages,key))
        return `<a href="${destination(key)}" target="_blank" rel="noopener">${pages[key]} ↗</a>`
      }).join('')
      const actions=reviewFilters.slice(2).map(value=>`<button data-action="choose" data-id="${id}" data-value="${value}" aria-pressed="${decisions[id]===value}">${value}</button>`).join('')
      return `<div class="reviewrow"><span class="ref">${id}</span><div><strong>${label}</strong><div class="pagelinks">${links}</div></div>
        <div class="choices" role="group" aria-label="${label}">${actions}</div></div>`
    }).join(''),`<small>${visible.length} items</small>`)
  }).join('')
  return heading('Feature review',button('export','Download choices','btn yellow'))+
    `<div class="reviewintro"><p>Open a page in a new tab, then mark what belongs in LUX. Select a choice again to clear it.</p>
    <p>${canSave?'Choices stay in this browser.':'Storage unavailable. Download your choices before leaving.'} Nothing is removed. Integrations and storage are shown as layouts only.</p></div>
    <div class="filterbar">${choices(reviewFilters.map((name,i)=>name+' · '+counts[i]),reviewFilters.indexOf(filter),'filter')}
    <span aria-live="polite">${reviewItems.length-counts[1]} of ${reviewItems.length} reviewed</span></div>
    <div class="reviewlist">${items||'<p class="note">No features in this group. Select All to see every feature.</p>'}</div>`
}
