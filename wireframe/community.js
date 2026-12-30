function join(){
  return heading('Why join LUX?')+`<div class="columns"><section class="panel prose">
    <h2>It’s more fun when you know who took your island.</h2>
    <p>Most of us play Free For All. Half the fun is getting everyone back in chat afterwards to find out how someone won from that tiny corner of the map.</p>
    <p>Looking for a 2v2 partner, a regular 1v1 opponent or a few tips for your first FFA cup? Come say hello and tell us what you like to play.</p>
    <div class="inline">${link('events','Explore events')}${link('records','Clan records')}${link('heritage','Clan history')}</div>
    <h2>What we ask of members</h2><small>Sample membership guidelines</small>
    <ul><li>Play OpenFront regularly.</li><li>Play fair and make new faces feel welcome.</li><li>Join in with clan events.</li></ul>
    <h2>Fair play</h2><p>Respect other players, follow the event rules and submit your own unedited evidence. Report disputed results to the event organiser.</p>
    <h2>Joining and match credit</h2>
    <details><summary>Can I join to play 1v1 or 2v2?</summary><p>Absolutely. Let us know which you prefer so we can introduce you to others who play it too.</p></details>
    <details><summary>When does the clan tag matter?</summary><p>The team report uses the LUX tag recorded during play. An officer would confirm the exact tag and setup on acceptance. Member standings use roster eligibility.</p></details>
    <details><summary>Why is a match missing?</summary><p>Check the selected mode and dates. Individual results require a verified roster link. Team reports use the clan tag. The wireframe shows fictional games only.</p></details>
    </section><aside>${panel('How to join','shield',`<div class="form"><p>Tell us what you enjoy about OpenFront and what you’d like to do with the clan. A couple of sentences is plenty.</p>${link('apply','Apply to join','btn yellow')}${button('discord','Say hi on Discord')}<small>Preview only. Use fictional details.</small></div>`)}
    ${panel('Your first game','check',`<div class="form"><p>Once you’re in, an officer can help you link your account, choose what’s visible on your profile and find an event to try.</p>${link('events','Upcoming events')}</div>`)}</aside></div>`
}

