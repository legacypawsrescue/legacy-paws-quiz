/* ============================================================
   LEGACY PAWS: FIT CHECK WAITING LIST

   People who take the Fit Check and don't match anybody leave their
   email. When a dog comes in who's safe for their house AND their color,
   they get one email about it. People who found their dog somewhere else
   can ask us to check in at 3 days, 3 weeks and 3 months.

   NOTHING IS EMAILED TO ANYBODY until the switch on the "Start here" tab
   says ON. While it's OFF, people are still saved, and the list shows who
   would have heard about which dog.

   TO SET IT UP (once):
     1. Open the project (or script.google.com > New project > paste this in > Save)
     2. Pick "setUp" at the top > Run > allow it. It checks itself.
     3. Pick "sendMeTheTestEmails" > Run. Only you get them.
     4. Deploy > New deployment > Web app
          Execute as: Me      Who has access: Anyone
        Copy the link it gives you.

   Dogs come from the same place the Fit Check gets them, so there's
   nothing to type twice. The words in the emails live on the "Emails" tab.
   The two matching rules here are the same two in roads.js.
   ============================================================ */
var DOGS_LINK = 'https://script.google.com/macros/s/AKfycbyGrGPjfFb8TwVBAJ8Symq3b1GY32dKddd0G8L0jXD6cuYEYxmEVpaWbMdChLvl3USV/exec';
var QUIZ = 'https://legacypawsrescue.github.io/legacy-paws-quiz/';
var BOOK_30 = 'https://calendar.app.google/CbetXQE4Y1bnicEo7';
var FROM_NAME = 'Legacy Paws Rescue', REPLY_TO = 'info@legacypawsrescue.org';
var ZONE = 'America/New_York';
var NEW_PER_DAY = 200;     // more than this in a day is somebody messing with us
var KEEP_BACK = 25;        // leave some of Google's daily email limit for everything else

var COLORS = {
  'backyard-romper': ['Orange', 'The Backyard Romper'], 'family-glue': ['Red', 'The Family Glue'],
  'porch-sitter': ['Yellow', 'The Porch Sitter'], 'trail-buddy': ['Gray', 'The Trail Buddy'],
  'one-person-dog': ['Black', 'The One-Person Dog'], 'shadow': ['Blue', 'The Shadow'],
  'lap-anchor': ['Purple', 'The Lap Anchor'], 'slow-trust-sweetheart': ['Pink', 'The Slow-Trust Sweetheart']
};
// Dogs who fit more people than their color says. Same list as LP_DOG_NOTES in roads.js.
var ALSO = { piper: { fits:['lap-anchor','shadow'], bigKids:true, note:"Piper is the perfect couch companion. Invite her up and she's all yours. She just needs to be your only dog." } };
var OK = { species:['dog','cat','either','other'], kids:['none','big','older','young'], dogs:['no','yes'], cats:['no','yes'], small:['no','yes'], exp:['new','exp','expert'] };

var LIST_TAB = 'Waiting list', HOME_TAB = 'Came home', MAIL_TAB = 'Emails', START_TAB = 'Start here';
var LIST_COLS = ['Joined','Email','First name','Status','Color','Second color','Looking for','Kids','Dogs','Cats','Small animals','Experience','Partners can see this','Told them about','Would tell them about','Last welcome','Code'];
var HOME_COLS = ['Asked us','Email','First name','Dog','Came home on','Sent','Code'];

/* ---------------- THE EMAILS ----------------
   These fill in the Emails tab the first time. After that, change them there. */
