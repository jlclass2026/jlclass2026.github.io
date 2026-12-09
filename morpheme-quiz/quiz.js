(() => {
'use strict';
const source=Object.entries(MORPHEMES).flatMap(([type,rows])=>rows.map(([id,label,meaning])=>({id,label,meaning,type})));
const clean=s=>s.trim().toLowerCase().replace(/[.!?]$/,'');
const count=key=>source.reduce((m,p)=>m.set(clean(p[key]),(m.get(clean(p[key]))||0)+1),new Map());
const lc=count('label'),mc=count('meaning');
// Only ask prompts with a single answer in the unit's bank, and offer
// distinct labels/meanings. This also avoids the two senses of in- and -er.
const bank=source.filter(x=>lc.get(clean(x.label))===1&&mc.get(clean(x.meaning))===1);
const mix=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function makeRound(prior=[]){
 const keys=new Set(prior),picks=mix([...mix(bank.filter(x=>!keys.has(x.id))),...mix(bank.filter(x=>keys.has(x.id)))].slice(0,10));
 return mix(picks.map((answer,i)=>{
  const type=i<5?'meaning':'label';
  const others=bank.filter(x=>x!==answer);
  const distractors=[...mix(others.filter(x=>x.type===answer.type)),...mix(others.filter(x=>x.type!==answer.type))].slice(0,3);
  return {type,answer,choices:mix([answer,...distractors])};
 }));
}
if(bank.length<10)return;
const nav=document.querySelector('header nav');if(!nav)return;
const launch=document.createElement('button');launch.type='button';launch.className='mq-launch';launch.textContent='✦ Quiz';launch.setAttribute('aria-haspopup','dialog');
nav.prepend(launch);
const style=document.createElement('style');
style.textContent=`
.mq-launch{border:1px solid #5134bb!important;background:#5134bb!important;color:#fff!important;padding:.62em 1em!important;border-radius:999px!important;font-weight:850}
#mq-dialog{box-sizing:border-box;width:min(96vw,1100px);max-width:none;height:min(92dvh,840px);max-height:96dvh;margin:auto;border:1px solid #7664bc;border-radius:28px;padding:0;color:#fff;background:#171432;font-family:Inter,system-ui,sans-serif;overflow:auto;box-shadow:0 0 60px #21106c60}
#mq-dialog::backdrop{background:#000}
#mq-dialog [hidden]{display:none!important}
#mq-dialog .mq-shell{box-sizing:border-box;display:flex;flex-direction:column;min-height:100%;padding:clamp(16px,4vw,48px);background:radial-gradient(ellipse at 90% 3%,#54358b 0,transparent 42%),radial-gradient(ellipse at 2% 100%,#14475b 0,transparent 45%),#171432}
#mq-dialog .mq-top{display:flex;align-items:center;justify-content:space-between;gap:12px;color:#e9e2ff}
#mq-dialog .mq-brand{font-weight:900;letter-spacing:.07em;text-transform:uppercase;font-size:clamp(.8rem,2vw,1.1rem)}
#mq-dialog .mq-close{border:1px solid #bbaee686;background:#191433;color:#fff;font-size:1rem;font-weight:750;border-radius:14px;padding:.5em .85em;cursor:pointer}
#mq-dialog .mq-meter{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;margin:clamp(16px,3vw,26px) 0}
#mq-dialog .mq-meter span{height:6px;border-radius:10px;background:#625782}
#mq-dialog .mq-meter span[data-state=now]{background:#fce285}
#mq-dialog .mq-meter span[data-state=done]{background:#abebca}
#mq-dialog .mq-phase{margin:0 0 .45em;color:#eddaff;font-weight:800;font-size:clamp(.82rem,2vw,1.2rem)}
#mq-dialog .mq-prompt{margin:0 0 clamp(15px,3vw,28px);color:white;line-height:1.13;font-size:clamp(1.6rem,4.2vw,3.45rem);max-width:24ch}
#mq-dialog .mq-answers{display:grid;grid-template-columns:1fr 1fr;gap:clamp(8px,1.5vw,18px)}
#mq-dialog button{font-family:inherit}
#mq-dialog button:focus-visible,.mq-launch:focus-visible{outline:3px solid #ffdf83;outline-offset:3px}
#mq-dialog .mq-answer{display:grid;grid-template-columns:auto 1fr;align-items:center;text-align:left;gap:.65em;min-height:clamp(50px,13vh,113px);padding:clamp(9px,2vw,20px);border:2px solid #8d7fc4;border-radius:17px;color:#fff;background:#2e2654;line-height:1.27;font-size:clamp(1rem,2.55vw,1.85rem);font-weight:750;cursor:pointer}
#mq-dialog .mq-answer:hover:not(:disabled){background:#42366e;border-color:#dbc9ff}
#mq-dialog .mq-letter{display:grid;place-items:center;border-radius:10px;background:#584980;color:#fff;width:1.65em;height:1.65em;font-size:.82em}
#mq-dialog .mq-answer[data-result=correct]{background:#165649;border-color:#a5ebc6}
#mq-dialog .mq-answer[data-result=wrong]{background:#702a4d;border-color:#ffbad0}
#mq-dialog .mq-answer:disabled{cursor:default;opacity:1}
#mq-dialog .mq-bottom{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px}
#mq-dialog .mq-note{margin:0;color:#f2edf8;font-weight:750;font-size:clamp(.95rem,2.25vw,1.35rem)}
#mq-dialog .mq-primary{background:#ffdf83;color:#21182e;border:0;border-radius:13px;padding:.76em 1.2em;font-size:1rem;font-weight:880;white-space:nowrap;cursor:pointer}
#mq-dialog .mq-score{text-align:center;margin:auto;padding:clamp(20px,5vw,50px) 0}
#mq-dialog .mq-score strong{display:block;color:#ffdf83;font-size:clamp(4rem,13vw,8.5rem);line-height:1;margin:.1em 0 .24em}
@media(max-width:570px){#mq-dialog{width:calc(100% - 14px);height:94dvh;border-radius:16px}#mq-dialog .mq-answers{grid-template-columns:1fr}#mq-dialog .mq-answer{min-height:49px}#mq-dialog .mq-bottom{align-items:start;flex-wrap:wrap}}
`;
document.head.append(style);
const dialog=document.createElement('dialog');dialog.id='mq-dialog';dialog.setAttribute('aria-label','Morpheme quiz');document.body.append(dialog);
let round=[],last=[],ix=0,points=0,locked=false;
const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const button=(cls,txt,fn)=>{const n=node('button',cls,txt);n.type='button';n.addEventListener('click',fn);return n};
function nextRound(){
 round=makeRound(last);last=round.map(q=>q.answer.id);ix=0;points=0;paint();
}
function paint(){
 locked=false;
 const shell=node('div','mq-shell'),top=node('div','mq-top');
 top.append(node('span','mq-brand','✦ Word Origins Quiz'),button('mq-close','✕ Close',()=>dialog.close()));
 shell.append(top);
 if(ix===10){
  const score=node('section','mq-score'),h=node('h2',null,'Round complete');h.tabIndex=-1;
  score.append(h,node('strong',null,points+' / 10'),button('mq-primary','Play again',nextRound));
  shell.append(score);dialog.replaceChildren(shell);dialog.scrollTop=0;h.focus();return;
 }
 const q=round[ix],meter=node('div','mq-meter');meter.setAttribute('aria-hidden','true');
 for(let i=0;i<10;i++){const n=node('span');if(i<=ix)n.dataset.state=i===ix?'now':'done';meter.append(n)}
 shell.append(meter,node('p','mq-phase','Question '+(ix+1)+' of 10 · '+(q.type==='meaning'?'Choose the meaning':'Choose the morpheme')));
 const h=node('h2','mq-prompt',q.type==='meaning'?('What does '+q.answer.label+' mean?'):('Which morpheme means “'+q.answer.meaning+'”?'));h.tabIndex=-1;shell.append(h);
 const choices=node('div','mq-answers'),bottom=node('div','mq-bottom'),feedback=node('p','mq-note','');feedback.setAttribute('role','status');
 const next=button('mq-primary',ix===9?'See score':'Next question →',()=>{ix++;paint()});next.hidden=true;
 const buttons=q.choices.map((choice,i)=>{
  const b=button('mq-answer',null,()=>{
   if(locked)return;locked=true;const correct=choice.id===q.answer.id;if(correct)points++;
   buttons.forEach((n,j)=>{n.disabled=true;if(q.choices[j].id===q.answer.id)n.dataset.result='correct'});
   if(!correct)b.dataset.result='wrong';
   feedback.textContent=correct?'✓ Correct!':'The answer is '+q.answer[q.type]+'.';next.hidden=false;next.focus({preventScroll:true});
  });
  const letter=node('span','mq-letter','ABCD'[i]);letter.setAttribute('aria-hidden','true');b.append(letter,node('span',null,choice[q.type]));return b;
 });
 choices.append(...buttons);bottom.append(feedback,next);shell.append(choices,bottom);dialog.replaceChildren(shell);dialog.scrollTop=0;h.focus();
}
launch.addEventListener('click',()=>{window.speechSynthesis?.cancel();dialog.showModal();nextRound()});
dialog.addEventListener('close',()=>{round=[];ix=points=0;dialog.replaceChildren();launch.focus()});
dialog.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.ctrlKey){e.preventDefault();e.stopPropagation()}});
})();

