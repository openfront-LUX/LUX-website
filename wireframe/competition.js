// Statistics and competition screens use the same fictional reporting window as the overview.
function columns(left,right){
  return `<div class="columns"><div>${left}</div><aside>${right}</aside></div>`
}
function note(message){
  return `<p class="note">${message}</p>`
}
function matchHistory(){
  return heading('Match history',filters(true))+panel(modes[state.mode]+' results', 'results',
    matches(10)+note('Showing the ten latest sample results. Choose a map for its match report.'),button('counts','What counts?','quiet'))
}
function archivePage(){
  const {period,mode}=state
  const current=series(mode,period), prior=series(mode,period,true)
  const rows=current.labels.map((date,i)=>[date,...current.values.map((values,j)=>fmt(values[i],j))])
  const totals=current.totals.map((v,i)=>fmt(v,i))
  rows.push(['Total',...totals])
  const heads=['Period','Wins','Lobbies','Entries','Rate']
  if(mode===2){
    heads[2]='Games'
    heads.splice(3,1)
    rows.forEach(row=>row.splice(3,1))
  }
  const best=Math.max(...current.values[0])
  const highlights=[['Best period',current.labels[current.values[0].indexOf(best)]],['Most wins',best],['Win rate',totals[3]]]
  if(period!==2)highlights.push(['Prior wins',prior.totals[0]],['Win difference',signed(current.totals[0]-prior.totals[0])])
  return heading('Historical stats',filters(true))+columns(
    panel(dates[period],'chart',table(heads,rows,'ledger')+note('Sample reporting windows in UTC. The first date on record is 1 January 2026.'),button('counts','What counts?','quiet')),
    panel(modes[mode]+' highlights','flag',summary(highlights),link('records','Records')))
}
function signed(n){return (n>0?'+':'')+n}
function improvementPage(){
  const players=roster(state.mode,state.period).sort((a,b)=>b.gain-a.gain)
  return heading('Most improved',filters())+panel('Win rate change','up',
    table(['#','Player','Before','Now','Change','Entries'],players.map((p,i)=>[i+1,member(p.id),fmt(p.rate-p.gain,3),fmt(p.rate,3),
      `<span class="${p.gain>0?'good':'bad'}">${signed(p.gain)} pp</span>`,p.entries]),'top change')+
    note('Change in percentage points across two equal time windows. Both windows require at least ten decided games. Sample data.'),link('compare','Compare'))
}
function seasonPage(){
  return heading('Season standings',select('season',['Winter 2026','Autumn 2026'],state.season,'Season'))+
    columns(state.season?panel('Autumn • Final','cup',table(['#','Member','Points'],[1,0,4,3,6].map((id,i)=>[i+1,member(id),1250-i*85]),'top')):
      standings(),panel('Season details','flag',summary([['Dates',state.season?'Sep – Nov':'Dec – Feb'],['Status',state.season?'Final':'In progress'],['Champion',state.season?member(1):'To be decided']])+
      note('Earn points from approved challenges, tournaments and quests. Standings use the season points total.'),button('notes','Scoring','textlink'))+
      panel('Rewards','medal',summary([['Top finisher','Hall of Fame'],['1,000 points','Gold badge']]),link('rewards','Rewards')))
}
function scoringNotes(){
  show('Season scoring',summary([['Daily quests','15–20 pts'],['Weekly quest','70 pts'],['Cup winner','200 pts'],['Tie rule','Shared rank']])+note('Illustrative rules. A corrected result reverses its points. A new season starts at zero.'))
}
function rivalryPage(){
  const [a,b]=state.pair
  const first=a<b?2:1
  const winners=[a,b,a<b?a:b,null,null]
  const actions=state.rivalry==='Active'?button('rival:1','End rivalry'):
    state.rivalry==='Invitation sent'?button('rival:1','Cancel invitation'):button('rival:0','Invite again','btn yellow')
  return heading('Player rivalries',link('compare','Compare players'))+columns(
    panel('Shared FFA lobbies','target',
      `<div class="versus">${member(a)}<strong>${first} – ${3-first}</strong>${member(b)}</div>`+
      table(['Map','Winner','Played'],winners.map((id,i)=>[maps[i],id===null?'Other player':member(id),20-i+' Dec']),'shared')+
      note('Only wins in shared lobbies count. The other finishes are unknown.'),select('mode',modes.slice(0,2),state.mode,'Mode')),
    panel('Rivalry status','flag',summary([['Status',state.rivalry],['Visibility','Participants only']])+`<div class="actions">${actions}</div>`)+
    panel('Incoming invitation','person',`<div class="form">${member(people.findIndex((_,id)=>id!==a&&id!==b))}<p>Compare weekly FFA results privately.</p>
      <div class="inline">${state.inviteResponse||button('invite:1','Accept','btn yellow')+button('invite:0','Decline')}</div></div>`))
}
function records(){
  return heading('Clan records',link('archive','Historical stats'))+
    columns(panel('Public FFA records','cup',table(['Record','Best','When'],[
      ['Daily wins','42','06 Dec'],['Weekly wins','194','02–08 Nov'],['Monthly wins','765','Nov 2026'],
      ['Daily lobbies','219','09 Nov'],['Weekly lobbies','1,204','02–08 Nov'],['Monthly lobbies','4,906','Nov 2026']],'ledger')+note('Completed periods only. Records are examples from the 2026 archive.')),
    panel('Individual records','medal',summary([['Longest streak',member(0)+'8 wins'],['Fastest win',member(1)+'09:36'],['Most improved',member(2)+'+4.6 pp']]),link('fame','Honours'))+
    panel('Open record bounty','target',summary([['Europe FFA','Beat 09:36'],['Reward','150 points']]),link('bounties','Details')))
}
function runner(i){return (i+1+state.category)%people.length}
function runTime(i){
  const [minute,second]=runs[i].split(':').map(Number)
  const time=minute*60+second+state.category*24
  return String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0')
}
function speedrunPage(){
  const rows=runs.map((_,i)=>[i+1,member(runner(i)),button('run:'+i,runTime(i),'textlink'),(20-i)+' Dec'])
  return heading('Speedruns',select('category',maps,state.category,'Map')+link('submit','Submit run','btn yellow'))+
    columns(panel(maps[state.category]+' · FFA','clock',
      table(['#','Runner','Time','Date'],state.contest?rows.slice(0,4):rows,'top')+note('Select a time for its review and evidence. The fastest approved run per player counts.'),
      choices(['Records','Contest'],Number(state.contest),'contest')),
      panel('December challenge','flag',summary([['Entries','17–31 Dec'],['Timing','Game clock'],['Eligibility','Solo FFA victory'],['Reward','Speedrunner role']])+note('The fastest approved contest time earns a cosmetic role. Role assignment is a preview only.'))+
      panel('Record history','results',summary([[member(runner(0)),runTime(0)],[member(runner(1)),runTime(1)]])))
}
function runDetails(i){
  show('Run details',summary([['Player',member(runner(i))],['Map',maps[state.category]],['Time',runTime(i)],['Category','FFA · version 1'],['Proof','Recording reviewed'],['Verdict','Approved · sample']])+`<div class="actions">${button('appeal','Preview appeal')}</div>`)
}
function submissionPage(){
  return heading('Submit a run',link('speedruns','Leaderboard'))+columns(
    panel('Run details','clock',`<form class="form" data-confirm="run">
    <div>Map${select('category',maps,state.category,'Map')}</div>
    <label>Competition<select><option>December FFA challenge</option><option>Category record only</option></select></label>
    <label>Game reference<input value="SAMPLE-402" required></label><label>Finish time (mm:ss)<input value="09:20" pattern="[0-9]{2}:[0-5][0-9]" required></label>
    <label>Recording reference<input value="Sample full recording" required></label>
    <button class="btn yellow">Preview submission</button></form>`),
    panel('Evidence checklist','shield',`<article><h3>FFA · Version 1</h3><p>Show the map settings, entrant, opening position and victory screen in one uncut recording. Use the in-game clock to the nearest second.</p><p>Sample form only. No recording or link is uploaded.</p></article>`)+
    panel('My submissions','book',summary([['Iceland · 11:33','In review'],['Europe · 10:22','Rejected']]),button('appeal','Appeal','textlink')))
}
function hallOfFame(){
  return heading('Hall of Fame',link('season','Season standings'))+columns(
    panel('Champions','cup',table(['Competition','Winner','Date'],[['Autumn season',member(1),'Nov 2026'],['Sunday Cup',member(3),'13 Dec'],['World sprint',member(1),'06 Dec'],['Summer season',member(3),'Aug 2026']],'shared')),
    panel('Record holders','medal',summary([['Europe FFA',member(1)],['Longest streak',member(0)]]),link('records','Records')))
}
function bounties(){
  return heading('Record bounties')+columns(panel('Open targets','target',
    [0,4].map((id,i)=>`<article><small>Until 31 Dec · ${150-i*50} points</small><h2>Beat ${['09:36','11:12'][i]} on ${maps[id]}</h2>
      <p>Current holder · ${people[id+1]}</p>${link('submit/'+id,'Submit challenge','btn')}</article>`).join('')),
    panel('Claim rules','shield',note('Beat the stated time on the same map under the published FFA rules. The first valid entry wins. Ties with the current record do not qualify.'))+
    panel('Closed bounties','clock',summary([['World · 10:00',member(2)]])))
}

