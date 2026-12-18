# Hockey Prep

A band, hip and power training plan for ball hockey. It runs as an installable web app with no build step.

- **Guided workout.** One move at a time, with a moving demo, the sets and reps for your week, a rest clock, and timers for holds and intervals.
- **A season calendar.** The app runs date-based phases from December 17 to a tournament on May 7: ease-offs before tryouts on January 10, 17 and 31, a strength block, a power block with running, and a taper. Each phase sets the sets and reps, how many gym days there are, and the rest days. Edit `SEASON` in `data.js` to move a date.
- **Daily hips.** A ten-minute at-home session with a mini band for the days between gym sessions: active mobility first, then activation. It uses drills taught by Don Zerio and Dr. Mat Frankel, and the gym days include hip strength moves from Kaylee Weaver.
- **Coaching for every move.** Set-up, how to do it, what you should feel, common mistakes, and easier or harder versions.
- **Works offline** once it is on your home screen. Progress is stored on the device only.

## Live site
https://abeahmed118-png.github.io/workout-plan/

Served by GitHub Pages from the `main` branch, root folder (repo Settings > Pages).

## Add it to your home screen
- iPhone: open the link in Safari, tap Share, then Add to Home Screen.
- Android: open it in Chrome, open the menu, then Install app.

## Files
- `index.html`, `styles.css`, `app.js`: the app.
- `data.js`: the exercises and the weekly plan. Edit this to change the programme.
- `engine.js`, `anims.js`: the figure animations.
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`: offline support and install details.

The typeface is Archivo, used under the SIL Open Font License.

## History
This replaced the earlier "Hockey Peak Plan" single-page app, which is still in the git history (commit 634d5f1).
