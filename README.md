# Jack's Games

Small, calm games for young children. No ads, no purchases, no tracking,
no accounts, no links out. Each game is a single self-contained web page
that also installs as its own app and works offline.

## Games

| Game | Play | What it is |
|---|---|---|
| Rainbow Bottles | [Play](https://clzendejas.github.io/jacks-games/rainbow-bottles/) | Pour colors between bottles until every bottle holds one color. |
| Jack's Reading Adventures | [Play](https://clzendejas.github.io/jacks-games/reading-adventures/) | Learn to read in small steps. Sound Pals, where letter pals say their sounds, Word Slide, where sliding under a word blends it, Word Builder, where he hears a word and spells it with letter pals, and Story Time, short books whose pictures appear once each page has been read. Spoken prompts throughout. |
| Jack's World | [Play](https://clzendejas.github.io/jacks-games/jacks-world/) | A blocky 3D town builder. Paint the land by number, then build one thing a day: something needed, something fun, or something beautiful. |
| Jack's Hero Squad | [Play](https://clzendejas.github.io/jacks-games/hero-squad/) | A hero adventure. Walk across islands, cliffs, stairs and bridges and pick your fights: you beat any monster whose number is not bigger than yours, and its number is added to yours. Grow big enough to beat the boss. No energy, timers or packs. |
| Turtle Club | [Play](https://clzendejas.github.io/jacks-games/turtle-club/) | Care for two turtles, one day at a time. Three helping hands a day go to food, a clean pond, play and a safe home, and morning surprises ask for a choice. Keep them happy and safe, build their home up to a turtle mansion, dig a nest, help the eggs hatch, then raise the babies with a swim lesson every day until they are grown. |
| Jack's Build Crew | [Play](https://clzendejas.github.io/jacks-games/build-crew/) | Pick a project and build it one job at a time: a house (8 jobs), a playground, a school and a swimming pool (20 jobs each), with nine trucks from bulldozer to water truck. Every job is the same loop: earn fuel with small adding and taking-away puzzles, load supplies by finding the word that matches the picture, do the job, wash the truck, and park it in the right numbered bay. The jobs themselves are pushing, sorting, digging, pouring, lifting with a crane, tapping numbers in order, tracing a line and painting. Finished builds hang in a gallery. Everything is drawn in code, so there are no picture files. |
| Dino Quest | [Play](https://clzendejas.github.io/jacks-games/dino-quest/) | A kart racer with six dinosaur drivers on jungle, volcano and glacier tracks. Math happens in the garage, not in the race: right answers earn power that upgrades a dino's speed, turbo and grip. In a race you steer, grab eggs for a turbo, shield or roar, and dodge mud. Three driving levels make the corners harder and the rivals faster. |
| Truck Cards | [Play](https://clzendejas.github.io/jacks-games/truck-cards/) | Go Fish and Memory with a deck of ten painted construction trucks, four of each. Pick one to three computer friends and one skill level for all of them: easy guesses, medium remembers some of what it sees, expert remembers nearly all of it. Go Fish is played in pairs, and every player's matched pairs stay on show as small cards. |
| Logan's Coloring Book | [Play](https://clzendejas.github.io/jacks-games/logans-coloring-book/) | Twenty-eight pictures in five books (zoo animals, princesses, unicorns, under the sea, yummy treats). Paint by numbers, or color freely. Paint stays inside the lines. |

## Install on a tablet or phone

**iPad / iPhone:** open a game's Play link in Safari, tap Share, then
"Add to Home Screen". Open it once while online so it is saved for
offline play.

**Android / Fire tablet:** open the Play link in the browser and choose
"Add to Home screen" or "Install app" from the menu.

Each game installs separately, with its own icon.

## How the games are built

One folder per game. Each folder holds an `index.html` with all the code
and styles inline, a web app manifest, icons, and a small service worker
for offline play. There is no build step and there are no dependencies.

Jack's Hero Squad gets its levels from `tools/build_hero_levels.py`, which
plays out every order of moves and keeps only levels that can never leave
the player stuck.

Logan's Coloring Book keeps its pictures as separate files, one folder per
book under `logans-coloring-book/packs/`. They are drawn by
`tools/build_coloring_pages.py`; to add a picture or a book, add it there
and run the script.

## Sounds and fonts

The letter sounds, spoken prompts and words in Jack's Reading Adventures are a parent's own recordings,
The words read aloud in Story Time (`reading-adventures/sounds/story/`) are generated speech, not a recording of a person.
shared under the same MIT license as the code. The letters are set in Andika
(SIL Open Font License), a typeface made for early readers. The words on
the crates in Jack's Build Crew use it too. Jack's World
uses three.js (MIT) for its 3D scene. Dino Quest uses Lilita One
and Nunito (both SIL Open Font License); its dinosaurs, scenery and skies are
AI-generated paintings. Truck Cards uses the
same two typefaces, and its trucks, crew and backgrounds are AI-generated
paintings too.

## License

MIT. Use these, change them, and share them with your own kids.
