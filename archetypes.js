/* ============================================================
   LEGACY PAWS: THE EIGHT DOG ARCHETYPES
   One source of truth, used by match.html and dog-archetype.html.
   ============================================================ */
const ARCHETYPES = {
  'shadow': {
    name: 'The Shadow',
    scene: 'Follows you room to room, lies at your feet, wants to be wherever you are.',
    traits: 'Deeply people-bonded. Hates being apart from their person, even briefly.',
    fit: "Someone home a lot who wants a constant companion. Not a dog for a house that's empty most of the day.",
    lookFor: ["Follows people from room to room and settles faster when someone is close by", "Checks in with eye contact on walks without being asked", "Leans into you or lies on your feet when you sit down", "Ask: how does he do when his foster leaves the house, even for a few minutes?"],
    redFlags: ["Wanders off and ignores people, preferring to be left alone", "Can't settle at all when his person steps out of sight, if your days have long stretches away from home"]
  },
  'lap-anchor': {
    name: 'The Lap Anchor',
    scene: 'Small or low-energy, happiest melted into your lap all evening.',
    traits: 'Low energy, affectionate, perfectly content indoors.',
    fit: 'Couch lovers, apartment dwellers, gentle quiet homes.',
    lookFor: ["Dozes through everyday noise and settles easily indoors", "Is content after a short walk and doesn't keep asking for more", "Seeks out laps, touch, and closeness more than toys", "Ask: how much exercise does he need before he settles in the evening?"],
    redFlags: ["Still bouncing off the walls after an hour of exercise", "The foster says he needs a job or he gets destructive", "Barks at every sound in the hallway or outside the window"]
  },
  'porch-sitter': {
    name: 'The Porch Sitter',
    scene: 'Calm and easygoing, wants slow mornings, short walks, and a sunny spot to rest.',
    traits: 'Low demands, easy company, content to just be near you without needing much.',
    fit: 'Retirees, quiet homes, anyone who wants steady, low-key company.',
    lookFor: ["Naturally mellow, often older, happy with a slow, short walk", "Lies down near you instead of asking you to play", "Walks politely without pulling", "Ask: what are his medical needs and mobility like now, and what will they likely be in a year?"],
    redFlags: ["A young dog who needs hours of exercise a day", "Pulls hard on the leash, enough to pull you off your feet", "Seems calm in a kennel but nobody knows how he acts in a home. Shut down can look a lot like calm"]
  },
  'trail-buddy': {
    name: 'The Trail Buddy',
    scene: 'Needs the long hike, the run, the job. Genuinely lit up outdoors.',
    traits: 'High energy, athletic, needs real purpose and output, not just a yard.',
    fit: "Active, outdoorsy people who want a true partner. Some of these dogs love the couch too, once they've had their miles.",
    lookFor: ["Has real stamina and bounces back fast after a long walk", "Stays curious and steady in new places, new sounds, and new smells", "Checks in with you outside instead of tuning you out", "Ask: has he been hiked? How is his recall? How does he do with wildlife and dogs on the trail?"],
    redFlags: ["Panics in new places or falls apart at sudden sounds", "Overheats easily, struggles to breathe on hard exercise, or has joint problems", "Strong urge to chase with no recall, if you want to hike off-leash", "Reacts hard to other dogs he passes on a trail"]
  },
  'backyard-romper': {
    name: 'The Backyard Romper',
    scene: 'Playful and bouncy, needs room and a fence to burn it all off.',
    traits: 'High energy, needs space, lives for play.',
    fit: 'Homes with a yard, active families who love to play.',
    lookFor: ["Loves toys and fetch, and plays with real joy", "Can stop playing and calm down when asked", "Plays nicely, without grabbing hands or clothes", "Ask: has he ever jumped or dug out of a fence? Can he be trusted in a yard?"],
    redFlags: ["A history of escaping fences by jumping, climbing, or digging", "Plays so rough he can't calm down, especially if you have kids", "Guards toys, balls, or sticks from people or other dogs"]
  },
  'slow-trust-sweetheart': {
    name: 'The Slow-Trust Sweetheart',
    scene: 'Shy at first, then completely devoted. Blooms in a patient, quiet home.',
    traits: 'Sensitive or under-socialized. Needs time, and trust has to be earned.',
    fit: 'Patient, calm people who are happy to let a dog open up on their own schedule.',
    lookFor: ["Shy but curious. Sniffs you, backs off, then comes back for more", "Eventually takes a treat from your hand", "Recovers from a startle in a minute or two", "Warms up a little more each visit. Ask what helped him trust his foster"],
    redFlags: ["Fear that has turned into snapping or biting with little warning, if you have kids or lots of visitors", "Still so frozen after several quiet days that he won't eat. Ask about professional support before you commit", "Needs total quiet, if your house is rarely quiet"]
  },
  'family-glue': {
    name: 'The Family Glue',
    scene: 'Easygoing and kid-tolerant, rolls with a busy, noisy house.',
    traits: 'Adaptable, social, unbothered by chaos.',
    fit: 'Families with kids and a full household.',
    lookFor: ["Stays loose and wiggly when the house gets loud", "Recovers fast from a dropped pan or a slammed door", "Lets people gently handle his paws, ears, and the space around his food bowl", "Ask: has he actually been around kids the ages of yours, and how did it go?"],
    redFlags: ["Hides, shuts down, or leaves the room when the house gets loud", "Guards food, toys, or his bed. Kids can't always read that warning in time", "So mouthy or jumpy he knocks people down", "Nips at heels when people run"]
  },
  'one-person-dog': {
    name: 'The One-Person Dog',
    scene: 'Bonds hard to a single human. Wants you, and mostly you.',
    traits: 'Selective and intensely loyal.',
    fit: 'A single adopter, or a home with one clear primary person.',
    lookFor: ["Picks one person and sticks with them, while staying polite with others", "Calm and steady with his person, cautious but not aggressive with strangers", "Ask: how does he act when visitors come over or someone walks up to his person?"],
    redFlags: ["Growls or stiffens when someone walks up to his person. That's guarding, not loyalty", "Can't settle at all when his person leaves the house", "You have a partner or family who all want to be close to the dog"]
  }
};
const ARCHETYPE_KEYS = Object.keys(ARCHETYPES);

