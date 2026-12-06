# Changelog

Every version of Amelia, newest first. The current version is the `version`
field in `package.json`; this file is the history. A test fails if the two
disagree. Shown in the app under the settings gear → Version history.

## [0.14.5] - 2026-12-06

Database migrations are now checked automatically for security and numbering mistakes before they ship.

- **Automated SQL migration checks:** unit tests now verify sequential migration numbering, row-level security on every new table, pinned `search_path` on SQL functions, `UPDATE` policies on soft-deletable tables, and explicit access rules on new tables without needing Docker.

## [0.14.4] - 2026-12-06

Changing reminder thresholds offline now shows a clear offline message, and unused code and dictionary keys are blocked automatically.

- **Clear offline message in Settings:** saving feeding or nap reminder intervals without a connection now explains that they can only be changed online, instead of showing a raw database error.
- **No unused locals or orphaned translations:** TypeScript now rejects unused locals and parameters, and unit tests fail if a dictionary key in `en`/`es` is unused anywhere in the app.

## [0.14.3] - 2026-12-06

Editing entries in History now shares the same validation and layout as Feeding, Diapers, and Sleep.

- **Consistent edit validation in History:** editing a feeding, diaper, nursing, or sleep entry in History now rejects end times before start times and future timestamps, matching the section pages.
- **No more overflowing edit buttons:** the shared edit panel wraps 3-button pickers cleanly inside their cards, and a unit test prevents future 3-button rows from omitting `row-wrap`.

## [0.14.2] - 2026-12-06

Version history now opens offline like the rest of the app, and all screens share a single route list.

- **Version history works offline:** `/version` is now warmed after sign-in and precached by the service worker (`amelia-v7`).
- **Single route list:** auth middleware, offline warming, and the service worker precache are checked against the same route table so new pages can't be missed.

## [0.14.1] - 2026-12-06

Deleted sleep sessions can no longer be closed again by a device event, and database access rules are enforced automatically.

- **Device sleep events ignore deleted sessions:** an incoming sleep-end event from the home monitor skips soft-deleted sessions and surfaces read errors instead of ignoring them.
- **Automated data-access guardrails:** lint and unit tests now keep database queries out of route handlers and UI files, block browser code from importing server-only database modules, and check soft-delete filtering on every read.

## [0.14.0] - 2026-10-08

The next bottle now comes with a recipe, and the app keeps track of Similac.

- **A recipe for the next bottle** on Today: how much breast milk and how much Similac, using
  cold milk that hasn't expired, oldest first, and how many feeds the cold milk covers. "Crying"
  asks for just 1 oz more when the last feed ended less than 2 hours ago. You can set a fixed
  amount of formula. Everything can still be changed before logging.
- **Cooling:** freshly pumped milk shows "Cooling · ready ~HH:MM" for an hour. If you've
  checked it, "It’s cold" marks it ready. It still expires 4 days after pumping.
- **Combine bottles:** pour cold, unexpired bottles into one. It takes the earliest expiry and
  the others become free. You can undo it while the milk it received is still there.
- **Similac stock:** log a purchase (6 × 8 oz by default), "Open a Similac", and see how much
  is left, how much a day you use and when to buy more. An open bottle lasts 48 hours; after
  that it says "Expired" with a Discard button. Formula never blocks a feed.
- **Started bottle:** what was left over in a bottle is good for an hour. After that Today says
  it's no longer good and offers to discard it.
- **Menus no longer hide under the bottom bar:** the ⋯ menu on the last rows of History opens
  upwards, only one menu can be open at a time, and the shortcut arrow on a card no longer sits
  on top of its first line. The current page in the menu and "Delete" are easier to read.
- In Settings, the room-temperature and freezer rules moved under "Not used yet".

## [0.13.0] - 2026-10-06

Breast milk is now kept in the app bottle by bottle, in your reusable bottles.

- **Log each pumping session left and right**, each side in oz or ml on its own. A side that
  gave nothing stays empty. Then pick which bottle the milk went into, M1 to M6: none is picked
  for you, and a bottle that still has milk in it can't be chosen until it's used up, thrown out
  or its session is deleted. How many bottles you have is in Settings → Milk storage → Milk
  bottles.
- **See what there is:** the Milk page shows the breast milk that can still be used, bottle by
  bottle, with when it was put in the fridge and when to use it by. Fridge milk lasts 4 days from
  when pumping started (you can change that in Settings → Milk storage).
