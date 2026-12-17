# Gesto website

Plain HTML, CSS and JavaScript. No build step, no packages to install.

## Run it

From this folder:

    python3 -m http.server 8000

Then open http://localhost:8000. To put it live, upload the folder's contents to any static host.

## Before it goes live

1. **Add `Gesto.dmg`** next to `index.html`. The Download buttons link to it and it is not in this folder.
2. **The Buy buttons open the live checkout.** While testing, change `checkoutUrl` at the top of `app.js` to the sandbox link.
3. **Set `supportEmail`** at the top of `app.js`. While it is empty, the "Email us" line stays hidden.
4. **The share image address is fixed** to `https://gesto-site.vercel.app/og.png` in `index.html`. Change it if the domain changes.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `install.html` | Install steps. Opening it as `install.html?buy` starts checkout straight away (the Mac app links here) |
| `styles.css` | All styles. Colours, fonts, type sizes and the gap between sections are variables in the `:root` block at the top |
| `app.js` | Settings (price, checkout link, download), the gesture demos in the cards, the list of 25 gestures, checkout |
| `hero.js` | The large pretend Mac in "See it on a Mac" |
| `night.js` | Page motion: the glass bar, scroll reveals, the footer, the sound |
| `butterfly.js` | The gold butterfly that flies off the headline, a different way on each load. To remove it, delete this file and its `<script>` line in `index.html` |
| `logo.svg`, `icon.svg` | Wordmark and app icon |

## Good to know

- Two things load from outside: the Figtree font (Google Fonts) and the checkout script (jsDelivr). The page still works if either is blocked.
- Add `?still` to the address to freeze all motion, for screenshots.
- Tested in Chrome from 260 to 2560 px wide. In Safari's engine only an automated check was run (it loads without errors). Still to do: look at it in Safari and Firefox, and on a real phone.
