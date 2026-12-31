/* Every possible set of answers, through the rules. Run: node tests/roads.test.js */
const vm=require('vm'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const ctx={console,URLSearchParams}; vm.createContext(ctx);
vm.runInContext(['archetypes.js','roads.js'].map(f=>fs.readFileSync(path.join(R,f),'utf8')).join('\n').replace(/if\(typeof module[\s\S]*$/,'')+'\n'+fs.readFileSync(path.join(R,'waitlist/Code.gs'),'utf8')
 +'\nthis.X={lpDecide,lpIsSafe,lpColors,ARCHETYPE_KEYS,COLORS,fits_,RAINBOW,ARCHETYPES,LP_DOG_NOTES,ALSO,lpLoveNote,lpBlockers,lpSheetLink,lpReadSheetLink}',ctx);
const X=ctx.X, kind=d=>d.kind||'dog', V={kids:['none','big','older','young'],pets_dogs:['no','yes'],pets_cats:['no','yes'],pets_small:['no','yes'],exp:['new','exp','expert'],energy:['low','med','high'],
 home_hours:['mostly','partial','away'],housing:['house_yard','house_nofence','apartment','land'],outside:['lots','walks','quiet'],bond:['shadow','adventure','calm','soft'],hard_days:['ready','guidance','settled']};
let bad=0,n=0; const ok=(c,m)=>{ if(!c){ if(bad++<10) console.log('FAIL',m); } };
const piper=JSON.parse(fs.readFileSync(path.join(R,'dogs.json'))).dogs[0];
const other=[{id:'a',name:'A',archetype:'family-glue',not_with:[]},{id:'b',name:'B',archetype:'lap-anchor',not_with:['cats'],experienced_only:true},{id:'c',name:'C',archetype:'',not_with:[]}];
// the two lists and the colors must agree
for(const k of X.ARCHETYPE_KEYS){ ok(X.COLORS[k][0]===X.RAINBOW[k].color,'color '+k); ok(X.COLORS[k][1]===X.ARCHETYPES[k].name,'name '+k); }
ok(JSON.stringify(Object.keys(X.LP_DOG_NOTES).map(k=>[k,X.LP_DOG_NOTES[k].also,X.LP_DOG_NOTES[k].note]))===JSON.stringify(Object.keys(X.ALSO).map(k=>[k,X.ALSO[k].fits,X.ALSO[k].note])),'dog notes agree');
const count={foster:0,apply:0,list:0,sheet:0}; const keys=Object.keys(V);
const pOK=a=>a.pets_dogs==='no'&&a.pets_cats==='no'&&a.pets_small==='no'&&(a.kids==='none'||a.kids==='big')&&a.exp!=='new';
let snug=0,snugHit=0,snugOld=0, safeAll=0, safeHit=0;
(function walk(i,a){
  if(i<keys.length){ for(const v of V[keys[i]]){ a[keys[i]]=v; walk(i+1,a); } return; }
  const colors=X.lpColors(a), row={'Kids':a.kids,'Dogs':a.pets_dogs,'Cats':a.pets_cats,'Small animals':a.pets_small,'Experience':a.exp,'Color':X.COLORS[colors[0]][0],'Second color':X.COLORS[colors[1]][0],'Looking for':'dog'};
  for(const t of ['now','soon','looking']){
    n++; const r=X.lpDecide(Object.assign({intent:'adopt',timing:t},a),[piper],kind);
    count[r.road]++;
    ok(r.road!=='apply'||pOK(a),'Piper went to an unsafe house '+JSON.stringify(a));
    ok(r.road!=='foster','adopter sent to foster');
    ok(r.road==='apply'||r.road===(t==='now'?'sheet':'list'),'no-match road');
    ok((r.road==='apply')===X.fits_(piper,row),'waiting list disagrees '+JSON.stringify(a));
    n++; const f=X.lpDecide(Object.assign({intent:'foster',timing:t},a),[piper],kind); count[f.road]++;
    ok(f.road==='foster','foster road'); ok(!f.safe.length||pOK(a),'foster unsafe');
  }
  for(const d of other){ const r=X.lpDecide(Object.assign({intent:'adopt'},a),[d],kind); ok((r.road==='apply')===X.fits_(d,row),'parity '+d.id); if(d.id==='c') ok(r.road==='list','no color yet = nobody'); }
  if(pOK(a)){ const hit=X.fits_(piper,row); safeAll++; if(hit) safeHit++;
    if(colors.includes('lap-anchor')||colors.includes('shadow')){ snug++; if(hit) snugHit++; if(colors.includes('trail-buddy')) snugOld++; } }
})(0,{});
// odd data
const calm={intent:'adopt',kids:'none',pets_dogs:'no',pets_cats:'no',pets_small:'no',exp:'exp',top:'trail-buddy',second:'shadow'};
ok(X.lpDecide(calm,[Object.assign({},piper,{not_with:['Small Animals','DOGS']})],kind).road==='apply','spelling');
ok(X.lpDecide(calm,[Object.assign({},piper,{not_with:['men']})],kind).road==='list','unknown word counts as no');
ok(X.lpDecide(Object.assign({},calm,{pets_dogs:undefined}),[piper],kind).road==='list','missing answer counts as no');
ok(X.lpDecide(calm,[{id:'k',kind:'cat',not_with:[]}],kind).road==='apply','cats go on safety');
const back=X.lpReadSheetLink(X.lpSheetLink(['shadow','lap-anchor'],calm).split('print.html')[1]); ok(back.top==='shadow'&&back.answers.exp==='exp','sheet link');
ok(X.lpReadSheetLink('#t=<script>&k=evil').top===null,'bad sheet link');
// snugglers get to Piper whatever their color, and only when it's safe
for(const k of X.ARCHETYPE_KEYS) for(const dogs of ['no','yes']){ const r=X.lpDecide({intent:'adopt',kids:'none',pets_dogs:dogs,pets_cats:'no',pets_small:'no',exp:'exp',touch:'hold',top:k,second:'family-glue'},[piper],kind); ok((r.road==='apply')===(dogs==='no'),'snuggler '+k+' '+dogs); }
// kids: under LP_BIG_KID and Piper don't match, and everybody else is treated just like before
const roadFor=(k,dogs)=>X.lpDecide(Object.assign({},calm,{kids:k}),dogs,kind).road, noLittle={id:'x1',status:'available',archetype:'trail-buddy',not_with:['young_kids']}, anyKid={id:'x2',status:'available',archetype:'trail-buddy',not_with:[]}, noKid={id:'x3',status:'available',archetype:'trail-buddy',not_with:['kids']};
ok(['none','big','older','young'].map(k=>roadFor(k,[piper])).join()==='apply,apply,list,list','piper by age'); ok(['none','big','older','young'].map(k=>roadFor(k,[noLittle])).join()==='apply,apply,apply,list','no little kids by age');
ok(['none','big','older','young'].map(k=>roadFor(k,[anyKid])).join()==='apply,apply,apply,apply','any kid'); ok(['none','big','older','young'].map(k=>roadFor(k,[noKid])).join()==='apply,list,list,list','no kids at all');
for(const e of V.energy) ok(X.lpColors({kids:'big',energy:e}).join()===X.lpColors({kids:'older',energy:e}).join(),'same colors either way');
ok(X.lpBlockers(piper,Object.assign({},calm,{kids:'older'})).join()==="needs kids to be 12 or older, and you've got a younger one at home",'the reason'); ok(X.lpBlockers(piper,Object.assign({},calm,{kids:'young'})).length===1,'one reason, not two');
// Love on Both Ends: the examples in the write-up, and it never changes the road
const P={says:'hold',asks:'lot'},K={says:'lean',asks:'some'},A1={touch:'hold',no_touch:'hurt',night:'yes'},A2={touch:'near',no_touch:'fine',night:'no'};
ok(X.lpLoveNote(P,A1)==='easy','love 1'); ok(X.lpLoveNote(K,A1)==='talk','love 2'); ok(X.lpLoveNote(P,A2)==='talk','love 3'); ok(X.lpLoveNote(K,A2)==='know','love 4');
ok(X.lpLoveNote(K,{touch:'hold',no_touch:'fine',night:'yes'})==='easy','one step, fine with a no'); ok(X.lpLoveNote(P,Object.assign({},A2,{night_help:'yes'}))==='know','somebody else can get up'); ok(X.lpLoveNote({says:'near',asks:'little'},{touch:'any',no_touch:'hurt',night:'yes'})==='talk','hurt + near'); ok(X.lpLoveNote(undefined,A1)===null,'not checked = no guess');
for(const s of ['hold','lean','near']) for(const k of ['lot','some','little']) for(const t of ['hold','lean','near','any']) for(const f of ['fine','sad','hurt']) for(const g of ['yes','pat','no']) ok(['easy','know','talk'].includes(X.lpLoveNote({says:s,asks:k},{touch:t,no_touch:f,night:g})),'love note '+s+k+t+f+g);
console.log(n+' sets of answers checked, '+bad+' problems.', count);
console.log('Safe for Piper and a cuddler type: '+snug+'. Reached Piper on color alone: '+snugOld+'. Now: '+snugHit+'.');
console.log('Safe for Piper, any type: '+safeAll+'. Now reach Piper: '+safeHit+'.');
process.exit(bad?1:0);
