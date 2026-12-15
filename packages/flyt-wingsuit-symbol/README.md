# flyt-wingsuit-symbol

The **symbols (the roundel, for air forces)** of [Flyt Wingsuit](https://wingsuit.flyt.com.br): every airline logo, ready to use. SVG and PNG, 512×512, transparent.

Most projects install [`flyt-wingsuit`](https://www.npmjs.com/package/flyt-wingsuit), which brings this package and finds the files by IATA or ICAO code, with CSS classes, a web component and a JavaScript API. Install this one alone when you only need these files:

```
npm install flyt-wingsuit-symbol
```

Every file is at `logos/symbol/<name>.svg` (and `.png`). The name is in the [catalogue](https://wingsuit.flyt.com.br), or comes from a code in [`flyt-wingsuit/data/by-iata.json`](https://github.com/leonardomoreira/flyt-wingsuit/blob/main/data/by-iata.json).

```html
<img src="node_modules/flyt-wingsuit-symbol/logos/symbol/emirates-uae.svg" alt="Emirates" height="48">
<img src="https://cdn.jsdelivr.net/npm/flyt-wingsuit-symbol@1/logos/symbol/emirates-uae.svg" alt="Emirates" height="48">
```

The logos are trademarks of their owners, here only to identify them: this project gives no licence to use them. Flyt Wingsuit is not affiliated with, sponsored or endorsed by any airline or other organisation it shows. Brand owners can ask for a logo to be removed or corrected at [hello@flyt.com.br](mailto:hello@flyt.com.br). See [LICENSE](LICENSE).
