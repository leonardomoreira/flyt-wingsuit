# flyt-wingsuit-aircraft

Top-down aircraft icons for maps, flight logs and lists. This standalone package includes four SVG palettes, CSS silhouettes, ICAO type data and an ESM API with TypeScript declarations. It has no runtime dependencies.

```sh
npm install flyt-wingsuit-aircraft
```

## Look up an aircraft

```js
import { findAircraft, aircraftPath, aircraftUrl } from 'flyt-wingsuit-aircraft';

findAircraft('a320')?.name;                         // Airbus A320
aircraftPath('A320');                               // logos/aircraft/yellow/a320.svg
aircraftUrl('A320', { color: 'natural' });          // Absolute URL beside the module
aircraftUrl('A320', { base: '/assets' });           // /assets/logos/aircraft/yellow/a320.svg
```

The lookup accepts ICAO type codes in either case. Unknown codes and unsupported colours return `null`. Choose `yellow` (default), `natural`, `white` or `black`. Import `aircraft`, `categories` and `colors` to browse the catalogue, or read `flyt-wingsuit-aircraft/data/aircraft.json`. Length and span are in metres and can be absent. Span is rotor diameter for helicopters and gyroplanes. Measurements can vary by model. These drawings and data are for display.

Use Node.js 20.10+ or a browser with JSON import attributes. In Node, the default URL is a file URL. With a bundler, copy the required `logos/aircraft/` files under your public assets folder and pass its URL as `base`. For a single image, bundlers that import SVGs as URLs can load just that file.

```js
import airplane from 'flyt-wingsuit-aircraft/logos/aircraft/natural/a320.svg';
```

## Colour a silhouette

Import `flyt-wingsuit-aircraft/css` in a CSS-aware bundler. For plain HTML, serve `logos/aircraft/icons.css` beside its `yellow/` directory.

```html
<link rel="stylesheet" href="/logos/aircraft/icons.css">
<i class="flyt-plane flyt-a320" role="img" aria-label="Airbus A320"
   style="font-size:48px;color:#2563eb"></i>
```

For a multicolour icon, paste the SVG inline and set `--flyt-color`, `--flyt-glass`, `--flyt-line` and `--flyt-detail` on `.flyt-aircraft`. [Try the examples](https://wingsuit.flyt.com.br/how-to-use/#aircraft-colour) or [download PNGs from the catalogue](https://wingsuit.flyt.com.br/airplane-icons/).

## Credit

Airplane icons by [Flyt](https://wingsuit.flyt.com.br), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Flyt and indicate changes. Software is licensed under MIT and the database under ODbL 1.0. See [LICENSE](LICENSE), [data credits](THIRD_PARTY_NOTICES.md) and [DISCLAIMER.md](DISCLAIMER.md).
