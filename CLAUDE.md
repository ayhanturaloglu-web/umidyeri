# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page site for the "Ümid Yeri" children's charity (AZ/EN/RU). Plain HTML, CSS and JS: no package manager, build step, linter or tests. Open `index.html` in a browser to run it. Bootstrap 5.3.3 (JS bundle and utilities CSS only) and the Onest font come from CDNs.

There is no backend. Payment, contact and volunteer forms, accounts, the donor feed and the financial reports are all simulated in the browser. Code comments and commit messages are mostly in Azerbaijani.

## JavaScript

The files in `js/` are classic scripts, each an independent IIFE with its own copies of helpers (`$`, `$$`, `ls`, `t`, `toast`). They share no globals and interact only through the DOM, `localStorage`, and clicks. The order at the bottom of `index.html` matters: Bootstrap loads after `campaign.js` and before `volunteer.js`.

- **Rendering:** `main.js` and `campaign.js` fill many empty containers with `innerHTML` from arrays in the script (products, projects, news, events, bundles, FAQ). If content is missing from `index.html`, look there. Re-rendering replaces the nodes, so use delegated listeners.
- **Actions:** `main.js` has one document-level click handler that dispatches on `data-a="..."`. Other scripts trigger its features by clicking those buttons (bundles click `[data-a="buy"]`, the calculator clicks `[data-a="don"]`).
- **Bootstrap may be missing:** guard its use with `BS()`. `effects.js` has a fallback for modals and the offcanvas.
- **Two dialog systems:** `.md` with an `open` class (payment, search, account) and Bootstrap modal/offcanvas (volunteer form, "my registrations").

- **Icons:** no emojis in the UI. Icons are Phosphor SVG symbols in the sprite at the top of `<body>`, used as `<svg class="i"><use href="#i-name"/></svg>` or through the `ic('name')` helper in scripts. A new icon needs its symbol added to the sprite.
- **Azerbaijani dates:** Chrome has no `az-AZ` month names, so `main.js` and `campaign.js` format them from their `AZM` array.

Data that is duplicated and must be changed in both places:

- Product prices: `P` in `main.js` and `price` in `campaign.js`
- Events: `EV` in `campaign.js` and `EV` in `volunteer.js`

### Translations

Each script except `social-columns.js` holds a `D` template string with one `key|az|en|ru` line per text, so a translation cannot contain `|` or a line break. Keys are local to the file, and the HTML attribute selects the dictionary:

| Attribute | File |
|---|---|
| `data-i` (`data-p` for placeholders) | `main.js` |
| `data-u` | `campaign.js` |
| `data-u2` | `volunteer.js` |
| `data-u3` (`data-u3p` for placeholders) | `contact.js` |
| `data-u4` | `effects.js` |

`account.js` uses its dictionary only from JS; `social-columns.js` uses per-language objects. Text written directly inside an element with one of these attributes is overwritten.

On a language change, `main.js` saves `lg` and sets `<html lang>`. The other dictionary scripts re-read `lg` in their own click handlers, which therefore must run after the one in `main.js`; `account.js` and `social-columns.js` observe the `lang` attribute instead.

### localStorage keys

`lg` language, `th` theme, `cart`, `u_ev` event registrations, `u_vol` volunteer application, `u_ck` storage consent, `ua_users` / `ua_session` accounts.

The theme always resets to light on load (`theme-init.js` and `volunteer.js`), despite `data-theme="dark"` in the HTML and the saved `th` value.

Accounts are a demo: the admin role is granted in the browser to emails in `ADMIN_EMAILS` (`account.js`), so it protects nothing.

## CSS

Load order in `index.html` is significant: later files override earlier ones, and `utilities.css` must stay last. Theme colours are custom properties defined per `data-theme` in `base.css`.

- The main carousel (`#u4-car`) is styled across `animations.css` (base carousel rules shared with the stories carousel `#u3-car`), `hero.css`, and `hero-fullscreen.css` (full-width, viewport-height overrides). Its photos are `images/slayd-1.jpg` to `slayd-4.jpg`.
- Carousel component CSS is hand-written there, because only Bootstrap's utilities stylesheet is loaded; the accordion is also in `animations.css` and the other Bootstrap components are in `components.css`.
- Inline `style="..."` attributes were deliberately moved from the HTML to classes in `utilities.css`.
- Animations need a `prefers-reduced-motion` counterpart: a media query in CSS, the `calm` flag in JS.