var EMAILS = [
  ['welcome', "You're on the list",
   "Hi {{name}},\n\nYou're on our list for {{kind}}. When one comes in who's safe for everybody in your house, we'll email you. You don't have to keep checking.\n\nIf something changes at home, like a new baby or a new cat, tell us so we get it right. And if you find your dog somewhere else, good!! Tell us that too. We'll still stay beside you.\n\n[[My page|{{mine}}]]\n\nAll of us at Legacy Paws"],
  ['match', "{{dog}} just came in, and we thought of you",
   "Hi {{name}},\n\n{{about}}\n\nYou told us who's in your house and how you live, and that fits. It doesn't mean it's a sure thing. It means we think you two should meet.\n\n[[I want to meet {{dog}}|{{meet}}]]\n\nIt'll ask if anything changed at your house first. A few other people might get this too.\n\nNot the one? That's okay. You stay on the list.\n\nAll of us at Legacy Paws"],
  ['home', "You found your dog!!",
   "Hi {{name}},\n\nYou found your dog!! We don't care that it wasn't through us.\n\nWe'll check in at three days, three weeks and three months. If something feels off before that, just hit reply.\n\nAnd if it ever gets so hard you're thinking about giving {{thedog}} up, talk to us first. We'll work on it with you. If it still isn't right, we'll help you figure out what's next, for both of you.\n\nAll of us at Legacy Paws"],
  ['day3', "How are the first few days going?",
   "Hi {{name}},\n\nThree days in. {{Thedog}} might be hiding, pacing, not eating much, or stuck to you like glue. A lot of dogs do that in a new place. Keep it boring. Same bed, same walk, no visitors yet.\n\nIf {{thedog}} goes a whole day without eating or drinking, or is throwing up or seems hurt, call your vet.\n\nSo how's it going? Just hit reply, a real person reads these.\n\nAll of us at Legacy Paws"],
  ['week3', "Three weeks. Seeing the real dog yet?",
   "Hi {{name}},\n\nAbout now a lot of dogs get comfortable enough to show you the rest of who they are. Sometimes that's silly. Sometimes it's barking, chewing, or guarding the couch. It doesn't mean you picked wrong.\n\nIf something's hard, start here:\n\n[[Get help with my dog|{{help}}]]\n\nOr pick a time and we'll talk it through: {{book}}\n\nIf there's growling or snapping around kids, keep them apart and tell us today.\n\nAll of us at Legacy Paws"],
  ['month3', "Three months with {{thedog}}",
   "Hi {{name}},\n\nThree months!! What's one thing you know about {{thedog}} now that you didn't know that first night? Hit reply and tell us. Send a picture too, we want to see that face.\n\nThis is the last check-in we planned, but we're not going anywhere. If it's a hard day a year from now, write us then too.\n\nAll of us at Legacy Paws"]
];
var CHECKINS = [['day3',3],['week3',21],['month3',90]];