- **Expired and Discard:** once a bottle's milk is past its time it says "Expired", stops
  counting and isn't offered for feeds. "Discard" throws all of it out, frees the bottle and adds
  it to the "Discarded milk" total on the Milk page; each one is listed in History too. It asks
  first, because it can't be undone.
- **Each bottle suggests itself on Today:** the amount of the last bottle, using the oldest milk
  first and topping up with formula. You can change it before logging.
- **Note what was left over.** Bottles have an optional "Left over" field, in oz or ml. It's only
  for the numbers: that milk doesn't go back to any bottle and isn't counted as discarded.
- **Correct a past bottle from History or Feeding:** time, breast milk, formula and left over.
  Before saving it tells you which bottles the milk goes back to or comes out of; if there isn't
  enough, or that milk had already expired at that time, it says so and saves nothing.
- **Older bottles show an estimated split**, like "≈ 1.5 oz breast milk + 1.5 oz formula
  (estimated)", worked out from the pumping logged back then.
- **Works offline like the rest of the app**, marked "Not synced yet" until it syncs. If two
  phones put milk in the same bottle, the second one is told so and can log it again in another.

## [0.12.3] - 2026-10-06

- **Nothing in the app changed.** The project notes now say the phone comes first, then the
  touchscreen at the changing table, then the wall screen, where Amelia is one panel of the Home
  Assistant dashboard instead of taking over the whole screen.
- The notes about the nursery camera are corrected: it's a Reolink E1 Zoom, and the software that
  watches it runs on the NUC.

## [0.12.2] - 2026-10-06

- **Nothing in the app changed.** Behind the scenes, the project now needs Node 24 LTS to build
  and run, because the version of the package manager it uses can't run on Node 20.

## [0.12.1] - 2026-10-05

- **The changing-table screen can update itself.** Its new firmware is published here, and the
  screen picks it up over WiFi within the hour, without being plugged into a computer. This
  first one is a small test that the updates arrive.

## [0.12.0] - 2026-10-05

The touchscreen at the changing table can now talk to the app.

- **Diapers can be logged from a device.** A small screen by the changing table
  (or a Shortcut) can log a wet, dirty or both diaper with one tap, and it shows
  up in History like any other entry. If the wifi drops in the middle and the
  screen tries again, the diaper is still logged only once.
- **A device can read what's going on.** The screen can ask what is running
  right now, when the last feed ended, when the next one is due and when the
  last diaper was, so it shows the same numbers as Today on the phone.
- Each screen gets its own key that only allows what it needs, and it can be
  switched off without touching anything else.

## [0.11.0] - 2026-10-04

Editing moves to one place, so the screens you log from stay clean.

- **History now has a "⋯" button on each entry instead of Edit and Delete on
  every line.** Tap it to fix the time, the amount, the side or the duration of
  an entry, or to remove it. The list reads like a list again rather than a row
  of buttons.
- **Pumping sessions can be corrected from History.** They now show up there
  with everything else, and the same "⋯" fixes the side, amount, notes or time,
  or removes the session — which also takes it out of the stash total, and the
  confirmation says so.
- **Milk is just for logging and looking.** The session list there no longer has
  Edit and Delete beside every entry; the corner button on the list goes
  straight to History, where they live now.
- **A plan for a small touchscreen at the changing table is written down.** It
  would start and stop nursing and log diapers with one tap, and show what is
  running. Nothing is built yet: the plan is there to be agreed on first.

## [0.10.7] - 2026-09-25

Nothing in the app changed here either. A correction to the notes.

- **The bottom bar on the iPhone is not fixed.** The last release said the third
  attempt was measured but unconfirmed; it has now been tried on the phone and
  the bar still starts slightly raised, exactly as before. The notes said
  "unconfirmed" where they should say "still happening", so they now say it. No
  fourth attempt was made by guessing: there is a diagnostic build instead, kept
  apart from the app, that shows on the phone's own screen what it is measuring
  and when.

## [0.10.6] - 2026-09-25

Nothing in the app changed. This one is written down for the people who keep it
running.

- **The first backup of the real database now exists, and it is written down how
  to make the next one.** Until today there was no copy of Amelia's data
  anywhere. There is one now — made by hand, kept off this server — and the
  steps to repeat it are recorded, along with what is still missing: nothing
  makes the next copy on its own, and the plan the database runs on does not
  make them either. The two ways out are laid out with their trade-offs; neither
  is chosen here.

## [0.10.5] - 2026-09-25

