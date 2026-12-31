/* Clicks through the real pages like a person would. Nothing leaves this
   computer: every send is caught. Needs jsdom. Run: node tests/clicks.test.js [folder for snapshots] */
const { JSDOM, VirtualConsole }=require('jsdom'),fs=require('fs'),path=require('path'); const R=path.join(__dirname,'..'),OUT=process.argv[2];
let bad=0,n=0; const ok=(c,m)=>{ n++; if(!c){ bad++; console.log('FAIL',m); } };
const base=JSON.parse(fs.readFileSync(path.join(R,'dogs.json')));
async function open(page,{hash='',query='',api='',dogs,list,apiDown}={}){
  const calls=[],errs=[]; const vc=new VirtualConsole(); vc.on('jsdomError',e=>{ if(!/Not implemented/.test(e.message)) errs.push(e.message); });
  let html=fs.readFileSync(path.join(R,page),'utf8').replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>{ let s=fs.readFileSync(path.join(R,f=f.split('?')[0]),'utf8'); if(f==='shared.js') s=s.replace(/const WAITLIST_API = '[^']*'/,"const WAITLIST_API = '"+api+"'"); return '<script>'+s+'</script>'; });
  const dom=new JSDOM(html,{ url:'https://example.test/'+page+query+hash, runScripts:'dangerously', pretendToBeVisual:true, virtualConsole:vc, beforeParse(w){ w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=()=>{};
    w.fetch=(u,o)=>{ const b=o&&o.body?JSON.parse(o.body):null; calls.push({u:String(u),b}); const J=x=>Promise.resolve({ ok:true, json:()=>Promise.resolve(x) });
      if(b&&b.action==='list') return J({ ok:true, rescues:base.rescues, dogs:dogs||base.dogs }); if(String(u)===api&&api){ if(apiDown) return Promise.reject(new Error('down')); return J(list?list(b):{ ok:true, emails:false }); } return J({ ok:true }); }; } });
  const w=dom.window, d=w.document, tick=()=>new Promise(r=>setTimeout(r,5)); await tick(); await tick();
  const P={ w,d,calls,errs,tick, text:()=>d.getElementById('app')?d.getElementById('app').textContent:[...d.body.children].filter(x=>x.tagName!=='SCRIPT').map(x=>x.textContent).join(' '),
    click(t){ const b=[...d.querySelectorAll('button,a')].find(x=>x.textContent.includes(t)); if(!b) throw new Error('no button: '+t+' in '+P.text().slice(0,200)); b.addEventListener('click',e=>{ if(b.href) e.preventDefault(); }); b.click(); return b; },
    async run(first,answers){ P.click(first); for(const a of answers) P.click(a); await tick(); },
    snap(name){ if(!OUT) return; const c=d.documentElement.cloneNode(true); c.querySelectorAll('script').forEach(s=>s.remove()); fs.writeFileSync(path.join(OUT,name+'.html'),'<!DOCTYPE html>'+c.outerHTML); } }; return P; }
const q=o=>Object.values(Object.assign({ kids:'Adults only',dogs:'No dogs',cats:'No cats',small:'None',exp:'Comfortable and experienced',energy:'A steady mix',home:'Almost always',house:'House with a yard',out:'Daily walks',bond:'buddy for adventures',touch:'In the room',no:'We\'ll find our own thing',night:'One quick pat',hard:'I expect that',past:'I still carry one',commit:'exactly what I am signing',why:'overlooked ones',time:'Getting ready' },o));
const snug={ energy:'Quiet and low-key',house:'Apartment or rental',out:'Shorter walks',bond:'calm companion',touch:'All over me',no:'really hurt',night:'already down there' }, trail={ energy:'Active, outdoors',house:'Land or farm',out:'Trails, land' };
const noApp=p=>![...p.d.querySelectorAll('a')].some(a=>/foster-to-adopt|adoption-application/.test(a.href)) && !/application/i.test(p.text());
const every=(p,m)=>{ const b=p.d.getElementById('before'); ok(b&&/docs\.google\.com/.test(b.querySelector('#cheat-btn').href)&&b.querySelector('a[href^="help.html"]')&&b.querySelector('a[href="list.html"]')&&/adopted from us/.test(b.textContent),m+': cheat sheet, help, and the way back'); };
const API='https://list.test/exec', ADOPT="I'm hoping to adopt", FOSTER='I want to foster';
(async()=>{
  let p=await open('match.html'); p.snap('0-start'); await p.run(ADOPT,q(trail)); p.snap('1-match'); let t=p.text();
  ok(/you and Piper should meet/.test(t),'1 match'); ok(/perfect couch companion/.test(t),'1 couch note'); ok(!/not a couch/i.test(p.d.documentElement.outerHTML),'1 old line gone'); ok(!p.d.getElementById('wait'),'1 no waiting list'); every(p,'1'); ok(/still learning how Piper likes to be loved/.test(t),'1 no guessing about touch');
  let b=p.click('I want to meet Piper'); ok(/\/foster-to-adopt$/.test(b.href),'1 goes to the adoption application '+b.href); ok(p.calls.some(c=>c.b&&/WENT TO FOSTER-TO-ADOPT.*Interested in: Piper/.test(c.b.resultLabel||'')),'1 Piper recorded'); ok(!p.errs.length,p.errs[0]);
  p=await open('match.html'); await p.run(ADOPT,q(snug)); p.snap('2-snuggler'); t=p.text(); ok(/you and Piper should meet/.test(t)&&/loves to cuddle/.test(t)&&/came up Purple|came up Yellow/.test(t),'2 a snuggler reaches Piper');
  for(const [k,o] of Object.entries({ dog:{dogs:'Yes, one or more dogs'}, cat:{cats:'Yes, one or more cats'}, small:{small:'Yes'}, little:{kids:'youngest is under 6'}, six:{kids:'youngest is 6 to 11'}, first:{exp:'First-time'} })) for(const base of [snug,trail]){
    p=await open('match.html',{api:API}); await p.run(ADOPT,q(Object.assign({},base,o))); ok(noApp(p),'3 '+k+': no application anywhere'); every(p,'3 '+k); ok(p.d.getElementById('wait')&&p.d.getElementById('sheet'),'3 '+k+': list and sheet'); ok(!/undefined|null|\[object/.test(p.text()),'3 '+k+' clean text');
    if(k==='dog'&&base===snug){ p.snap('3-has-a-dog'); ok(/Piper can't live with other dogs, and you've got a dog/.test(p.text()),'3 says why'); ok(p.text().indexOf('Tell me when')<p.text().indexOf("Can't wait"),'3 list first'); } }
  // joining
  const sent0=p.calls.length; p.d.getElementById('w-email').value='nope'; p.click('Put me on the list'); ok(p.calls.length===sent0,'4 bad email goes nowhere'); p.d.getElementById('w-email').value='pat@example.com'; p.click('Put me on the list'); await p.tick(); await p.tick();
  let j=p.calls.find(c=>c.b&&c.b.action==='join'); ok(j&&j.u===API&&j.b.share===false&&j.b.exp==='new','4 joined'); ok(Object.keys(j.b).sort().join()==='action,cats,dogs,email,exp,kids,name,second,share,small,species,top,trap','4 only what we said we keep: '+Object.keys(j.b)); ok(/You're on the list/.test(p.text()),'4 says so'); ok(!p.calls.some(c=>/quizLead/.test(c.u)&&c.b.email),'4 email only in one place'); p.snap('4-joined');
  p=await open('match.html',{api:API,apiDown:true}); await p.run(ADOPT,q({dogs:'Yes, one or more dogs'})); p.d.getElementById('w-email').value='pat@example.com'; p.click('Put me on the list'); await p.tick(); await p.tick(); ok(p.calls.some(c=>/quizLead/.test(c.u)&&c.b.email==='pat@example.com'&&c.b.tags.includes('waiting-list')),'4 list down: still saved'); ok(/You're on the list/.test(p.text()),'4 list down: ok');
  // can't wait
  p=await open('match.html'); await p.run(ADOPT,q(Object.assign({},snug,{dogs:'Yes, one or more dogs',kids:'youngest is under 6',time:'Ready now'}))); p.snap('5-ready-now'); t=p.text(); ok(noApp(p),'5 no application'); ok(t.indexOf('Take this with you')<t.indexOf('Tell me when'),'5 sheet first'); const link=p.d.getElementById('sheet-btn').getAttribute('href'); ok(/^print\.html#/.test(link)&&!/@/.test(link),'5 sheet link');
  let s=await open('print.html',{hash:link.replace('print.html','')}); s.snap('6-sheet'); t=s.text(); ok(/little kids/.test(t)&&/another dog/.test(t),'6 their house is on it'); ok(!/undefined|null/.test(t),'6 clean'); ok(!s.errs.length,s.errs[0]); ok(s.calls.length===0,'6 sends nothing');
  s=await open('print.html'); ok(/Take the Fit Check/.test(s.text()),'6 no color: sent to the quiz');
  // fostering
  for(const o of [trail,{dogs:'Yes, one or more dogs'}]){ p=await open('match.html'); await p.run(FOSTER,q(o)); if(o===trail) p.snap('7-foster'); ok(!p.d.getElementById('wait')&&![...p.d.querySelectorAll('a')].some(a=>/foster-to-adopt/.test(a.href)),'7 never the adoption one'); every(p,'7'); b=p.click('Start my foster application'); ok(/\/foster$/.test(b.href),'7 foster form '+b.href); ok(/Piper/.test(p.d.getElementById('foster').textContent)===(o===trail),'7 only names Piper when safe'); }
  // coming back from an alert
  const me={ ok:true,name:'Pat',species:'dog',kids:'none',dogs:'no',cats:'no',small:'no',exp:'exp',top:'lap-anchor',second:'porch-sitter' }, H='#me='+'a1'.repeat(32);
  p=await open('match.html',{api:API,hash:H,list:()=>me}); p.snap('8-still-your-house'); ok(/Is this still your house/.test(p.text())&&noApp(p),'8 asks first'); p.click('Yep, still us'); ok(/you and Piper should meet/.test(p.text()),'8 then Piper');
  p=await open('match.html',{api:API,hash:H,list:()=>Object.assign({},me,{dogs:'yes'})}); p.click('Yep, still us'); ok(noApp(p)&&/still on the list/.test(p.text()),'8 has a dog now: no application'); every(p,'8');
  p=await open('match.html',{api:API,hash:H,list:()=>me}); p.click('Something changed'); ok(/Who lives in your home/.test(p.text()),'8 changed: quiz again');
  p=await open('match.html',{api:API,hash:H,list:()=>({ok:false})}); ok(/What brings you here/.test(p.text()),'8 bad code: starts over');
  // needs sleep: one more question, and it lands on the sheet
  p=await open('match.html'); { const l=q({dogs:'Yes, one or more dogs',night:'I need my sleep'}); l.splice(13,0,'Not sure yet'); await p.run(ADOPT,l); } ok(/isn't here yet/.test(p.text())&&/n=no/.test(p.d.getElementById('sheet-btn').getAttribute('href')),'8b sleep question');
  // wants snuggles but isn't a cuddler color
  p=await open('match.html'); await p.run(ADOPT,q({kids:'youngest is 12 or older',home:'Part of the day',touch:'All over me'})); ok(/you and Piper should meet/.test(p.text()),'8c snuggler of any color');
  // cats, several dogs, bad words from a sheet
  p=await open('match.html',{dogs:base.dogs.concat([{id:'moe',rescue:'legacy-paws',name:'Moe',emoji:'🐱',status:'available',archetype:'',not_with:[],story:'<img src=x onerror=1>'}])}); p.click(ADOPT); p.click('A cat'); for(const a of q({}).filter((_,i)=>![5,8,10,11,12].includes(i))) p.click(a); ok(/you and Moe should meet/.test(p.text())&&!p.d.querySelector('img[src=x]'),'9 cats work, text stays text');
  p=await open('match.html',{dogs:base.dogs.concat([{id:'dot',rescue:'legacy-paws',name:'Dot',status:'available',archetype:'trail-buddy',not_with:[],story:'x'}])}); await p.run(ADOPT,q(trail)); ok(/meet these guys/.test(p.text())&&p.d.querySelectorAll('[data-apply]').length===2,'9 two dogs, two buttons');
  // came home page
  p=await open('list.html',{api:API}); p.snap('9-came-home'); p.d.getElementById('h-email').value='pat@example.com'; p.d.getElementById('h-dog').value='Biscuit'; p.click('Stay beside us'); await p.tick(); await p.tick(); ok(/We're with you/.test(p.text())&&p.calls[0].b.action==='home','10 came home');
  p=await open('list.html',{api:API,hash:H}); p.snap('10-my-page'); p.click('Take me off'); p.click('Yes, take me off'); await p.tick(); await p.tick(); ok(/off the list/.test(p.text())&&p.calls[0].b.action==='leave','10 leaves');
  console.log(n+' checks, '+bad+' problems.'); process.exit(bad?1:0);
})().catch(e=>{ console.log('CRASH',e.message); process.exit(1); });