/* ================= SET UP ================= */
function setUp(){
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('SHEET'), ss;
  if(id){ ss = SpreadsheetApp.openById(id); }
  else { ss = SpreadsheetApp.create('Fit Check Waiting List'); p.setProperty('SHEET', ss.getId()); }
  ss.setSpreadsheetTimeZone(ZONE);
  tab_(ss, LIST_TAB, LIST_COLS); tab_(ss, HOME_TAB, HOME_COLS);
  var m = tab_(ss, MAIL_TAB, ['Which email','Subject','Words']);
  if(m.getLastRow() < 2){ m.getRange(2,1,EMAILS.length,3).setValues(EMAILS); m.setColumnWidth(2,260); m.setColumnWidth(3,620); m.getRange(2,1,EMAILS.length,3).setWrap(true).setVerticalAlignment('top'); }
  var s = ss.getSheetByName(START_TAB);
  if(!s){
    s = ss.insertSheet(START_TAB, 0);
    s.getRange(1,1,6,2).setValues([
      ['Send emails?','OFF'],
      ['What this does','ON sends the waiting list and check-in emails by themselves. OFF saves people and sends nothing.'],
      ['Before you turn it on','Read the Emails tab and change anything you want. Look at "Would tell them about" on the Waiting list tab, those go out the next morning.'],
      ['Leave these alone','Anything in {{curly}} or [[square]] brackets on the Emails tab. That\'s where names and buttons go.'],
      ['When it runs','Every morning around 10. It never tells the same person about the same dog twice.'],
      ['Last run','Not yet']]);
    s.getRange('B1').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['OFF','ON'], true).setAllowInvalid(false).build()).setBackground('#FBBDA1').setFontWeight('bold').setFontSize(16);
    s.setColumnWidth(1,200); s.setColumnWidth(2,560); s.getRange('A1:B6').setWrap(true).setVerticalAlignment('top'); s.getRange('A1:A6').setFontWeight('bold');
  }
  var blank = ss.getSheetByName('Sheet1'); if(blank && blank.getLastRow() === 0) ss.deleteSheet(blank);
  var has = ScriptApp.getProjectTriggers().some(function(t){ return t.getHandlerFunction() === 'everyMorning'; });
  if(!has) ScriptApp.newTrigger('everyMorning').timeBased().everyDays(1).atHour(10).inTimezone(ZONE).create();
  var check = checkItself_();
  s.getRange(8,1,1,2).setValues([['Checked itself', check]]);
  Logger.log(check + ' Your sheet: ' + ss.getUrl());
}
/* Runs a made-up person through the whole list, then erases them. Never emails. */
function checkItself_(){
  if(isOn_()) return 'Emails are ON, so it skipped the check.';
  var say = function(b){ return JSON.parse(doPost({ postData:{ contents:JSON.stringify(b) } }).getContent()); }, who = 'list-check@example.com', bad = [], codes = [];
  try {
    var j = say({ action:'join', email:who, name:'Check', share:false, species:'dog', top:'trail-buddy', second:'shadow', kids:'none', dogs:'no', cats:'no', small:'no', exp:'exp' });
    var row = find_(table_(LIST_TAB), 'Email', who); if(!j.ok || !row) bad.push('joining'); else { codes.push(row['Code']); if(!say({ action:'me', me:row['Code'] }).ok) bad.push('coming back'); }
    if(!say({ action:'home', email:who, day:today_() }).ok) bad.push('came home');
    var h = find_(table_(HOME_TAB), 'Email', who); if(h) codes.push(h['Code']); else bad.push('came home row');
  } catch(x){ bad.push(String(x.message || x)); }
  codes.forEach(function(c){ say({ action:'leave', me:c }); });
  if(find_(table_(LIST_TAB), 'Email', who) || find_(table_(HOME_TAB), 'Email', who)) bad.push('leaving');
  var n = ''; try { n = dogs_().map(function(d){ return d.name; }).join(', ') || 'nobody'; } catch(x){ bad.push('reaching the dogs'); }
  return (bad.length ? 'PROBLEM with: ' + bad.join(', ') + '.' : 'All good.') + ' Here today: ' + n + '.';
}
function tab_(ss, name, cols){
  var s = ss.getSheetByName(name);
  if(!s){
    s = ss.insertSheet(name);
    s.getRange(1,1,s.getMaxRows(),cols.length).setNumberFormat('@');
    s.getRange(1,1,1,cols.length).setValues([cols]).setFontWeight('bold').setBackground('#4D1311').setFontColor('#FFF2ED');
    s.setFrozenRows(1);
  }
  return s;
}

/* ================= THE QUIZ TALKS TO THIS ================= */
function doGet(){ return out_({ ok:true, what:'Legacy Paws waiting list' }); }
function doPost(e){
  var b; try { b = JSON.parse(e.postData.contents); } catch(x){ return out_({ ok:false, error:'bad request' }); }
  if(!b || typeof b !== 'object') return out_({ ok:false, error:'bad request' });
  if(b.trap) return out_({ ok:true });                    // a bot filled in the hidden box
  var lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch(x){ return out_({ ok:false, error:'busy' }); }
  try {
    if(b.action === 'join') return out_(join_(b));
    if(b.action === 'me') return out_(me_(b));
    if(b.action === 'leave') return out_(leave_(b));
    if(b.action === 'home') return out_(home_(b));
    return out_({ ok:false, error:'bad request' });
  } catch(x){ console.error(x); return out_({ ok:false, error:'something went wrong' }); }
  finally { lock.releaseLock(); }
}
function out_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* Same answer whether or not that email is already here, and never the code.
   The code only goes to the inbox it belongs to. */
