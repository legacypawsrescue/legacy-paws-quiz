/* ============================================================
   LEGACY PAWS: WHICH ROAD SOMEBODY GOES DOWN

   One place that decides it, so it can be tested and reused.
   Nothing in here touches the page.

     foster  wants to foster                     -> foster application
     apply   wants to adopt, a dog here fits     -> adoption application, for that dog
     list    wants to adopt, nobody here fits    -> waiting list first, take-along sheet under it
     sheet   same, but ready right now           -> take-along sheet first, waiting list under it

   A dog fits when BOTH are true:
     1. Safe. Nothing about the house is on the dog's "not with" list.
        A missing answer, or a "not with" word we don't know, counts as no.
     2. The dog's color is the person's first or second color, or the dog
        is listed in LP_DOG_NOTES as fitting one of their colors too, or
        the dog is a cuddler and they said "All over me."
        A dog with no color yet doesn't fit anybody until it has one.
        Cats and other pets don't have colors, so they go on safety alone.

   Adding questions later is fine. Only the answers named here matter.
   The waiting list script (waitlist/Code.gs) has the same two rules.
   tests/ checks that they agree. Change one, change both.
   ============================================================ */
/* ---------- DOGS WHO ARE MORE THAN THEIR COLOR ----------
   also: other kinds of people this dog is great for.
   cuddler: true sends snugglers this dog's way whatever their color.
   bigKidsOnly: true means no kids younger than LP_BIG_KID.
   note: goes on the dog's own card.
   love: only after somebody has really done the petting check on this dog:
         { says:'hold'|'lean'|'near', asks:'lot'|'some'|'little' }. Never guess.
   Safety still comes first. Nothing here gets a dog past the "not with" list.
   Same list is in waitlist/Code.gs. */
const LP_DOG_NOTES = {
  piper: { also:['lap-anchor','shadow'], cuddler:true, bigKidsOnly:true,
           note:"Piper is the perfect couch companion. Invite her up and she's all yours. She just needs to be your only dog." }
};
/* How old the youngest kid has to be for a dog marked bigKidsOnly in LP_DOG_NOTES.
   Want a different age? Change this one number. The question, the reasons and the page all read it.
   a.kids is about the YOUNGEST kid: 'none', 'big' (this age or older),
   'older' (6 up to this age) or 'young' (under 6). */
const LP_BIG_KID = 12;
const LP_NOT_WITH = {
  young_kids:    { clash:a=>!(a.kids==='none'||a.kids==='older'||a.kids==='big'), why:"can't live with little kids, and you've got one at home" },
  kids:          { clash:a=>a.kids!=='none',      why:"can't live with kids, and you've got kids at home" },
  dogs:          { clash:a=>a.pets_dogs!=='no',   why:"can't live with other dogs, and you've got a dog" },
  cats:          { clash:a=>a.pets_cats!=='no',   why:"can't live with cats, and you've got a cat" },
  small_animals: { clash:a=>a.pets_small!=='no',  why:"can't live with small animals or livestock, and you've got some" }
};
function lpBlockers(dog, a){
  const out=[];
  (dog.not_with||[]).forEach(raw=>{
    const k=String(raw).trim().toLowerCase().replace(/[\s-]+/g,'_'); if(!k) return;
    const rule=LP_NOT_WITH[k];
    if(!rule) out.push("has something we'd need to talk through with you first");
    else if(rule.clash(a)) out.push(rule.why);
  });
  if((LP_DOG_NOTES[dog.id]||{}).bigKidsOnly && a.kids!=='none' && a.kids!=='big' && !out.includes(LP_NOT_WITH.young_kids.why))
    out.push("needs kids to be "+LP_BIG_KID+" or older, and you've got a younger one at home");
  if(dog.experienced_only && a.exp!=='exp' && a.exp!=='expert')
    out.push("needs somebody who's had a lot of dogs, and you told us you're newer to this");
  return [...new Set(out)];
}
function lpIsSafe(dog, a){ return lpBlockers(dog,a).length===0; }

