function join(){
  return heading('Why join LUX?')+`<div class="columns"><section class="panel prose">
    <h2>Free For All is our main event.</h2><p>Compete in FFA cups, track your progress across maps and chase speedrun records with other LUX players.</p>
    <div class="inline">${link('events','Explore events')}${link('records','Clan records')}${link('heritage','Clan history')}</div>
    <h2>Membership requirements</h2><p>This is a sample of where LUX’s activity, conduct and eligibility requirements will appear.</p>
    <ul><li>Play OpenFront FFA regularly.</li><li>Follow the clan’s fair play rules.</li><li>Take part in clan activities.</li></ul>
    </section><aside>${panel('How to apply','shield',`<div class="form"><p>1. Review the requirements.</p><p>2. Complete the application.</p><p>3. Wait for a roster review.</p>${link('apply','Open application','btn yellow')}<small>Wireframe only. No personal information needed.</small></div>`)}</aside></div>`
}

function applicationPage(){
  return heading('Application',link('join','Membership requirements'))+columns(
    panel('Join the roster','person',`<form class="form" data-confirm="application"><small>Use fictional details only. Nothing leaves this page.</small>
    <label>Player name<input value="Sample applicant" required></label>
    <label>Preferred mode<select><option>Public FFA</option><option>Ranked FFA</option></select></label>
    <label>Why do you want to join?<textarea required>To play FFA tournaments with other members.</textarea></label>
    <button class="btn yellow">Preview application</button></form>`),
    panel('Application status','book',summary([['Application','Draft'],['Next step','Recruiter review'],['Decision','Pending']])+
      note('In the full site, only you and the recruitment team would see your application.')))
}
function newsPage(){
  return heading('Clan news',link('join','Why join LUX?'))+columns(
    `<section class="panel">${headlines.map(([title,date,body],i)=>`<article><small>${date} 2026</small><h2>${title}</h2><p>${body}</p>${link(['tournament','speedruns/4','season'][i],['Event details','Speedrun board','Season standings'][i])}</article>`).join('')}</section>`,
    upcoming())
}
function historyPage(){
  return heading('Clan history')+columns(
    panel('Milestones','flag',summary([['December 2026','Winter Cup announced'],['November 2026','Autumn season concluded'],['September 2026','First FFA league']])+note('Illustrative timeline only. Dates and milestones are placeholders.')),
    panel('Achievements','cup',summary([['Autumn champion',member(1)],['First Cup winner',member(3)]]),link('fame','Hall of Fame')))
}
function suggestions(){
  return heading('Member suggestions',button('suggest','New suggestion','btn yellow'))+
    columns(panel('Community ideas','book',summary([['Add an Iceland time trial','Adopted'],['Weekend practice lobby','Under review'],['Alternate Sunday schedules','Member vote']]),link('polls','Polls')),
    panel('My suggestions','person',summary([['Weekend practice lobby',button('suggestionStatus','View status','textlink')]])))
}
function polls(){
  const votes=[14,8,6].map((n,i)=>n+Number(maps[i]===state.voted))
  return heading('Member polls')+columns(panel('Next tournament map','chart',
    `<div class="form">${maps.slice(0,3).map((m,i)=>`<div class="choicevote">${button('vote:'+i,m+(state.voted===m?' · Your vote':''),state.voted===m?'btn yellow':'btn')}<progress value="${votes[i]}" max="${total(votes)}"></progress><span>${votes[i]}</span></div>`).join('')}<small>${total(votes)} sample votes · closes 27 Dec. Select a map to change your vote.</small></div>`),
    panel('Closed polls','clock',summary([['Practice day','Sunday · 62%'],['Speedrun map','Iceland · 54%']])))
}
function progress(){
  const groups=['Daily','Weekly','Challenge']
  const list=groups.map(type=>panel(type==='Challenge'?'Limited challenge':type+' quests','target',
    quests.filter(q=>q[0]===type).map(([,name,n,max,pts,reset])=>`<article><div class="inline"><h2>${name}</h2><span class="gold">+${pts} pts</span></div><progress aria-label="${name}" value="${n}" max="${max}"></progress>
    <div class="inline">${n} / ${max}<small>${reset}</small></div><details><summary>What counts?</summary><p>Each eligible decided match counts once. Unfinished games give no credit.</p>${link('history','Match history')}</details></article>`).join(''))).join('')
  return heading('My quests',link('profile/0','My profile'))+columns(list,
    panel('Winter season','cup',summary([['Member',member(0)],['Points','890'],['Next reward','1,000 pts']]),link('season','Standings'))+
    panel('Latest badges','medal',summary([['First victory','02 Dec'],['Map explorer','07 Dec']]),link('achievements','View all')))
}
const badges=[['First victory','Win a Public FFA game','02 Dec'],['Map explorer','Play on five different maps','07 Dec'],['On a roll','Win three consecutive matches','16 Dec'],['Unstoppable','Win ten games in a day','7 / 10'],['Gold contender','Reach 1,000 season points','890 / 1,000']]
function badgesPage(){
  return heading('Achievements',link('progress','My quests'))+columns(
    panel('Badges · 3 of 5 earned','medal',badges.map(([name,goal,date],i)=>`<button class="award" data-action="badge:${i}">${icon(i<3?'medal':'target',25)}<span><strong>${name}</strong><small>${goal}</small></span><span>${date}</span></button>`).join('')),
    panel('Display','person',`<div class="form"><label class="tick"><input type="checkbox" checked> Show earned badges on my profile</label><small>Private achievements are always visible to you.</small></div>`))
}
function badgeDetails(i){
  const [name,goal,when]=badges[i]
  show(name,summary([['Goal',goal],[i<3?'Earned':'Progress',when],['Status',i<3?'Earned':'In progress']])+`<div class="actions">${link('history','Match history')}</div>`)
}
function rewardsPage(){
  return heading('Season rewards',link('season','Standings'))+columns(
    panel('Winter points history','chart',table(['When','Source','Points'],[['20 Dec','Daily quest','+20'],['18 Dec','Record reversal','−100'],['17 Dec','Record claim','+100'],['15 Dec','Weekly quest','+70'],['Earlier','Previous balance','800'],['Total','Winter season','890']],'ledger'),button('notes','Scoring','textlink')),
    panel('Reward track','medal',summary([['500 · Silver badge','Earned'],['1,000 · Gold badge','110 to go'],['Season champion','Pending']])+note('Points reset each season. Earned honours remain in the archive.')))
}
function settingsPage(){
  const toggles=labels=>`<div class="form">${labels.map(l=>`<label class="tick"><input type="checkbox"> ${l}</label>`).join('')}</div>`
  return heading('Preferences')+columns(
    panel('Member privacy','shield',toggles(['List profile in player search','Show match history','Participate in season rankings','Allow rivalry invitations']))+
    panel('Notification preferences','calendar',toggles(['Tournament reminders','Schedule changes and cancellations','Clan announcements'])+note('These switches demonstrate layout only. No messages will be sent.')),
    panel('Accounts','person',summary([['OpenFront','Not connected'],['Discord','Not connected']])+note('Account linking and verification would appear here.'))+
    panel('Discord role preview','medal',summary([['Speedrunner','Contest winner'],['Record holder','Active record']])+note('Cosmetic roles only. Removing a record would trigger another eligibility check.')))
}
function reviewQueue(){
  return heading('Staff review queue')+columns(panel('Awaiting a decision','book',summary([['Speedrun · Europe',button('review:0','Review')],['Membership application',button('review:1','Review')],['Record appeal',button('review:2','Review')]])),
    panel('Decision history','clock',summary([['20 Dec','Record confirmed'],['19 Dec','Appeal reopened'],['18 Dec','Application received']])+note('Staff screens are public layout previews with fictional data and no privileges.')))
}
function staffDecision(i){
  show(['Run review','Application review','Record appeal'][i],`<form class="form" data-confirm="review">
    <b>${['Europe · 09:36 · sample recording','Sample applicant · Public FFA','Iceland · timing dispute'][i]}</b>
    <label>Decision<select><option>Request evidence</option><option>Approve</option><option>Reject</option></select></label>
    <label>Reason<textarea required>Awaiting independent verification.</textarea></label>
    <small>Records need a second reviewer. Self-review is excluded.</small><button class="btn yellow">Preview decision</button></form>`)
}
function manageRoster(){
  return heading('Roster management')+panel('Clan members','person',summary(people.map((p,i)=>[member(i),button('staffRole:'+i,'Active · Review','textlink')])))
}
function publishing(){
  return heading('Publishing')+columns(panel('Clan news','book',summary([['Winter FFA Cup','Published'],['Season recap','Draft']]),button('announce','New post'))+
    panel('Moderation','shield',summary([['Member ideas',link('suggestions','Review')],['Polls',link('polls','Open polls')]])),
    panel('Discord announcement preview','flag',`<article><h3>Winter FFA Cup</h3><p>Entries close on 22 December. Check the tournament schedule before joining.</p><small>Destination · Clan announcements · Disconnected</small>${button('announce','Preview message')}</article>`))
}
function operations(){
  return heading('Operations')+columns(panel('Data sources','chart',summary([['OpenFront statistics','Offline'],['Discord roles','Offline'],['Database','Not connected'],['Latest data','Sample · 20 Dec']])),
    panel('Scheduled tasks','clock',summary([['Match import','Off'],['Leaderboard refresh','Off'],['Deletion sync','Off'],['Backups','Off']])+note('Example status panel only. This wireframe runs no jobs.')))
}
function confirmPreview(kind){
  const messages={
    application:'Application received → Recruiter review → Decision',
    run:'Submission received → Evidence check → Independent verdict',
    review:'Decision drafted → Second reviewer → Publication'
  }
  show('Preview confirmation',`<div class="form"><b>${messages[kind]}</b><p>No information was sent or saved.</p>${button('close','Done')}</div>`)
}
