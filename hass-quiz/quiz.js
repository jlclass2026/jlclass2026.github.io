'use strict';
const $=id=>document.getElementById(id);
const shuffled=(items,rnd=Math.random)=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const varied=(bank,n,rnd=Math.random)=>{
 const groups=Object.values(bank.reduce((m,q)=>{(m[q.topic]??=[]).push(q);return m},{})).map(g=>shuffled(g,rnd));
 const out=[];while(out.length<n&&groups.some(g=>g.length)){for(const g of shuffled(groups,rnd)){if(g.length)out.push(g.pop());if(out.length===n)break;}}return out;
};
if(typeof module!=='undefined')module.exports={shuffled,varied};
if(typeof document!=='undefined'){
let bank=[],round=[],pos=0,first=0,streak=0,best=0,tries=0,correct=false,active=false;
function show(id){for(const x of ['setup','play','finish'])$(x).hidden=x!==id;$('menu').hidden=id==='setup';active=id==='play'}
function render(){
 const q=round[pos];tries=0;correct=false;$('badge').textContent=q.topic;$('question').textContent=q.question;$('count').textContent=`${pos+1} / ${round.length}`;$('bar').style.width=`${100*pos/round.length}%`;$('streak').textContent=streak?`⚡ ${streak} in a row`:'';$('mark').textContent='Pick an answer.';$('feedback').className='feedback';$('next').hidden=true;
 const order=shuffled(q.choices.map((t,i)=>({t,i})));$('choices').replaceChildren(...order.map(({t,i},j)=>{const b=document.createElement('button');b.className='choice';const k=document.createElement('span');k.className='key';k.textContent='ABCD'[j];k.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=t;b.append(k,label);b.onclick=()=>pick(i,b);return b}));$('question').focus();
}
function spray(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const el=$('burst');el.replaceChildren();for(let i=0;i<24;i++){const p=document.createElement('i'),angle=i*Math.PI/12,dist=150+Math.random()*240;p.style.setProperty('--dx',Math.cos(angle)*dist+'px');p.style.setProperty('--dy',Math.sin(angle)*dist+'px');p.style.setProperty('--conf',['#5ff3e2','#ff79c0','#ffd074','#a5a0ff'][i%4]);el.append(p)}setTimeout(()=>el.replaceChildren(),900)}
function pick(i,b){
 if(correct||b.disabled)return;const q=round[pos];
 if(i!==q.answer){tries++;streak=0;$('streak').textContent='';b.disabled=true;b.classList.add('miss');$('feedback').className='feedback try';$('mark').textContent='Not quite. Try another answer!';$('choices').querySelector('button:not(:disabled)')?.focus();return}
 correct=true;if(!tries){first++;streak++;best=Math.max(streak,best)}$('streak').textContent=streak?`⚡ ${streak} in a row`:'';
 b.classList.add('hit');for(const a of $('choices').children)a.disabled=true;$('feedback').className='feedback good';$('mark').textContent=(tries?'You got it! ':'Correct! ')+q.explanation;$('next').textContent=pos+1>=round.length?'See round results →':'Next question →';$('next').hidden=false;$('bar').style.width=`${100*(pos+1)/round.length}%`;$('next').focus();spray()
}
function topicBank(){return $('topic').value==='All'?bank:bank.filter(q=>q.topic===$('topic').value)}
function updateOptions(){const n=topicBank().length;for(const opt of $('length').options){const count=+opt.value;opt.disabled=count!==100&&count>n}if($('length').selectedOptions[0]?.disabled)$('length').value='100';$('loading').textContent=`${n} questions available · use keys 1–4 or tap an answer`}
$('topic').onchange=updateOptions;
$('start').onclick=()=>{const pool=topicBank();round=varied(pool,Math.min(pool.length,+$('length').value));if(!round.length)return;pos=first=streak=best=0;show('play');render()};
$('next').onclick=()=>{if(!correct)return;pos++;if(pos<round.length){render();return}$('total').textContent=`${round.length}/${round.length}`;$('clean').textContent=`${first}/${round.length}`;$('best').textContent=best;show('finish');$('endtitle').focus()};
$('again').onclick=$('menu').onclick=()=>{show('setup');$('start').focus()};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};if(!document.documentElement.requestFullscreen)$('full').hidden=true;document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
addEventListener('keydown',e=>{if(!active||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(!correct&&/^[1-4]$/.test(e.key)){e.preventDefault();$('choices').children[+e.key-1]?.click()}});
fetch('questions.json?v=1').then(r=>{if(!r.ok)throw Error('Could not load questions');return r.json()}).then(q=>{bank=q;$('start').disabled=false;updateOptions()}).catch(()=>{$('loading').textContent='The question bank didn’t load. Refresh this page to try again.'});
}