Housekeeping you cannot see, on the machinery underneath.

- **Security update of the framework the app is built on.** A scan reported 35
  known problems in the libraries Amelia depends on, three of them rated
  critical. Almost all of them were fixed in a newer version of that framework,
  so the app moved up to it: 2 remain, both rated moderate, both in a testing
  tool that never ships to the phone or the wall screen.

  Nothing about the app changed on purpose — same screens, same data, same
  behaviour. Two of the three critical ones could not have been reached here at
  all (one only affects servers running Windows; the other needs an image
  feature this app does not use), but they are patched anyway rather than
  argued with.

## [0.10.4] - 2026-09-25

One fix, on the third attempt at the same thing.

- **The bottom bar sits on the edge of the screen on short screens.** On an
  iPhone with the app installed, the bar was born a few pixels above the
  bottom edge and settled on its own at the first scroll. Two earlier attempts
  today did not fix it, and the report that finally explained why was more
  specific: it only happened where the page content does not fill the height
  of the screen — Today, Growth and Doctor when they are empty or nearly so.
  On a short page, one number decides where the bar lands, and both earlier
  attempts asked the browser for that number at the one moment it does not
  know it yet. The app now measures the window itself, and measures it again
  whenever the window changes, so a bar that starts in the wrong place
  corrects itself instead of staying wrong for the rest of the session. It
  does not re-measure while you are typing in a field, so the keyboard never
  drags the bar up over what you are writing.

  Worth saying plainly: this could not be confirmed on the machine that built
  it. The bug only shows in Safari on a real iPhone, and no browser available
  there reproduces it. What was verified is that nothing else moved.

## [0.10.3] - 2026-09-25

Two fixes about things that were hard to hit or spilled off the card.

- **Every button and link is now at least 44 by 44 pixels.** Several of them
  were text with no padding, so the area that actually responded to a tap was
  only as big as the word: the "lb / in" switch on Growth was 18 pixels tall,
  the "Need an account? Sign up" link on the sign-in screen the same, "Edit"
  on every log row was 33 pixels wide, and the oz/ml switch on Today was 36.
  They are all comfortably tappable now. Growth and the sign-in screen are a
  little taller as a result; nothing else moved.
- **Milk: the Left / Right / Both row no longer spills off its card.** On the
  wall screen in Spanish the three buttons did not fit the column and ran
  over the edge of the card. They now wrap onto a second line instead.

## [0.10.2] - 2026-09-25

One security fix. Nothing about the app itself changed.

- **The server can no longer be started listening on anything but
  `127.0.0.1`.** `next dev` and `next start` bind to every interface when no
  `-H` is given, which on this VPS means the public internet. It happened
  twice — on 23 September, because the `start` script had no `-H`, and on 24
  September, because the flag was pointed at the Docker bridge by hand — and
  both times it was the machine's port watchdog that found it. Both commands
  now go through `scripts/next-loopback.mjs`, which supplies `-H 127.0.0.1`
  when it is missing and refuses a `-H` that is not loopback before any port
  is opened; `pnpm exec next`, `npx next` and `./node_modules/.bin/next` are
  covered as well.

## [0.10.1] - 2026-09-25

Three fixes, all reported from real use.

- **The "ago" line on Today's Feeding card now counts from when the feeding
  ended, not from when it began.** A 45-minute breast feed that had just
  finished said "1h 35m ago"; it now says "50m ago". The same instant also
  decides *which* feeding is the latest, so a bottle logged in the middle of
  a longer breast feed no longer takes its place on the card.
- **The bottom bar no longer starts up a few pixels above the bottom edge.**
  On an iPhone with the app installed, opening it from cold left the bar
  floating just above the edge until the first scroll. The bar is now
  anchored to the window in a way that does not wait for the browser to
  settle.
- **Statistics: the week picker no longer touches the first card.** The two
  cards sat edge to edge; they are now separated by the same gap the other
  cards use.

## [0.10.0] - 2026-09-24

Today counts down to the next feeding and the next nap on times you choose,
the next doctor appointment shows up before it happens, Statistics finally
draws something, and the appointments can be subscribed to from a real
calendar app.

- **The next feeding and the next nap are now a real countdown.** They used
  to be a guess averaged from the last six gaps. Now they come from two
  thresholds you set — every 3 hours for feeding, 2 hours awake before a nap,
  by default — and they count from when the last one **ended**, not when it
  started: a 40-minute feed is not due three hours after it began.