function join_(b){
  var email = email_(b.email); if(!email) return { ok:false, error:'email' };
  if(!COLORS.hasOwnProperty(b.top) || !COLORS.hasOwnProperty(b.second)) return { ok:false, error:'answers' };
  for(var k in OK) if(OK[k].indexOf(b[k]) < 0) return { ok:false, error:'answers' };
  if(!room_('joins')) return { ok:false, error:'busy' };
  var t = table_(LIST_TAB), row = find_(t, 'Email', email), isNew = !row || row['Status'] !== 'waiting';
  if(!row) row = { 'Joined':today_(), 'Email':email, 'Code':code_(), 'Told them about':'', 'Would tell them about':'', 'Last welcome':'' };
  row['First name'] = name_(b.name) || row['First name'] || '';
  row['Status'] = 'waiting';
  row['Color'] = COLORS[b.top][0]; row['Second color'] = COLORS[b.second][0];
  row['Looking for'] = b.species; row['Kids'] = b.kids; row['Dogs'] = b.dogs; row['Cats'] = b.cats; row['Small animals'] = b.small; row['Experience'] = b.exp;
  row['Partners can see this'] = b.share === true ? 'yes, ' + today_() : 'no';
  var on = isOn_();
  if(on && isNew && row['Last welcome'] !== today_() && room_('welcomes')){ if(mail_('welcome', email, listWords_(row))) row['Last welcome'] = today_(); }
  save_(t, row);
  return { ok:true, emails:on };
}
function me_(b){
  var r = byCode_(b.me); if(!r) return { ok:false, error:'not found' };
  return { ok:true, name:r.row['First name'], species:r.row['Looking for'], kids:r.row['Kids'], dogs:r.row['Dogs'], cats:r.row['Cats'], small:r.row['Small animals'], exp:r.row['Experience'], top:keyOf_(r.row['Color']), second:keyOf_(r.row['Second color']) };
}
/* Off the list means gone, not hidden. */
function leave_(b){
  var r = byCode_(b.me); if(r) r.t.sheet.deleteRow(r.row._n);
  var h = table_(HOME_TAB), hr = goodCode_(b.me) && find_(h, 'Code', b.me); if(hr) h.sheet.deleteRow(hr._n);
  return { ok:true };
}
/* "My dog came home." From their page we know who they are. Without it they give an email. */
function home_(b){
  var r = byCode_(b.me), email = r ? r.row['Email'] : email_(b.email);
  if(!email) return { ok:false, error:'email' };
  var day = day_(b.day); if(!day) return { ok:false, error:'day' };
  if(!room_('homes')) return { ok:false, error:'busy' };
  var t = table_(HOME_TAB), row = find_(t, 'Email', email), isNew = !row;
  if(!row) row = { 'Asked us':today_(), 'Email':email, 'Sent':'', 'Code':code_() };
  row['First name'] = name_(b.name) || row['First name'] || (r ? r.row['First name'] : '');
  row['Dog'] = name_(b.dog) || row['Dog'] || '';
  if(row['Came home on'] && row['Came home on'] !== day) row['Sent'] = row['Sent'].split(',').filter(function(x){ return x === 'home'; }).join(',');
  row['Came home on'] = day;
  var l = r ? r : null; if(!l){ var lt = table_(LIST_TAB), lr = find_(lt, 'Email', email); if(lr) l = { t:lt, row:lr }; }
  if(l){ l.row['Status'] = 'found a dog'; l.row['Would tell them about'] = ''; save_(l.t, l.row); }
  var on = isOn_();
  if(on && isNew && room_('welcomes') && mail_('home', email, homeWords_(row))) row['Sent'] = 'home';
  save_(t, row);
  return { ok:true, emails:on };
}

