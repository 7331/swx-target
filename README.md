# swx-target

Target site for the SWSPOOF4 full-cross-origin Service Worker test.

- Start popup: `https://7331.github.io/swx-target/swx-start.html`
- Script: `https://7331.github.io/swx-target/swx-sw.js`
- Default scope: `https://7331.github.io/swx-target/`
- Proof URL (404 without SW): `https://7331.github.io/swx-target/swx-proof?run=...`

`swx-sw.js` serves `SWX-FULL-CROSS-ORIGIN-SW-PROOF` for in-scope navigations.
GitHub Pages is a distinct registrable domain from `7331.org` (github.io is on the PSL).