/* ============================================================
   RAINBOW MATCH COLORS
   Each archetype has one color. People wear it as a leash, dogs
   wear it as a collar. Same color = a likely match. Draft: the
   colors and symbols match the printable Rainbow Match chart.
   ============================================================ */
const RAINBOW = {
  'backyard-romper':       { color:'Orange', hex:'#E06B10', text:'#FFFFFF', sym:'ball' },
  'family-glue':           { color:'Red',    hex:'#D32F2F', text:'#FFFFFF', sym:'house' },
  'porch-sitter':          { color:'Yellow', hex:'#F5C230', text:'#1E0E0E', sym:'sun' },
  'trail-buddy':           { color:'Gray',   hex:'#6B6B6B', text:'#FFFFFF', sym:'mountain' },
  'one-person-dog':        { color:'Black',  hex:'#141414', text:'#FFFFFF', sym:'one' },
  'shadow':                { color:'Blue',   hex:'#1E6FD6', text:'#FFFFFF', sym:'paws' },
  'lap-anchor':            { color:'Purple', hex:'#8A3FB3', text:'#FFFFFF', sym:'anchor' },
  'slow-trust-sweetheart': { color:'Pink',   hex:'#E0559A', text:'#FFFFFF', sym:'heart' }
};
const RAINBOW_SYMBOLS = {
  house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9c5 2 12 2 17 0M3.5 15c5-2 12-2 17 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  mountain: '<path d="M2 20l7-13 4 7 3-4 6 10z"/>',
  paws: '<circle cx="7" cy="15" r="2.2"/><circle cx="5" cy="11" r="1"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="11.5" r="1"/><circle cx="16" cy="10" r="2.2"/><circle cx="14" cy="6" r="1"/><circle cx="16.5" cy="5" r="1"/><circle cx="19" cy="6.5" r="1"/>',
  one: '<path d="M9 7l4-3v16M9 20h8"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0 0 14 0M8 10h8"/>',
  heart: '<path d="M12 20s-7-4.4-9-8.6A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 9 4.9C19 15.6 12 20 12 20z"/>'
};
function rainbowSymbol(key, size, stroke){
  const c = RAINBOW[key]; if(!c) return '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke||c.text}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RAINBOW_SYMBOLS[c.sym]}</svg>`;
}
/* who: 'person' (Fit Check result) or 'dog' (dog archetype result). dogName only for 'dog'. */
function rainbowBlock(key, who, dogName){
  const c = RAINBOW[key], A = ARCHETYPES[key]; if(!c || !A) return '';
  const col = c.color.toLowerCase();
  const head = who==='dog' ? `${dogName}'s collar color` : 'Your leash color';
  const lines = who==='dog'
    ? `<p><b>${dogName} wears a ${col} collar.</b> People whose quiz says ${A.name} wear a ${col} leash, so a ${col} leash and a ${col} collar together mean a likely match.</p>
       <p><b>Collar tags:</b> add a bone-shaped tag for anything ${dogName} can't live with. The picture is crossed out (no little kids, no other dogs, no cats, no small animals, experienced home only).</p>`
    : `<p><b>Look for dogs wearing a ${col} collar.</b> Your ${col} leash plus their ${col} collar means you're likely a match.</p>
       <p><b>Your leash tags:</b> round tags show what's in your home (little kids, dogs, cats, small animals, or new to dogs).</p>
       <p><b>Their collar tags:</b> bone-shaped tags with a crossed-out picture show what that dog can't live with.</p>`;
  return `<div class="rainbow" style="border:2px solid ${c.hex};border-radius:14px;overflow:hidden;margin:0 0 14px;background:#fff;">
    <div style="background:${c.hex};color:${c.text};display:flex;align-items:center;gap:12px;padding:12px 16px;">
      ${rainbowSymbol(key, 34)}
      <div><div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9;">${head}</div>
      <div style="font-size:22px;font-weight:800;line-height:1.1;">${c.color.toUpperCase()}</div></div>
    </div>
    <div style="padding:12px 16px;font-size:14px;line-height:1.5;">
      ${lines}
      <p style="margin-top:6px;background:#4D1311;color:#FFF2ED;border-radius:8px;padding:8px 10px;"><b>Same picture on a leash tag and a collar tag? No intro.</b> It's not a match, no matter the colors. Unknown counts as no.</p>
    </div>
  </div>`;
}
