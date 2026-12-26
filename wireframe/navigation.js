// Every destination is a separate document. Only filters and item IDs use the query string.
const sections = {
  index: ["Overview",{"index":"Clan overview","history":"Match history","archive":"Historical stats"}],
  rankings: ["Rankings",{"rankings":"Leaderboards","improvement":"Most improved","season":"Season standings"}],
  players: ["Players",{"players":"Roster","profile":"Player profile","compare":"Compare players","rivalries":"Rivalries"}],
  records: ["Records",{"records":"Clan records","speedruns":"Speedruns","submit":"Submit a run","fame":"Hall of Fame","bounties":"Bounties"}],
  events: ["Events",{"events":"Upcoming","calendar":"Calendar","tournament":"Tournament","results":"Results","fixtures":"Clan rivalries"}],
  progress: ["Progress",{"progress":"Quests","achievements":"Achievements","rewards":"Season rewards","settings":"Preferences"}],
  clan: ["Clan",{"clan":"News","heritage":"Clan history","suggestions":"Suggestions","polls":"Polls"}],
  join: ["Join LUX",{"join":"Why join LUX?","apply":"Application"}],
  staff: ["Staff",{"staff":"Review queue","roster":"Roster management","moderation":"Publishing","operations":"Operations"}],
  review: ["Review",{"review":"Feature review"}]
}
const page=document.body.dataset.page
const group=Object.keys(sections).find(key=>Object.hasOwn(sections[key][1],page))
const primary=['index','rankings','players','records','events','progress','clan']
const args=new URLSearchParams(location.search)
function numberParam(name,limit,fallback=0){
  const n=Number(args.get(name)??fallback)
  return Number.isInteger(n)&&n>=0&&n<limit?n:fallback
}
const player=numberParam('player',people.length)
const chosenEvent=numberParam('event',activities.length)
const ffaPages=['rankings','improvement','players','profile','compare','rivalries']
const teamPages=['index','history','archive']
const categoryPages=['speedruns','submit']
function destination(key){
  const [file,index]=key.split('/')
  const params=new URLSearchParams()
  if(teamPages.includes(file)||ffaPages.includes(file)){
    if(state.period)params.set('period',state.period)
    if(state.mode===1||state.mode===2&&teamPages.includes(file))params.set('mode',state.mode)
  }
  if(['profile','compare','rivalries'].includes(file)){
    const id=index??(page==='compare'||page==='rivalries'?state.pair[0]:player)
    if(Number(id))params.set('player',id)
    if(file!=='profile' && (page==='compare'||page==='rivalries'))params.set('other',state.pair[1])
  }
  if(file==='tournament'&&index)params.set('event',index)
  if(categoryPages.includes(file))params.set('map',index??state.category)
  return file+'.html'+(params.size?'?'+params:'')
}
function mast(){
  const navLinks=primary.map(k=>`<a href="${destination(k)}" ${group===k?'aria-current="page"':''}>${sections[k][0]}</a>`).join('')
  const local=Object.entries(sections[group][1]).map(([key,name])=>
    `<a href="${destination(key)}" ${key===page?'aria-current="page"':''}>${name}</a>`).join('')
  byId('mast').innerHTML=`<a href="index.html" class="logo" aria-label="LUX overview">${wordmark}</a>
    <nav aria-label="Primary">${navLinks}</nav>
    <div class="tools">
      <button class="search" data-action="search" aria-label="Find player">${icon('search')}<span>Find player</span><kbd>/</kbd></button>
      <a href="review.html" class="reviewlink ${page==='review'?'active':''}">${icon('book',16)}Review</a>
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
  sub.innerHTML=group==='review'?'':`<div class="wrap">${local}</div>`
}
function menu(){
  show('All pages',`<div class="sitemap">${Object.entries(sections).map(([key,[title,pages]])=>
    `<section><h3>${title}</h3>${Object.entries(pages).map(([key,label])=>link(key,label,'plain')).join('')}</section>`).join('')}</div>`)
}
function rememberFilters(){
  // Preserve a filtered view when a visitor returns from another page.
  const url=new URL(location.href)
  if(ffaPages.includes(page)||teamPages.includes(page)){
    url.searchParams.set('mode',state.mode)
    url.searchParams.set('period',state.period)
  }
  if(page==='compare'||page==='rivalries'){
    url.searchParams.set('player',state.pair[0])
    url.searchParams.set('other',state.pair[1])
  }
  if(categoryPages.includes(page))url.searchParams.set('map',state.category)
  if(page==='rankings')url.searchParams.set('sort',state.sort)
  try{history.replaceState(null,'',url)}catch{ /* Some browsers isolate local file URLs. */ }
}
