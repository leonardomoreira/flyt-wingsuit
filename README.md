# Flyt Wingsuit

**An open-source toolkit for airline and aerospace logos.** Tail, symbol and full logo in SVG and PNG for airlines, virtual airlines, aircraft and engine manufacturers, air forces, alliances, airport operators and more, with CSS icons, a web component, a JavaScript API and IATA / ICAO data. Search by name, IATA or ICAO code. By [Flyt](https://flyt.com.br).

![Flyt Wingsuit: tail logos of Hawaiian Airlines, Qantas, JetBlue, LATAM, Air New Zealand, Avianca, EVA Air, Delta and Alaska Airlines](https://wingsuit.flyt.com.br/catalog/brand/og-image.png?v=5dea574a)

- 🔎 **Browse and download:** [wingsuit.flyt.com.br](https://wingsuit.flyt.com.br)
- 📖 **Full guide:** [wingsuit.flyt.com.br/how-to-use](https://wingsuit.flyt.com.br/how-to-use/)
- 🐞 **Wrong logo or code?** [Open an issue](https://github.com/leonardomoreira/flyt-wingsuit/issues) or write to [hello@flyt.com.br](mailto:hello@flyt.com.br)

## What do you want to do?

| I want to… | Use |
| --- | --- |
| Download one logo | The [catalogue](https://wingsuit.flyt.com.br): search, click, download SVG or PNG. No code |
| Show logos on a web page | [CSS classes](#css-classes) or the [`<airline-logo>` tag](#the-airline-logo-tag) |
| Find airlines and logos in code | The [JavaScript API](#javascript) |
| Skip installing | The same files on the [CDN](#cdn-no-install) |
| Put only some files in my site | [`npx flyt-wingsuit copy`](#copy-only-the-files-you-need) |

Each entry has three versions:

| Version | What it is | Size |
| --- | --- | --- |
| `tail` | The tail fin in the airline's livery | 512×512 |
| `symbol` | The brand symbol (for air forces, the roundel) | 512×512, transparent |
| `logo` | The full logo | up to 900 px wide |

## Install

```
npm install flyt-wingsuit
```

Also `yarn add`, `pnpm add` or `bun add`. ES module with TypeScript types (`require` also works on Node 20.19+ and 22.12+).

### The packages

`flyt-wingsuit` brings everything: it installs the three logo packages with it, at the same version.

| Package | What is in it | Size |
| --- | --- | --- |
| `flyt-wingsuit` | The JavaScript API, the `<airline-logo>` tag, the CSS classes and the data | 10 MB |
| `flyt-wingsuit-tail` | `logos/tail/`: every tail, SVG and PNG | 38 MB |
| `flyt-wingsuit-symbol` | `logos/symbol/`: every symbol, SVG and PNG | 77 MB |
| `flyt-wingsuit-logo` | `logos/full/`: every full logo, SVG and PNG | 128 MB |

Only want the image files of one version? Install just that package, for example `npm install flyt-wingsuit-tail`. Your visitors only download the files your pages show. To put only some of the files in your own site, [copy just those](#copy-only-the-files-you-need).

### CDN (no install)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flyt-wingsuit@1/css/flyt-wingsuit.cdn.min.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/flyt-wingsuit@1/flyt-wingsuit.js"></script>
<img src="https://cdn.jsdelivr.net/npm/flyt-wingsuit-tail@1/logos/tail/jetstar-jst.svg" alt="Jetstar" height="48">
```

The stylesheet and the tag load the images from the logo packages on the same CDN. On a CDN, use `flyt-wingsuit.cdn.min.css`: it loads the images of its own version, so the stylesheet and the logos always match. A single image comes from its own package: `flyt-wingsuit-tail`, `flyt-wingsuit-symbol` or `flyt-wingsuit-logo`.

## CSS classes

Add one stylesheet, then a class per logo, by IATA code, ICAO code or name (slug):

```html
<link rel="stylesheet" href="node_modules/flyt-wingsuit/css/flyt-wingsuit.min.css">

<i class="al al-tail al-la"></i>        <!-- LATAM tail (IATA code) -->
<i class="al al-symbol al-dlh"></i>     <!-- Lufthansa symbol (ICAO code) -->
<i class="al al-logo al-jq"></i>        <!-- Jetstar full logo -->
<i class="al al-logo al-boeing"></i>    <!-- brands without codes: by name -->
```

The icon is as tall as the text around it (1em). Useful extras:

| Class | Does |
| --- | --- |
| `al-size-lg`, `al-size-2x` … `al-size-10x` | Bigger (also `al-size-xs`, `-sm`, `-xl`) |
| `al-plate` | A light plate behind the logo (`al-on-dark` for a dark one) |
| `al-brand-bg`, `al-brand-text`, `al-brand-border` | Use the brand colour (also in the CSS variable `--al-color`) |

Sizes are `al-size-2x` and not `al-2x` because `2X`, `SM`, `LG` and `XL` are real airline codes.

## The `<airline-logo>` tag

```html
<script type="module" src="node_modules/flyt-wingsuit/flyt-wingsuit.js"></script>

<airline-logo code="AF" size="48"></airline-logo>
<airline-logo code="QFA" variant="symbol" size="48"></airline-logo>
<airline-logo code="boeing" size="32"></airline-logo>
```

| Attribute | Values | Default |
| --- | --- | --- |
| `code` | IATA, ICAO, slug or name | required |
| `variant` | `tail`, `symbol`, `logo` | `tail` (other brands: `logo`) |
| `size` | height in px, or any CSS length | `1em` |
| `format` | `auto`, `svg`, `png` | `auto` |
| `alt` | alternative text | the name |

An unknown code shows the code on a grey plate (and the tag gets a `missing` attribute).

## JavaScript

```js
import { findAirline, findAll, logoUrl, logoPath } from 'flyt-wingsuit';

findAirline('JQ');          // by IATA code
findAirline('JST');         // by ICAO code
findAirline('Jetstar');     // by name (case and accents ignored)
// → { name: 'Jetstar', iata: 'JQ', icao: 'JST', country: 'AU', active: true, color: '#FF5111', … }

logoUrl('JQ');                                      // URL of the tail
logoUrl('JQ', { variant: 'symbol' });               // the symbol
logoUrl('JQ', { variant: 'logo', format: 'png' });  // the full logo as PNG
logoPath('JQ');                                     // 'logos/tail/jetstar-jst.svg' (in flyt-wingsuit-tail)
findAll('AR');                                      // every airline that has used the code AR
```

Also exported: the lists `airlines`, `featured` (the main airlines), `organizations` (manufacturers, air forces…) and `virtualAirlines`, and `PACKAGES` (the package of each version). Types: [index.d.ts](index.d.ts).

In React:

```jsx
import { findAirline, logoUrl } from 'flyt-wingsuit';

export function AirlineTail({ code, size = 32 }) {
  const airline = findAirline(code);
  return airline ? <img src={logoUrl(code)} alt={airline.name} height={size} /> : <span>{code}</span>;
}
```

### With Vite, webpack and other bundlers

Bundlers move the code away from the images. Copy the logos into one folder of your public files with the package's command, and tell the package where it is. The `<airline-logo>` tag uses the same setting, or its own `base` attribute.

```
npx flyt-wingsuit copy public/flyt-wingsuit
```

```js
import { setBase } from 'flyt-wingsuit';
setBase('/flyt-wingsuit/');   // the folder that has logos/ inside
```

Run it again after updating the package. Straight from `node_modules` or the CDN, nothing to set: each image is found in its package, next to `flyt-wingsuit`. In Node, `logoUrl()` gives a `file://` URL. Copying the packages yourself? Keep the four folders side by side, with their names, and nothing needs setting either.

### Copy only the files you need

`npx flyt-wingsuit copy <folder>` writes `<folder>/logos/tail`, `logos/symbol` and `logos/full`, every file by default, with `DISCLAIMER.md` and `THIRD_PARTY_NOTICES.md` beside them (keep those with the files). Copy only what your pages use:

| Option | Copies |
| --- | --- |
| `--variant tail` | Only the tails. Also `symbol` or `logo`, or a list: `--variant tail,symbol` |
| `--format auto` | The SVG of each logo, or its PNG when it has no SVG: what `logoUrl()` and the tag load by default |
| `--format svg` | SVG files only. |
| `--format png` | PNG files only. Then ask for PNG: `logoUrl(code, { format: 'png' })` or `<airline-logo format="png">` |

```
# copy only the SVG tails
npx flyt-wingsuit copy public/flyt-wingsuit --variant tail --format auto
```

It copies into the folder and never deletes, so after changing the options, empty the folder first. With pnpm, run it as `pnpm exec flyt-wingsuit copy …`; with Yarn, `yarn flyt-wingsuit copy …`. `npx flyt-wingsuit --help` lists the options. In a `postinstall` script, leave out `npx`: `"postinstall": "flyt-wingsuit copy public/flyt-wingsuit --format auto"`.

## Image files

Every file is at `logos/<tail|symbol|full>/<name>.<svg|png>`, in its package:

| Version | Package | File |
| --- | --- | --- |
| `tail` | `flyt-wingsuit-tail` | `logos/tail/<name>.svg` |
| `symbol` | `flyt-wingsuit-symbol` | `logos/symbol/<name>.svg` |
| `logo` | `flyt-wingsuit-logo` | `logos/full/<name>.svg` |

```html
<img src="node_modules/flyt-wingsuit-tail/logos/tail/jetstar-jst.svg" alt="Jetstar" height="48">
```

With a bundler, import the file: `import tail from 'flyt-wingsuit-tail/logos/tail/jetstar-jst.svg'` (with pnpm, add `flyt-wingsuit-tail` to your own dependencies first: pnpm only lets a project import its direct dependencies).

Find the name in the [catalogue](https://wingsuit.flyt.com.br), or from a code in [data/by-iata.json](data/by-iata.json) and [data/by-icao.json](data/by-icao.json).

## Airplane icons

The [website](https://wingsuit.flyt.com.br/airplane-icons/) also has an icon of every aircraft type in ICAO Doc 8643, seen from above with the nose up: airliners, business jets, general aviation, helicopters, military aircraft and more, in four colours (yellow, natural, white and black), SVG and PNG. They are original, simplified drawings by Flyt, made for maps, logbooks and lists, and free to use with credit ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)): “Airplane icons by Flyt (https://wingsuit.flyt.com.br), CC BY 4.0”. The optional [flyt-wingsuit-aircraft](https://wingsuit.flyt.com.br/how-to-use/#aircraft-npm) package includes SVGs, CSS, data and a typed JavaScript API. Download PNGs from the catalogue by name or ICAO designator (`A320`, `C172`, `R44`). The list, with categories and models, is in [aircraft.json](https://wingsuit.flyt.com.br/data/aircraft.json).

```sh
npm install flyt-wingsuit-aircraft
```

```js
import { findAircraft, aircraftUrl } from 'flyt-wingsuit-aircraft';
findAircraft('A320')?.name; // Airbus A320
aircraftUrl('A320', { color: 'natural' }); // Absolute URL of the SVG
```

### Change the icon colour

Use **Copy SVG** on an aircraft page and paste the SVG inline. The primary fill can follow the surrounding text colour, with separate controls for outlines, panels and glass.

```css
.flyt-aircraft {
  color: #ffcc00;
  --flyt-color: currentColor;
  --flyt-line: #503e13;
  --flyt-detail: #725400;
  --flyt-glass: #282537;
}
```

SVGs loaded with `<img>` keep their own palette. For a solid silhouette, host `logos/aircraft/icons.css` next to the `yellow/` directory on the same origin. The icon inherits the font size and colour.

```html
<link rel="stylesheet" href="/logos/aircraft/icons.css">
<i class="flyt-plane flyt-a320" role="img" aria-label="Airbus A320" style="color: #ffcc00; font-size: 48px"></i>
```

## Good to know

- **Shared codes.** A primary assignment takes precedence over an alternate. Active holders come first within each group. The catalogue, CSS and `findAirline` use the same preferred match. Use `findAll(code)` for the other holders, including historical aliases.
- **ICAO designators.** The ICAO index also covers organizations with operational designators, such as Embraer (`EMB`). These entries have a logo and a symbol. Virtual airline codes belong to their simulation network and stay outside both indexes.
- **Virtual airlines** often copy a real airline's code, so they are never found by code: use their name.
- **Formats.** Every design is available in SVG and PNG. The default `format: 'auto'` prefers SVG.

## Data

| File | What is in it |
| --- | --- |
| [data/airlines.json](data/airlines.json) ([CSV](data/airlines.csv)) | Airlines: codes, callsign, country, status, dates, alliance, hubs, website, logo files, colours |
| [data/organizations.json](data/organizations.json) | Manufacturers, air forces, alliances, authorities, airline groups, aircraft lessors, aviation services (airport operators, maintenance, booking systems…), space agencies |
| [data/virtual-airlines.json](data/virtual-airlines.json) | Virtual airlines, by network |
| [data/by-iata.json](data/by-iata.json), [data/by-icao.json](data/by-icao.json) | Code → name of the files |

One airline:

```json
{
  "slug": "jetstar-jst",
  "name": "Jetstar",
  "iata": "JQ", "icao": "JST", "callsign": "JETSTAR",
  "country": "Australia", "country_code": "AU",
  "status": "active", "founded": 2003, "ceased": null,
  "featured": true,
  "logo": {
    "full":   { "png": "logos/full/jetstar-jst.png",   "svg": "logos/full/jetstar-jst.svg" },
    "symbol": { "png": "logos/symbol/jetstar-jst.png", "svg": "logos/symbol/jetstar-jst.svg", "kind": "icon" },
    "tail":   { "png": "logos/tail/jetstar-jst.png",   "svg": "logos/tail/jetstar-jst.svg" },
    "colors": [{ "hex": "#FF5111", "name": "OrangeRed", "brand": true }]
  }
}
```

The `logo` paths are inside the logo packages (`logos/full/…` in `flyt-wingsuit-logo`, and so on), and also on the [site](https://wingsuit.flyt.com.br) at the same path.

`featured` marks the main airlines: the flag carrier and largest airlines of each country, the largest in the world, and the active members of Star Alliance, oneworld and SkyTeam, but not the subsidiaries that fly under their parent's brand (regional operators, country affiliates, cargo arms). Airlines without a logo are left out. The numbers of this version are in the `stats` field at the top of `data/airlines.json`.

## Licence and trademarks

- **Software:** the JavaScript API, its types, the web component, the command line and the stylesheets are open source under the [MIT License](LICENSE), by FLYT Simulations Ltda.
- **Data:** compiled from Wikidata (CC0), Wikipedia (CC BY-SA), OpenFlights (ODbL) and IVAO, and made available under the Open Database License (ODbL) 1.0. Credits: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **Logos:** trademarks of their owners, shown for identification. Flyt prepares and standardises the files; some started from an existing reference, credited when its licence asks for it. The underlying trademarks, logos and brand identities remain their owners', and Flyt claims no rights in them. FLYT grants no licence for them, and making a file available does not authorise any use: you are responsible for obtaining the permission your use requires. Some files adapt artwork under a licence that asks for credit: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Read [DISCLAIMER.md](DISCLAIMER.md).
- **Airplane icons**: original drawings by Flyt, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Use them freely, with credit.
- **Not affiliated:** Flyt Wingsuit is an independent project, not affiliated with, sponsored or endorsed by any airline or other organisation it shows. Tail designs are simplified representations, not official artwork.
- **Brand owners:** to have a logo corrected or removed, [open an issue](https://github.com/leonardomoreira/flyt-wingsuit/issues) or write to [hello@flyt.com.br](mailto:hello@flyt.com.br).
- **Website:** the [terms of use](https://wingsuit.flyt.com.br/terms-of-use/) cover the website only and add no conditions to these licences. Privacy: [privacy policy](https://wingsuit.flyt.com.br/privacy-policy/) and [cookie policy](https://wingsuit.flyt.com.br/cookies-policy/) (the site sets no cookies).
- Image files carry no metadata (no text, dates, EXIF/XMP or editor data).
- The website fonts (Plus Jakarta Sans, JetBrains Mono) are OFL.
