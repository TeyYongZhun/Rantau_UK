<div align="center">

<img src="assets/favicon.svg" alt="Rantau UK logo" width="88">

# Rantau UK

### *Far from home, close at heart.*

A single-page landing website for **Rantau UK (Malaysian Diaspora Network UK)**, a fictional community network for Malaysians across Britain. Built for the **WEB '26 Hackathon**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://rantau-uk-alpha.vercel.app)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**🔗 Live site: [rantau-uk-alpha.vercel.app](https://rantau-uk-alpha.vercel.app)**

![The hero: a sunny day over Kuala Lumpur and London, with a plane you can drag along the flight path between them](docs/hero-desktop.webp)

</div>

> [!NOTE]
> Rantau UK, its committee, venues, statistics and contact details are **fictional demo content**. The forms do not send or store any data.

## 💡 The idea

**"Airmail": the journey of an *anak rantau*.** The whole page is one trip from Kuala Lumpur to London, told through things that travel with you: a flight, a passport, boarding passes, postcards and tickets.

- **Hero:** drag the plane from KUL to LON and the day turns to night over both skylines
- **Passport:** collects a stamp at each of the five required sections
- **About:** a flip-letter departures board with planes flying to each UK chapter
- **History:** passport visa stamps, one per milestone
- **Committee:** boarding passes that fly their route and get stamped BOARDED
- **Flagship Event:** the section turns to night when you reach the Pasar Malam
- **Forms:** each one ends with a keepsake card, such as a festival e-ticket

**Palette:** airmail blue, navy, *bunga raya* red and *songket* gold. **Fonts:** Archivo and Kalam.

## ✅ Hackathon requirements

| Requirement | How it is met |
|---|---|
| Five required sections | About, History, Vision & Mission, Committee and Flagship Event (Festival Rantau 2027) |
| All content from `content.json` | Every value (203 of 203) is on the page, checked with a script. No content is hidden behind an animation |
| Responsive | Works from 320 px phones to 2K screens, including landscape phones. The hero also adapts to screen height so both skylines stay in view |
| Frontend only | Static HTML, CSS and JS. No backend, no database, no network calls and no stored data |
| Creative and optimised | Animations only use `transform` and `opacity`, pause when off screen, and turn off with `prefers-reduced-motion` |
| Deployed on Vercel | [rantau-uk-alpha.vercel.app](https://rantau-uk-alpha.vercel.app) |
| Brief rules | "Demo content" label in the header, social links use `#`, no real map (hand-drawn SVG), own logo, times in UK time |

## 📸 Screenshots

| Day: drag the plane | Night: the plane nears London |
|---|---|
| ![The hero in daylight](docs/hero-desktop.webp) | ![The hero at night with lit windows and the plane approaching LON](docs/hero-night-desktop.webp) |

| Departures board | Committee boarding passes |
|---|---|
| ![Chapter names flipping into place on the departures board](docs/board-desktop.webp) | ![Committee boarding passes stamped BOARDED](docs/committee-desktop.webp) |

| Phone: hero | Phone: e-ticket keepsake | Phone: committee |
|---|---|---|
| ![The hero on a phone](docs/hero-mobile.webp) | ![A festival e-ticket after reserving tickets](docs/eticket-mobile.webp) | ![Committee boarding pass on a phone](docs/committee-mobile.webp) |

## ✨ Key features

- ✈️ Draggable hero plane that banks as you swing it and changes colour from day to night (also works with tap and the arrow keys)
- 🎫 Boarding-pass ticket with a live countdown and the time in London and KL
- 🛂 Passport stamp game across the five sections
- 🎟️ Ticket picker with a running total, plus "Add to calendar" (`.ics`)
- 📝 Mock forms (join, volunteer, stall, affiliate, partner, tickets) in a native `<dialog>`
- ✏️ Every illustration, icon, map and portrait is hand-drawn SVG
- ♿ Accessible: skip link, visible focus, keyboard support, ARIA labels and reduced motion
- 🔍 SEO: meta description, Open Graph tags and `schema.org` Event data

## 🛠 Tech stack

**HTML, CSS and vanilla JavaScript.** No framework, no libraries and no build step. Fonts are self-hosted, and the site is hosted on Vercel with caching headers in `vercel.json`.

## 📊 Performance

- About **67 KB gzipped** for HTML, CSS and JS together; the four festival photos are lazy-loaded WebP
- **60 fps** scrolling on laptops, desktops and tablets, and about 53 fps on a phone with the CPU slowed down 4× (headless Chrome)
- **No layout shift** (CLS 0) on all seven tested devices
- `content-visibility: auto` keeps the first load light, and animations only run while on screen

## 🤖 How I used AI

1. **Planning:** I gave the brief and `content.json` to **Claude** (Anthropic) to plan the sections and content.
2. **Building:** I worked with **Claude Code** in short loops: describe an idea, review it in the browser, and ask for changes. I reviewed every change.
3. **Images:** the four festival photos were AI-generated (`gpt-image-2.5` through ElevenLabs) from the brief's `image_prompts`, then cropped and compressed to WebP.
4. **Testing:** Claude Code checked every `content.json` value against the page and ran browser tests on multiple simulated devices for layout, smoothness and bugs.

## 🧗 Challenges

- **A hero that fits every screen:** the title and skylines now scale with the screen width *and* height, so both cities are visible at 100% zoom.
- **Scroll or drag?** The day-to-night flight first ran on scroll, and people missed it. Making the plane draggable turned it into something to play with.
- **Smooth on phones:** profiling found a background pattern that made phones stutter; it now only covers the part of the card where it shows.

## 🚀 Run it locally

No install needed. Open `index.html`, or serve the folder:

```bash
git clone https://github.com/TeyYongZhun/Rantau_UK.git
cd Rantau_UK
npx serve .
```

## 👥 Team

**Tey Yong Zhun**: design and front-end ([@TeyYongZhun](https://github.com/TeyYongZhun))

**Credits:** Archivo and Kalam fonts (SIL OFL). AI assistance by Claude (Anthropic).

---

<div align="center">

Made with ❤️ for every *anak rantau* in the UK.

</div>
