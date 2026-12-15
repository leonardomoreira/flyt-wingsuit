// <airline-logo> custom element.
//
//   <script type="module" src="flyt-wingsuit.js"></script>
//   <airline-logo code="JQ"></airline-logo>
//   <airline-logo code="JST" variant="logo" size="32"></airline-logo>
//   <airline-logo code="boeing" size="40"></airline-logo>
//
// Attributes: code (IATA, ICAO, slug or name) · variant (tail | symbol | logo; default: tail for airlines, logo otherwise)
//             size (height: px number or any CSS length) · format (auto | svg | png) · alt
//             base (a folder that has logos/ inside; default: the setBase() value, else each variant's package)
import { findAirline, logoUrl, onBaseChange } from './index.js';

class AirlineLogo extends HTMLElement {
  static get observedAttributes() { return ['code', 'variant', 'size', 'format', 'alt', 'base']; }
  connectedCallback() { if (!this.style.display) this.style.display = 'inline-block'; this.style.lineHeight = '0'; this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }

  render() {
    const code = this.getAttribute('code') || '';
    const size = this.getAttribute('size') || '1em';
    const height = /^\d+(\.\d+)?$/.test(size) ? size + 'px' : size;
    const airline = findAirline(code);
    const url = logoUrl(code, { variant: this.getAttribute('variant') || undefined, format: this.getAttribute('format') || 'auto', base: this.getAttribute('base') || undefined });
    this.toggleAttribute('missing', !url);
    if (!url) {
      // unknown or without a logo: the code itself on a neutral plate
      const s = document.createElement('span');
      s.textContent = (airline?.iata || airline?.icao || code).toUpperCase().slice(0, 3);
      s.style.cssText = `display:inline-grid;place-items:center;height:${height};min-width:${height};padding:0 .2em;box-sizing:border-box;` +
        `font:700 calc(${height} * .42)/1 ui-monospace,Consolas,monospace;letter-spacing:.04em;color:#4b5565;background:#eceae4;border-radius:.3em`;
      this.replaceChildren(s);
      return;
    }
    let img = this.firstElementChild;
    if (!(img instanceof HTMLImageElement)) { img = document.createElement('img'); img.decoding = 'async'; img.loading = 'lazy'; this.replaceChildren(img); }
    img.src = url;
    img.alt = this.getAttribute('alt') ?? (airline ? airline.name : code);
    img.style.cssText = `height:${height};width:auto;display:block`;
    this.dataset.slug = airline.slug;
    if (airline.color) this.style.setProperty('--al-color', airline.color);
  }
}
if (!customElements.get('airline-logo')) {
  customElements.define('airline-logo', AirlineLogo);
  // setBase() called after the tags were drawn (a script that runs later): draw them again from the new place
  onBaseChange(() => { for (const el of document.querySelectorAll('airline-logo')) if (el instanceof AirlineLogo) el.render(); });
}
export { AirlineLogo };
