<div align="center">

<img src="assets/favicon.svg" alt="Rantau UK logo" width="88">

# Rantau UK

### *Far from home, close at heart.*

A single-page landing website for **Rantau UK (Malaysian Diaspora Network UK)**, a fictional community network that connects Malaysians across Britain.

Built for the **WEB '26 Hackathon**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://rantau-uk-alpha.vercel.app)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**🔗 Live site: [rantau-uk-alpha.vercel.app](https://rantau-uk-alpha.vercel.app)**

![The hero: a sunny day over Kuala Lumpur and London, with a plane you can drag along the flight path between them](docs/hero-desktop.webp)

</div>

> [!NOTE]
> Rantau UK, its committee members, venues, statistics and contact details are **fictional demo content** for this hackathon. The forms do not send or store any data.

---

## 📑 Table of contents

- [The challenge](#-the-challenge)
- [My solution](#-my-solution)
- [A guided tour: what to try](#-a-guided-tour-what-to-try)
- [Required sections](#-required-sections)
- [Hackathon requirements checklist](#-hackathon-requirements-checklist)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [How I used AI](#-how-i-used-ai)
- [Project structure](#-project-structure)
- [Getting started](#-getting-started)
- [Deployment](#-deployment)
- [Performance and accessibility](#-performance-and-accessibility)
- [Challenges and what I learned](#-challenges-and-what-i-learned)
- [What's next](#-whats-next)
- [Team](#-team)
- [Credits](#-credits)

---

## 🎯 The challenge

Build a single-page landing website for Rantau UK, a fictional community network, with five required sections:

1. **About**: an introduction to Rantau UK and its purpose
2. **History**: the background and story behind the network
3. **Vision & Mission**: the organisation's vision and mission statements
4. **Committee**: an introduction to the committee members
5. **Flagship Event**: details of Rantau UK's main annual event

The use of AI was mandatory, and the site had to be deployed on a free Vercel account.

## 💡 My solution

**Design concept: "Airmail", the journey of an *anak rantau*.** *Merantau* means leaving home to make your way in the world. The whole page is one journey from Kuala Lumpur to London, told through the things that travel with you: a flight, a passport, boarding passes, postcards and tickets.

| Where | The idea |
|---|---|
| **Hero** | *"Two homes, one sky."* A sunny day over the KL skyline and the London skyline, filling the first screen. Drag the plane (or tap it) and it flies from **KUL** to **LON**, banking as you swing it and changing colour with the sky, while the day turns to night: the sun sets, stars come out, the moon rises and both cities light up. Below the buttons, one **boarding-pass ticket** holds the festival countdown and, on its tear-off stub, the time in London and KL |
| **Header** | A plane flies along the airmail stripe as you scroll, and a **Rantau passport** collects a stamp at each of the five required sections |
| **About** | A letter, an ID card, postage-stamp facts, and an airport **departures board** whose chapter names flip into place while planes fly from London to each chapter on the map |
| **History** | Passport visa stamps, one per milestone, that stamp in as you scroll |
| **Vision & Mission** | The vision gets a highlighter swipe; the mission writes itself like wet ink |
| **Committee** | **Boarding passes** that fly their route (KUL → LDN, IPH → BHM…), get their barcode scanned and are stamped BOARDED |
| **Flagship Event** | Polaroid snapshots, *pasar malam* stalls, an illustrated venue map and tickets. When you reach the programme (Pasar Malam opens at 18:00), the gold section **turns to night**, with string lights and a rising moon |
| **Member voices** | Postcards sent home, postmarked LEEDS and MANCHESTER as they arrive |
| **Forms** | Every form ends on a keepsake: a festival **e-ticket**, a membership card, a crew pass on a lanyard, a stall awning, an airmail postcard or a sealed letter |
| **Footer** | The journey ends: an **arrivals board** flips to LANDED as a plane touches down in London |

**Palette:** airmail blue paper, navy, *bunga raya* (hibiscus) red and *songket* gold.
**Typography:** Archivo for headings and body, Kalam for the hand-written touches.

## 🧭 A guided tour: what to try

1. **Drag the plane in the hero.** Swing it left and right along the route from KUL to LON: the trail draws in behind it, the sun sets, and the city windows light up. Tap it to fly the whole way, and tap again to fly home. It also works with the arrow keys.
2. **Move your mouse** over the hero: the clouds and birds drift with it, and the postcards tilt. Hover the boarding-pass ticket and it lifts.
3. **Watch the passport** next to the logo collect a stamp at each section. Stamp all five for a small celebration.
4. **Stop at the departures board** in About: the chapters flip in and planes fly out across the UK map. Hover or tap a chapter to light up its route.
5. **Keep scrolling to the committee**: each boarding pass flies its route and gets stamped BOARDED.
6. **In the festival section**, keep going until the programme: the section turns to night. Hover the map key to light up the map pins.
7. **Reserve some tickets** (or join, volunteer, apply for a stall) to see your keepsake card.
8. **Scroll to the very bottom** to land in London.

## ✅ Required sections

| # | Requirement | Where it is on the page | What it includes |
|---|---|---|---|
| 1 | About | `#about` "What is Rantau UK?" | Intro letter, "who we are" fact card, key stats (42 associations, 7 chapters, 5,800+ members), regional chapters on a UK map and an animated departures board |
| 2 | History | `#history` "Our story, stamp by stamp" | Timeline of 8 milestones, from 1998 to 2026 |
| 3 | Vision & Mission | `#vision` | Vision statement, mission statement, four commitments (Connect, Support, Celebrate, Give back) and core values |
| 4 | Committee | `#committee` "Meet the committee" | 8 committee members as boarding-pass cards, each with an illustrated SVG portrait, route and quote |
| 5 | Flagship Event | `#festival` "Festival Rantau 2027" | Date, time and venue, past-year stats, photo strip, what's on, an illustrated venue map, a two-day programme, ticket prices, stall and volunteer calls to action |

**Extra sections:** member testimonials ("Postcards from members"), Get involved, and Contact.

## 📋 Hackathon requirements checklist

| Requirement | Status | How it is met |
|---|:---:|---|
| Five required sections | ✅ | About, History, Vision & Mission, Committee and Flagship Event (see the table above) |
| **All content from `content.json`** | ✅ | Every value in `content.json` (v2.1) is on the page: 203 of 203, including the optional extras, contact details and footer. I check this with a script that compares every value against the page text, and in a real browser at several screen widths. No content is hidden behind an animation |
| Responsive website | ✅ | Fluid layout with breakpoints at 1180, 1100, 960, 640, 420, 380 and 340 px, a landscape-phone layout and a mobile menu. The hero fills the first screen and also adapts to screen *height* (tighter layouts below 860 and 700 px tall), so both skylines stay in view on laptops, tablets and large monitors. Tested on 11 simulated devices (phones, tablets, laptop, desktop, 2K) and checked for sideways scrolling and text overflow at 17 widths from 320 to 1440 px |
| Frontend only | ✅ | Static HTML, CSS and JS. No backend, no database, no `fetch` calls and no storage. Forms are mock forms that show a keepsake card and keep nothing |
| Website is live | ✅ | Deployed on Vercel: [rantau-uk-alpha.vercel.app](https://rantau-uk-alpha.vercel.app) |
| Creative and optimised animation | ✅ | A draggable flight from day to night, a passport that collects stamps, a split-flap departures board, boarding passes that board, a festival that turns to night, a landing in the footer and keepsake cards for every form. Every animation changes only `transform` or `opacity` (plus a few small SVG strokes), pauses when off screen, and switches off for `prefers-reduced-motion`. See [Performance](#-performance-and-accessibility) |
| Visible "Demo content — fictional organisation" label | ✅ | Shown in the sticky header on every scroll position |
| Social links use `#` | ✅ | Handles are shown as text and linked to `#`; the page has no external links |
| No real map | ✅ | No map is embedded; Riverside Fields is a hand-drawn SVG illustration labelled "fictional venue, not to scale". The UK map and the skylines are also hand-drawn SVG |
| Own logo, no BPN UK branding or official crests | ✅ | Original wau and hibiscus logo, hand-drawn in SVG |
| UK time zone | ✅ | The countdown targets 11:00 BST (UTC+1) on 12 June 2027, the hero clock shows the live time in London (`Europe/London`), and all times on the page are labelled as UK time |
| AI used | ✅ | See [How I used AI](#-how-i-used-ai) |

## 📸 Screenshots

**The hero flight: day to night**

| Sunny KL and London: drag the plane to fly | Night falls as the plane nears London |
|---|---|
| ![The hero in daylight](docs/hero-desktop.webp) | ![The hero at night, with lit windows, a glowing London Eye and the plane approaching LON](docs/hero-night-desktop.webp) |

**Through the page**

| Departures board and chapter map | Boarding passes, stamped BOARDED |
|---|---|
| ![Chapter names flipping into place while planes fly across the UK map](docs/board-desktop.webp) | ![Committee boarding passes with flown routes, barcodes and BOARDED stamps](docs/committee-desktop.webp) |

| History: passport stamps | The festival turns to night |
|---|---|
| ![History section with passport visa stamps](docs/history-desktop.webp) | ![The festival section at night with string lights over the programme](docs/festival-night-desktop.webp) |

**On a phone**

| Hero | Ticket keepsake: an e-ticket | Volunteer keepsake: a crew pass |
|---|---|---|
| ![The hero on a phone](docs/hero-mobile.webp) | ![A festival e-ticket after reserving tickets](docs/eticket-mobile.webp) | ![A volunteer crew pass on a lanyard](docs/keepsake-mobile.webp) |

| Committee boarding pass | Programme day tabs |
|---|---|
| ![Committee boarding pass on a phone](docs/committee-mobile.webp) | ![Festival programme with Saturday and Sunday tabs on a phone](docs/festival-mobile.webp) |

## ✨ Features

**The journey**

- ✈️ **Draggable hero flight** from KUL to LON over hand-drawn skylines of both cities. Swing the plane left and right and it banks into the turn; it turns from navy to coral to glowing gold as the sky darkens. Tap it to fly the whole way, tap again to fly home. A pulsing ring and a "Drag me to London" bubble show visitors it can be moved. The trail draws in behind the plane, and the LON tag pings when it lands
- 🌇 **Day to night**: the sun sets through a warm dusk, stars appear, a crescent moon rises, windows light up in the KL towers and London's buildings, and the London Eye becomes a ring of lights. The hero text turns light to stay readable
- 🎫 **Boarding-pass ticket** in the hero: the flip-clock countdown on the left and, past a dashed tear line, the live time in London and back home in Kuala Lumpur, with clock faces that turn navy at night
- 🛂 **Rantau passport** in the header that stamps each required section and celebrates when all five are collected
- 🛫 **Header journey**: a plane flies along the airmail stripe as you scroll down the page
- 🛬 **Arrivals in the footer**: the board flips from EN ROUTE to LANDED as the plane touches down, and the tagline writes itself

**Section by section**

- 🪧 **Split-flap departures board**: the chapter names shuffle into place letter by letter, and as each row lands a plane flies from London to that chapter on the map. Hover, tap or tab to a chapter to light its route
- 📮 **Passport stamps** for each history milestone, stamped in as you scroll
- 🖍️ **Vision highlighter and wet-ink mission**
- 🎫 **Boarding passes that board**: each committee pass flies its route, has its barcode scanned and is stamped BOARDED
- 🌙 **Festival day to night** at the Pasar Malam, with twinkling string lights and a moon rising behind the programme
- 🗺️ **Linked festival map**: the map key and the numbered pins light each other up
- 🏷️ **Postmarked member postcards**
- 🎨 **A calm backdrop for every section**: a flight arc for About, passport guilloche for History, a songket band for Vision, a contrail for the Committee, a batik hibiscus for Get involved and a compass rose for Contact

**Practical**

- ⏳ **Live flip-clock countdown** to Festival Rantau (12 June 2027, 11:00 UK time)
- 🎟️ **Ticket picker** with joined steppers and a running total, ending on a festival **e-ticket**
- 🗂️ **Keepsake cards** for every form: membership card, crew pass, stall awning, airmail postcard and sealed letter
- 📝 **Mock forms** in a native `<dialog>`: join, volunteer, apply for a stall, affiliate, partner and tickets
- 📅 **"Add to calendar"** that generates an `.ics` file in the browser
- 🗓️ **Programme tabs** for Saturday and Sunday on phones, keyboard accessible with the WAI-ARIA tabs pattern
- 👥 **Committee on phones**: the 4 officers first, the other 4 behind a "Show all 8" button
- 📱 **Fully responsive**, including a slim header for phones held sideways, a mobile menu and scroll-spy navigation. On phones and tablets the back-to-top button slides away while you read down and returns when you scroll up, and passport messages pop up at the bottom so they never cover a heading
- ♿ **Accessible**: skip link, visible focus styles, semantic landmarks, ARIA labels; all decoration is `aria-hidden` and every motion respects `prefers-reduced-motion`
- 🔍 **SEO ready**: meta description, Open Graph and Twitter cards, and `schema.org` Event structured data
- ✏️ **Everything drawn by hand in SVG**: logo, icons, skylines, maps, portraits, kites, postcards and backgrounds. No stock images and no icon library
- 📭 **Custom 404 page**: "Return to sender", in the same airmail style

## 🛠 Tech stack

| Layer | Choice |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, Grid, Flexbox), no framework |
| Interactivity | Vanilla JavaScript (ES6+), no dependencies: `IntersectionObserver`, the Web Animations API, `Intl.DateTimeFormat` for the London and KL clocks |
| Fonts | Archivo and Kalam, self-hosted as `woff2` |
| Graphics | Inline SVG illustrations and CSS-only backgrounds; AI-generated festival photos as WebP |
| Hosting | Vercel (static, with cache and security headers in `vercel.json`) |

**Why no framework?** A landing page doesn't need one. With no build step, the site loads fast, deploys in seconds, and any future maintainer can edit it with a text editor.

## 🤖 How I used AI

AI was a mandatory part of this hackathon. My workflow:

1. **Planning:** I gave the project brief and `content.json` to **Claude by Anthropic** and used it to plan the page structure and where each piece of content goes.
2. **Design direction:** I used AI to explore visual ideas, then chose the "Airmail" theme of postcards, stamps and boarding passes, and later pushed it further into one KL-to-London journey.
3. **Building:** AI helped write the HTML, CSS, JavaScript and SVG illustrations, which I then reviewed and edited by hand.
4. **Image generation:** the four festival photos were generated with an AI image model (`gpt-image-2.5` through ElevenLabs), using prompts based on the brief's `image_prompts`. I picked the best of several variations, cropped them to 4:3 to remove anything that didn't fit a London setting, and compressed them to WebP. The page labels them as AI-generated illustrations.
5. **Iterating on the creative layer:** I worked with **Claude Code** in short loops: I described what I wanted (for example "a sunny city becoming a dark city flight scene"), looked at it in my browser, and asked for changes when something felt off. The kites were removed because they felt messy, the flight path was redrawn as one simple arc, and the section backgrounds were toned down twice until they felt calm. Later I asked for a shorter hero that shows both skylines at 100% zoom, merged the countdown and clocks into one boarding-pass ticket, and turned the scroll-driven flight into a plane you can grab and swing.
6. **AI-assisted testing:** Claude Code checked every `content.json` value against the page with a script, ran automated browser tests on 11 simulated devices (menus, tabs, forms, tickets, anchors, sideways scrolling at 17 widths, reduced motion), took screenshots for me to review, and measured scroll smoothness. When a feature made phones stutter, it profiled which layer was responsible and fixed it.

I reviewed every change before it shipped.

## 📁 Project structure

```
Rantau_UK/
├── index.html          # All page content and markup, including the inline SVG illustrations
├── 404.html            # "Return to sender" error page (Vercel serves it automatically)
├── styles.css          # Design system, responsive layout and the CSS-only backgrounds
├── script.js           # Interactions and the creative layer (vanilla JS, about 16 KB gzipped)
├── assets/
│   ├── fonts/          # Self-hosted Archivo and Kalam (woff2, SIL OFL)
│   ├── img/            # Festival photos (AI-generated, WebP)
│   ├── favicon.svg
│   └── og-image.jpg    # Social share preview
├── docs/               # README screenshots
├── robots.txt
├── vercel.json         # Vercel cache and security headers
└── README.md
```

## 🚀 Getting started

No installation or build step is needed.

```bash
# 1. Clone the repository
git clone https://github.com/TeyYongZhun/Rantau_UK.git
cd Rantau_UK

# 2. Serve it locally (any static server works)
python -m http.server 8080
# or: npx serve .

# 3. Open it in your browser
#    http://localhost:8080
```

> Opening `index.html` directly also works, but a local server is closer to how Vercel serves the site.

## 🌐 Deployment

The site is deployed on **Vercel** as a static site.

**Option A: from GitHub**
1. Push the repository to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Set the framework preset to **Other**, and leave the build command and output directory empty.
4. Click **Deploy**.

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## 📊 Performance and accessibility

**Size.** HTML, CSS and JavaScript together are about 67 KB gzipped, with no frameworks or libraries. Every illustration and background is inline SVG or CSS, so there are no extra image requests apart from the four lazy-loaded festival photos.

**Smoothness**, measured in headless Chrome while scrolling the whole page:

| Device | Scrolling | Layout shift (CLS) |
|---|---|---|
| 🖥️ Laptop, desktop and 2K screens | 58–60 fps | 0 |
| 📱 Tablets (iPad mini, iPad Pro, landscape) | 58–60 fps | 0 |
| 📱 Phones, with the CPU slowed down 4× to mimic a mid-range phone | about 40–50 fps (varies run to run) | 0 |

**Lighthouse** scored 100 for Performance, Accessibility, Best Practices and SEO on both mobile and desktop (Lighthouse 12, mobile = simulated slow 4G with a 4× CPU slowdown). This was measured before the creative layer was added.

What keeps it fast:

- **Only cheap properties animate.** Motion uses `transform` and `opacity`, which the graphics chip handles without re-laying out the page
- **The day-to-night change updates about a dozen layers, not the scene.** Each sky, star, city and sea layer is its own compositor layer, and only its opacity changes as the plane flies. An earlier version restyled around 400 skyline elements on every scroll frame; fixing that brought phone scrolling back to normal
- **Nothing runs off screen.** The hero's clouds, birds and London Eye, the festival lights and the footer landing pause or wait until they are in view (`IntersectionObserver`)
- **The departures board contains its own layout** (`contain: layout`), so letter swaps never re-lay-out the rest of the page
- **`content-visibility: auto`** on every section below the hero, so the first paint only lays out the hero. Sections are rendered while the browser is idle, and all at once on the first interaction, so anchor links still land exactly
- **Photos** are WebP with set `width`/`height` (no layout shift) and `loading="lazy"`
- **Two subset fonts**, preloaded, with `font-display: swap`
- **Long-term caching** for `/assets` through `vercel.json`

**Accessibility.** All decoration (the hero scene, stamps, postmarks, confetti, map planes) is `aria-hidden`. The departures board keeps the real chapter names for screen readers while the letters shuffle. With `prefers-reduced-motion`, the stamps, passes and footer show their final state straight away, nothing shuffles or flies, and tapping the plane jumps straight to the other city. The plane is a keyboard-operable slider (arrow keys, Home, End, Enter).

## 🧗 Challenges and what I learned

- **Making AI images fit the brief.** Some generated festival photos showed a Kuala Lumpur skyline and palm trees, which does not fit an event in London. I generated several variations of each, picked the best and cropped out anything that gave the setting away.
- **Creative without hiding content.** The brief requires every `content.json` value on the page, so I avoided ideas like flip cards or swipe stacks that hide text behind an interaction. All the motion decorates content that is already visible.
- **A flight path that never crosses the text.** The first flight paths climbed straight through the headline. The final arc is calculated from the real layout every time (and again whenever the hero changes size), so its highest point always stays in the open sky below the content.
- **A hero that fits every screen.** At first the hero was taller than a laptop screen, so the skylines were cut off. The title now sizes itself to its column with container query units (`cqi`) so it always sits on two lines, the skyline and postcards scale with the screen height, and the hero fills exactly one screen with the skyline on the bottom edge.
- **Scroll or drag?** The day-to-night flight first ran on scroll, but many visitors scroll past without noticing. Making the plane itself the control, with a hint bubble, keyboard support and touch dragging that does not fight page scrolling, made the moment something people play with.
- **Keeping it smooth on phones.** The day-to-night effect first made phones stutter. Profiling showed every scroll frame was restyling the whole scene, so I changed it to fade a few separate layers instead.
- **Listening to feedback.** Some ideas didn't survive testing in a real browser: the cursor-following kites felt messy, and the first section backgrounds were too busy. Removing and simplifying made the page better.
- **Accessible interactions without a library.** I built the dialog, tabs, passport panel and mobile menu by hand, following the WAI-ARIA patterns: focus handling, `Escape` to close, and arrow-key navigation.

## 🔮 What's next

If this design is taken forward as a real community website:

- [ ] Connect the forms to a real backend (for example, a form service or serverless functions)
- [ ] Add a lightweight CMS so the committee can update content without editing code
- [ ] Add a Bahasa Melayu language toggle
- [ ] Connect real ticketing for the flagship event
- [ ] Add an events calendar for chapter-level activities

## 👥 Team

| Name | Role | GitHub |
|---|---|---|
| Tey Yong Zhun | Design and front-end | [@TeyYongZhun](https://github.com/TeyYongZhun) |

## 🙏 Credits

- **Fonts:** [Archivo](https://fonts.google.com/specimen/Archivo) and [Kalam](https://fonts.google.com/specimen/Kalam), both under the SIL Open Font License
- **Illustrations, icons, skylines, maps and portraits:** hand-coded SVG, made for this project
- **Festival photos:** AI-generated for this fictional event
- **AI assistance:** Claude by Anthropic
- **Hackathon:** WEB '26

---

<div align="center">

Made with ❤️ for every *anak rantau* in the UK.

*Rantau UK is a fictional organisation created for the WEB '26 Hackathon. All content is for demonstration only.*

</div>