/* How a person's answers score against the eight kinds of dog. */
function personArchetypes(a){
  const s={}; ARCHETYPE_KEYS.forEach(k=>s[k]=0);
  const add=o=>{ for(const k in o) s[k]+=o[k]; };
  add({low:{'lap-anchor':2,'porch-sitter':2}, med:{'family-glue':1,'shadow':1}, high:{'trail-buddy':2,'backyard-romper':2}}[a.energy]||{});
  if(['young','older','big'].includes(a.kids)) add({'family-glue':2,'one-person-dog':-2,'slow-trust-sweetheart':-1});
  if(a.kids==='none') add({'one-person-dog':1});
  if(a.pets_dogs==='yes') add({'family-glue':1});
  add({new:{'slow-trust-sweetheart':-1,'one-person-dog':-1}, expert:{'one-person-dog':1}}[a.exp]||{});
  add({mostly:{'shadow':2,'lap-anchor':1}, partial:{'family-glue':1,'slow-trust-sweetheart':1}, away:{'shadow':-3,'porch-sitter':1,'family-glue':1}}[a.home_hours]||{});
  add({house_yard:{'backyard-romper':2}, house_nofence:{'trail-buddy':1}, apartment:{'lap-anchor':2,'backyard-romper':-1}, land:{'trail-buddy':2,'backyard-romper':1}}[a.housing]||{});
  add({lots:{'trail-buddy':2}, walks:{'backyard-romper':1,'family-glue':1}, quiet:{'porch-sitter':2,'lap-anchor':1}}[a.outside]||{});
  add({shadow:{'shadow':3,'one-person-dog':1}, adventure:{'trail-buddy':3}, calm:{'porch-sitter':2,'lap-anchor':2}, soft:{'slow-trust-sweetheart':3}}[a.bond]||{});
  add({ready:{'slow-trust-sweetheart':2}, guidance:{'slow-trust-sweetheart':1}, settled:{'family-glue':1,'porch-sitter':1,'slow-trust-sweetheart':-2}}[a.hard_days]||{});
  return s;
}
/* First and second color. Somebody coming back from an alert already has theirs. */
function lpColors(a){
  if(ARCHETYPES[a.top] && ARCHETYPES[a.second]) return [a.top, a.second];
  const s=personArchetypes(a);
  return ARCHETYPE_KEYS.slice().sort((x,y)=>s[y]-s[x]).slice(0,2);
}

/* 0 = their first color, 1 = their second, 2 = fits them another way, -1 = no. */
function lpRank(dog, colors, a){
  const i=colors.indexOf(dog.archetype); if(i>=0 || !ARCHETYPES[dog.archetype]) return i;
  const n=LP_DOG_NOTES[dog.id]||{};
  return (n.also||[]).some(k=>colors.includes(k)) || (n.cuddler && a && a.touch==='hold') ? 2 : -1;
}
/* ---------- LOVE ON BOTH ENDS ----------
   What kind of touch the person wants (touch, no_touch, night) next to what
   the dog wants. It's only a note for the conversation: 'easy', 'know' (good
   to know) or 'talk' (talk first). It never hides a dog and never beats a
   safety rule. Nobody has proven that it predicts a good match, so the page
   doesn't say that. No petting check yet = null. */
function lpLoveNote(love, a){
  if(!love || !a.touch) return null;
  const step={hold:2,lean:1,near:0}, asks={lot:2,some:1,little:0}, up={yes:2,pat:1,no:0};
  const night = a.night==='no' && a.night_help==='yes' ? 'yes' : a.night;
  let n=0;
  if(a.touch!=='any'){
    const more=step[a.touch]-step[love.says];                     // the person wants more than the dog gives
    if(more>0) n = a.no_touch==='hurt' ? 2 : Math.max(0, more-(a.no_touch==='fine'?1:0));
    if(love.says==='hold' && a.touch==='near') n=Math.max(n,1);
  }
  if(a.no_touch==='hurt' && love.says==='near') n=2;
  n=Math.max(n, asks[love.asks]-(night in up?up[night]:0));       // the dog asks for more than they've got at 2 AM
  return ['easy','know','talk'][Math.min(2,n)];
}
/* dogs: only animals who are available, approved and the kind they asked for.
   kindOf(dog) says 'dog', 'cat' or 'other'. */
function lpDecide(a, dogs, kindOf){
  const colors=lpColors(a);
  const rows=dogs.map(d=>{
    const isDog=kindOf(d)==='dog', blockers=lpBlockers(d,a);
    return { dog:d, blockers, safe:!blockers.length, noColor:isDog && !ARCHETYPES[d.archetype],
             rank:isDog ? lpRank(d,colors,a) : 0 };
  });
  const safe=rows.filter(r=>r.safe);
  const fits=safe.filter(r=>r.rank>=0).sort((x,y)=>x.rank-y.rank);
  const road = a.intent==='foster' ? 'foster' : fits.length ? 'apply' : a.timing==='now' ? 'sheet' : 'list';
  return { road, colors, safe:safe.map(r=>r.dog), fits:fits.map(r=>r.dog), others:rows.filter(r=>!fits.includes(r)) };
}

