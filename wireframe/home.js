// The entire preview uses a fixed December snapshot, including the event schedule.
function eventTime(i) {
  const [,day,weekday,time]=activities[i]
  const date=new Date('2026-12-'+day+'T'+time+':00Z')
  const local=date.toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
  const hour=date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
  const displayTime=date.getTimezoneOffset()===0?time+' UTC':hour+' local / '+time+' UTC'
  return {date,local,displayTime,utc:weekday+' '+day+' Dec · '+time+' UTC'}
}
function nextEvent(){
  const now=Date.parse('2026-12-20T18:00:00Z')
  const i=eventOrder().find(id=>eventTime(id).date>now)
  if(i===undefined)return ''
  const [name,,,,,description]=activities[i]
  const {date,local,utc}=eventTime(i)
  const hours=Math.floor((date-now)/3600000)
  return `<section class="fixture">
    <div class="section"><h2>Next event</h2>${link('events','All events')}</div>
    <a href="${destination('tournament/'+i)}" class="poster">
      <div><span class="kicker">${local} ${date.getTimezoneOffset()===0?'UTC':'local'}</span><h3>${name}</h3><span>${activities[i][6]} filled</span></div>
      ${eventLogo}
    </a>
    <div class="event-copy"><p>${description}</p>
    <div><small>${date.getTimezoneOffset()===0?'':utc+' · '}Starts in ${Math.floor(hours/24)}d ${hours%24}h</small>${link('tournament/'+i,i===0?'Enter cup':'Event details')}</div></div>
  </section>`
}
function clanPost(post,compact=false){
  const {title,date,author,body,route,label}=post
  return `<article class="dispatch">
    <div class="byline">${member(author)}<time>${date} 2026</time></div>
    <h3>${link(route,title,'plain')}</h3>
    ${compact?'':`<p>${body}</p>${link(route,label)}`}
  </article>`
}
function home(){
  const {totals}=series(0,1)
  const leaders=roster(0,1).slice(0,3)
  const wins=historyRows.map((row,i)=>[...row,i]).filter(row=>row[2]).slice(0,4)
  const facts=[
    [people.length,'Members','rankings.html'],
    [fmt(totals[0],0),'FFA wins this month','overview.html?period=1'],
    [fmt(totals[3],3),'FFA win rate','rankings.html?period=1&sort=rate'],
    [runs[0],'Fastest FFA win','records.html#speedruns']
  ]
  return `<section class="hero">
    <h1 aria-label="LUX">${emblem}${wordmark}</h1>
    <p class="eyebrow flourish">OpenFront Clan</p>
    <p class="intro">A clan of memes, custom games, and streams. One of the fastest growing clans in OpenFront — and we're just getting started.</p>
    <div class="cta">${button('discord','Join Discord','btn yellow')}${link('join','Learn More','btn outline')}</div>
    <p class="recruitment">Currently Recruiting · ${people.length} Members &amp; Growing</p>
  </section>
  <section class="proof" aria-label="Clan statistics">
    <div class="facts wrap">${facts.map(([value,label,url])=>`<a href="${url}"><strong>${value}</strong>${label}</a>`).join('')}</div>
  </section>
  <div class="wrap landing">
    <div class="asof">${button('about','Sample data · '+sampleTime,'quiet')}${button('counts','What counts?','textlink')}</div>
    <div class="front">
      ${nextEvent()}
      <section class="bulletin">
        ${section('Clan news','book',link('clan','All news'))}
        ${clanPost(headlines[0])}${clanPost(headlines[1],true)}
      </section>
    </div>
    <div class="highlights">
      <section>
        ${section('December leaders','cup','<a href="rankings.html?period=1" class="more">FFA standings '+icon('right',15)+'</a>')}
        <ol class="honours">${leaders.map((p,i)=>`<li><span>${i+1}</span>${member(p.id)}<strong>${p.wins} wins</strong></li>`).join('')}</ol>
        <div class="holder">Europe record ${member(1)} ${link('speedruns',runs[0])}</div>
      </section>
      <section>${section('Recent victories','flag',link('history','Match history'))}
       ${table(['Map','Player','Duration'],wins.map(([m,p,,d,,i])=>[button('match:'+i,mapThumb(m)+maps[m],'maplink'),member(p),d]),'victories')}</section>
    </div>
    <section class="invitation"><div><h2>Why LUX?</h2>
      <p>Most nights you’ll find us playing FFA. If you’d rather pair up, come to 2v2 practice on the 29th. We’ll sort out partners on the night.</p>
      ${link('tournament/4','2v2 practice details')}
    </div><div class="cta">${link('apply','Apply to join','btn yellow')}${button('discord','Join Discord','btn outline')}</div></section>
  </div>`
}