function join(){
  return heading('Why join LUX?')+`<div class="welcome">
    <section class="letter">
      <h2>It’s more fun when you know who took your island.</h2>
      <p>A lot of us play Free For All. For the first ten minutes we barely speak. Then somebody spots a boat coming across the Atlantic and suddenly everyone’s got something to say.</p>
      <p>When the game’s over we usually stick around to figure out what happened. That’s a good time to ask about a spawn, share a replay or find a partner for a couple of 2v2s.</p>
      <div class="signoff">${member(0)}<small>LUX clan leader · Sample welcome</small></div>
    </section>
    <aside><div class="join-actions"><h2>Come play a round</h2>
      <p>Tell us your in-game name and what you like to play. A couple of sentences is plenty.</p>
      ${link('apply','Apply to join','btn yellow')}${button('discord','Say hi on Discord','btn outline')}
      <small>Offline preview · Use fictional details</small></div>
    </aside></div>
    <div class="join-info"><section>
      <h2>What we ask of members</h2>
      <p>Play regularly, join in when you can and make new faces feel welcome. Keep the rivalry in the game.</p>
      <p>For cups and speedruns, follow the event rules and use your own unedited evidence. Take disputed results to the organiser.</p>
      <div class="inline">${link('events','Explore events')}${link('records','Clan records')}${link('heritage','Clan history')}</div>
    </section>
    <section>
      <h2>Before you join</h2>
      <details><summary>Can I join for 1v1 or 2v2?</summary><p>Yes. Pick your favourite mode on the application so we can introduce you to others who play it.</p></details>
      <details><summary>What happens after I’m accepted?</summary><p>An officer will help you link your OpenFront account, set your profile visibility and find your first event.</p></details>
      <details><summary>When do I need the clan tag?</summary><p>Wear the LUX tag in public team games for them to appear on the team report. An officer can walk you through setting it up.</p></details>
      <details><summary>Why is a game missing?</summary><p>Check the selected mode and dates. Individual results require a linked member profile. The team report uses the tag you wore in that game.</p></details>
    </section></div>`
}
function applicationPage(){
  return columns(
    panel('Join the roster','person',`<form class="form" data-confirm="application"><small>Use fictional details only. Nothing leaves this page.</small>
    <label>Player name<input value="Sample applicant" required></label>
    <label>Preferred mode<select>${playerModes.map(label=>'<option>'+label+'</option>').join('')}</select></label>
    <label>What would you like to do with LUX?<textarea required>I’d love to try an FFA cup and find someone to practise 2v2 with.</textarea></label>
    <button class="btn yellow">Preview application</button></form>`),
    panel('Application status','book',summary([['Application','Draft'],['Next step','Recruiter review'],['Decision','Pending']])+
      note('In the full site, only you and the recruitment team would see your application.')))
}
function newsPage(){
  return heading('Clan news',link('join','Why join LUX?'))+columns(
    `<section class="newsfeed">${headlines.map(post=>clanPost(post)).join('')}</section>`,
    upcoming()+panel('Have a say','book',`<div class="list">${link('polls','Vote on the next map')}${link('suggestions','Pitch a game night')}</div>`))
}
function historyPage(){
  return columns(
    panel('Milestones','flag',summary([['December 2026','Winter Cup announced'],['November 2026','Autumn season concluded'],['September 2026','First FFA league']])+note('Illustrative timeline only. Dates and milestones are placeholders.')),
    panel('Achievements','cup',summary([['Autumn champion',member(1)],['First Cup winner',member(3)]]),link('fame','Hall of Fame')))
}
function suggestions(){
  return columns(panel('Community ideas','book',summary([['Add an Iceland time trial','Adopted'],['Weekend practice lobby','Under review'],['Alternate Sunday schedules','Member vote']]),button('suggest','New suggestion','btn yellow')),
    panel('My suggestions','person',summary([['Weekend practice lobby',button('suggestionStatus','View status','textlink')]])))
}
function polls(){
  const votes=[14,8,6].map((n,i)=>n+Number(maps[i]===state.voted))
  return columns(panel('Next tournament map','chart',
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
  return columns(
    panel('Badges · 3 of 5 earned','medal',badges.map(([name,goal,date],i)=>`<button class="award" data-action="badge:${i}">${icon(i<3?'medal':'target',25)}<span><strong>${name}</strong><small>${goal}</small></span><span>${date}</span></button>`).join('')),
    panel('Display','person',`<div class="form"><label class="tick"><input type="checkbox" checked> Show earned badges on my profile</label><small>Private achievements are always visible to you.</small></div>`))
}
function badgeDetails(i){
  const [name,goal,when]=badges[i]
  show(name,summary([['Goal',goal],[i<3?'Earned':'Progress',when],['Status',i<3?'Earned':'In progress']])+`<div class="actions">${link('history','Match history')}</div>`)
}
function rewardsPage(){
  return columns(
    panel('Winter points history','chart',table(['When','Source','Points'],[['20 Dec','Daily quest','+20'],['18 Dec','Record reversal','−100'],['17 Dec','Record claim','+100'],['15 Dec','Weekly quest','+70'],['Earlier','Previous balance','800'],['Total','Winter season','890']],'ledger'),button('notes','Scoring','textlink')),
    panel('Reward track','medal',summary([['500 · Silver badge','Earned'],['1,000 · Gold badge','110 to go'],['Season champion','Pending']])+note('Points reset each season. Earned honours remain in the archive.')))
}
function settingsPage(){
  const toggles=labels=>`<div class="form">${labels.map(l=>`<label class="tick"><input type="checkbox"> ${l}</label>`).join('')}</div>`
  return columns(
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
  return panel('Clan members','person',summary(people.map((p,i)=>[member(i),button('staffRole:'+i,'Active · Review','textlink')])))
}
function publishing(){
  return columns(panel('Clan news','book',summary([['Winter FFA Cup','Published'],['Season recap','Draft']]),button('announce','New post'))+
    panel('Moderation','shield',summary([['Member ideas',link('suggestions','Review')],['Polls',link('polls','Open polls')]])),
    panel('Discord announcement preview','flag',`<article><h3>Winter FFA Cup</h3><p>Entries close on 22 December at ${cupDeadline}. Check the tournament schedule before joining.</p><small>Destination · Clan announcements · Disconnected</small>${button('announce','Preview message')}</article>`))
}
function operations(){
  return columns(panel('Data sources','chart',summary([['OpenFront statistics','Offline'],['OFStats speedruns','Offline'],['Discord roles','Offline'],['Database','Not connected'],['Latest data','Sample · 20 Dec']])),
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