- **Those two thresholds are shared by the whole family**, not set per
  device like the theme and the language. Both parents see the same numbers,
  and they are in Settings.
- **A notification when one of them runs over**, repeating every half hour
  until something is logged. It stops on its own as soon as you log the feed
  or start the nap.
- **The next doctor appointment appears on Today** when it is less than 36
  hours away, with how long is left and who it is with. It disappears on its
  own afterwards, and a notification arrives a day before.
- **Statistics draws the week now.** Pick a week of Amelia's life — week 1,
  2, 3… counted from her birthday — and each section shows its totals and a
  chart of the week: feedings, diapers and sleep day by day, and her weight
  across every measurement so far. This is what the screen promised when it
  was added and could not do yet.
- **The same week picker replaces the "last 7 days" totals** on Feeding,
  Diapers and Sleep. The last-24-hours card and the log underneath are
  unchanged.
- **The doctor appointments can be subscribed to from a phone or computer
  calendar.** Settings has a link you create once; anything you add or change
  shows up there. The link is the only thing protecting it, so it is shown
  once and can be replaced at any time — replacing it stops the old one
  working immediately.

## [0.9.0] - 2026-09-23

A Statistics screen joins the bottom bar, "today's" totals become the last
24 hours, amounts are always shown in ounces, and a session that is running
can have its start moved back.

- New Statistics screen, reachable from the bottom bar and from the Menu. It
  has nothing drawn in it yet and says so; the totals stay on each section's
  page until the charts exist.
- The phone's bottom bar is four buttons now — Today, Milk, Stats, Menu —
  and the Menu lists all ten screens in one column.
- The short totals on Feeding, Diapers and Sleep count the **last 24 hours**
  instead of since midnight, and say so. A feed at 11 pm still counts at
  1 am. The 7-day totals and the log below are unchanged: the log is still
  grouped by the day things happened.
- Amounts are shown in ounces everywhere. The oz/ml switch left Settings;
  instead, the bottle field has its own oz/ml toggle for the number you are
  typing right now, and it goes back to ounces after every entry. Nothing
  already logged changes.
- "Reset milk total" is gone from Settings. A reset done earlier still
  applies to the Milk total.
- "Solid" is no longer offered when logging a feeding. Solids already logged
  stay in the log, in History and in the totals, and can still be corrected.
- While a feeding or a sleep is running, you can type how many minutes
  earlier it really started and move the start back — as many times as you
  need. It refuses a start more than 4 hours back at once, or more than
  12 hours back in total, and it says why.
- Moving a start back now checks the session is still running first. If the
  other phone already stopped it, nothing is written and the screen says so
  instead of quietly stretching a finished session.
- Today no longer says "The log starts here" while it is still loading. A
  household with entries never sees that message.
- The oz/ml toggle is now as tall as the field and the button beside it, so
  it can be hit as easily one-handed.
- In Spanish, the bottle row fits on one line on the wall screen again, so
  the three cards on Today stay the same height as in English.
- Fixed: on an iPhone the bottom bar used to come loose while scrolling and
  float over the middle of the list, dropping back to the edge when you let
  go. It now stays at the bottom edge the whole time, and it no longer jumps
  when a screen finishes loading.
- Today shows the age on its own line under the name again, instead of
  beside it.

## [0.8.0] - 2026-09-23

Settings gets its own screen, the Menu becomes a plain list, and the two
screens that start out empty now say what goes in them.

- Everything that used to live inside the Menu's drop-down — the theme, the
  language, the nursing alerts, the oz/ml switch, "Reset milk total" and
  signing out — is now a screen of its own, Settings. Nothing is in both
  places: the Menu is navigation and nothing else.
- The Menu is a single column now, one screen per row with its icon:
  Feeding, Diapers, Sleep, Milk, Growth, Doctor, History, Settings. It used
  to be two columns of eight. The version number sits at the foot of it, and
  tapping it still opens the version history.
- The Menu button in the bottom bar has a new icon: three upright bars. The
  sliders icon it had now marks Settings, which is what it actually means.
- Growth and Doctor no longer leave half the screen blank before anything is
  logged. Each one now centres a short note in that space saying what will
  show up there. With entries logged, the screens are unchanged.
- Moving between screens fades in instead of snapping. On a quick load the
  word "Loading…" no longer flashes at all; on a slow one it fades in too.
  The bottom bar never moves.
- Today's three cards drop the "Totals and log →" line at the bottom. The
  arrow in the corner of each card still opens the same page.