/* ================= EVERY MORNING ================= */
function everyMorning(){
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var on = isOn_(), note = [], sent = 0;
    var dogs = null; try { dogs = dogs_(); } catch(x){ note.push("couldn't reach the dogs"); }
    if(dogs){
      var t = table_(LIST_TAB);
      t.rows.forEach(function(row){
        if(row['Status'] !== 'waiting') return;
        var told = row['Told them about'] ? row['Told them about'].split(',') : [];
        var fresh = dogs.filter(function(d){ return told.indexOf(d.id) < 0 && fits_(d, row); });
        var would = fresh.map(function(d){ return d.name; }).join(', ');
        if(fresh.length && on && canSend_()){
          if(mail_('match', row['Email'], matchWords_(row, fresh))){
            row['Told them about'] = told.concat(fresh.map(function(d){ return d.id; })).join(','); would = ''; sent++;
            row['Would tell them about'] = would; save_(t, row); return;   // saved right away, so nobody hears twice
          }
        }
        if(row['Would tell them about'] !== would){ row['Would tell them about'] = would; save_(t, row); }
      });
    }
    if(on){
      var h = table_(HOME_TAB);
      h.rows.forEach(function(row){
        var done = row['Sent'] ? row['Sent'].split(',') : [], days = daysSince_(row['Came home on']);
        for(var i = 0; i < CHECKINS.length; i++){
          var c = CHECKINS[i];
          if(done.indexOf(c[0]) < 0 && days >= c[1] && days <= c[1] + 5 && canSend_()){      // 5 days late is still worth sending, later isn't
            if(mail_(c[0], row['Email'], homeWords_(row))){ row['Sent'] = done.concat(c[0]).join(','); save_(h, row); sent++; }
            break;
          }
        }
      });
    }
    ss_().getSheetByName(START_TAB).getRange('B6').setValue(Utilities.formatDate(new Date(), ZONE, 'MMM d, h:mm a') + '. ' + (on ? sent + ' sent' : 'Emails are off, nothing sent') + (note.length ? '. ' + note.join('. ') : ''));
  } finally { lock.releaseLock(); }
}
function dogs_(){
  var r = UrlFetchApp.fetch(DOGS_LINK, { method:'post', contentType:'text/plain;charset=utf-8', payload:JSON.stringify({ action:'list' }), muteHttpExceptions:true });
  var d = JSON.parse(r.getContentText()); if(!d.ok || !d.rescues || !d.dogs) throw new Error('no dogs');
  return d.dogs.filter(function(x){ return x.id && x.name && x.status === 'available' && d.rescues[x.rescue] && d.rescues[x.rescue].approved === true; });
}

/* ================= THE TWO RULES (same as roads.js) ================= */
function kind_(d){ var e = String(d.emoji || ''); return e.indexOf('\uD83D\uDC31') === 0 ? 'cat' : e.indexOf('\uD83D\uDC3E') === 0 ? 'other' : 'dog'; }
function safe_(d, r){
  var clash = {
    young_kids: !(r['Kids'] === 'none' || r['Kids'] === 'older' || r['Kids'] === 'big'), kids: r['Kids'] !== 'none',
    dogs: r['Dogs'] !== 'no', cats: r['Cats'] !== 'no', small_animals: r['Small animals'] !== 'no'
  };
  var no = (d.not_with || []).map(function(x){ return String(x).trim().toLowerCase().replace(/[\s-]+/g, '_'); }).filter(String);
  for(var i = 0; i < no.length; i++) if(clash[no[i]] !== false) return false;       // a word we don't know counts as no
  if(ALSO[d.id] && ALSO[d.id].bigKids && r['Kids'] !== 'none' && r['Kids'] !== 'big') return false;      // LP_BIG_KID in roads.js says how old
  return !(d.experienced_only && r['Experience'] !== 'exp' && r['Experience'] !== 'expert');
}
function fits_(d, r){
  var k = kind_(d), want = { dog:['dog'], cat:['cat'], either:['dog','cat'], other:['other'] }[r['Looking for']] || [];
  if(want.indexOf(k) < 0 || !safe_(d, r)) return false;
  if(k !== 'dog') return true;
  var c = COLORS[d.archetype]; if(!c) return false;
  return [d.archetype].concat(ALSO[d.id] ? ALSO[d.id].fits : []).some(function(k){ return COLORS[k][0] === r['Color'] || COLORS[k][0] === r['Second color']; });
}

