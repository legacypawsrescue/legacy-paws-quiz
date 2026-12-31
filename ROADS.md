# Which road somebody goes down

| They say | We find | They get |
|---|---|---|
| Foster | anything | The foster application. Never the adoption one. |
| Adopt | A dog here is safe for their house and fits | The adoption application, for that dog |
| Adopt | Nobody fits | The waiting list, with the take-along sheet under it. No application. |
| Adopt, ready right now | Nobody fits | The take-along sheet first, with the waiting list under it. No application. |

- The rules are in `roads.js`. Safety first, then color.
- A dog can fit more people than their color says. That's `LP_DOG_NOTES` in `roads.js` (Piper: cuddlers too). Keep `ALSO` in `waitlist/Code.gs` the same.
- Piper needs kids to be 12 or older. The age is one number, `LP_BIG_KID` in `roads.js`. Kids 6 to 11 still match dogs who are fine with them.
- Every ending finishes with the cheat sheet, help with the dog they have, and the way back to us (`beforeYouGo` in `match.html`).
- Touch (Love on Both Ends) is a note, never a gate. `LP_DOG_NOTES.love` stays empty until somebody has done the petting check on that dog.
- A dog with no color yet doesn't match anybody until it has one.
- `print.html` is the sheet. `list.html` is "my dog came home," and the page people get from our emails.
- `waitlist/Code.gs` is the waiting list. The steps to set it up are at the top of the file. Its emails are OFF until somebody turns the switch ON in its sheet.

## The waiting list
It runs in Domenica's Google and saves to a private sheet. People get saved whether or not emails are on. The emails stay off until the switch on the "Start here" tab says ON, and only Domenica turns that on.

If the list can't be reached, sign-ups land in the Wix quiz leads tagged `waiting-list`, and somebody has to email them by hand.

If you change `waitlist/Code.gs`, it has to be pasted into the Google script and deployed again. Pushing it here doesn't do that.

## When you change a .js or .css file
Change the `?v=1231` after its name in the html pages too, or people who were just here keep getting the old one for a while.

## Putting the old one back
The version from before the roads is on the `before-roads` branch.

## Checking it
`node tests/roads.test.js`, `node tests/waitlist.test.js`, `node tests/clicks.test.js` (the last one needs jsdom). None of them send anything.