- The preview server now listens only on this machine. It was reachable from
  the network, which it never should have been.

## [0.7.0] - 2026-09-22

The bottom bar on a phone is down to two buttons, Today and Menu, and the
long-nursing alert now has something that actually sets it off.

- The phone's bottom bar has two buttons instead of six: Today, and Menu.
  Menu holds every other screen — Feeding, Diapers, Sleep, Milk, Growth,
  Doctor, History and Version history — plus the theme, the language, the
  nursing alerts and the rest of the settings. Each button is now half the
  width of the screen, so it is hard to miss one-handed in the dark.
  Feeding, Diapers and Sleep had no menu entry at all until now.
- On a tablet or the wall screen the top row of tabs is unchanged.
- Today's three cards line up: each one has a small corner button that opens
  its page, and side by side on the wall they are all the same height.
- Today's heading puts the name and the age on one line, with today's date
  on the right instead of above everything.
- Moving between screens no longer empties the window. The bottom bar used
  to disappear along with the content while the next screen loaded; it now
  stays put.
- Nursing alerts: a subscription the push service keeps turning away is
  dropped after three checks in a row, but only while other devices are
  still getting the notification — if every device is turned away at once,
  nothing is deleted, because that is a server misconfiguration and not a
  dead phone.

## [0.6.0] - 2026-09-22

Today is down to three cards, each with its own page of totals, and this
device can be told when nursing runs long.

- Today now shows three cards — Feeding, Diaper and Sleep — each with the
  last one that was logged and a link to its own page. The list of
  everything logged today, and the next appointment, are no longer on
  Today; the full list still lives on History, and appointments on Doctor.
- New Feeding, Diaper and Sleep pages: how much today and over the last 7
  days — feedings by kind, bottle total, time at the breast, diapers by
  kind, time asleep and naps — with every entry underneath.
- On those pages an entry can be corrected or removed, one at a time, and
  a removed one stops counting toward the totals without disappearing
  from the database.
- "Log a past one" on each page replaces "Log a missed session" on Today,
  and it can also log something that is still running — a nursing session
  or a sleep that started a while ago and hasn't ended. It won't let you
  open a second one while one is already running.
- The totals say so when they include something that hasn't synced yet,
  and show "—" instead of a made-up number when this device has nothing
  saved and no connection.
- The three new pages open without a connection, like the rest.
- New in the settings gear: Nursing alerts. Turned on, this device gets a
  notification when a nursing session has been running for 30 minutes and
  nobody has stopped it — once per session, written in the language this
  device is set to. It says why it can't be turned on where it can't
  (a browser without notifications, an iPhone until Amelia is added to
  the Home Screen, notifications blocked for the site). Signing out turns
  it off on that device. **Not arriving by itself yet:** something has to
  ask the server to check every minute, and that piece isn't set up.
- Next feeding is no longer predicted while a nursing session is running.

## [0.5.0] - 2026-09-22

The app opens without a connection, and syncing no longer gets stuck.

- Entries saved without a connection no longer clash or block syncing when
  they're sent again after reconnecting — with two tabs open, or when the
  answer from the server got lost on the way back.
- A tab stuck on a request no longer holds up the others, and syncing tries
  again by itself, also on bad wifi that the device still calls connected.
- If the server rejects a saved entry, the warning names it and lets you
  discard it, after a confirmation that says exactly what will be lost; the
  entries behind it then sync.
- The Nursing and Sleep cards on Today show "Not synced yet" too.
- A nursing or sleep session that's still running now shows up in Today — at
  the top, even if it started before midnight — and in History.
- On History, an edit made without a connection is marked "Not synced yet"
  right away.
- Opening the app without a connection shows what this device last saw, with a
  note saying from when, or a clear message if nothing is saved yet — instead
  of sending you to the login page.
- After you sign in, the app's pages open without a connection.
- The copy saved on this device is erased when you sign out.

## [0.4.3] - 2026-09-21

History and Today stay put when the connection drops.

- On History and on Today, the list no longer goes blank while you're offline:
  what was last loaded stays on screen, and anything added, corrected or
  deleted without a connection shows "Not synced yet" until it reaches the
  server.
- Today no longer loses the running nursing timer, the last diaper, the last
  sleep or the next appointment while you're offline, so it never offers to
  start a second session while one is still running.
- A nursing or sleep session started without a connection shows as running on
  Today right away, and the buttons are ready for the next tap without waiting.
