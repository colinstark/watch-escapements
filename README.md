# Escapement

Why does the Speedmaster’s long seconds hand stand still while the watch is running? Where does an automatic watch get its energy? How can the hour hand jump to a new time zone without changing home time?

**Escapement** is an interactive guide to eight watches. Operate the controls on the watch itself, then flip it over to see which parts move. Each guided tour follows energy from the mainspring through the gear train to the escapement or Spring Drive regulator.

[Open the live guide](https://colinstark.github.io/watch-escapements/) · [Quick start](#quick-start) · [Watch experiments](#watch-experiments) · [Controls](#controls) · [Project guide](#project-guide)

Choosing a watch updates the URL so you can reload or share it. For example, use `?watch=hydroconquest` in the web guide or `#watch=hydroconquest` in the offline HTML file.

## Quick start

Install [Bun](https://bun.sh/) and [Node.js](https://nodejs.org/) 22.12 or newer.

```sh
git clone https://github.com/colinstark/watch-escapements.git
cd watch-escapements
bun install --frozen-lockfile
bun run dev
```

Open the URL Vite prints in the terminal. Pick a model and choose **Start tour**, or select a segment of the progress indicator to jump straight to a mechanism.

**Prefer an offline copy?** Run `bun run build` and open `dist/Escapement.html` directly in a browser. That one file includes the artwork, styles, and JavaScript. You can share it without a server or an internet connection.

### Publish to GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds, and publishes the standalone guide as `index.html`. This needs Settings → Pages → Source set to "GitHub Actions".

`bun run deploy` is the manual fallback: it publishes the current working tree to the `gh-pages` branch, which only takes effect if Pages is set to deploy from that branch.

## Watch experiments

| Watch | Calibre | Winding | Balance frequency | Seconds hand |
| --- | --- | --- | --- | --- |
| Omega Speedmaster | 3861 | Manual | 3 Hz | 6 steps/s |
| Omega Aqua Terra Shades 38 mm | 8800 | Automatic | 3.5 Hz | 7 steps/s |
| [Tudor Black Bay 54](https://www.tudorwatch.com/en/watches/black-bay-54/m79000n-0001) | MT5400 | Automatic | 4 Hz | 8 steps/s |
| Tudor Black Bay Pro | MT5652 | Automatic | 4 Hz | 8 steps/s |
| Oris Big Crown Pointer Date Bullseye | 754-1 | Automatic | 4 Hz | 8 steps/s |
| Longines Conquest | L888.5 | Automatic | 3.5 Hz | 7 steps/s |
| Longines HydroConquest 39 mm | L888.5 | Automatic | 3.5 Hz | 7 steps/s |
| Grand Seiko Snowflake | 9R65 | Automatic | No balance | Continuous glide |

Each complete oscillation of the balance produces two beats. On the **Balance** or **Escapement** step, slow the escapement to 0.1× to follow the release of each tooth. The watch continues to keep time at its normal rate.

### Speedmaster · Time an event

Watch the small seconds hand at nine o’clock. Press the upper pusher to start the central chronograph hand. Flip the watch and press the same pusher again to see the clutch disengage. Press the lower pusher while stopped to reset the chronograph. The small seconds hand keeps running throughout.

### Aqua Terra · Follow the winding gears

Open the **Rotor** step and click the semicircular weight to spin it. Watch the gears near its pivot as the rotor winds the mainspring. Hide the rotor to trace the winding train underneath, then show it and spin it again.

### Black Bay 54 · Time an interval

Open `?watch=black-bay-54` and drag the bezel counterclockwise until its triangle lines up with the minute hand. Read elapsed minutes from the bezel as the hand moves. Each click represents one minute.

### Black Bay Pro · Change time zones

Unlock the crown, pull it out one click, and turn it to jump the local hour. Compare the short hour hand with the yellow GMT hand against the 24-hour bezel. Only the local hand jumps. Cross midnight in both directions to see which time controls the date.

### Oris Big Crown Pointer Date Bullseye and Longines Conquest · Compare calendars

Tap the locked crown twice, then drag up to advance the date. On the Oris, follow the red tip around the outer scale. Switch to the Conquest to read the same date through the window at six. Try advancing from 31 to 1 without moving the hour hand.

### Grand Seiko Snowflake · Follow the glide wheel

Watch the blue seconds hand glide, then open **Glide wheel** and slow the movement to 0.1×. The wheel normally turns eight times per second. A quartz reference and electromagnetic brake regulate its speed. Open **Power reserve** and wind the crown to move the indicator toward the full 72-hour mark.

## Controls

| Action | Mouse or touch |
| --- | --- |
| Turn the Black Bay 54 bezel | Drag counterclockwise or tap for one of 60 clicks. With the bezel focused, press Enter or Space. |
| Turn the HydroConquest bezel | Drag the black ring counterclockwise or tap for one of 120 clicks. With the bezel focused, press Enter or Space. |
| Flip the watch | Drag the dial sideways past 10° or use the flip button. |
| Zoom | Scroll or pinch over the watch, or use the − and + buttons. |
| Move the crown | Tap to cycle through positions. Drag away from the case to pull it out or toward the case to push it in. This works from either face. |
| Turn the crown | Drag vertically. In the winding position, drag upward to add power. |
| Inspect the movement | Flip to the back and use the layer controls to hide the decorative plate or rotor where available. |

### Crown positions

| Position | Speedmaster | Black Bay Pro | Aqua Terra, Oris, Longines and Grand Seiko | Black Bay 54 |
| --- | --- | --- | --- | --- |
| Locked | — | Tap or pull to unlock | Tap or pull to unlock | Tap or pull to unlock |
| Winding | Wind by hand | Wind by hand | Wind by hand | Wind by hand |
| First click out | Set time | Jump local hours and change the date across midnight | Advance the date | Set time |
| Second click out | — | Set home time | Set time | — |

**Keyboard** · Tab to the crown. Press Enter or Space to cycle positions. Once unlocked, use ← and → to move the crown and ↑ and ↓ to turn it.

**If the seconds hand stops**, check the crown first. Pulling it all the way out pauses the movement for precise setting. Push it back in to resume. If the power reserve is empty, wind the watch.

All eight models share local time and date, and each keeps its own power reserve. To observe the date disc, set the Aqua Terra to 23:45 and advance the hands minute by minute. The disc reaches the halfway point at midnight and snaps into place at 00:01.

## Development

| Command | Result |
| --- | --- |
| `bun run dev` | Starts the Vite development server. |
| `bun run test` | Runs the test suite with Node’s built-in test runner. |
| `bun run build` | Produces the static site in `dist/` and the offline HTML file. |
| `bun run preview` | Serves the production build locally after building. |

## Project guide

The page starts in [index.html](index.html). [src/main.js](src/main.js) connects SolidJS signals, the tour, and the watch controls. The artwork is generated as layered SVGs with CSS transforms for depth. Anime.js drives the rotor, and the browser’s Web Animations API handles flips and model fades.

| To change… | Start here |
| --- | --- |
| Model specs and tour text | [src/lessons.js](src/lessons.js) |
| Layout, typography, and responsive styles | [src/style.css](src/style.css) |
| Winding, power reserve, beat rates, and date changes | [src/mechanics/](src/mechanics/) |
| Pointer, touch, and keyboard controls | [src/interactions/](src/interactions/) |
| A specific case, crown, or dial | [src/rendering/models/](src/rendering/models/) |
| Watch assembly and movement artwork | [watch.js](src/rendering/watch.js) and [movement.js](src/rendering/movement.js) |
| Shared SVG shapes, finishes, and depth layers | [svg.js](src/rendering/svg.js), [finishing.js](src/rendering/finishing.js), and [depth.js](src/rendering/depth.js) |
| Regression tests | [tests/](tests/) |
| Offline HTML packaging | [scripts/standalone.js](scripts/standalone.js) |

When editing the artwork, keep SVG IDs unique across both faces. Moving parts such as the rear crown need their gradients and clip paths in the same SVG so they stay visible when the opposite face is hidden.

## About the simulation

Escapement is an independent educational project. The movement layouts, winding rates, crown actions, and date change are simplified for exploration. The Black Bay Pro, Black Bay 54 and HydroConquest use illustrative cutaways to show the mechanisms behind their solid casebacks.