function events(){
  return heading('Upcoming events',link('calendar','View calendar'))+
    columns(panel('December 2026','calendar',activities.map((_,i)=>eventLine(i)).join('')),
    panel('Featured tournament','flag',`<a class="feature" href="tournament.html" aria-label="Winter FFA Cup">${landscape()}</a>`+eventLine(0)))
}
function calendarPage(){
  const days=Array.from({length:31},(_,i)=>{
    const idx=activities.findIndex(a=>Number(a[1])===i+1)
    return idx===-1?`<span>${i+1}</span>`:`<a href="${destination('tournament/'+idx)}" aria-label="${activities[idx][0]} on ${i+1} December">${i+1}<small>${activities[idx][0]}</small></a>`
  }).join('')
  return heading('Event calendar',link('events','List view'))+panel('December 2026','calendar',
    `<div class="calendar">${weekdays.map(d=>'<b>'+d+'</b>').join('')}<span></span>${days}</div>`+activities.map((_,i)=>eventLine(i)).join(''))
}
function eventPage(){
  const i=chosenEvent
  const [name,day,weekday,time,kind,desc,places]=activities[i]
  const attending=state.registered.has(i)
  const details=[
    [['Heat A','19:00'],['Heat B','19:25'],['Heat C','19:50'],['Final','20:30']],
    [['Submissions open','16:00'],['Submissions close','20:00'],['Review','21:00']],
    [['Roster check','19:45'],['Opening game','20:00'],['Results review','21:00']]
  ]
  const local=new Date('2026-12-'+day+'T'+time+':00Z').toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})
  return heading(name,link('events','All events'))+columns(
    panel(kind,'flag',`<div class="form">${i===0?landscape():''}<h2>${weekday} ${day} Dec · ${time} UTC</h2><p>${desc}</p><small>Local time · ${local}</small></div>`)+
    panel('Schedule · UTC','clock',summary(details[i]),i===1?link('submit/4','Submit run'):link('results','Past results')),
    panel('Registration','person',summary([['Availability',attending?places.replace(/^\d+/,n=>Number(n)+1):places],['Closes',time+' UTC'],['Your entry',attending?'Registered':'Open']])+
      `<div class="form">${button('register:'+i,attending?'Withdraw registration':'Register for event','btn yellow')}<label class="tick"><input type="checkbox"> Remind me 30 minutes before play</label><small>Preview only. Registration resets on navigation.</small></div>`)+
    panel('Participants','shield',summary([[member(3),'Confirmed'],[member(2),'Confirmed'],...(attending?[[member(0),'Confirmed']]:[])])))
}
function resultsPage(){
  return heading('Event results')+columns(panel('Sunday FFA Cup · 13 Dec','cup',
    table(['Round','Winner','Report'],[0,3,2,3].map((p,i)=>[['Heat A','Heat B','Heat C','Final'][i],member(p),button('round:'+i,'Details','textlink')]),'shared')+
    note('Heat winners advanced to a three-player final. No other placements are assumed.')),
    panel('Recent winners','medal',summary([['World sprint',member(1)],['Autumn final',member(1)]]),link('fame','Hall of Fame')))
}
function roundDetails(i){
  show(['Heat A','Heat B','Heat C','Final'][i],summary([['Map',maps[i]],['Entries',i===3?3:8],['Winner',member([0,3,2,3][i])],['Status','Reviewed']]))
}
function fixturePage(){
  return heading('Clan rivalries')+columns(panel('LUX vs AUR','shield',eventLine(2)+
    table(['Date','Event','Result'],[['04 Dec','Winter friendly','Win'],['18 Nov','Autumn league','Loss'],['09 Oct','Autumn league','Win']],'ledger')),
    panel('Head-to-head history','results',summary([['AUR','2 wins · 1 loss'],['HZN','1 win · 0 losses']])+note('Only reviewed fixtures between confirmed opposing clans count.')))
}
