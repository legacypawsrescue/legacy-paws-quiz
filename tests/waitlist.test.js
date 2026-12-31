/* The waiting list script against a pretend Google. Sends nothing. Run: node tests/waitlist.test.js */
const vm=require('vm'),fs=require('fs'),path=require('path'),crypto=require('crypto');
function world(){
  const props={}, sheets={}, mail=[], trig=[]; let now=Date.parse('2027-01-05T15:00:00Z'), quota=1500, dogs=[], down=false;
  const cell=v=>String(v);
  function sheet(name){ const d=[]; const S={ _d:d, getName:()=>name, getMaxRows:()=>1000, getLastRow:()=>d.length, setFrozenRows(){}, setColumnWidth(){}, deleteRow(n){ d.splice(n-1,1); },
    getDataRange:()=>({ getDisplayValues:()=>{ const w=Math.max(...d.map(r=>r.length)); return d.map(r=>Array.from({length:w},(_,i)=>cell(r[i]==null?'':r[i]))); } }),
    getRange(a,b,c,e){ if(typeof a==='string'){ const m=/^([A-Z])(\d+)/.exec(a); b=m[1].charCodeAt(0)-64; a=+m[2]; }
      const R={ setValues(v){ v.forEach((r,i)=>r.forEach((x,j)=>{ (d[a-1+i]=d[a-1+i]||[])[b-1+j]=x; })); return R; }, setValue(x){ (d[a-1]=d[a-1]||[])[b-1]=x; return R; }, getValue:()=>(d[a-1]||[])[b-1] };
      ['setNumberFormat','setFontWeight','setBackground','setFontColor','setWrap','setVerticalAlignment','setFontSize','setDataValidation'].forEach(k=>R[k]=()=>R); return R; } }; return S; }
  const ss={ getId:()=>'S', getUrl:()=>'sheet', setSpreadsheetTimeZone(){}, getSheetByName:n=>sheets[n]||null, insertSheet:n=>sheets[n]=sheet(n), deleteSheet(s){ delete sheets[s.getName()]; } }; sheets.Sheet1=sheet('Sheet1');
  const D=class extends Date{ constructor(...a){ a.length?super(...a):super(now); } static now(){ return now; } };
  const dv={ requireValueInList:()=>dv, setAllowInvalid:()=>dv, build:()=>0 }, tb={ timeBased:()=>tb, everyDays:()=>tb, atHour:()=>tb, inTimezone:()=>tb, create:()=>trig.push({ getHandlerFunction:()=>'everyMorning' }) };
  const g={ console, Date:D, JSON, Logger:{log(){}}, PropertiesService:{ getScriptProperties:()=>({ getProperty:k=>k in props?props[k]:null, setProperty:(k,v)=>{ props[k]=v; } }) },
    SpreadsheetApp:{ create:()=>ss, openById:()=>ss, newDataValidation:()=>dv }, ScriptApp:{ getProjectTriggers:()=>trig, newTrigger:()=>tb },
    LockService:{ getScriptLock:()=>({ waitLock(){}, releaseLock(){} }) }, Session:{ getEffectiveUser:()=>({ getEmail:()=>'owner@example.org' }) },
    ContentService:{ MimeType:{JSON:1}, createTextOutput:t=>{ const o={ getContent:()=>t, setMimeType:()=>o, toString:()=>t }; return o; } }, MailApp:{ getRemainingDailyQuota:()=>quota, sendEmail:m=>{ quota--; mail.push(m); } },
    UrlFetchApp:{ fetch:()=>{ if(down) throw new Error('down'); return { getContentText:()=>JSON.stringify({ ok:true, rescues:{ 'legacy-paws':{approved:true}, nope:{approved:false} }, dogs }) }; } },
    Utilities:{ getUuid:()=>crypto.randomUUID(), formatDate:(d,z,f)=>f==='yyyy-MM-dd'?new Date(d.getTime()-5*36e5).toISOString().slice(0,10):'today' } };
  vm.createContext(g); vm.runInContext(fs.readFileSync(path.join(__dirname,'../waitlist/Code.gs'),'utf8'),g); g.setUp(); g.setUp();
  return { g, sheets, mail, trig, post:b=>JSON.parse(g.doPost({ postData:{ contents:typeof b==='string'?b:JSON.stringify(b) } })), on:v=>sheets['Start here'].getRange('B1').setValue(v?'ON':'OFF'), dogs:d=>dogs=d, days:n=>now+=n*864e5, down:v=>down=v, quota:v=>quota=v,
    rows:n=>sheets[n]._d.slice(1).map(r=>Object.fromEntries(sheets[n]._d[0].map((h,i)=>[h,r[i]]))) };
}
let bad=0,n=0; const ok=(c,m)=>{ n++; if(!c){ bad++; console.log('FAIL',m); } };
const J=o=>Object.assign({ action:'join', email:'a@example.com', name:'Ann', share:false, species:'dog', top:'lap-anchor', second:'porch-sitter', kids:'none', dogs:'no', cats:'no', small:'no', exp:'exp' },o);
const piper={ id:'piper', rescue:'legacy-paws', name:'Piper', emoji:'', status:'available', archetype:'trail-buddy', not_with:['young_kids','dogs','cats','small_animals'], experienced_only:true, story:'Piper story.' };
const dot={ id:'dot', rescue:'legacy-paws', name:'Dot', emoji:'', status:'available', archetype:'porch-sitter', not_with:['cats'], story:'Dot story.' };
{ const w=world(); ok(w.trig.length===1,'one morning run'); ok(w.rows('Waiting list').length===0&&w.rows('Came home').length===0&&w.mail.length===0,'the self-check cleans up'); ok(/^All good\. Here today: nobody/.test(w.sheets['Start here'].getRange('B8').getValue()),'self-check: '+w.sheets['Start here'].getRange('B8').getValue()); ok(!w.sheets.Sheet1,'blank tab gone'); ok(w.sheets['Start here'].getRange('B1').getValue()==='OFF','starts OFF');
  w.dogs([piper,dot]); let r=w.post(J()); ok(r.ok&&r.emails===false,'join, off'); ok(!JSON.stringify(r).match(/[a-z0-9]{20}/),'code never sent back');
  w.post(J({ email:'dog@example.com', dogs:'yes' })); w.post(J({ email:'cat@example.com', cats:'yes' })); w.post(J({ email:'red@example.com', top:'family-glue', second:'backyard-romper' }));
  w.post({ action:'home', email:'h@example.com', name:'Hal', dog:'Moose', day:'2027-01-05' }); w.g.everyMorning(); w.days(3); w.g.everyMorning();
  ok(w.mail.length===0,'OFF sends nothing at all'); const L=w.rows('Waiting list'); ok(L[0]['Would tell them about']==='Piper, Dot','shows who would hear: '+L[0]['Would tell them about']);
  ok(L[1]['Would tell them about']==='Dot','has a dog: not Piper'); ok(L[2]['Would tell them about']==='','has a cat: nobody'); ok(L[3]['Would tell them about']==='','wrong color: nobody');
  w.g.sendMeTheTestEmails(); ok(w.mail.length===6&&w.mail.every(m=>m.to==='owner@example.org'&&/^\[TEST\]/.test(m.subject)),'tests go only to the owner'); ok(w.mail.every(m=>!/\{\{|\]\]|undefined|null/.test(m.body+m.subject+m.htmlBody)),'nothing left unfilled');
  fs.writeFileSync('/tmp/emails.json',JSON.stringify(w.mail)); w.mail.length=0;
  w.on(1); w.g.everyMorning(); ok(w.mail.length===3,'ON: a match for two people and one day-3 check-in, got '+w.mail.length); ok(w.mail[0].subject==='Piper and Dot just came in, and we thought of you','subject '+w.mail[0].subject); ok(/couch companion/.test(w.mail[0].body),'Piper note in email');
  w.g.everyMorning(); ok(w.mail.length===3,'never twice'); w.dogs([Object.assign({},dot,{ id:'new', name:'New' })]); w.days(1); w.g.everyMorning(); ok(w.mail.length===5,'next dog goes out'); }
{ const got={}; for(const k of ['none','big','older','young']){ const w=world(); w.on(1); w.dogs([piper]); w.post(J({ kids:k })); w.g.everyMorning(); got[k]=w.mail.filter(m=>/Piper/.test(m.subject)).length; } ok(JSON.stringify(got)==='{"none":1,"big":1,"older":0,"young":0}','piper emails by kids age '+JSON.stringify(got)); }
{ const w=world(); w.on(1); w.dogs([]); let r=w.post(J({ name:'=HYPERLINK("http://x")<b>', share:true })); ok(r.emails===true&&w.mail.length===1,'welcome goes once'); w.post(J({ kids:'older' })); ok(w.mail.length===1,'no second welcome'); let L=w.rows('Waiting list'); ok(L.length===1&&L[0].Kids==='older','same email = same row, new answers');
  ok(!/[=<>]/.test(L[0]['First name']),'name is just a name: '+L[0]['First name']); const code=L[0].Code; const me=w.post({ action:'me', me:code }); ok(me.ok&&me.top==='lap-anchor'&&!('email' in me),'me works, no email in it'); ok(!w.post({ action:'me', me:'x'.repeat(30) }).ok,'wrong code');
  ok(w.mail[0].body.includes('list.html#me='+code),'code goes to their inbox');
  r=w.post({ action:'home', me:code, dog:'Biscuit', day:'2027-01-04' }); ok(r.ok&&w.mail.length===2&&/You found your dog/.test(w.mail[1].subject),'came home'); ok(w.rows('Waiting list')[0].Status==='found a dog','off the alerts'); w.dogs([dot]); w.g.everyMorning(); ok(w.mail.length===2,'no alerts after they found one');
  for(let i=0;i<95;i++){ w.days(1); w.g.everyMorning(); } ok(w.mail.length===5,'three check-ins, got '+(w.mail.length-2)); ok(w.mail[4].subject==='Three months with Biscuit','month 3 '+w.mail[4].subject);
  w.post({ action:'leave', me:code }); ok(w.rows('Waiting list').length===0,'leave deletes'); w.post({ action:'leave', me:w.rows('Came home')[0].Code }); ok(w.rows('Came home').length===0,'leave deletes check-ins'); }
{ const w=world(); w.on(1); w.dogs([dot,Object.assign({},dot,{id:'z',rescue:'nope'}),Object.assign({},dot,{id:'y',status:'adopted'})]);
  for(const e of ['x','a@b','a@b.com,c@d.com','a b@c.com','=a@b.com','']) ok(!w.post(J({ email:e })).ok,'bad email '+e);
  ok(!w.post(J({ kids:'evil' })).ok,'bad answer'); ok(!w.post(J({ top:'constructor' })).ok||w.rows('Waiting list').length===0,'bad color'); ok(!w.post('nope').ok&&!w.post('null').ok&&!w.post({ action:'zap' }).ok,'junk');
  ok(w.post(J({ trap:'x' })).ok&&w.rows('Waiting list').length===0,'bots go nowhere'); ok(!w.post({ action:'home', email:'q@example.com', day:'2031-01-01' }).ok,'far off day');
  w.post(J()); w.down(true); w.g.everyMorning(); ok(w.mail.length===1&&/couldn't reach/.test(w.sheets['Start here'].getRange('B6').getValue()),'dogs down: says so'); w.down(false); w.quota(25); w.g.everyMorning(); ok(w.mail.length===1,'keeps Google limit'); ok(w.rows('Waiting list')[0]['Would tell them about']==='Dot','still waiting'); w.quota(500); w.g.everyMorning(); ok(w.mail.length===2&&!w.rows('Waiting list')[0]['Would tell them about'],'goes the next day'); ok(w.rows('Waiting list')[0]['Told them about']==='dot','only approved, available dogs');
  for(let i=0;i<210;i++) w.post(J({ email:'p'+i+'@example.com' })); ok(w.rows('Waiting list').length<=200,'daily cap '+w.rows('Waiting list').length);
  w.post({ action:'home', email:'late@example.com', day:'2026-06-01' }); const m=w.mail.length; w.g.everyMorning(); ok(!w.mail.slice(m).some(x=>x.to==='late@example.com'),'old date: no late check-ins'); }
console.log(n+' checks, '+bad+' problems.'); process.exit(bad?1:0);
