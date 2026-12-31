# Which road somebody goes down

| They say | We find | They get |
|---|---|---|
| Foster | anything | The foster application. Never the adoption one. |
| Adopt | A dog here is safe for their house and fits | The adoption application, for that dog |
| Adopt | Nobody fits | The waiting list, with the take-along sheet under it. No application. |
| Adopt, ready right now | Nobody fits | The take-along sheet first, with the waiting list under it. No application. |

- The rules are in `roads.js`. Safety first, then color.
- A dog can fit more people than their color says. That's `LP_DOG_NOTES` in `roads.js` (Piper: cuddlers too). Keep `ALSO` in `waitlist/Code.gs` the same.
- Every ending finishes with the cheat sheet, help with the dog they have, and the way back to us (`beforeYouGo` in `match.html`).
- Touch (Love on Both Ends) is a note, never a gate. `LP_DOG_NOTES.love` stays empty until somebody has done the petting check on that dog.
- A dog with no color yet doesn't match anybody until it has one.
- `print.html` is the sheet. `list.html` is "my dog came home," and the page people get from our emails.
- `waitlist/Code.gs` is the waiting list. The steps to set it up are at the top of the file. Its emails are OFF until somebody turns the switch ON in its sheet.

## Going live, in this order
1. Set up the waiting list script and get its web app link.
2. Paste the link into `WAITLIST_API` in `shared.js`.
3. Read the emails, then turn the switch ON.
4. Merge this branch into `main`. That's what puts it on the website.

Before the link is in, sign-ups land in the Wix quiz leads tagged `waiting-list`, and somebody has to email them by hand.

## Checking it
`node tests/roads.test.js`, `node tests/waitlist.test.js`, `node tests/clicks.test.js` (the last one needs jsdom). None of them send anything.