- History now shows the sync bar, says so if something couldn't sync, and after
  an edit or delete without a connection says it was saved on this device
  instead of just "Saved".
- An entry that finishes syncing while a page is loading is no longer shown
  twice.

## [0.4.2] - 2026-09-21

Easier to read in the dark theme, and Growth is honest about what hasn't synced.

- In the dark theme, the "Stop nursing" button, the breast side next to the
  timer, the weight gain on Growth, past appointments on Doctor and the hint
  text inside fields are easier to read.
- Past appointments are a little less faded in both themes, so their date and
  details stay readable.
- In the light theme, text fields and the Theme and Language switches are back
  to their soft blush color instead of white.
- A measurement added, corrected or deleted on Growth without a connection now
  shows "Not synced yet" until it reaches the server, and the list no longer
  goes blank while you're offline.
- After you cancel or save an edit on Growth, Milk or History, the keyboard
  focus goes back to that entry's Edit button.
- On a tablet or the wall screen, the settings button uses the same icon as the
  phone's bottom bar.
- The appointment type picker on Doctor keeps its full size on an iPhone.
- On an iPhone, the app now keeps its content clear of the notch, the status bar
  and the home indicator.

## [0.4.1] - 2026-09-21

Calmer wording in Spanish and a white background in the light theme.

- In Spanish, diapers are now "Mojado", "Sucio" and "Mojado y sucio", in the
  same plain tone as "Wet", "Dirty" and "Both" in English.
- The light theme's page background is white instead of blush. Cards, buttons
  and the rest of the pastel colors are unchanged; text fields and the Theme
  and Language switches in the settings menu are white too, and their hint
  text is easier to read.

## [0.4.0] - 2026-09-21

Amelia speaks Spanish, and date fields stay inside their card on an iPhone.

- The whole app is available in Spanish: sign-in, Today, Milk, Growth, Doctor,
  History, the menus and the sync messages. By default it follows the
  device's language; pick System, English or Español under the settings gear
  to choose for this device.
- Dates and times read the Spanish way in Spanish, on a 24-hour clock. In
  English they stay as before, with small fixes: "1 month old" instead of "1
  months old", and proper apostrophes.
- These release notes stay in English, and so do the technical details some
  error messages carry. The calendar that pops up from a date field follows
  the phone's own language.
- Date and time fields on an iPhone no longer run past the right edge of
  their card (confirmed on a real iPhone).

## [0.3.1] - 2026-09-21

Easier to get around on a phone.

- On a phone, the tabs move to a bar at the bottom of the screen, within reach
  of your thumb, with an icon and a name for each one. All five tabs and the
  settings gear fit on one line; tablets and the wall screen are unchanged.
- History no longer repeats the kind of entry: "Diaper · Wet" instead of
  "Diaper · Diaper · wet", and "Nursing · Left side" instead of "Nursing ·
  Nursed · left".

## [0.3.0] - 2026-09-21

A light, pastel theme, and a tidier app on both the phone and the wall screen.

- A light theme in soft pastels, alongside the dark one. Pick Light, Dark or
  System under the settings gear; each device remembers its own choice.
- Only one entry can be edited at a time, so a second form or a delete
  confirmation never opens on top of unsaved changes.
- The settings menu closes when you tap anywhere else or press Escape.
- Even spacing across screens: the Doctor headings, the "Log a missed
  session" button and the History times no longer crowd what is next to them.
- Edit and Delete are easier to hit with a thumb.

## [0.2.0] - 2026-09-21

Devices get their own keys, growth entries can be fixed, and the development
database stops answering on the internet.

- Each device — the nursery computer, a phone Shortcut — now has its own key,
  tied to one family and revocable on its own. The shared device passwords are
  gone.
- Sleep events and the quick nursing toggle can only land on a baby of the
  family the device belongs to.
- A growth measurement can be edited or deleted from the Growth page. Editing
  the notes no longer nudges the weight by rounding.
- Version history, here, under the settings gear.
- The local development database only listens on this machine.

## [0.1.0] - 2026-09-20

The first version that tracks a baby end to end.

- Nursing, bottle, solids, diapers and sleep from the dashboard, with the next
  feeding and nap predicted.
- Milk pumping, growth, doctor appointments, and a full history with edit and
  delete.
- Installs as an app and keeps working on bad wifi: entries wait on the device
  and sync when it's back, marked "not synced yet" until then.
- Two parents, each with their own login; one family never sees another's data.
