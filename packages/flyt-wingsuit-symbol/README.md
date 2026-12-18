# flyt-wingsuit-symbol

The **symbols (the roundel, for air forces)** of [Flyt Wingsuit](https://wingsuit.flyt.com.br), an open-source toolkit for airline and aerospace logos. SVG and PNG, 512×512, transparent.

Most projects install [`flyt-wingsuit`](https://www.npmjs.com/package/flyt-wingsuit), which brings this package and finds the files by IATA or ICAO code, with CSS classes, a web component and a JavaScript API. Install this one alone when you only need these files:

```
npm install flyt-wingsuit-symbol
```

Every file is at `logos/symbol/<name>.svg` (and `.png`). The name is in the [catalogue](https://wingsuit.flyt.com.br), or comes from a code in [`flyt-wingsuit/data/by-iata.json`](https://github.com/leonardomoreira/flyt-wingsuit/blob/main/data/by-iata.json).

```html
<img src="node_modules/flyt-wingsuit-symbol/logos/symbol/emirates-uae.svg" alt="Emirates" height="48">
<img src="https://cdn.jsdelivr.net/npm/flyt-wingsuit-symbol@1/logos/symbol/emirates-uae.svg" alt="Emirates" height="48">
```

These files are third-party trademarks, shown for identification. FLYT grants no licence for them, and making them available does not authorise any use: you are responsible for any permission your use requires. Some files adapt artwork under a licence that asks for credit: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Flyt Wingsuit is not affiliated with, sponsored or endorsed by any airline or other organisation it shows. Brand owners can ask for a file to be corrected or removed at [hello@flyt.com.br](mailto:hello@flyt.com.br). See [LICENSE](LICENSE) and [DISCLAIMER.md](DISCLAIMER.md).
