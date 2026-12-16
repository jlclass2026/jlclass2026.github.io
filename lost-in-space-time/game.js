(() => {
'use strict';
const one=(s,r=document)=>r.querySelector(s), many=(s,r=document)=>[...r.querySelectorAll(s)];
const planets=[
 ['aurora','Aurora',17,27,'#e3b9ff','#784cc4','Tall antenna tower with three prongs'],
 ['comet','Comet Dock',18,72,'#fff6b8','#af7321','Long rectangular docking gantry with a comet trail'],
 ['beacon','Beacon Ring',49,30,'#a0fae6','#288691','Hollow circular structure with one open centre'],
 ['sable','Sable Moon',82,27,'#d5ecff','#667cc6','Dark, rocky crescent'],
 ['ember','Ember Port',81,72,'#ffd991','#ca5c58','Six-sided orange refinery'],
 ['prism','Prism Spire',50,75,'#b9dcff','#8470e1','Tall pointed crystal with flat facets']
];
const crew=[
 ['mira','Captain Mira','Pilot','Steers the rescue ship','✦'],
 ['jax','Engineer Jax','Engineer','Fixes radios and engines','⚙'],
 ['tali','Scout Tali','Mapper','Draws star maps','✧'],
 ['bo','Medic Bo','Medic','Looks after injured crew','✚'],
 ['nix','Navigator Nix','Navigator','They chart safe routes','✥'],
 ['vela','Ranger Vela','Ranger','She scouts the outer stations','✶']
];
const cases=[
 {id:'sunshift',file:'CASE 01 / DAY SHIFT',title:'The silent beacon',brief:'A rescue transmission interrupted a routine battery test.',month:10,year:2026,
 clues:['A battery test ran on Tuesday 10 November. Tests repeat every second day. The signal was logged during the second test after that.','The power-up began at 1:25 pm and lasted 45 minutes. The signal went out at the end of the 25-minute test that followed.'],
 receivers:[['aurora',830,860],['comet',845,880],['beacon',870,895],['sable',885,905],['ember',895,920],['prism',865,900]],
 logs:[
  ['2026-11-12',850,'A long rectangular frame crossed the camera view.','comet'],
  ['2026-11-12',875,'The camera saw one big circle with empty space in the middle.','beacon'],
  ['2026-11-13',850,'Three antenna prongs stood out above a narrow tower.','aurora'],
  ['2026-11-13',875,'A long rectangular frame was visible against a bright tail.','comet'],
  ['2026-11-14',850,'The picture showed three prongs rising from a tower.','aurora'],
  ['2026-11-14',875,'Light from a star was visible right through the centre of a round structure.','beacon'],
  ['2026-11-15',850,'The signal came from a long, straight docking frame.','comet'],
  ['2026-11-15',875,'A tall point with flat, shining faces filled the view.','prism']
 ],
 schedules:[
  ['mira','comet',[5,6],825,25,15,25,'aurora'],['jax','beacon',[6],830,30,10,30,'comet'],
  ['tali','aurora',[5,6],805,35,5,15,'comet'],['bo','beacon',[4,0],840,25,5,20,'aurora'],
  ['nix','prism',[6,0],840,25,5,25,'beacon'],['vela','comet',[4,0],810,20,10,20,'aurora']
 ],
 event:{reference:'2026-11-10',days:4,start:805,parts:[45,25]},
 explain:'Two test cycles of two days take us from Tuesday 10 November to Saturday 14 November. The 45-minute power-up ended at 2:10 pm and the 25-minute test ended at 2:35 pm. The 2:35 pm entry points to the round station with an open centre. Jax’s Saturday second duty at Beacon Ring ran from 2:30 pm to 3:00 pm.'},
 {id:'midnight',file:'CASE 02 / MIDNIGHT SHIFT',title:'A message across midnight',brief:'A relay recorded a rescue transmission during the night shift.',month:10,year:2026,
 clues:['The diagnostic run began two nights after Saturday 28 November.','Diagnostics began at 11:20 pm and ran for 45 minutes. The rescue signal went out after a further 10-minute countdown.'],
 receivers:[['aurora',1395,1425],['comet',1425,8],['beacon',0,20],['sable',10,25],['ember',25,40],['prism',12,35]],
 logs:[
  ['2026-11-29',5,'Stars were visible through the open middle of a circular structure.','beacon'],
  ['2026-11-29',15,'A slim crystal rose to a point, with light glinting off its flat sides.','prism'],
  ['2026-11-30',5,'A distant light shone through the open centre of a round structure.','beacon'],
  ['2026-11-30',15,'The receiver was on a sliver of dark rock, curved on one side.','sable'],
  ['2026-12-01',5,'A large circular structure was open right through the middle.','beacon'],
  ['2026-12-01',15,'The camera recorded a dark, rocky sliver with two curved tips.','sable'],
  ['2026-12-02',5,'The image showed one circular structure, with an empty centre.','beacon'],
  ['2026-12-02',15,'A star was visible through a single open circle.','beacon']
 ],
 schedules:[
  ['mira','sable',[0],1395,35,15,25,'aurora'],['jax','prism',[6],1405,30,10,25,'comet'],
  ['tali','sable',[1],1400,35,15,25,'ember'],['bo','beacon',[1,2],1410,20,20,25,'sable'],
  ['nix','prism',[1],1405,30,15,25,'ember'],['vela','beacon',[6,0,1,2],1405,20,15,10,'comet']
 ],
 event:{reference:'2026-11-28',days:2,start:1400,parts:[45,10]},
 explain:'Two nights after Saturday 28 November is Monday 30 November. The diagnostics ended at 12:05 am and the countdown ended at 12:15 am on Tuesday 1 December. The rocky crescent in that entry is Sable Moon. Tali’s Monday shift had a second duty block from 12:10 am to 12:35 am on Tuesday.'},
 {"id":"newyear","file":"CASE 03 / YEAR TURN","title":"The New Year distress call","brief":"A supply drone lost its heat shield and sent a distress call. The rescue team needs four coordinates.","art":"assets/case-3-distress-drone.webp","month":11,"year":2026,"clues":["The crew ran a safety check on Sunday 27 December. They run one every second day. The drone sent its call during the second check after that.","The signal scan began at 11:40 pm and ran for 25 minutes. A 20-minute emergency countdown began as soon as the scan finished. The call went out when the countdown reached zero."],"receivers":[["aurora",1420,10],["comet",1425,35],["beacon",0,20],["sable",5,30],["ember",15,45],["prism",30,55]],"logs":[["2026-12-30",5,"Stars shone through the centre of a huge ring.","beacon"],["2026-12-30",25,"A straight gantry crossed the view as a streak of light passed behind it.","comet"],["2026-12-31",5,"A dark crescent of rock filled the camera view.","sable"],["2026-12-31",25,"The camera saw a sliver of dark rock with two curved tips.","sable"],["2027-01-01",5,"A star was visible through the middle of a giant open circle.","beacon"],["2027-01-01",25,"The camera saw an orange building with six sides and a row of refinery pipes.","ember"],["2027-01-01",45,"A tall pointed crystal shone as the camera turned.","prism"],["2027-01-02",5,"A narrow tower had three prongs against the stars.","aurora"],["2027-01-02",25,"One long, straight docking frame stretched across the view.","comet"]],"schedules":[["mira","ember",[4],1415,40,20,25,"sable"],["jax","prism",[4],1420,30,15,30,"comet"],["tali","comet",[4,5],1415,40,10,30,"sable"],["bo","sable",[3,4],1415,30,20,40,"aurora"],["nix","ember",[4],1425,20,10,30,"beacon"],["vela","ember",[5],1420,25,10,30,"prism"]],"event":{"reference":"2026-12-27","days":4,"start":1420,"parts":[25,20]},"explain":"The next checks were Tuesday 29 December and Thursday 31 December. The scan crossed midnight, finishing at 12:05 am. The countdown then ended at 12:25 am on Friday 1 January 2027. The six-sided orange refinery in that log is Ember Port. Nix’s Thursday shift continued into Friday: their second duty was at Ember Port from 12:15 am to 12:45 am."},
 {"id":"noon-echo","file":"CASE 04 / NOON SHIFT","title":"The noon echo","brief":"A supply pod is drifting with a cracked window. Its camera caught two possible stations in the glare, but only one receiver was listening.","month":2,"year":2027,"clues":["The first drill was Monday 1 March. Drills were planned every three days. The third drill was moved one day earlier.","The drill started at 11:35 am. The sweep took 35 minutes, the radio warmed up for 15 minutes, then the distress call went out after a final 20-minute countdown."],"receivers":[["aurora",720,750],["comet",730,760],["beacon",750,775],["sable",770,800],["ember",750,785],["prism",775,800]],"logs":[["2027-03-05",745,"A thin tower with three antenna prongs.","aurora"],["2027-03-05",765,"A six-sided refinery, orange against the stars.","ember"],["2027-03-06",765,"A single curved edge in the glare. The rest of the station was too bright to make out.",["beacon","sable"]],["2027-03-06",785,"A tall crystal with flat faces.","prism"],["2027-03-07",755,"A long, straight frame with a bright comet trail behind it.","comet"],["2027-03-07",775,"A dark rocky crescent.","sable"]],"schedules":[["mira","beacon",[5,6],690,25,10,15,"comet"],["jax","aurora",[6],725,30,10,25,"sable"],["tali","beacon",[0,6],705,25,40,30,"aurora"],["bo","prism",[6],710,40,10,25,"ember"],["nix","ember",[6],735,35,15,20,"beacon"],["vela","beacon",[0],710,20,10,30,"sable"]],"event":{"reference":"2027-03-01","days":5,"start":695,"parts":[35,15,20]},"explain":"The third drill was planned for Sunday 7 March, so it moved to Saturday 6 March. The sweep ended at 12:10 pm, the warm-up ended at 12:25 pm, and the call went out at 12:45 pm. The curved edge could be Beacon Ring or Sable Moon, but Sable Moon didn’t start listening until 12:50 pm. At Beacon Ring, Mira had finished and Tali was on break. Nix was still on their first duty (12:15 pm to 12:50 pm)."},
 {"id":"last-light","file":"CASE 05 / FINAL RESCUE","title":"The last light","brief":"The rescue ship is about to leave the sector when a tiny maintenance bot sends one final signal. Its camera caught only a sliver of the station. Work out the date, the time, the receiver and who was on duty.","month":11,"year":2026,"clues":["The checks started on Thursday 10 December and were due every four days. The bot sent its signal during the second check after the first one. That check was brought forward one day.","At the start of the check, the ship’s clock showed 4:20 pm. It was running 10 minutes fast. The receiver charged for 25 minutes, scanned for 15 minutes and sent the signal after a final 5-minute countdown."],"receivers":[["aurora",990,1025],["comet",990,1015],["beacon",1005,1035],["sable",995,1020],["ember",1010,1040],["prism",1010,1035]],"logs":[["2026-12-16",1015,"Three antenna prongs rose out of the dark.","aurora"],["2026-12-17",1005,"A dark crescent slid across the frame.","sable"],["2026-12-17",1015,"Only one long straight edge was visible. It could be the side of a docking frame or the edge of a crystal face.",["comet","prism"]],["2026-12-17",1025,"Light passed right through the middle of a round structure.","beacon"],["2026-12-18",1015,"Six orange sides surrounded a bank of refinery pipes.","ember"]],"schedules":[["mira","aurora",[4],970,25,15,35,"prism"],["jax","prism",[4],965,20,25,25,"comet"],["tali","sable",[4],980,30,10,25,"prism"],["bo","prism",[4],980,25,15,25,"ember"],["nix","prism",[3,5],980,20,10,35,"beacon"],["vela","beacon",[4],965,30,10,35,"aurora"]],"event":{"reference":"2026-12-10","days":7,"start":970,"parts":[25,15,5]},"explain":"The second check after 10 December was planned for 18 December. Moving it one day earlier puts it on Thursday 17 December. The ship’s clock was 10 minutes fast, so the check really began at 4:10 pm. Add 25, 15 and 5 minutes to reach 4:55 pm. Comet Dock went offline at 4:55 pm, but Prism Spire was still listening. Jax started at Comet Dock at 4:05 pm, finished there at 4:25 pm, then took a 25-minute break. Their Prism Spire duty ran from 4:50 pm to 5:15 pm."}
];
const tabNames={map:'Where',clock:'Time',calendar:'Date',roster:'Who'};
const play=one('#play'),instrument=one('#instrument'),summary=one('#summary'),feedback=one('#feedback');
let mission=cases[0], tab='map', pick={}, saveClock=480, attempted=false, year=mission.year, month=mission.month;
const pad=n=>String(n).padStart(2,'0');
const timeLabel=n=>((Math.floor(n/60)%12)||12)+':'+pad(n%60)+' '+(n>=720?'pm':'am');
const dateLabel=s=>new Intl.DateTimeFormat('en-AU',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(new Date(s+'T00:00:00Z'));
const station=id=>planets.find(x=>x[0]===id);
const planetName=id=>station(id)?.[1]||id;
const windowEnd=n=>timeLabel(n%1440);
const attr=(on)=>' aria-pressed="'+Boolean(on)+'"';
const values={map:()=>planets.find(x=>x[0]===pick.map)?.[1],clock:()=>pick.clock===undefined?null:timeLabel(pick.clock),calendar:()=>pick.calendar?dateLabel(pick.calendar):null,roster:()=>crew.find(x=>x[0]===pick.roster)?.[1]};
const head=title=>'<div class="instrument-head"><h3>'+title+'</h3></div>';
one('#case').innerHTML=cases.map(c=>'<option value="'+c.id+'">'+c.title+'</option>').join('');
one('#case').addEventListener('change',e=>choose(cases.find(c=>c.id===e.target.value)));
function choose(c){
 mission=c; const overview=['noon-echo','last-light'].includes(c.id); tab=overview?'board':'map';
 const evidenceButton=one('[data-tab="board"]');if(evidenceButton)evidenceButton.hidden=!overview; pick={}; attempted=false; saveClock=c.id==='midnight'?1410:720; year=c.year; month=c.month;
 one('#case').value=c.id;one('#case-code').textContent=c.file;one('#case-title').textContent=c.title;one('#case-brief').textContent=c.brief;
 one('#clues').innerHTML=c.clues.map(x=>'<li><span>'+x+'</span></li>').join('');
 const oldArt=one('.case-file-art');if(oldArt)oldArt.remove();
 if(c.art){
  const art=document.createElement('img');art.className='case-file-art';art.src=c.art;art.alt='';
  art.width=780;art.height=326;
  Object.assign(art.style,{display:'block',width:'100%',height:'auto',borderRadius:'10px',margin:'0.8rem 0'});
  one('#case-brief').after(art);
 }
 feedback.replaceChildren();feedback.className='feedback';render();
}
const starField=Array.from({length:60},(_,i)=>'<circle cx="'+((i*233+41)%989)+'" cy="'+((i*131+91)%555)+'" r="'+((i%4)*.49+.45)+'" fill="'+(i%5===0?'#b8f6ff':'#fff')+'" opacity="'+(.2+i%8*.09)+'"/>').join('');
function renderMap(){
 const lines=[[0,1],[0,2],[1,2],[1,5],[2,3],[2,4],[2,5],[3,4],[4,5]].map(([i,j])=>'<path d="M '+planets[i][2]*10+' '+planets[i][3]*5.6+' L '+planets[j][2]*10+' '+planets[j][3]*5.6+'" fill="none" stroke="#bbdcff" stroke-width="4" stroke-dasharray="9 9" opacity=".55"/>').join('');
 const windows=mission.receivers.map(([id,start,end])=>'<button type="button" class="window-record" data-planet="'+id+'"'+attr(pick.map===id)+'><strong>'+planetName(id)+'</strong><span>'+windowEnd(start)+' to '+windowEnd(end)+(end<start?' (next day)':'')+'</span><small class="station-shape">'+station(id)[6]+'</small></button>').join('');
 return head('Star map')+'<div class="map"><svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">'+starField+lines+'</svg>'+planets.map(([id,name,x,y,c1,c2,shape])=>'<button type="button" class="planet" data-planet="'+id+'"'+attr(pick.map===id)+' aria-label="'+name+': '+shape+'" style="left:'+x+'%;top:'+y+'%;--planet1:'+c1+';--planet2:'+c2+'"><i aria-hidden="true"></i><img class="station-art" src="assets/'+id+'.webp" alt=""><span>'+name+'</span></button>').join('')+'</div><div class="evidence"><h4>Receiver listening schedules</h4><p>Receivers come online at the first time and go offline at the second.</p><div class="window-list">'+windows+'</div></div>';
}
function renderEvidenceBoard(){
 const logDays=[...new Set(mission.logs.map(([date])=>date))];
 const logEntries=logDays.map(date=>'<div><strong>'+dateLabel(date)+'</strong><ul>'+mission.logs.filter(([d])=>d===date).map(([,t,description])=>'<li><b>'+timeLabel(t)+'</b> · '+description+'</li>').join('')+'</ul></div>').join('');
 const windows=mission.receivers.map(([id,start,end])=>'<li><b>'+planetName(id)+'</b> <small>'+station(id)[6]+'</small><br>'+windowEnd(start)+'–'+windowEnd(end)+'</li>').join('');
 const roster=mission.schedules.map(([id,last,days,start,first,rest,second,where])=>'<li><b>'+crew.find(c=>c[0]===id)[1]+'</b> · '+days.map(d=>weekShort[d]).join('/')+' '+timeLabel(start)+'<br>'+planetName(where)+' '+first+' min → break '+rest+' min → '+planetName(last)+' '+second+' min</li>').join('');
 return head('Evidence board')+'<div class="case-evidence"><section><h4>Camera logs</h4>'+logEntries+'</section><section><h4>Receiver windows</h4>'+(mission.id==='last-light'?'<small>Each receiver goes offline at its listed end time.</small>':'')+'<ul>'+windows+'</ul></section><section><h4>Duty roster</h4><ul>'+roster+'</ul></section></div>';
}
function renderClock(){
 const direction=(tick,rad)=>[Math.sin(tick*Math.PI/30)*rad,-Math.cos(tick*Math.PI/30)*rad];
 const marks=Array.from({length:60},(_,i)=>{const [x,y]=direction(i,i%5===0?95:101),[a,b]=direction(i,108);return '<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+(i%5===0?'#d1c3f7':'#52557b')+'" stroke-width="'+(i%5===0?2:1)+'"/>';}).join('');
 const nums=Array.from({length:12},(_,i)=>{const [x,y]=direction((i+1)*5,80);return '<text x="'+x+'" y="'+y+'">'+(i+1)+'</text>';}).join('');
 const [hx,hy]=direction((saveClock%720)/12,50),[mx,my]=direction(saveClock%60,71);const [time,mer]=timeLabel(saveClock).split(' ');
 return head('Mission clock')+'<div class="clockwork"><svg class="dial" viewBox="-119 -119 238 238" role="img" aria-label="Analogue clock showing '+timeLabel(saveClock)+'"><circle r="114" fill="#151930" stroke="#6f6595" stroke-width="2"/>'+marks+nums+'<line class="hour" x2="'+hx+'" y2="'+hy+'"/><line class="minute" x2="'+mx+'" y2="'+my+'"/><circle r="5" fill="#fff"/></svg><div class="clockcontrols"><p class="clockread" aria-live="polite">'+time+' <small>'+mer+'</small></p><div class="buttonrow"><button data-offset="-60">−1 hour</button><button data-offset="60">+1 hour</button><button data-offset="-5">−5 min</button><button data-offset="5">+5 min</button></div><button class="meridiem" data-offset="720">Switch am / pm</button><button class="primary" data-settime>Use this time</button></div></div>';
}
function calendarPanel(d){
 const y=d.getUTCFullYear(),m=d.getUTCMonth();
 const name=new Intl.DateTimeFormat('en-AU',{timeZone:'UTC',year:'numeric',month:'long'}).format(d);
 const blank=(d.getUTCDay()+6)%7,n=new Date(Date.UTC(y,m+1,0)).getUTCDate();
 const days=Array.from({length:n},(_,i)=>{
  const id=y+'-'+pad(m+1)+'-'+pad(i+1), selected=pick.calendar===id;
  return '<button data-date="'+id+'"'+attr(selected)+' aria-label="'+dateLabel(id)+'"'+(selected?' aria-describedby="date-evidence"':'')+'>'+(i+1)+'</button>';
 }).join('');
 return '<section class="calendar-panel" aria-label="'+name+'"><h4>'+name+'</h4><div class="calendar">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day=>'<span class="week">'+day+'</span>').join('')+'<span aria-hidden="true"></span>'.repeat(blank)+days+'</div></section>';
}
function renderCalendar(){
 const selected=pick.calendar;
 const logs=mission.logs.filter(([date])=>date===selected);
 const fragment=!selected?'<p>No date selected.</p>':logs.length?
  '<ul class="signal-fragments">'+logs.map(([,t,clue])=>'<li><strong>'+timeLabel(t)+'</strong><span>'+clue+'</span></li>').join('')+'</ul>':
  '<p>No signal entry was recorded on this date.</p>';
 return head('Calendar')+
 '<div class="calnav"><button data-month="-1" aria-label="Show the previous month">Previous month</button><button data-month="1" aria-label="Show the next month">Next month</button></div>'+
 '<div class="calendar-pair">'+calendarPanel(new Date(Date.UTC(year,month,1)))+calendarPanel(new Date(Date.UTC(year,month+1,1)))+'</div>'+
 '<div class="evidence date-evidence" id="date-evidence"><h4>'+(selected?'Signal log · '+dateLabel(selected):'Signal log')+'</h4>'+fragment+'</div>';
}
const weekShort=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAY_MS=86400000;
function onDuty(caseFile,stationId,date,minute){
 const at=new Date(date+'T00:00:00Z'), answer=[];
 caseFile.schedules.forEach(([id,station,days,start,first,rest,second,firstStation])=>{
  for(const back of [0,1]){
   const day=new Date(+at-back*DAY_MS).getUTCDay();
   if(!days.includes(day))continue;
   const relative=minute+back*1440, secondStart=start+first+rest;
   if((firstStation===stationId&&relative>=start&&relative<start+first)||(station===stationId&&relative>=secondStart&&relative<secondStart+second)){answer.push(id);break;}
  }
 });
 return answer;
}
function caseAnswer(caseFile){
 const event=caseFile.event, elapsed=event.start+event.parts.reduce((sum,x)=>sum+x,0);
 const date=new Date(+new Date(event.reference+'T00:00:00Z')+(event.days+Math.floor(elapsed/1440))*DAY_MS).toISOString().slice(0,10);
 const minute=elapsed%1440;
 const records=caseFile.logs.filter(([d,t])=>d===date&&t===minute);
 if(records.length!==1)return null;
 const candidates=[records[0][3]].flat().filter(id=>{
  const r=caseFile.receivers.find(row=>row[0]===id);
  if(!r)return false;
  const [,a,b]=r;
  return a<b?minute>=a&&minute<b:minute>=a||minute<b;
 });
 if(candidates.length!==1)return null;
 const [station]=candidates;
 const roster=onDuty(caseFile,station,date,minute);
 return roster.length!==1?null:{map:station,clock:minute,calendar:date,roster:roster[0]};
}
function renderRoster(){
 return head('Crew roster')+'<p class="roster-key">Days shown are when shifts begin. Break time is off duty.</p><div class="roster">'+crew.map(([id,name,role,detail,icon])=>{
  const [,station,days,start,first,rest,second,firstStation]=mission.schedules.find(row=>row[0]===id);
  const repeat=days.map(n=>weekShort[n]).join(' / ');
  return '<button type="button" class="crew" data-crew="'+id+'"'+attr(pick.roster===id)+'><span class="portrait-wrap"><span class="crew-icon" aria-hidden="true">'+icon+'</span><img class="crew-portrait" src="assets/'+id+'.webp" alt=""></span><strong>'+name+'</strong><small title="'+detail+'">'+role+'</small><span class="shift-pair"><span class="shift roster-days"><strong>'+repeat+' · '+timeLabel(start)+'</strong></span><span class="shift roster-duty"><span><strong>'+planetName(firstStation)+'</strong> '+first+' min</span><span>Break '+rest+' min</span><span><strong>'+planetName(station)+'</strong> '+second+' min</span></span></span></button>';
 }).join('')+'</div>';
}
function drawSummary(){
 const answer=attempted?caseAnswer(mission):null;
 summary.innerHTML=Object.keys(tabNames).map(k=>{const v=values[k]();return '<button data-jump="'+k+'" class="'+(answer&&v?(pick[k]===answer[k]?'pass':'check'):v?'ready':'')+'"><span>'+tabNames[k]+(answer&&v?(pick[k]===answer[k]?' · correct':' · check'):'')+'</span><strong>'+(v??'Not set')+'</strong></button>';}).join('');
}
function render(){
 many('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
 instrument.innerHTML=({map:renderMap,clock:renderClock,calendar:renderCalendar,roster:renderRoster,board:renderEvidenceBoard})[tab]();
 drawSummary();
}
function move(t){tab=t;render();instrument.querySelector('h3').setAttribute('tabindex','-1');instrument.querySelector('h3').focus({preventScroll:true});}
function record(k,v){pick[k]=v;attempted=false;feedback.replaceChildren();feedback.className='feedback';render();}
play.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab||b.dataset.jump){move(b.dataset.tab||b.dataset.jump);return;}
 if(b.dataset.planet){record('map',b.dataset.planet);one((b.classList.contains('window-record')?'.window-record':'.planet')+'[data-planet="'+b.dataset.planet+'"]').focus({preventScroll:true});return;}
 if(b.dataset.crew){record('roster',b.dataset.crew);one('[data-crew="'+b.dataset.crew+'"]').focus({preventScroll:true});return;}
 if(b.dataset.date){record('calendar',b.dataset.date);one('[data-date="'+b.dataset.date+'"]').focus({preventScroll:true});return;}
 if(b.dataset.offset){saveClock=(saveClock+Number(b.dataset.offset)+1440)%1440;render();one('[data-offset="'+b.dataset.offset+'"]').focus({preventScroll:true});return;}
 if(b.hasAttribute('data-settime')){record('clock',saveClock);one('[data-settime]').focus({preventScroll:true});return;}
 if(b.dataset.month){const d=new Date(Date.UTC(year,month+Number(b.dataset.month),1));year=d.getUTCFullYear();month=d.getUTCMonth();render();one('[data-month="'+b.dataset.month+'"]').focus({preventScroll:true});return;}
 if(b.hasAttribute('data-next')){choose(cases[(cases.indexOf(mission)+1)%cases.length]);one('#case').focus();return;}
 if(b.id==='submit'){const state=check();if(state)play.dispatchEvent(new CustomEvent('rescue:transmit',{detail:{state}}));}
});
function check(){
 const keys=Object.keys(tabNames),missing=keys.filter(k=>pick[k]===undefined);
 if(missing.length){feedback.textContent='Transmission incomplete. '+missing.length+' coordinates not entered.';return 'incomplete';}
 const answer=caseAnswer(mission);
 if(!answer){feedback.textContent='Transmission unavailable.';return 'retry';}
 attempted=true;drawSummary();const wrong=keys.filter(k=>pick[k]!==answer[k]);
 if(wrong.length){feedback.textContent=(4-wrong.length)+' of 4 coordinates correct.';feedback.className='feedback';return 'retry';}
 feedback.className='feedback success';feedback.innerHTML='✦ Rescue complete. All four coordinates match.<div class="answer-reason">'+mission.explain+'</div><button type="button" class="primary" data-next>Load '+(cases.indexOf(mission)<cases.length-1?'next case':'first case')+'</button>';
 return 'success';
}
const requestedCase=new URLSearchParams(location.search).get('case');
choose(cases.find(c=>c.id===requestedCase)||cases.at(-1));
})();
