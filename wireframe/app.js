const byId=id=>document.getElementById(id)
const main=byId('content'), modal=byId('modal')
const state={
  mode:numberParam('mode',teamPages.includes(page)?3:2),
  period:numberParam('period',3),metric:0,sort:'wins',
  board:page==='season'?'Season':page==='improvement'?'Improvement':'Members',
  pair:[player,numberParam('other',people.length,player===1?0:1)],
  registered:new Set(),voted:'',category:numberParam('map',maps.length),
  contest:false,rivalry:'Active',season:0,reviewFilter:'All'
}
if(state.pair[0]===state.pair[1])state.pair[1]=player===1?0:1
if(page==='season')state.sort='points'
if(page==='improvement')state.sort='gain'
if(page==='rankings'&&rankingFields().includes(args.get('sort')))state.sort=args.get('sort')
let noticeTimer
const fmt=(n,i)=>i===3?n.toFixed(1)+'%':n.toLocaleString('en-GB')
const link=(href,label,cls='more')=>`<a class="${cls}" href="${destination(href)}">${label}${cls==='more'?icon('right',15):''}</a>`
const button=(name,text,cls='btn')=>`<button class="${cls}" data-action="${name}">${text}</button>`
const member=id=>link('profile/'+id,avatar(id)+people[id],'member')
const section=(title,mark,action='')=>`<div class="section"><h2>${icon(mark,19)}${title}</h2>${action}</div>`
const panel=(title,mark,body,action='',cls='')=>`<section class="panel ${cls}">${section(title,mark,action)}${body}</section>`
function choices(labels,value,action,cls='choices'){
  return `<div class="${cls}">${labels.map((l,i)=>`<button data-action="${action}:${i}" aria-pressed="${i===value}">${l}</button>`).join('')}</div>`
}
function select(name,items,value,label){
  return `<label class="selector">${name==='period'?icon('calendar',16):''}<select aria-label="${label}" data-control="${name}">${items.map((l,i)=>`<option value="${i}" ${i===value?'selected':''}>${l}</option>`).join('')}</select>${icon('down',14)}</label>`
}
const periodPicker=()=>select('period',periods,state.period,'Time period')
const filters=(team=false)=>choices(modes.slice(0,team?3:2),state.mode,'mode')+periodPicker()
function table(headers,rows,cls=''){
  return `<table class="${cls}"><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(cells=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function summary(rows){
  return `<dl>${rows.map(([l,v])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>`
}
function heading(text,actions=''){
  return `<div class="heading"><div class="title"><h1>${text}</h1>${button('about','Sample data','sample')}</div><div class="controls">${actions}</div></div>`
}
function graph(data,previous,labels,metric){
  const max=Math.max(...data,...previous)
  const ceiling=Math.max(4,Math.ceil(max/4/(max>80?10:1))*4*(max>80?10:1))
  const x=i=>44+i*105
  const y=v=>151-135*v/ceiling
  const line=arr=>arr.map((n,i)=>(i?'L':'M')+x(i)+' '+y(n)).join(' ')
  const grid=Array.from({length:5},(_,i)=>`<path d="M44 ${y(ceiling*i/4)}H674" stroke="#35383e" stroke-dasharray="3 4"/><text text-anchor="end" x="34" y="${y(ceiling*i/4)+4}">${ceiling*i/4}${metric===3?'%':''}</text>`).join('')
  return `<div class="plot"><svg role="img" aria-label="${metrics[metric]} by period. ${labels.map((d,i)=>d+' '+fmt(data[i],metric)).join(', ')}" viewBox="0 0 706 181" preserveAspectRatio="none">
  <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd449" stop-opacity=".19"/><stop offset="1" stop-color="#ffd449" stop-opacity="0"/></linearGradient></defs>
  ${grid}<path d="${line(data)}L674 151H44Z" fill="url(#area)"/>
  ${previous.length?'<path d="'+line(previous)+'" stroke="#7b8491" stroke-width="2" fill="none" stroke-dasharray="5 5"/>':''}
  <path d="${line(data)}" stroke="var(--gold)" stroke-width="2.6" stroke-linejoin="round" fill="none"/>
  ${data.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--gold)" stroke="var(--panel)" stroke-width="2"/><text x="${x(i)}" text-anchor="middle" y="175">${labels[i]}</text>`).join('')}</svg>
  ${data.map((v,i)=>`<button class="day" style="left:${(x(i)-30)*100/706}%" data-action="day:${i}" aria-label="${labels[i]} breakdown"><span>${fmt(v,metric)}</span></button>`).join('')}</div>`
}
function performance(){
  const {period,mode,metric}=state
  const now=series(mode,period), before=series(mode,period,true)
  const names=mode===2?['Wins','Team games','','Win rate']:metrics
  const nums=names.map((label,i)=>{
    if(!label)return ''
    const delta=i===3?now.totals[i]-before.totals[i]:100*(now.totals[i]/before.totals[i]-1)
    return `<button data-action="metric:${i}" aria-pressed="${metric===i}"><span>${label}</span><strong>${fmt(now.totals[i],i)}</strong>
      ${period===2?'':`<small class="${delta<0?'bad':'good'}">${icon(delta<0?'fall':'up',14)}${Math.abs(delta).toFixed(1)}${i===3?' pp':'%'}</small>`}</button>`
  }).join('')
  return `<section class="panel performance"><div class="metrics">${nums}</div>
    <div class="chartbar"><div class="key"><b>${periods[period]}</b>${period===2?'':`<b>${['Last week','Previous period'][period]}</b>`}</div>${button('counts',icon('info',14)+'What counts?','quiet')}</div>
    ${graph(now.values[metric],period===2?[]:before.values[metric],now.labels,metric)}</section>`
}
function standings(compact=false){
  const season=state.board==='Season'&&!compact
  const key=compact?'wins':state.sort
  const rows=roster(state.mode,state.period).sort((a,b)=>(b[key]??-Infinity)-(a[key]??-Infinity))
  if(compact) return panel('Top players','cup',table(['#','Player','Wins','Win rate'],rows.slice(0,5).map((p,i)=>[i+1,member(p.id),p.wins,fmt(p.rate,3)]),'top'),link('rankings','View rankings'),'leaders')
  const labels={wins:'Wins',entries:'Entries',rate:'Win rate',gain:'Change',elo:'Elo',points:'Points'}
  const fields=rankingFields()
  const mobileSort=season?'':'<div class="mobilesort">Rank by '+select('order',fields.map(k=>labels[k]),fields.indexOf(key),'Rank by')+'</div>'
  fields.splice(fields.indexOf(key),1)
  fields.unshift(key)
  const val=(p,k)=>k==='rate'?fmt(p.rate,3):k==='gain'?`<span class="${p.gain<0?'bad':'good'}">${p.gain>0?'+':''}${p.gain} pp</span>`:p[k]??'—'
  const headers=['#','Player',...fields.map(k=>button('sort:'+k,labels[k]+(k===key?' ↓':''),'sort'))]
  let rank=0
  return panel(season?'Winter season':modes[state.mode]+' standings','cup',
    mobileSort+table(headers,rows.map((p,i)=>{
      if(!i||p[key]!==rows[i-1][key])rank=i+1
      return [p[key]==null?'—':rank,member(p.id),...fields.map(k=>val(p,k))]
    }),'top board')+`<p class="note">${season?'Season points from quests, challenges and events.':'Change in win rate is measured in percentage points against the previous period. Select a column to rank by it.'}</p>`,button(season?'notes':'counts',icon('info',14)+'Eligibility','quiet'))
}
function matches(limit=6,id=null){
  const rows=historyRows.slice(0,limit).map(([m,p,w,d,t],i)=>[
    button('match:'+i,mapThumb(m)+maps[m],'maplink'),id===null?member(p):d,`<span class="outcome ${w?'good':'muted'}">${w?'Win':'Loss'}</span>`,id===null?d:'FFA',t+' ago',`<button class="openrow" aria-label="Open ${maps[m]} match" data-action="match:${i}">${icon('right',15)}</button>`])
  return table(['Map',id===null?'Player':'Duration','Result',id===null?'Duration':'Mode','Played',''],rows,'matches')
}
function eventLine(i){
  const [name,day,weekday,time,kind]=activities[i]
  return `<a class="eventline" href="${destination("tournament/"+i)}"><span class="date"><b>${day}</b>DEC</span><span><strong>${name}</strong><small>${weekday} · ${time} UTC · ${kind}</small></span>${icon('right',16)}</a>`
}
function upcoming(){
  return panel('Upcoming events','calendar',`<a class="feature" aria-label="Winter FFA Cup details" href="tournament.html">${landscape()}</a>`+eventLine(0)+eventLine(1),link('events','All events'),'upcoming')
}
function overview(){
  return heading('Clan overview',filters(true))+`<div class="dashboard">${performance()}
    ${state.mode===2?panel('Team summary','shield',summary([['Scope','Public team games'],['Tag','LUX'],['Period',dates[state.period]],['Source','Sample data']]),link('records','Records')):standings(true)}
    ${panel('Recent matches','results',matches(),link('history','View history'),'recent')}${upcoming()}</div>`
}
function rankingFields(){
  return state.board==='Season'?['points']:['wins','entries','rate','gain',...(state.mode===1?['elo']:[])]
}
function rankings(){
  if(page==='season')return seasonPage()
  if(page==='improvement')return improvementPage()
  return heading('Rankings',filters())+standings()
}
function directory(){
  return heading('Players',filters()+link('compare','Compare players','btn yellow'))+
    `<div class="panel"><div class="section"><label class="fieldsearch">${icon('search')}<input type="search" autocomplete="off" placeholder="Search the roster" aria-label="Search the roster" id="directory"></label><span class="muted">10 players</span></div>
    ${table(['Player','Wins','Win rate','Ranked Elo',''],roster(state.mode,state.period).map(p=>[member(p.id),p.wins,fmt(p.rate,3),p.elo??'—',link('profile/'+p.id,'Profile')]),'directory')}<p id="empty" hidden>No matching players</p></div>`
}
function personalWins(p){
  const {values}=series(state.mode,state.period)
  return portions(p.wins,values[0].map((w,i)=>w+((p.id+i*2)%7)))
}
function playerTrend(p){
  const {labels}=series(state.mode,state.period)
  const wins=personalWins(p)
  return panel('Wins by period','chart',graph(wins,[],labels,0),'<small>'+dates[state.period]+'</small>','personal')
}
function profile(){
  const p=roster(state.mode,state.period).find(p=>p.id===player)
  return heading(avatar(player)+p.name,link('compare/'+player,'Compare','btn yellow'))+
    `<div class="toolsrow">${filters()}</div><div class="dashboard profile">
    ${playerTrend(p)}
    ${panel('Player statistics','target',summary([['Entries',p.entries],['Wins',p.wins],['Win rate',fmt(p.rate,3)],['Ranked FFA Elo',p.elo??'Unavailable']]),'','playerstats')}
    ${panel('Match history','results',matches(6,player))}
    <aside>${panel('Personal bests','medal',summary([['Best win streak',player===0?8:4+player%3],['Peak observed Elo',p.elo?p.elo+24:'—'],['Fastest win',runs[(player+7)%8]]]))}
    ${player===0?link('progress','View my quests','btn'):''}</aside></div>`
}
function compare(){
  const list=roster(state.mode,state.period)
  const pair=state.pair.map(id=>list.find(p=>p.id===id))
  return heading('Compare players',filters())+`<section class="panel compare">
    ${table(['Metric',...pair.map((p,i)=>select('player'+i,people,p.id,'Player '+(i+1)))],
      [['Wins',...pair.map(p=>p.wins)],['Player entries',...pair.map(p=>p.entries)],['Win rate',...pair.map(p=>fmt(p.rate,3))],['Ranked FFA Elo',...pair.map(p=>p.elo??'—')],['Shared lobbies',5,5],['Shared lobby wins',...pair.map((p,i)=>p.id<pair[1-i].id?2:1)]])}
    <p class="note">Other players won the remaining two lobbies. Finishing order is unknown.</p></section><div class="actions">${link('rivalries','Explore this rivalry')}</div>`
}
const renderers={
  index:overview,history:matchHistory,archive:archivePage,
  rankings,improvement:rankings,season:rankings,
  players:directory,profile,compare,rivalries:rivalryPage,
  records,speedruns:speedrunPage,submit:submissionPage,fame:hallOfFame,bounties,
  events,calendar:calendarPage,tournament:eventPage,results:resultsPage,fixtures:fixturePage,
  progress,achievements:badgesPage,rewards:rewardsPage,settings:settingsPage,
  clan:newsPage,heritage:historyPage,suggestions,polls,join,apply:applicationPage,
  staff:reviewQueue,roster:manageRoster,moderation:publishing,operations,review:featureReview
}
function render(){
  mast()
  main.innerHTML=renderers[page]()
  if(page==='profile')document.title=people[player]+' · LUX wireframe'
}
function show(title,body){
  modal.innerHTML=`<div class="section"><h2 id="dialog-title">${title}</h2><button data-action="close" aria-label="Close dialog">${icon('close',20)}</button></div>${body}`
  if(!modal.open)modal.showModal()
}
function notify(msg){
  clearTimeout(noticeTimer)
  byId('notice').textContent=msg
  noticeTimer=setTimeout(()=>byId('notice').textContent='',2600)
}
function previewForm(title,fields){
  show(title,`<form class="form"><small>Sample form. Nothing is sent or saved.</small>${fields.map(([name,value])=>`<label>${name}<input value="${value}" maxlength="80"></label>`).join('')}
    <button class="btn yellow">Preview confirmation</button></form>`)
}
function search(){
  show('Find a player',`<div class="form"><input type="search" id="finder" aria-label="Player name" placeholder="Search the roster" autocomplete="off"><div class="roster">${people.map((p,i)=>member(i)).join('')}<p id="nohits" hidden>No matching players</p></div></div>`)
  byId('finder').focus()
}
function detail(action,i){
  if(action==='match'){
    const [m,p,w,d,t]=historyRows[i]
    show(maps[m]+' · '+modes[state.mode],summary([['Player',member(page==='profile'?player:p)],['Result',w?'Win':'Loss'],['Duration',d],['Played',t+' ago'],['Eligibility','Counts toward this period']])+'<p class="note">Example match report. No replay is connected.</p>')
  }
  if(action==='run')return runDetails(i)
  if(action==='day'){
    const data=series(state.mode,state.period)
    if(page==='profile'){
      const p=roster(state.mode,state.period).find(p=>p.id===player)
      return show(p.name+' · '+data.labels[i],summary([['Mode',modes[state.mode]],['Wins',personalWins(p)[i]]]))
    }
    const name=state.mode===2?['Wins','Team games','Entries','Win rate']:metrics
    show(data.labels[i]+' · '+modes[state.mode],summary(name.map((m,j)=>[m,fmt(data.values[j][i],j)]).filter((_,j)=>j!==2||state.mode!==2)))
  }
}
function handle(action,i){
  switch(action){
    case 'mode':state.mode=i;state.metric=0;if(state.sort==='elo')state.sort='wins';break
    case 'metric':state.metric=i;break
    case 'sort':state.sort=i;break
    case 'vote':state.voted=maps[i];notify('Sample vote updated');break
    case 'close':return modal.close()
    case 'search':return search()
    case 'about':return show('LUX wireframe','<div class="form"><p>Explore the page layouts with fictional players, results and dates. The sample week ends on 20 December 2026.</p><p>No live matches, accounts or external services are connected. Forms reset on navigation. Review choices stay in this browser when local storage is available.</p>'+link('staff','Staff preview')+'</div>')
    case 'counts':return show('What counts?',`<div class="form"><b>${modes[state.mode]} · ${dates[state.period]} UTC</b>${state.mode===2?'<p>Team reports count games played under the clan tag separately from FFA.</p>':'<p>Each match counts as one lobby. Each participating LUX player contributes one entry. The win rate is wins divided by decided entries.</p><p>Three LUX players in one match with one winner would mean one lobby, three entries and a 33.3% win rate.</p>'}<small>Illustrative coverage only. Changes compare with the previous period.</small></div>`)
    case 'menu':return menu()
    case 'register':
      if(state.registered.has(i))state.registered.delete(i)
      else state.registered.add(i)
      notify(state.registered.has(i)?'Registered in this preview':'Preview registration withdrawn')
      break
    case 'contest':state.contest=Boolean(i);break
    case 'rival':state.rivalry=['Invitation sent','Ended','Active','Declined'][i];break
    case 'round':return roundDetails(i)
    case 'badge':return badgeDetails(i)
    case 'notes':return scoringNotes()
    case 'export':return exportChoices()
    case 'filter':state.reviewFilter=reviewFilters[i];break
    case 'announce':return previewForm('Announcement',[['Title','Winter FFA Cup'],['Message','Entries are open until 18:30 UTC.']])
    case 'staffRole':return previewForm('Roster decision',[['Player',people[i]],['Reason','Membership review']])
    case 'appeal':return previewForm('Appeal a result',[['Reference','LUX-027'],['Review request','Please check the timer.']])
    case 'suggestionStatus':return show('Suggestion status',summary([['Submitted','17 Dec'],['Status','Under review'],['Next step','Member poll']]))
    case 'invite':
      state.inviteResponse=i?'Invitation accepted':'Invitation declined'
      notify(state.inviteResponse)
      break
    case 'suggest':return previewForm('Member suggestion',[['Suggestion','Add a weekly FFA cup']])
    case 'review':return staffDecision(i)
    default:return detail(action,i)
  }
  rememberFilters()
  render()
}
document.addEventListener('click',e=>{
  const anchor=e.target.closest('a')
  if(anchor&&modal.open)modal.close()
  if(e.target===modal){
    const r=modal.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
  }
  const el=e.target.closest('[data-action]')
  if(!el)return
  if(el.dataset.action==='choose'){
    setChoice(el.dataset.id,el.dataset.value)
    return
  }
  const [a,v]=el.dataset.action.split(':')
  handle(a,a==='sort'?v:Number(v))
  if(!el.isConnected&&!modal.open)document.querySelector('[data-action="'+el.dataset.action+'"]')?.focus({preventScroll:true})
})
document.addEventListener('change',e=>{
  const key=e.target.dataset.control, value=Number(e.target.value)
  if(!key)return
  if(key==='category'&&page==='submit'){
    state.category=value
    rememberFilters()
    mast()
    return
  }
  if(key==='order'){
    handle('sort',rankingFields()[value])
    main.querySelector('[data-control="order"]')?.focus({preventScroll:true})
    return
  }
  if(key.startsWith('player')){
    const idx=Number(key.at(-1))
    if(state.pair[1-idx]===value)state.pair.reverse()
    else state.pair[idx]=value
  }else state[key]=value
  rememberFilters()
  render()
  main.querySelector('[data-control="'+key+'"]')?.focus({preventScroll:true})
})
document.addEventListener('input',e=>{
  const id=e.target.id
  if(id!=='finder'&&id!=='directory')return
  const found=e.target.value.trim().toLowerCase()
  const rows=Array.from(document.querySelectorAll(id==='finder'?'.roster a':'.directory tbody tr'))
  for(const row of rows)row.hidden=!row.querySelector('.avatar').parentElement.textContent.toLowerCase().includes(found)
  byId(id==='finder'?'nohits':'empty').hidden=rows.some(r=>!r.hidden)
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.dataset.confirm)return confirmPreview(e.target.dataset.confirm)
  show('Preview complete','<div class="form"><p>The confirmation and review status would appear here. No details were sent or saved.</p>'+button('close','Done')+'</div>')
})
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!modal.open&&!e.target.matches('input,select,textarea')){e.preventDefault();search()}
  if(e.target.id==='finder'&&e.key==='Enter')modal.querySelector('.member:not([hidden])')?.click()
})
render()
