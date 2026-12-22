# House 3D navigator

A walkable 3D model of a two-storey house in Haryana (45'-6" × 36'-6" plot-facing plan, road on the south, helper lane on the east), built with three.js as a single HTML page. Start at the street gate, walk in, open doors, climb the stairs, switch on lights and look at the 2D plans drawn from the same model.

Design variants live as **git branches**. One page (`dist/index.html`) shows a branch tree at the top and loads any branch.

## Live site

Every push to any branch rebuilds the whole site with GitHub Actions (`.github/workflows/pages.yml`) and publishes it to the `gh-pages` branch, served by GitHub Pages at https://deepanshu18099.github.io/house-3d-navigator/.

## Run it

```bash
./build.sh                 # builds index.html for the branch you have checked out
open index.html            # any modern desktop browser (three.js loads from cdn.jsdelivr.net)

python3 release.py         # builds every branch into dist/branches/<name>.html plus the tree shell dist/index.html
```

`release.py` reads each branch's `branch.json` (name, parent, title, notes) to draw the tree.

## Controls

| Key / control | Does |
|---|---|
| W A S D, drag | walk, look around |
| Space | jump |
| E | light switch nearest to you |
| F | open / close the main entrance's wooden doors (`glass-doors` branch) |
| M | tape measure |
| P | 2D plans: ground floor, first floor, site (furniture and dimensions toggles, PNG download, print) |
| Walk / Drone / Lighting | modes; Lighting opens the lighting lab (sun by month and time for Haryana, 29°N, panels per room, daylight, bounce light) |
| Wall colours | Plain, Terracotta & sand, Sage & linen, Indigo & ivory (live, every branch) |
| Chaukhat (door frames) | black, off-black, brown or cream granite, wood, metal (one frame on every door) |

## Branches

| Branch | Parent | What it changes |
|---|---|---|
| `main` | – | Base: ground floor as drawn, first floor with two bedroom suites, open area over the hall, site with two MS gates |
| `mirror-stairs` | `main` | Reversed U-stair: long flight from the lounge line, short flight arriving on the kitchen side |
| `washroom-from-hall` | `mirror-stairs` | Common washroom door from the lounge corner by the TV wall |
| `glass-doors` | `washroom-from-hall` | Glass + wooden main door, wider windows, closed first-floor hall with a jangla, curtains on the stair windows, room layouts reworked |

Tags `archive/colours-*` keep the three earlier colour-theme branches (now replaced by the Wall colours switch).

A correction to the base goes on `main` and is merged into every branch tip (`main → mirror-stairs → washroom-from-hall → glass-doors`).

## Source layout

The page is concatenated by `build.sh` from these parts:

| File | Contents |
|---|---|
| `p0_head.html` | page head, styles, HUD markup, import map |
| `p1_core.js` | renderer, textures, materials, geometry batching helpers |
| `p2_plan.js` | rooms, walls and openings traced from the drawing (45.5 px = 1 ft) |
| `p3_build.js` | doors, windows, chaukhats, slabs, stairs, railings |
| `p4_interior.js` | furniture and fittings |
| `p5_site.js` | plot, road, lane, gates, planting, facade |
| `p6_nav.js` | walking, collision, drone view, minimap, room cards |
| `p7_light.js` | lighting lab, reflection / bounce probe, tape measure |
| `p75_theme.js` | wall colour and chaukhat switches |
| `p8_plan.js` | 2D plan sheets |
| `p9_start.js` | start screen and boot |

`tools/` holds the headless-Chrome helpers used while building it (`shot.py` for screenshots, `plan_export.py` for high-resolution plan sheets, `tests/` for scripted walks). They expect Playwright and a local copy of three.js; adjust the paths at the top of each script.