(() => {
'use strict';
const unitTwo=location.pathname.includes('morpheme-builder-unit-2');
const words=(unitTwo?
'command demanding countermand manuscript commander supervisor supervise supervised invisible visibly improvise provided revision revising biology biography geography autograph autobiography correct incorrect correcting direction rectangle rectangular produce producing reduce reduction deduction conductor kilometre millimetre kilogram recede precede intercede describe described describing inscription prescription subscription descriptive transform reformed transformation information uniform proceed exceeding succeeding successor excessive':
'hope hopeful hopeless hoping hopefully kindness unkind unkindly undo undoing redo neighbour neighbouring neighbourhood tractor distract distracted retract subtract subtraction attractive attracting extract distraction injection projected projector objection reject ejection action reacting inactive transaction proactive portable transport transported reporter exporter disrupt disruption erupting eruption construction construct instruct instructions destructive indestructible destroy compress compressed pressure suppress expression expressive impressive'
).split(' ');
const originalBank=new Map([...WORDS.values()].map(row=>[row.word,row]));
const bank=words.filter(word=>originalBank.has(word));
const total=10,nav=document.querySelector('header nav');
if(!nav||bank.length<total)return;
const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t)n.textContent=t;return n};
const btn=(cls,t,f)=>{const n=el('button',cls,t);n.type='button';n.addEventListener('click',f);return n};
const d=el('dialog');d.id='mq-spelling';d.setAttribute('aria-label','Word Origins spelling quiz');document.body.append(d);
const launch=btn('mq-launch','🔊 Spelling Quiz',()=>{if(!d.open){d.showModal();start()}});
launch.setAttribute('aria-haspopup','dialog');nav.querySelector('.mq-launch')?.after(launch);if(!launch.parentNode)nav.prepend(launch);
launch.style.setProperty('background','#1c615a','important');
const priorStyle=[...document.querySelectorAll('style')].find(x=>x.textContent.includes('#mq-dialog .mq-answer'));
const cs=el('style');cs.textContent=(priorStyle?.textContent.replaceAll('#mq-dialog','#mq-spelling')||'')+`
#mq-spelling .sp-main{width:min(100%,620px);margin:0 auto;text-align:center}
#mq-spelling .sp-say{border:2px solid #b798ee;background:#38277a;color:white;border-radius:24px;padding:.75em 1.05em;font-weight:850;font-size:clamp(1.2rem,4.8vw,2rem);cursor:pointer;min-height:64px}
#mq-spelling .sp-hint{color:#e6dcf7;margin-block:.6em 1em}
#mq-spelling .sp-input{box-sizing:border-box;width:100%;margin-bottom:.6em;background:#0e1128;color:white;border:2px solid #ad99e2;border-radius:15px;padding:.45em;text-align:center;letter-spacing:.05em;font:800 clamp(1.4rem,6vw,2.65rem) Inter,system-ui,sans-serif}
#mq-spelling .sp-input:focus-visible{outline:3px solid #ffdf83;outline-offset:3px}
#mq-spelling .sp-response{min-height:2em;margin:.75em 0;color:#f3e8ff;font-weight:750}
#mq-spelling .sp-answer{color:#ffdf83;font-weight:900}
#mq-spelling .sp-row{display:flex;justify-content:center;flex-wrap:wrap;gap:.6em}
`;document.head.append(cs);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let last=[],round=[],i=0,score=0,utterance=null;
const stop=()=>{if(window.speechSynthesis)window.speechSynthesis.cancel();utterance=null};
const speak=(word,status)=>{
 const engine=window.speechSynthesis;
 if(!engine||typeof SpeechSynthesisUtterance==='undefined'){status.textContent='This browser can’t play the word. Try another browser or device.';return}
 stop();status.textContent='';
 const u=new SpeechSynthesisUtterance(word);utterance=u;u.lang='en-AU';u.rate=.84;
 const v=engine.getVoices().filter(v=>v.localService);
 const au=v.find(v=>v.lang.toLowerCase()==='en-au');if(au)u.voice=au;
 u.onerror=e=>{if(d.open&&utterance===u&&e.error!=='canceled'&&e.error!=='interrupted')status.textContent='Audio couldn’t play. Tap Listen again or try another browser.'};
 engine.speak(u);
};
function start(){stop();round=shuffle([...shuffle(bank.filter(w=>!last.includes(w))),...shuffle(bank.filter(w=>last.includes(w)))].slice(0,total));last=round.slice();i=score=0;paint()}
function paint(){
 const shell=el('div','mq-shell'),top=el('div','mq-top');
 top.append(el('span','mq-brand','🔊 Word Origins Spelling · Unit '+(unitTwo?'2':'1')),btn('mq-close','✕ Close',()=>d.close()));shell.append(top);
 if(i>=total){const s=el('section','mq-score'),h=el('h2',null,'Round complete');h.tabIndex=-1;s.append(h,el('strong',null,score+' / '+total),btn('mq-primary','Play again',start));shell.append(s);d.replaceChildren(shell);h.focus();return}
 const word=round[i],meter=el('div','mq-meter');meter.setAttribute('aria-hidden','true');
 for(let k=0;k<total;k++){const mark=el('span');if(k<=i)mark.dataset.state=k===i?'now':'done';meter.append(mark)}
 const area=el('section','sp-main'),h=el('h2',null,'Spell what you hear');h.tabIndex=-1;
 const audio=el('p','sp-hint','You can listen as many times as you like.');const err=el('p');err.setAttribute('role','status');
 const listen=btn('sp-say','🔊 Listen to word',()=>speak(word,err));
 const form=el('form'),input=el('input','sp-input');input.type='text';input.name='spelling-response';input.placeholder='Type the word';input.setAttribute('aria-label','Your spelling');input.setAttribute('autocomplete','off');input.setAttribute('autocorrect','off');input.setAttribute('autocapitalize','none');input.setAttribute('spellcheck','false');input.maxLength=45;
 const response=el('div','sp-response');response.setAttribute('role','status');
 const row=el('div','sp-row'),check=el('button','mq-primary','Check spelling');check.type='submit';
 const next=btn('mq-primary',i===total-1?'See score':'Next word →',()=>{stop();i++;paint()});next.hidden=true;
 let answered=false;form.addEventListener('submit',e=>{e.preventDefault();if(answered)return;const guess=input.value.trim().toLowerCase();if(!guess){response.textContent='Type your best guess first.';input.focus();return}answered=true;response.textContent='';input.readOnly=true;check.hidden=true;next.hidden=false;
 if(guess===word){score++;response.textContent='✓ Correct!'}else{response.append(el('span',null,'The spelling is '),el('strong','sp-answer',word),el('span',null,'.'))}next.focus();
 });
 row.append(check,next);form.append(input,row,response);area.append(el('p','mq-phase','Word '+(i+1)+' of '+total),h,listen,audio,err,form);shell.append(meter,area);d.replaceChildren(shell);d.scrollTop=0;h.focus();
}
d.addEventListener('close',()=>{stop();round=[];d.replaceChildren();launch.focus()});
})();
