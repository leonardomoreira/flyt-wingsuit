# Flyt Wingsuit

**Every airline logo, ready to use.** Free logos for 3,000+ airlines: the **tail**, the **symbol** and the **full logo**, as SVG and PNG, with IATA / ICAO codes and brand colours. Also virtual airlines, aircraft and engine manufacturers, air forces, alliances, airports and more. By [Flyt](https://flyt.com.br).

![Flyt Wingsuit: tail logos of Emirates, LATAM, Lufthansa, Qantas, KLM, Turkish Airlines, Delta, Japan Airlines and British Airways](https://wingsuit.flyt.com.br/catalog/brand/og-image.png)

- 🔎 **Browse and download:** [wingsuit.flyt.com.br](https://wingsuit.flyt.com.br)- 📖 **Full guide:** [wingsuit.flyt.com.br/examples](https://wingsuit.flyt.com.br/how-to-use/)- 🐞 **Wrong logo or code?** [Open an issue](https://github.com/leonardomoreira/flyt-wingsuit/issues) or write to [hello@flyt.com.br](mailto:hello@flyt.com.br)

## What do you want to do?

| I want to… | Use |
| --- | --- |
| Download one logo | The [catalogue](https://wingsuit.flyt.com.br): search, click, download SVG or PNG. No code |
| Show logos on a web page | [CSS classes](#css-classes) or the [`<airline-logo>` tag](#the-airline-logo-tag) |
| Find airlines and logos in code | The [JavaScript API](#javascript) |
| Skip installing | The same files on the [CDN](#cdn-no-install) |

Each entry has three versions:

| Version | What it is | Size |
| --- | --- | --- |
| `tail` | A tail fin in the brand colours with the symbol on it | 512×512 |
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
| `flyt-wingsuit` | The JavaScript API, the `<airline-logo>` tag, the CSS classes and the data | 11 MB |
| `flyt-wingsuit-tail` | `logos/tail/`: every tail, SVG and PNG | 47 MB |
| `flyt-wingsuit-symbol` | `logos/symbol/`: every symbol, SVG and PNG | 91 MB |
| `flyt-wingsuit-logo` | `logos/full/`: every full logo, SVG and PNG | 113 MB |

Only want the image files of one version? Install just that package, for example `npm install flyt-wingsuit-tail`. Your visitors only download the files your pages show.

### CDN (no install)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flyt-wingsuit@1/css/flyt-wingsuit.min.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/flyt-wingsuit@1/flyt-wingsuit.js"></script>
<img src="https://cdn.jsdelivr.net/npm/flyt-wingsuit-tail@1/logos/tail/jetstar-jst.svg" alt="Jetstar" height="48">
```

The stylesheet and the tag load the images from the logo packages on the same CDN. A single image comes from its own package: `flyt-wingsuit-tail`, `flyt-wingsuit-symbol` or `flyt-wingsuit-logo`.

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

Bundlers move the code away from the images. Copy the `logos/` folder of each logo package into one folder of your public files (they do not overlap: together they make `logos/tail`, `logos/symbol` and `logos/full`) and tell the package where it is. The `<airline-logo>` tag uses the same setting, or its own `base` attribute.

```
mkdir -p public/flyt-wingsuit
cp -r node_modules/flyt-wingsuit-*/logos public/flyt-wingsuit/
```

With pnpm, add the logo packages to your own dependencies so they sit at the top of `node_modules`: `pnpm add flyt-wingsuit flyt-wingsuit-tail flyt-wingsuit-symbol flyt-wingsuit-logo` (keep them at the same version).

```js
import { setBase } from 'flyt-wingsuit';
setBase('/flyt-wingsuit/');   // the folder that has logos/ inside
```

Straight from `node_modules` or the CDN, nothing to set: each image is found in its package, next to `flyt-wingsuit`. In Node, `logoUrl()` gives a `file://` URL. Copying the packages yourself? Keep the four folders side by side, with their names, and nothing needs setting either.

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
## Good to know

- **Shared codes.** Airlines reuse IATA codes over the years, and some ICAO codes are shared. A code always gives the **active airline that has a logo**; `findAll(code)` lists them all.
- **Virtual airlines** often copy a real airline's code, so they are never found by code: use their name.
- **No SVG?** A few logos exist only as PNG: their `svg` is `null`, and `format: 'auto'` picks the PNG.
- **Tails.** A `realTail` depicts a documented livery. An `originalTail` is a concept inspired by the brand, used when a livery could not be confirmed or a virtual airline has its own design. Virtual airlines can also share a real airline’s tail. Both flags are false for generated fallback badges.

## Data

| File | What is in it |
| --- | --- |
| [data/airlines.json](data/airlines.json) ([CSV](data/airlines.csv)) | Airlines: codes, callsign, country, status, dates, alliance, hubs, website, logo files, colours |
| [data/organizations.json](data/organizations.json) | Manufacturers, air forces, alliances, authorities, groups, airports, space agencies |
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
    "tail":   { "png": "logos/tail/jetstar-jst.png",   "svg": "logos/tail/jetstar-jst.svg",   "kind": "generated", "fill": "#FF5111" },
    "colors": [{ "hex": "#FF5111", "name": "OrangeRed", "brand": true }]
  }
}
```

The `logo` paths are inside the logo packages (`logos/full/…` in `flyt-wingsuit-logo`, and so on), and also on the [site](https://wingsuit.flyt.com.br) at the same path.

`featured` marks the main airlines: the flag carrier and largest airlines of each country, the largest in the world, and the active members of Star Alliance, oneworld and SkyTeam, but not the subsidiaries that fly under their parent's brand (regional operators, country affiliates, cargo arms). Airlines without a logo are left out. The numbers of this version are in the `stats` field at the top of `data/airlines.json`.

## Licence and trademarks

- **Code and data:** MIT. The data comes from Wikidata (CC0), Wikipedia (CC BY-SA), OpenFlights (ODbL) and IVAO.
- **Logos:** they are trademarks of their owners, here only to identify them. This project gives no licence to use them: check each owner's brand guidelines before commercial use. See [LICENSE](LICENSE).
- **Not affiliated:** Flyt Wingsuit is not affiliated with, sponsored or endorsed by any airline or other organisation it shows.
- **Brand owners:** to have a logo removed or corrected, write to [hello@flyt.com.br](mailto:hello@flyt.com.br) or [open an issue](https://github.com/leonardomoreira/flyt-wingsuit/issues). Requests are handled promptly.
- **Terms:** using the site, the packages or the logos means accepting the [terms of use](https://wingsuit.flyt.com.br/terms-of-use/) (no licence to the logos, not for operational aviation use, no warranty). Privacy: [privacy policy](https://wingsuit.flyt.com.br/privacy-policy/) and [cookie policy](https://wingsuit.flyt.com.br/cookies-policy/) (the site sets no cookies).
- Image files carry no metadata (no text, dates, EXIF/XMP or editor data).
- The website fonts (Plus Jakarta Sans, JetBrains Mono) are OFL.
