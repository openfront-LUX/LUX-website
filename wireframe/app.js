const byId=id=>document.getElementById(id)
const main=byId('content'), modal=byId('modal')
const state={
  mode:numberParam('mode',teamPages.includes(page)?modes.length:playerPages.includes(page)?playerModes.length:1),
  period:numberParam('period',3),metric:0,sort:'wins',
  search:'',snapshot:0,
  pair:[player,numberParam('other',people.length,player===1?0:1)],
  registered:new Set(),voted:'',category:numberParam('map',maps.length),
  contest:false,rivalry:'Active',season:0,reviewFilter:'All'
}
if(state.pair[0]===state.pair[1])state.pair[1]=player===1?0:1
if(page==='index')state.period=1
if(page==='rankings'&&rankingFields().includes(args.get('sort')))state.sort=args.get('sort')
let noticeTimer
const fmt=(n,i)=>i===3?n.toFixed(1)+'%':n.toLocaleString('en-GB')
const link=(href,label,cls='more')=>`<a class="${cls}" href="${destination(href)}">${label}${cls==='more'?icon('right',15):''}</a>`
const button=(name,text,cls='btn')=>`<button class="${cls}" data-action="${name}">${text}</button>`
const member=id=>link('profile/'+id,avatar(id)+people[id],'member')
const section=(title,mark,action='')=>`<div class="section"><h2>${title}</h2>${action}</div>`
const panel=(title,mark,body,action='',cls='')=>`<section class="panel ${cls}">${section(title,mark,action)}${body}</section>`
function choices(labels,value,action,cls='choices'){
  return `<div class="${cls}">${labels.map((l,i)=>`<button data-action="${action}:${i}" aria-pressed="${i===value}">${l}</button>`).join('')}</div>`
}
function select(name,items,value,label){
  return `<label class="selector">${name==='period'?icon('calendar',16):''}<select aria-label="${label}" data-control="${name}">${items.map((l,i)=>`<option value="${i}" ${i===value?'selected':''}>${l}</option>`).join('')}</select>${icon('down',14)}</label>`
}
const periodPicker=()=>select('period',periods,state.period,'Time period')
const filters=(team=false)=>choices(team?modes:playerModes,state.mode,'mode')+periodPicker()
function table(headers,rows,cls=''){
  return `<table class="${cls}"><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(cells=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function summary(rows){
  return `<dl>${rows.map(([l,v])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>`
}
function heading(text,actions=''){
  return `<div class="heading"><div class="title"><h1>${text}</h1>${['overview','rankings'].includes(page)?'':button('about','Sample data','sample')}</div><div class="controls">${actions}</div></div>`
}
const dataStates=['Current','Late update','Loading','No results','Unavailable']
function reportView(){
  const view=renderers[page]
  if(!['overview','rankings'].includes(page)||state.snapshot===0)return view()
  const actions=button('about','Change preview','textlink')
  if(state.snapshot===1){
    return `<aside class="data-note warning" role="status">Last successful update · ${sampleTime}. New results are delayed. ${actions}</aside>`+view()
  }
  const loading=state.snapshot===2
  const title=page==='overview'?'Clan overview':'Rankings'
  const text=['','','Loading results…','No completed games for this selection. Try another period or mode.','Results are unavailable. There is no saved report for this selection.']
  return heading(title,filters(page==='overview'))+panel(modes[state.mode]+' · '+periods[state.period],'chart',
    `<div class="form" role="status"><p>${text[state.snapshot]}</p>${loading?'<progress aria-label="Loading results"></progress>':''}
    ${button('snapshot:0','Restore sample results','btn')}</div>`,actions,'data-placeholder')
}
function coverage(){
  return `<div class="data-note">${button('about','Sample data · '+sampleTime,'quiet')}<span>${isTeam()?'LUX-tagged public team games':'Roster matches'} since 1 Jan 2026</span>${button('counts','What counts?','textlink')}</div>`
}
function graph(data,previous,labels,metric){
  const columns=[metrics[metric],...(previous.length?['Previous']:[])]
  const rows=labels.map((name,i)=>[name,fmt(data[i],metric),...(previous.length?[fmt(previous[i],metric)]:[])])
  return `<div class="plot" data-metric="${metric}" data-values="${data}" data-previous="${previous}"></div>
    <details class="chart-data"><summary>View chart data</summary>${table(['Period',...columns],rows)}</details>`
}
const plotObserver=new ResizeObserver(entries=>{
  for(const {target,contentRect:{width,height}} of entries){
    if(!width||!target.isConnected)continue
    const metric=Number(target.dataset.metric)
    const data=target.dataset.values.split(',').map(Number)
    const previous=target.dataset.previous?target.dataset.previous.split(',').map(Number):[]
    const {labels}=series(state.mode,state.period)
    const max=Math.max(...data,...previous)
    const step=max>800?100:max>80?10:1
    const ceiling=Math.max(4,Math.ceil(max/(4*step))*4*step)
    const left=ceiling>=1000?47:38, right=width-32, base=height-34
    const x=i=>left+i*(right-left)/(labels.length-1)
    const y=v=>base-(base-15)*v/ceiling
    const line=arr=>arr.map((n,i)=>(i?'L':'M')+x(i)+' '+y(n)).join(' ')
    const grid=Array.from({length:5},(_,i)=>`<path d="M${left} ${y(ceiling*i/4)}H${right}" stroke="#3c3628" stroke-dasharray="3 4"/><text text-anchor="end" x="${left-7}" y="${y(ceiling*i/4)+4}">${ceiling*i/4}${metric===3?'%':''}</text>`).join('')
    target.innerHTML=`<svg role="img" aria-label="${metrics[metric]} by period. Values in chart data below." viewBox="0 0 ${width} ${height}">
    <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--gold)" stop-opacity=".18"/><stop offset="1" stop-color="var(--gold)" stop-opacity="0"/></linearGradient></defs>
    ${grid}<path d="${line(data)}L${right} ${base}H${left}Z" fill="url(#area)"/>
    ${previous.length?'<path d="'+line(previous)+'" stroke="#a09887" stroke-width="2" fill="none" stroke-dasharray="5 5"/>':''}
    <path d="${line(data)}" stroke="var(--gold)" stroke-width="2.5" stroke-linejoin="round" fill="none"/>
    ${data.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--gold)" stroke="var(--panel)" stroke-width="2"/><text x="${x(i)}" text-anchor="middle" y="${height-9}">${width<455&&state.period&&i%2?'':labels[i]}</text>`).join('')}</svg>
    ${data.map((v,i)=>`<button class="day" style="left:${x(i)}px" data-action="day:${i}" aria-label="${labels[i]} · ${fmt(v,metric)} breakdown"><span>${fmt(v,metric)}</span></button>`).join('')}`
  }
})
function performance(){
  const {period,mode,metric}=state
  const now=series(mode,period), before=series(mode,period,true)
  const names=isTeam()?['Wins','Team games','','Win rate']:metrics
  const nums=names.map((label,i)=>{
    if(!label)return ''
    const delta=i===3?now.totals[i]-before.totals[i]:100*(now.totals[i]/before.totals[i]-1)
    return `<button data-action="metric:${i}" aria-pressed="${metric===i}"><span>${label}</span><strong>${fmt(now.totals[i],i)}</strong>
      ${period===2?'':`<small class="${delta<0?'bad':'good'}">${icon(delta<0?'fall':'up',14)}${Math.abs(delta).toFixed(1)}${i===3?' pp':'%'}</small>`}</button>`
  }).join('')
  return `<section class="panel performance"><div class="metrics">${nums}</div>
    <div class="chartbar"><div class="key"><b>${periods[period]}</b>${period===2?'':`<b>${['Last week','Previous period'][period]}</b>`}</div><small>${dates[period]}</small></div>
    ${graph(now.values[metric],period===2?[]:before.values[metric],now.labels,metric)}</section>`
}
function standings(compact=false,season=false){
  const key=season?'points':compact?'wins':state.sort
  const rows=roster(state.mode,state.period).sort((a,b)=>(b[key]??-Infinity)-(a[key]??-Infinity))
  if(compact) return panel('Top players','cup',table(['#','Player','Wins','Win rate'],rows.slice(0,5).map((p,i)=>[i+1,member(p.id),p.wins,fmt(p.rate,3)]),'top'),link('rankings','View rankings'),'leaders')
  const labels={wins:'Wins',entries:'Entries',rate:'Win rate',gain:'Change',elo:eloLabel(),points:'Points'}
  const fields=season?['points']:rankingFields()
  const mobileSort=season?'':'<div class="mobilesort">Rank by '+select('order',fields.map(k=>labels[k]),fields.indexOf(key),'Rank by')+'</div>'
  fields.splice(fields.indexOf(key),1)
  fields.unshift(key)
  const val=(p,k)=>k==='rate'?fmt(p.rate,3):k==='gain'?`<span class="${p.gain<0?'bad':'good'}">${p.gain>0?'+':''}${p.gain} pp</span>`:p[k]??'—'
  const headers=['#','Player',...fields.map(k=>season?'Points':button('sort:'+k,labels[k]+(k===key?' ↓':''),'sort'))]
  let rank=0
  return panel(season?'Winter season':modes[state.mode]+' standings','cup',
    (season?'':rosterSearch())+mobileSort+table(headers,rows.map((p,i)=>{
      if(!i||p[key]!==rows[i-1][key])rank=i+1
      const more=fields.slice(1).map(k=>'<span>'+labels[k]+' '+val(p,k)+'</span>').join(' · ')
      return [p[key]==null?'—':rank,member(p.id),...fields.map((k,j)=>val(p,k)+(!j&&more?'<span class="extra">'+more+'</span>':''))]
    }),season?'top season-board':'top board')+`<p class="note">${season?'Season points from quests, challenges and events.':state.period===2?'All time covers the available sample archive.':'Change in win rate is measured in percentage points against the previous '+(state.period?'20 days.':'week.')}</p>`,season?button('notes',icon('info',14)+'Scoring','quiet'):'')
}
function matches(limit=6,id=null){
  const rows=sampleMatches(id).slice(0,limit).map(([m,p,w,d,t],i)=>[
    button('match:'+i,mapThumb(m)+maps[m],'maplink'),(id===null?member(p):d)+'<span class="extra">'+(id===null?d+' · ':'')+t+' ago</span>',`<span class="outcome ${w?'good':'bad'}">${w?'Win':'Loss'}</span>`,id===null?d:modes[state.mode],t+' ago',`<button class="openrow" aria-label="Open ${maps[m]} match" data-action="match:${i}">${icon('right',15)}</button>`])
  return table(['Map',id===null?'Player':'Duration','Result',id===null?'Duration':'Mode','Played',''],rows,'matches')
}
function eventLine(i){
  const [name,,,,kind]=activities[i]
  const {date,displayTime}=eventTime(i)
  const day=date.getDate(), month=date.toLocaleString('en-GB',{month:'short'}).toUpperCase()
  return `<a class="eventline" ${page==='events'&&i===chosenEvent?'aria-current="true"':''} href="${destination("tournament/"+i)}"><span class="date"><b>${day}</b>${month}</span><span><strong>${name}</strong><small>${displayTime} · ${kind}</small></span>${icon('right',16)}</a>`
}
function upcoming(){
  return panel('Upcoming events','calendar',`<a class="feature" aria-label="Winter FFA Cup details" href="events.html#tournament">${landscape()}</a>`+eventOrder().slice(0,2).map(i=>eventLine(i)).join(''),link('events','All events'),'upcoming')
}
function fold(id,label,content,open=false){
  return `<details class="fold" id="${id}" ${open?'open':''}><summary>${label}${icon('down')}</summary><div>${content}</div></details>`
}
function overview(){
  const results=sampleMatches(null)
  const streak=results.findIndex(row=>row[2]!==results[0][2])
  const tally='Streak · '+(streak<0?results.length:streak)+' '+(results[0][2]?'win':'loss')+(streak===1?'':results[0][2]?'s':'es')
  return heading('Clan overview',filters(true))+coverage()+`<div class="dashboard">${performance()}
    ${isTeam()?panel('Team summary','shield',summary([['Scope','Public team games'],['Tag','LUX'],['Period',dates[state.period]],['Source','Sample data']]),link('records','Records')):standings(true)}
    <div id="history">${panel('Match history','results',matches(10),'<small>'+tally+'</small>','recent')}</div>
    <aside>${upcoming()}${panel('This week','flag',summary([['Games',fmt(series(state.mode,0).totals[1],1)],['Wins',series(state.mode,0).totals[0]],['Mode',modes[state.mode]]]))}</aside></div>`+fold('archive','Historical stats',archivePage())
}
function rankingFields(){
  return ['wins','entries','rate',...(state.period===2?[]:['gain']),'elo']
}
function rosterSearch(){
  return `<div class="roster-tools"><label class="fieldsearch">${icon('search')}<input type="search" autocomplete="off" placeholder="Search the roster" aria-label="Search the roster" id="directory"></label>${link('compare','Compare','btn')}</div><p id="empty" hidden>No matching players</p>`
}
function filterRoster(){
  const rows=[...main.querySelectorAll('.board tbody tr')]
  for(const row of rows)row.hidden=!row.querySelector('.member').textContent.toLowerCase().includes(state.search.toLowerCase().trim())
  byId('empty').hidden=rows.some(row=>!row.hidden)
}
function rankings(){
  return heading('Rankings',filters())+coverage()+standings()+
    fold('improvement','Most improved',state.period===2?note('Select this week or this month to compare equal periods.'):improvementPage())+
    fold('season','Season standings',seasonPage())
}
function personalWins(p){
  const {values}=series(state.mode,state.period)
  return portions(p.wins,values[0].map((w,i)=>w+((p.id+i*2)%7)))
}
function playerTrend(p){
  const {labels}=series(state.mode,state.period)
  const wins=personalWins(p)
  return panel('Wins by period','chart',graph(wins,[],labels,0),'<small>'+periods[state.period]+'</small>','personal')
}
function profile(){
  const group=roster(state.mode,state.period)
  const p=group.find(p=>p.id===player)
  const standing=1+group.filter(row=>row.wins>p.wins).length
  const mapWins=portions(p.wins,maps.map((_,i)=>[9,6,4,3,2][(i+player+state.mode)%maps.length]))
  const breakdown=maps.map((map,id)=>({map,id,wins:mapWins[id]})).sort((a,b)=>b.wins-a.wins)
  const stats=[['Wins',p.wins],['Entries',p.entries],['Win rate',fmt(p.rate,3)],[eloLabel(),p.elo??'—']]
  return `<div class="player-banner" style="--player-map:url('assets/${charts[breakdown[0].id]}.svg')">
      ${avatar(player)}<div><h1>${p.name}</h1><p>${memberRole(player)} · Joined ${memberSince[player]} 2026</p></div>
      ${link('compare/'+player,'Compare','btn outline')}
    </div>
    <div class="player-filters"><div class="toolsrow">${filters()}</div>${button('about','Sample data · '+dates[state.period],'quiet')}</div>
    <div class="dashboard profile">
    <div>
      <dl class="scoreline">${stats.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      ${playerTrend(p)}
    </div>
    <section class="maplist">
      ${section('Wins by map','flag',link('rankings','#'+standing+' in '+modes[state.mode]))}
      ${breakdown.map(({map,id,wins})=>`<div>${mapThumb(id)}<span>${map}</span><meter min="0" max="${Math.max(1,breakdown[0].wins)}" value="${wins}" aria-label="${map} wins"></meter><strong>${wins}</strong></div>`).join('')}
    </section>
    ${panel('Match history','results',matches(6,player))}
    <aside>${panel('Personal bests','medal',summary([['Best win streak',player===0?8:4+player%3],['Peak observed '+eloLabel(),p.elo?p.elo+24:'—'],['Fastest FFA win',player===0||player>8?'—':runs[player-1]]]))}
    ${player===0?panel('Member preview','target',summary([['Daily quests',quests.filter(q=>q[0]==='Daily'&&q[2]===q[3]).length+' / 2']]),link('progress','Quests')):''}</aside></div>`
}
function compare(){
  const {games,score,others}=sharedGames()
  const list=roster(state.mode,state.period)
  const pair=state.pair.map(id=>list.find(p=>p.id===id))
  return heading('Compare players',filters())+`<section class="panel compare">
    ${table(['Metric',...pair.map((p,i)=>select('player'+i,people,p.id,'Player '+(i+1)))],
      [['Wins',...pair.map(p=>p.wins)],['Player entries',...pair.map(p=>p.entries)],['Win rate',...pair.map(p=>fmt(p.rate,3))],[eloLabel(),...pair.map(p=>p.elo??'—')],['Shared lobbies',games.length,games.length],['Shared lobby wins',...score]])}
    <p class="note">${!games.length?'No shared games in this sample window.':others?'Other players won '+others+' shared game(s). Finishing order is unknown.':'Only matches on opposing sides count.'}</p></section><div id="rivalries" class="followup">${rivalryPage()}</div>`
}
const renderers={
  index:home,overview,rankings,profile,compare,records,events,
  progress:()=>progress()+fold('achievements','Achievements',badgesPage())+fold('rewards','Season rewards',rewardsPage())+fold('settings','Preferences & accounts',settingsPage()),
  clan:()=>newsPage()+fold('heritage','Clan history',historyPage())+fold('polls','Member polls',polls())+fold('suggestions','Member suggestions',suggestions()),
  join:()=>join()+fold('apply','Membership application',applicationPage()),
  staff:()=>reviewQueue()+fold('roster','Roster management',manageRoster())+fold('moderation','Publishing',publishing())+fold('operations','Operations',operations()),
  review:featureReview
}
function render(){
  // Independent forms on the same page keep drafts when another section updates.
  const inputs=[...main.querySelectorAll('form input,form textarea,form select,.tick input')].map(input=>[input.value,input.checked])
  const expanded=[...main.querySelectorAll('.fold[open]')].map(el=>el.id)
  plotObserver.disconnect()
  mast()
  const missing=page==='profile'&&args.has('player')&&numberParam('player',people.length,-1)<0
  main.innerHTML=missing?heading('Player unavailable')+panel('Profile not found','person',note('The profile may be private or the link may be out of date.'),link('rankings','Search roster')):reportView()
  main.querySelectorAll('form input,form textarea,form select,.tick input').forEach((input,i)=>{
    if(!inputs[i]||input.dataset.control==='runMap')return
    input.value=inputs[i][0]
    if(input.type==='checkbox')input.checked=inputs[i][1]
  })
  for(const id of expanded)if(byId(id))byId(id).open=true
  if(byId('directory')){
    byId('directory').value=state.search
    filterRoster()
  }
  main.querySelectorAll('.plot').forEach(plot=>plotObserver.observe(plot))
  if(page==='profile'&&!missing)document.title=people[player]+' · LUX wireframe'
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
    const [m,p,w,d,t]=sampleMatches(page==='profile'?player:null)[i]
    show(maps[m]+' · '+modes[state.mode],summary([['Player',member(page==='profile'?player:p)],['Result',w?'Win':'Loss'],['Duration',d],['Played',t+' ago'],['Eligibility','Counts toward this period']])+'<p class="note">Example match report. No replay is connected.</p>')
  }
  if(action==='run')return runDetails(i)
  if(action==='day'){
    const data=series(state.mode,state.period)
    if(page==='profile'){
      const p=roster(state.mode,state.period).find(p=>p.id===player)
      return show(p.name+' · '+data.labels[i],summary([['Mode',modes[state.mode]],['Wins',personalWins(p)[i]]]))
    }
    const name=isTeam()?['Wins','Team games','Entries','Win rate']:metrics
    show(data.labels[i]+' · '+modes[state.mode],summary(name.map((m,j)=>[m,fmt(data.values[j][i],j)]).filter((_,j)=>j!==2||state.mode!==2)))
  }
}
function handle(action,i){
  switch(action){
    case 'mode':state.mode=i;state.metric=0;state.snapshot=0;break
    case 'metric':state.metric=i;break
    case 'sort':state.sort=i;break
    case 'vote':state.voted=maps[i];notify('Sample vote updated');break
    case 'close':return modal.close()
    case 'search':return search()
    case 'discord':return show('Join LUX on Discord',`<div class="form"><p>Drop by to find a game or ask about the next cup.</p><small>The Discord invite is offline in this preview. You can still explore the application and the event schedule.</small>${link('apply','View application','btn yellow')}${link('events','Upcoming events')}</div>`)
    case 'privacy':return show('Privacy & credits',`<div class="form"><p>All results, profiles and events are fictional. Use sample details only. Forms stay on this page. Feature review choices can persist in this browser. Clear them by deselecting each choice.</p><p>A public release needs a contact for corrections and data removal.</p><p>LUX supplied the logo. Maps drawn with public-domain Natural Earth coastlines. Map illustrations do not show actual game positions. <a class="textlink" href="assets/inter-OFL.txt">Inter licence</a> · <a class="textlink" href="assets/marcellus-OFL.txt">Marcellus licence</a></p></div>`)
    case 'snapshot':state.snapshot=i;modal.close();break
    case 'about':return show('LUX wireframe','<div class="form"><p>Explore the page layouts with fictional players, results and dates. The sample week ends on 20 December 2026.</p><p>No live matches, accounts or external services are connected. Forms reset on navigation. Review choices stay in this browser when local storage is available.</p>'+(['overview','rankings'].includes(page)?'<b>Preview data availability</b>'+choices(dataStates,state.snapshot,'snapshot','choices simulations'):'')+link('staff','Staff preview')+'</div>')
    case 'counts':return show('What counts?',`<div class="form"><b>${modes[state.mode]} · ${dates[state.period]} UTC</b>${isTeam()?'<p>Team reports count games played under the clan tag separately from FFA.</p>':'<p>Only approved members count. Each match counts as one lobby. Each participating LUX player contributes one entry. The win rate is wins divided by decided entries.</p><p>Count one win per victorious member. A 2v2 game won by two LUX teammates gives two winning entries in one lobby. Elo is a separate sample rating for each ranked mode. A dash means unavailable.</p>'}<small>Illustrative coverage only. Changes compare with the previous period.</small></div>`)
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
    case 'announce':return previewForm('Announcement',[['Title','Winter FFA Cup'],['Message','Entries are open until '+cupDeadline+'.']])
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
  if(anchor)followSection(e,anchor)
  if(e.target===modal){
    const r=modal.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
  }
  const el=e.target.closest('[data-action]')
  if(!el){
    if(!anchor&&!e.target.closest('button,select')&&!window.getSelection().toString()){
      const row=e.target.closest('.matches tbody tr,.victories tbody tr,.top tbody tr,.directory tbody tr')
      row?.querySelector('.maplink,.member')?.click()
    }
    return
  }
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
  if(key==='runMap'){
    state.category=value
    rememberFilters()
    render()
    main.querySelector('[data-control="runMap"]').focus({preventScroll:true})
    return
  }
  if(key==='period')state.snapshot=0
  if(key==='period'&&value===2&&state.sort==='gain')state.sort='wins'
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
  if(id==='directory'){state.search=e.target.value;return filterRoster()}
  if(id!=='finder')return
  const found=e.target.value.trim().toLowerCase()
  const rows=Array.from(document.querySelectorAll('.roster a'))
  for(const row of rows)row.hidden=!row.querySelector('.avatar').parentElement.textContent.toLowerCase().includes(found)
  byId('nohits').hidden=rows.some(r=>!r.hidden)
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
if(location.hash)document.fonts.ready.then(revealSection)
