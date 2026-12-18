# Escapement

An interactive guide to mechanical watches. Wind the crown, flip the watch over, and follow the gears from the mainspring to the hands. Each tour highlights the parts in motion. You can lift the decorative plate, hide the rotor, or slow the escapement to one tenth of its usual speed.

## Three watches, three experiments

| Watch | Movement | Seconds hand | Try this |
| --- | --- | --- | --- |
| Omega Speedmaster | 3861 · manual · 3 Hz | 6 steps/s | Start the chronograph, flip the watch, and press the upper pusher again. Watch the clutch disengage. Use the lower pusher to reset. |
| Omega Aqua Terra | 8900 · automatic · 3.5 Hz | 7 steps/s | Click the rotor on the back to wind the watch. Hide it to see the winding gears underneath. |
| Tudor Black Bay Pro | MT5652 · automatic · 4 Hz | 8 steps/s | Jump the local hour across midnight. The date changes while the yellow GMT hand keeps home time on the 24-hour bezel. |

Each full swing of the balance produces two beats. Open the **Balance** step and slow the movement to see how those beats become steps of the seconds hand.

## Run locally

Install [Bun](https://bun.sh/) and [Node.js](https://nodejs.org/) 22.12 or newer. From the project root, run

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. The site runs entirely in the browser.

| Command | Result |
| --- | --- |
| `bun run test` | Runs the test suite with Node’s built-in test runner. |
| `bun run build` | Builds the site in `dist/` and creates a self-contained `dist/Escapement.html`. |
| `bun run preview` | Serves the production build locally after building. |

**To share an offline copy**, send just `dist/Escapement.html`. It includes the styles and JavaScript and opens directly in a browser.

## Controls

- **Explore** · Pick a model and choose **Start tour**. Use **Previous**, **Next**, or any segment of the progress indicator to change lessons.
- **Inspect** · Drag the watch sideways past 10° to flip it, or use the flip button. Scroll or pinch over the watch to zoom.
- **Set the crown** · Tap to cycle through positions, or drag horizontally away from the case to pull it out and toward the case to push it in. Drag vertically to turn it. The crown also works from the back.
- **Use the keyboard** · Tab to the crown. Enter or Space cycles positions, left and right move it in or out, and up and down turn it.

| Crown position | Speedmaster | Aqua Terra and Black Bay Pro |
| --- | --- | --- |
| Locked | — | Tap or pull to unlock |
| Winding | Wind by hand | Wind by hand |
| First click out | Set time | Jump local hours and change the date across midnight |
| Second click out | — | Set time, including the GMT reference on the Black Bay Pro |

All three watches share the same local time and date. Each keeps its own power reserve. To see the date disc move, set an automatic watch to 23:45 and advance the hands through 00:01. The disc moves halfway before snapping into place.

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

Escapement is an independent educational project. The movement layouts, winding rates, crown actions, and date change are simplified for exploration. The Black Bay Pro uses an illustrative cutaway to show the mechanism behind its solid caseback.