/* Red flags that come from this person's own answers. */
function lifeRedFlags(a){
  const f=[];
  if(['young','older','big'].includes(a.kids)){
    f.push("Growls, freezes, or walks away when kids get close, or has ever snapped at a child");
    f.push("Guards food, toys, or his bed. Kids can't always read that warning in time");
  }
  if(a.pets_cats==='yes') f.push("Stares hard at cats, lunges, or can't be called away from one. Ask if he has actually lived with a cat, not just that he seemed fine near one");
  if(a.pets_dogs==='yes') f.push("Stiff, tall greetings, raised hackles, or lunging at dogs on leash. Ask for a meeting with your dog before you commit");
  if(a.pets_small==='yes') f.push("Fixates on or chases chickens, rabbits, or squirrels");
  if(a.exp==='new') f.push("Any bite history, or the rescue says he needs an experienced handler. That's not a no forever, it's a not yet");
  if(a.home_hours==='away') f.push("Panics, howls, or destroys things when he's left alone");
  if(a.housing==='apartment') f.push("Barks at every sound, or needs hours of hard exercise to settle");
  if(a.housing==='house_nofence') f.push("Known for running off or bolting out of doors, since there's no fence to catch him");
  if(a.hard_days==='settled') f.push("Brand new to rescue with no known history. Look for a dog who has spent real time in a foster home, so someone can tell you who he is");
  return f;
}

/* ---------- THE TAKE-ALONG SHEET'S LINK ----------
   Only quiz codes ride along, after the #, so they never leave the
   person's own browser. No name, no email. */
const LP_SHEET_KEYS={ k:['kids',['none','big','older','young']], d:['pets_dogs',['no','yes']], c:['pets_cats',['no','yes']], a:['pets_small',['no','yes']],
  x:['exp',['new','exp','expert']], h:['home_hours',['mostly','partial','away']], y:['housing',['house_yard','house_nofence','apartment','land']], g:['hard_days',['ready','guidance','settled']],
  l:['touch',['hold','lean','near','any']], n:['night',['yes','pat','no']] };
function lpSheetLink(colors, a){
  const p=new URLSearchParams({ t:colors[0], s:colors[1] });
  Object.entries(LP_SHEET_KEYS).forEach(([k,[key,ok]])=>{ if(ok.includes(a[key])) p.set(k,a[key]); });
  return 'print.html#'+p.toString();
}
function lpReadSheetLink(hash){
  const p=new URLSearchParams(String(hash||'').replace(/^#/,'')), a={};
  Object.entries(LP_SHEET_KEYS).forEach(([k,[key,ok]])=>{ if(ok.includes(p.get(k))) a[key]=p.get(k); });
  const has=k=>ARCHETYPE_KEYS.includes(k);
  return { top:has(p.get('t'))?p.get('t'):null, second:has(p.get('s'))?p.get('s'):null, answers:a };
}
/* "You need a dog who's good with..." in plain words. */
function lpMustBeOkWith(a){
  const m=[];
  if(a.kids==='young') m.push('little kids'); else if(a.kids==='older') m.push('school-age kids'); else if(a.kids==='big') m.push('older kids');
  if(a.pets_dogs==='yes') m.push('another dog');
  if(a.pets_cats==='yes') m.push('a cat');
  if(a.pets_small==='yes') m.push('small animals or livestock');
  if(a.exp==='new') m.push('somebody newer to dogs');
  if(a.home_hours==='away') m.push('being home alone most of the day');
  if(a.night==='no') m.push('sleeping through the night');
  if(a.housing==='apartment') m.push('apartment life');
  if(a.housing==='house_nofence') m.push('no fence');
  return m;
}
if(typeof module!=='undefined') module.exports={ LP_DOG_NOTES, lpRank, lpLoveNote, lpBlockers, lpIsSafe, personArchetypes, lpColors, lpDecide, lifeRedFlags, lpSheetLink, lpReadSheetLink, lpMustBeOkWith };