/* ================= WRITING THE EMAILS ================= */
function listWords_(r){
  var dog = r['Looking for'] === 'dog';
  return { name:r['First name'] || 'there', kind:dog ? 'a ' + r['Color'] + ' dog' : 'your new best friend', mine:QUIZ + 'list.html#me=' + r['Code'] };
}
function matchWords_(r, dogs){
  var w = listWords_(r), names = dogs.map(function(d){ return d.name; });
  w.dog = names.length < 3 ? names.join(' and ') : names.slice(0,-1).join(', ') + ' and ' + names[names.length-1];
  w.about = dogs.map(function(d){ var c = COLORS[d.archetype]; return d.name + (c && kind_(d) === 'dog' ? ' is a ' + c[0] + ' dog, ' + c[1] + '. ' : '. ') + (ALSO[d.id] ? ALSO[d.id].note + ' ' : '') + String(d.story || '').slice(0, 600); }).join('\n\n');
  w.meet = QUIZ + 'match.html#me=' + r['Code'];
  return w;
}
function homeWords_(r){
  return { name:r['First name'] || 'there', thedog:r['Dog'] || 'your dog', Thedog:r['Dog'] || 'Your dog', help:QUIZ + 'help.html', book:BOOK_30, mine:QUIZ + 'list.html#me=' + r['Code'] };
}
function fill_(s, w){ return String(s).replace(/\{\{(\w+)\}\}/g, function(m, k){ return w[k] == null ? '' : w[k]; }); }
function esc_(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
function compose_(which, w){
  var rows = table_(MAIL_TAB).rows, t = rows.filter(function(r){ return r['Which email'] === which; })[0];
  if(!t || !t['Subject'] || !t['Words']) throw new Error('No words for ' + which);
  var paras = String(t['Words']).replace(/\r/g,'').split(/\n{2,}/), text = [], html = [];
  paras.forEach(function(p){
    var b = p.trim().match(/^\[\[(.+)\|(.+)\]\]$/);
    if(b){
      var label = fill_(b[1], w), link = fill_(b[2], w);
      text.push(label + ': ' + link);
      html.push('<p style="margin:0 0 18px"><a href="' + esc_(link) + '" style="background:#4D1311;color:#FFF2ED;padding:13px 24px;border-radius:99px;text-decoration:none;font-weight:bold;display:inline-block">' + esc_(label) + '</a></p>');
    } else {
      var words = fill_(p, w); text.push(words);
      html.push('<p style="margin:0 0 18px">' + esc_(words).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" style="color:#4D1311">$1</a>').replace(/\n/g, '<br>') + '</p>');
    }
  });
  var why = "You're getting this because you signed up on our Fit Check. Want off? ";
  text.push(why + w.mine + '\nLegacy Paws Rescue, Catawba, NC');
  return { subject:fill_(t['Subject'], w).replace(/\s+/g,' ').slice(0,150), text:text.join('\n\n'),
    html:'<div style="background:#FFF2ED;padding:24px 12px"><div style="max-width:540px;margin:0 auto;background:#fff;border-radius:14px;border-top:8px solid #E06B31;padding:26px 24px;font:16px/1.6 Arimo,Arial,sans-serif;color:#1E0E0E">' + html.join('')
      + '<p style="margin:26px 0 0;padding-top:14px;border-top:1px solid #FBBDA1;font-size:13px;color:#6B4A42">' + esc_(why) + '<a href="' + esc_(w.mine) + '" style="color:#4D1311">Take me off, or change my answers</a><br>Legacy Paws Rescue, Catawba, NC</p></div></div>' };
}
function mail_(which, to, w, test){
  if(!test && (!isOn_() || !canSend_())) return false;     // the switch is checked again right here, every time
  var m = compose_(which, w);
  MailApp.sendEmail({ to:to, subject:(test ? '[TEST] ' : '') + m.subject, body:m.text, htmlBody:m.html, name:FROM_NAME, replyTo:REPLY_TO });
  return true;
}
/* Sends every email to you and nobody else. Works with the switch OFF. */
function sendMeTheTestEmails(){
  var me = Session.getEffectiveUser().getEmail();
  var p = { 'First name':'Domenica', 'Color':'Gray', 'Second color':'Orange', 'Looking for':'dog', 'Code':'thisisjustatestcode', 'Dog':'' };
  var d = [{ id:'test', name:'Test Dog', archetype:'trail-buddy', emoji:'', story:"This is where the dog's story from the Fit Check goes." }];
  EMAILS.forEach(function(e){ mail_(e[0], me, e[0] === 'match' ? matchWords_(p, d) : e[0] === 'welcome' ? listWords_(p) : homeWords_(p), true); });
  Logger.log('Sent ' + EMAILS.length + ' test emails to you.');
}

/* ================= SMALL STUFF ================= */
function ss_(){ return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')); }
function isOn_(){ return String(ss_().getSheetByName(START_TAB).getRange('B1').getValue()).trim().toUpperCase() === 'ON'; }
function canSend_(){ return MailApp.getRemainingDailyQuota() > KEEP_BACK; }
function today_(){ return Utilities.formatDate(new Date(), ZONE, 'yyyy-MM-dd'); }
function daysBetween_(a, b){ return Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000); }
function daysSince_(d){ return /^\d{4}-\d\d-\d\d$/.test(d) ? daysBetween_(d, today_()) : -1; }
function day_(d){ d = String(d || ''); if(!/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d + 'T12:00:00Z'))) return ''; var n = daysSince_(d); return n >= -60 && n <= 3650 ? d : ''; }
function code_(){ return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''); }
function goodCode_(c){ return /^[a-z0-9]{20,80}$/i.test(String(c || '')); }
function email_(e){ e = String(e || '').trim().toLowerCase(); return e.length <= 120 && /^[^\s@,;<>"'=]+@[^\s@,;<>"'=]+\.[^\s@,;<>"'=]+$/.test(e) && !/^[+\-]/.test(e) ? e : ''; }
function name_(n){ return String(n || '').replace(/https?:|www\./gi, '').replace(/[^\p{L}\p{M}\p{N} .'\-]/gu, '').replace(/^[\s'.\-]+/, '').replace(/\s+/g, ' ').trim().slice(0, 40); }
function keyOf_(color){ for(var k in COLORS) if(COLORS[k][0] === color) return k; return ''; }
function byCode_(c){ if(!goodCode_(c)) return null; var t = table_(LIST_TAB), row = find_(t, 'Code', String(c)); return row ? { t:t, row:row } : null; }
function room_(what){
  var p = PropertiesService.getScriptProperties(), k = 'count_' + what, v = String(p.getProperty(k) || '').split('|'), n = v[0] === today_() ? Number(v[1]) : 0;
  if(n >= NEW_PER_DAY) return false; p.setProperty(k, today_() + '|' + (n + 1)); return true;
}
function table_(name){
  var s = ss_().getSheetByName(name), v = s.getDataRange().getDisplayValues(), head = v[0];
  return { sheet:s, head:head, rows:v.slice(1).map(function(r, i){ var o = { _n:i + 2 }; head.forEach(function(h, j){ o[h] = r[j]; }); return o; }) };
}
function find_(t, col, val){ return t.rows.filter(function(r){ return r[col] === val; })[0] || null; }
function save_(t, row){
  var n = row._n || t.sheet.getLastRow() + 1, r = t.sheet.getRange(n, 1, 1, t.head.length);
  r.setNumberFormat('@').setValues([t.head.map(function(h){ return row[h] == null ? '' : String(row[h]); })]); row._n = n;
}
