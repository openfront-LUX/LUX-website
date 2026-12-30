// Documents own their related sections. Fragments link directly to a section.
const sections = {
  index: ["Home",{"index":"Home"}],
  overview: ["Overview",{"overview":"Summary","history":"Match history","archive":"Historical stats"}],
  rankings: ["Rankings",{"rankings":"Standings","improvement":"Most improved","season":"Season standings","profile":"Player profile","compare":"Compare players","rivalries":"Rivalries"}],
  records: ["Records",{"records":"Records","speedruns":"Speedruns","submit":"Submit a run","fame":"Hall of Fame","bounties":"Bounties"}],
  events: ["Events",{"events":"Upcoming","calendar":"Calendar","tournament":"Event details","results":"Results","fixtures":"Clan rivalries"}],
  progress: ["Progress",{"progress":"Quests","achievements":"Achievements","rewards":"Season rewards","settings":"Preferences"}],
  clan: ["Clan News",{"clan":"News","heritage":"Clan history","suggestions":"Suggestions","polls":"Polls"}],
  join: ["Join LUX",{"join":"Why join LUX?","apply":"Application"}],
  staff: ["Staff",{"staff":"Review queue","roster":"Roster management","moderation":"Publishing","operations":"Operations"}],
  review: ["Review",{"review":"Feature review"}]
}
const page=document.body.dataset.page
const group=Object.keys(sections).find(key=>Object.hasOwn(sections[key][1],page))
const primary=['index','overview','rankings','records','events','clan']
const args=new URLSearchParams(location.search)
function numberParam(name,limit,fallback=0){
  const n=Number(args.get(name)??fallback)
  return Number.isInteger(n)&&n>=0&&n<limit?n:fallback
}
const player=numberParam('player',people.length)
const chosenEvent=numberParam('event',activities.length)
const playerPages=['rankings','profile','compare']
const teamPages=['overview']
const documents=['index','overview','rankings','profile','compare','records','events','progress','clan','join','staff','review']
function destination(key){
  const [section,index]=key.split('/')
  const file=section==='rivalries'?'compare':documents.includes(section)?section:Object.keys(sections).find(k=>Object.hasOwn(sections[k][1],section))
  if(!file)throw Error('Unknown destination '+section)
  const params=new URLSearchParams()
  if(teamPages.includes(file)||playerPages.includes(file)){
    if(state.period&&page!=='index')params.set('period',state.period)
    if(state.mode&&(!isTeam()||teamPages.includes(file)))params.set('mode',state.mode)
    if(file===page&&page==='rankings'&&state.sort!=='wins')params.set('sort',state.sort)
  }
  if(['profile','compare'].includes(file)){
    const id=index??(page==='compare'?state.pair[0]:player)
    if(Number(id))params.set('player',id)
    if(file==='compare'&&page==='compare')params.set('other',state.pair[1])
  }
  if(file==='events'&&(index!==undefined||page==='events')){
    const event=index??chosenEvent
    if(Number(event))params.set('event',event)
  }
  if(file==='records'&&Number(index??state.category))params.set('map',index??state.category)
  return file+'.html'+(params.size?'?'+params:'')+(file===section?'':'#'+section)
}
function mast(){
  const navLinks=primary.map(k=>`<a href="${destination(k)}" ${group===k?'aria-current="page"':''}>${sections[k][0]}</a>`).join('')
  const links={...sections[group][1]}
  if(group==='rankings'){
    delete links.rivalries
    if(page!=='profile')delete links.profile
    else links.profile='Profile'
    links.compare='Compare'
    links.season='Season'
  }
  if(group==='events')delete links.tournament
  if(group==='records')delete links.submit
  const local=Object.entries(links).map(([key,name])=>
    `<a href="${destination(key)}" ${key===(location.hash.slice(1)||page)?'aria-current="page"':''}>${name}</a>`).join('')
  byId('mast').innerHTML=`<a href="index.html" class="logo" aria-label="LUX home">${emblem}${wordmark}</a>
    <nav aria-label="Primary">${navLinks}</nav>
    <div class="tools">
      <button class="search" data-action="search" aria-label="Find player">${icon('search')}<span>Find player</span><kbd>/</kbd></button>
      ${link('join','Join LUX','btn yellow')}
      <button class="hamburger" data-action="menu" aria-label="All pages">${icon('menu',22)}</button>
    </div>`
  let sub=byId('subnav')
  if(!sub){
    sub=document.createElement('nav')
    sub.id='subnav'
    sub.setAttribute('aria-label','Section pages')
    byId('mast').after(sub)
  }
  sub.innerHTML=['review','index'].includes(group)?'':`<div class="wrap">${group==='progress'?'Member preview ·':group==='staff'?'Staff preview ·':''}${local}</div>`
}
function menu(){
  show('Explore LUX',`<div class="list">${[...primary,'compare','join','progress'].map(key=>link(key,key==='compare'?'Compare players':key==='progress'?'Member preview':sections[key][0])).join('')}</div>`)
}
let scrollFrame
function stopSectionScroll(){
  cancelAnimationFrame(scrollFrame)
}
// Give control back immediately if the visitor starts scrolling or navigating.
for(const event of ['wheel','touchstart','pointerdown','keydown','popstate']){
  window.addEventListener(event,stopSectionScroll,{passive:true})
}
function followSection(event,anchor){
  if(!anchor.hash||anchor.target||event.defaultPrevented||event.button!==0||
    event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  if(anchor.href.split('#')[0]!==location.href.split('#')[0])return
  const section=byId(anchor.hash.slice(1))
  if(!section||!main.contains(section))return
  // Set the fragment without triggering a second, browser-driven scroll.
  if(anchor.hash!==location.hash){
    try{history.pushState(null,'',anchor.hash)}catch{return}
  }
  event.preventDefault()
  mast()
  if(section.matches('details'))section.open=true
  const focusTarget=section.querySelector(':scope > summary')||section
  if(focusTarget===section)section.tabIndex=-1
  focusTarget.focus({preventScroll:true})
  stopSectionScroll()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    section.scrollIntoView({behavior:'instant',block:'start'})
    return
  }
  const from=window.scrollY
  const margin=parseFloat(getComputedStyle(section).scrollMarginTop)||0
  const limit=document.documentElement.scrollHeight-window.innerHeight
  const to=Math.max(0,Math.min(limit,from+section.getBoundingClientRect().top-margin))
  const duration=Math.min(1050,650+Math.abs(to-from)*0.22)
  let start
  function move(now){
    start??=now
    const progress=Math.min(1,(now-start)/duration)
    const eased=(1-Math.cos(Math.PI*progress))/2
    window.scrollTo({top:from+(to-from)*eased,behavior:'instant'})
    if(progress<1)scrollFrame=requestAnimationFrame(move)
  }
  scrollFrame=requestAnimationFrame(move)
}
function revealSection(){
  stopSectionScroll()
  const section=byId(location.hash.slice(1))
  if(section&&main.contains(section)){
    if(section.matches('details'))section.open=true
    section.scrollIntoView({block:'start'})
  }
}
window.addEventListener('hashchange',()=>{mast();revealSection()})
function rememberFilters(){
  const url=new URL(location.href)
  url.search=destination(page).split('?')[1]||''
  try{history.replaceState(null,'',url)}catch{ /* Some browsers isolate local file URLs. */ }
}
