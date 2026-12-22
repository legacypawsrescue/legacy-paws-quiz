# Partner rescues and the Fit Check

The Fit Check is an honest matching quiz. People answer questions about their home and their life, and they only see the dogs who would actually be safe and happy there, with the best fit for their life first.

Partner rescues can be in it too. Their adoptable dogs show up in everyone's results, they get their own link, and they can put the quiz on their own website.

## One system, start to finish

Everything runs from the Legacy Paws Front Door script (Helper sheet > Extensions > Apps Script > FrontDoor) and the dogs live in one place: the **FIT CHECK** tab of the Animal Database, ours and every partner's.

1. **A rescue applies.** They fill out the Front Door form and pick "Partner with us as a rescue or nonprofit." Besides their tax ID, they answer how they get to know a dog, where their dogs come from, whether dogs are vetted, spayed and neutered before adoption, how they choose adopters and whether dogs come back to them. They agree that every dog they add is really available, described honestly, and never from a breeder, puppy broker or auction.
2. **The script screens them.** It checks the tax ID on the public nonprofit list, and scores them like everyone else. Breeders, auctions, puppy brokers, or no vetting before adoption is a red flag and holds them for a person. First come, first served placement, no take-backs, or puppy-selling words ("reserve your puppy," "deposit," "AKC") turn it Yellow. They land in the Applications tab and in the **Partner Rescues** tab as Applied.
3. **We talk.** The Green welcome sends them Domenica's 30 minute booking link.
4. **Domenica approves them** by ticking **Fit Check approved** on their row in Partner Rescues. The script gives them a Fit Check ID and a private partner code, and emails their kit (the `partner_kit` wording on the Front Door tab): their link for adding dogs, their own Fit Check link and the code for their website. If the Email column is blank, Domenica's Desk gets a note instead.
5. **They add their dogs** with the Dog Archetype Assessment, using the private link from their kit. The dog goes live right away and Domenica's Desk gets a line in Chat. On the same page they can mark a dog adopted or take it down.
6. **To pause a partner,** untick Fit Check approved. Their dogs disappear from the Fit Check right away and their link stops working. Nothing is deleted. Tick it again and everything comes back.

An unapproved rescue can't add dogs. The assessment only puts a dog in the quiz when the rescue's ID and partner code match a row that is ticked Fit Check approved. Without that, finishing the assessment only sends the profile to us for review.

Our own dogs go in the same way. `team_add_dog_link` on the Front Door tab is our link for adding Legacy Paws dogs. To take any dog down by hand, untick Live on its row in the FIT CHECK tab. Memorial dogs never go in that tab.

## Bites, cats and sharing (added December 22, 2026)

**Bites.** The assessment asks if the animal has ever bitten a person or another animal hard enough to break the skin.

- **Yes:** they never go live from that page. If they were already listed, they come down first. Then a person at Legacy Paws decides. With the newest Front Door script they wait in the FIT CHECK tab with Live unticked and "HOLD" in Added by, and the team gets a note in Chat. Tick Live to approve. With an older script they land in QuizLeads tagged `BITE-HISTORY`.
- **Not sure:** they go live, and their story says we don't know.

**Cats and other pets.** The assessment starts with "Who are you adding?" Cats and other pets skip the personality questions and are matched only on who they can safely live with. The Emoji column says what kind they are: 🐱 is a cat, 🐾 is another pet, anything else is a dog. People only get asked "Who are you hoping to bring home?" once a cat or other pet is really available. Until then the quiz is the same as before.

**Sharing with partner rescues.** People who leave their email can check a box to share their name, email, phone and answers with our approved partner rescues. It's never checked for them. The answer is saved on the lead as `share-partners:yes` or `share-partners:no`, and at the front of `details` with the date. Only share people who said yes, and only with approved partners. If they change their mind, stop sharing and tell the partners who have it.

## The eight archetypes

