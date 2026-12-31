# What's new in the Fit Check

Newest first. Read this before you build, so nothing gets built twice.

## December 31, 2026

**The ending sends people down the right road now.** Before, everybody got the adoption application, match or not.

- Wants to adopt, and a dog here is safe and fits: the adoption application, for that dog.
- Wants to foster: the foster application.
- Nobody fits: the waiting list, and a sheet to take to a shelter. No application.
- Nobody fits and they're ready today: the sheet first, then the waiting list.
- Safety always comes before color.

**Every ending has the same three things at the bottom.** The Dog Parent Cheat Sheet, help with the dog they have now, and the way back to us if they adopt somewhere else.

**Cuddlers find Piper.** The Trail Buddy words don't say "not a couch companion" anymore. Piper's card says Piper loves the couch, and snugglers match with Piper when it's safe.

**Piper needs kids to be 12 or older.** The kids question asks about the youngest now: 12 or older, 6 to 11, or under 6. Only Piper's match changes. The age is one number, `LP_BIG_KID` in `roads.js`.

**Love on Both Ends.** Three new questions about touch: the couch, a dog who walks away, and 2 AM. If they need their sleep, one more: could somebody else get up? It's a note for the conversation. It never hides a dog and never beats a safety rule. We don't say it predicts a match, because nobody has proven that. No dog has had the petting check yet, so the page says we're still learning.

**New look.** The front page and the Fit Check use the brand colors and fonts.

### Which files

| File | What's in it |
|---|---|
| `roads.js` | The rules. Who's safe, who fits, which road, and the touch note. No page code, so you can reuse it. |
| `match.html` | The questions and the endings |
| `print.html` | The sheet for the shelter, with the wallet card |
| `list.html` | "My dog came home," and the page people get from our emails |
| `waitlist/Code.gs` | The waiting list. Emails stay off until Domenica turns them on. |
| `archetypes.js` | One line changed, in the Trail Buddy |
| `shared.js` | Talks to the waiting list |
| `brand.css`, `scene.js` | The new look |
| `ROADS.md` | How it all fits together |
| `tests/` | Run these after you change a rule |

### Not built yet

- Everybody in the house taking it
- The petting check and a dog's own "how I say I love you" page. A dog behavior pro needs to look at that first.
- The questions about the first week and the dog you already have