| Archetype | In one line |
|---|---|
| The Shadow | Follows you room to room, wants to be wherever you are. |
| The Lap Anchor | Low-energy, happiest melted into your lap all evening. |
| The Porch Sitter | Slow mornings, short walks, a sunny spot to rest. |
| The Trail Buddy | Needs the long hike, the run, the job. |
| The Backyard Romper | Playful and bouncy, needs room and a fence. |
| The Slow-Trust Sweetheart | Shy at first, then completely devoted. |
| The Family Glue | Easygoing and kid-tolerant, rolls with a busy house. |
| The One-Person Dog | Bonds hard to one human. |

The safety answers decide **who sees** a dog. The archetype decides **how well they fit** and the order dogs appear in.

## The links

| What it is | Link |
|---|---|
| Front door (find a match, help with my dog, free cheat sheet) | `https://legacypawsrescue.github.io/legacy-paws-quiz/` |
| Fit Check, every approved rescue's dogs | `.../match.html` |
| A partner's own Fit Check link | `.../match.html?rescue=RESCUE-ID` |
| Partner page (what partners get, apply, website code) | `.../partners.html` |
| Help with my dog | `.../help.html` |
| Add dogs (partner's private link, from their kit) | `.../dog-archetype.html?rescue=RESCUE-ID&key=PARTNER-CODE` |

People who come in through a partner's link (for example `match.html?rescue=animalcity`) see every approved rescue's dogs, with that partner's dogs first and the partner's name at the top. Dogs from other rescues say who cares for them.

**On a partner's website.** Their kit has a code like this, and `partners.html` makes it for any ID:

```html
<iframe src="https://legacypawsrescue.github.io/legacy-paws-quiz/match.html?rescue=animalcity" title="Find your dog with the Fit Check" style="width:100%;max-width:720px;height:1150px;border:0;border-radius:16px;" loading="lazy"></iframe>
```

On Wix, Squarespace or WordPress it goes in an "Embed code" or "Custom HTML" block.

**Every application goes through Legacy Paws.** People choose adopt or foster at the start of the quiz. At the end they're sent to Legacy Paws' foster-to-adopt application (adopt) or foster application (foster), even if no dog matches yet. If a partner's dog caught their eye, they tap "I'm interested in [dog]" and mention that dog on the application. Legacy Paws gets to know them first, then makes the match together with the partner caring for that dog, so partners receive screened, interested people rather than cold applications.

## Turning it on (once)

1. Paste the updated Front Door script into the FrontDoor file and run `fdSetupAll`. It adds the Fit Check columns to Partner Rescues, makes the FIT CHECK tab in the Animal Database with our dogs already in it, and fills in `team_add_dog_link`.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the web app link.
3. Put that link in `PARTNER_API` in `shared.js`, and the form link in `FRONT_DOOR_URL`. From then on every dog comes from the FIT CHECK tab and `dogs.json` is only a backup.

## Dog fields (FIT CHECK tab)

- Status: `Available`, `Adopted` (moves into the success stories), `Resident` (never shown for adoption), `Removed`
- Archetype: `shadow`, `lap-anchor`, `porch-sitter`, `trail-buddy`, `backyard-romper`, `slow-trust-sweetheart`, `family-glue`, `one-person-dog`
- Not with: any of `young_kids`, `kids`, `dogs`, `cats`, `small_animals`, separated by commas
- Experienced only: ticked keeps the dog from first-time owners

## Where the leads go

Every finished quiz lands in the Legacy Paws QuizLeads collection with whether they want to adopt or foster (`intent:adopt`, `intent:foster`), the dogs they're interested in (`interested:biscuit`), the link they came in through (`via:animalcity`), and whether they clicked through to the application (`application-click`). Legacy Paws follows up first, then brings the partner in.

## Is the assessment page private?

It isn't linked from anywhere public and asks search engines not to list it. Without a partner code, finishing it only sends a profile to us for review. With one, it only works while that rescue is ticked Fit Check approved, so treat the kit link like a key and keep it within the partner's team. If a link ever gets out, clear the Partner code on their row and untick and tick Fit Check approved. They get a new code (the kit only goes out once, so send them the new link from the row).
