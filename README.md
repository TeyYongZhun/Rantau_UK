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

![Rantau UK preview](assets/og-image.jpg)

</div>

> [!NOTE]
> Rantau UK, its committee members, venues, statistics and contact details are **fictional demo content** for this hackathon. The forms do not send or store any data.

---

## 📑 Table of contents

- [The challenge](#-the-challenge)
- [Our solution](#-our-solution)
- [Required sections](#-required-sections)
- [Hackathon requirements checklist](#-hackathon-requirements-checklist)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [How we used AI](#-how-we-used-ai)
- [Project structure](#-project-structure)
- [Getting started](#-getting-started)
- [Deployment](#-deployment)
- [Performance and accessibility](#-performance-and-accessibility)
- [Challenges and what we learned](#-challenges-and-what-we-learned)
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

## 💡 Our solution

**Design concept: "Airmail".** *Merantau* means leaving home to make your way in the world. We told the story of the *anak rantau* journey through objects that travel between Malaysia and the UK:

| Section | Design metaphor |
|---|---|
| Hero | A hand-written postcard that "lands" and gets postmarked on page load |
| History | Passport visa stamps, one per milestone, which stamp in as you scroll |
| About | A UK map of the 7 chapters next to an airport-style departures board |
| Committee | Boarding passes with illustrated portraits, from each member's hometown in Malaysia to their UK base |
| Flagship Event | Polaroid snapshots, an illustrated festival map, a row of *pasar malam* (night market) stalls and admit-one tickets |
| Member voices | Postcards sent home |

**Palette:** airmail blue paper, navy, *bunga raya* (hibiscus) red and *songket* gold.
**Typography:** Archivo for headings and body, Kalam for the hand-written touches.

## ✅ Required sections

| # | Requirement | Where it is on the page | What it includes |
|---|---|---|---|
| 1 | About | `#about` "What is Rantau UK?" | Intro letter, "who we are" fact card, key stats (42 associations, 7 chapters, 5,800+ members), regional chapters on a UK map and a departures board |
| 2 | History | `#history` "Our story, stamp by stamp" | Timeline of 8 milestones, from 1998 to 2026 |
| 3 | Vision & Mission | `#vision` | Vision statement, mission statement, four commitments (Connect, Support, Celebrate, Give back) and core values |
| 4 | Committee | `#committee` "Meet the committee" | 8 committee members as boarding-pass cards, each with an illustrated SVG portrait and quote |
| 5 | Flagship Event | `#festival` "Festival Rantau 2027" | Date, time and venue, past-year stats, photo strip, what's on, an illustrated venue map, a two-day programme, ticket prices, stall and volunteer calls to action |

**Extra sections:** member testimonials ("Postcards from members"), Get involved, and Contact.

## 📋 Hackathon requirements checklist

| Requirement | Status | How it is met |
|---|:---:|---|
| Five required sections | ✅ | About, History, Vision & Mission, Committee and Flagship Event (see the table above) |
| **All content from `content.json`** | ✅ | Every field is on the page, including the optional extras (testimonials, get involved), contact details and footer. We checked this with a script that compares every value in `content.json` against the page text. |
| Responsive website | ✅ | Fluid layout with breakpoints at 1100, 960, 640 and 380 px, plus a mobile menu |
| Frontend only | ✅ | Static HTML, CSS and JS. No backend, no database, no `fetch` calls and no storage. Forms are mock forms that show a success message and keep nothing. |
| Website is live | ✅ | Deployed on Vercel: [rantau-uk-alpha.vercel.app](https://rantau-uk-alpha.vercel.app) |
| Creative and optimised animation | ✅ | Postcard landing, a postmark, stamps that land on scroll, cards that rise into place as you scroll and lift on hover. Every animation changes only `transform`, `translate` or `opacity`, and all of them switch off for `prefers-reduced-motion`. Photos are WebP (30–65 KB each) and lazy-loaded, and the site scores 100 on Lighthouse. |
| Visible "Demo content — fictional organisation" label | ✅ | Shown in the sticky header on every scroll position |
| Social links use `#` | ✅ | Handles are shown as text and linked to `#`; the page has no external links |
| No real map | ✅ | No map is embedded; Riverside Fields is shown as a hand-drawn SVG illustration, labelled "fictional venue, not to scale" |
| Own logo, no BPN UK branding or official crests | ✅ | Original wau and hibiscus logo, hand-drawn in SVG |
| UK time zone | ✅ | The countdown targets 11:00 BST (UTC+1) on 12 June 2027, and all times on the page are labelled as UK time |
| AI used | ✅ | See [How we used AI](#-how-we-used-ai) |

## ✨ Features

- ⏳ **Live countdown** to Festival Rantau (12 June 2027, 11:00 UK time)
- 📮 **Animated hero postcard** and **passport stamps** that appear as you scroll
- ✨ **Scroll reveal and hover lift** on cards, staggered within each grid. Cards only slide, never fade from invisible, so screenshots and printing always show the full page
- 🗺️ **Illustrated maps**: a UK chapter map and a Riverside Fields festival map, both hand-coded SVG
- 🧑‍🤝‍🧑 **Illustrated committee portraits** in SVG, one reusable face with different hair, clothes and accessories
- 📸 **Festival photo strip**: polaroid-style snapshots, which scroll sideways on phones
- 👥 **Committee on phones**: the 4 officers first, the other 4 behind a "Show all 8" button, so the page stays short
- 🗓️ **Programme tabs** for Saturday and Sunday on phones (both days side by side on wider screens), keyboard accessible with the WAI-ARIA tabs pattern
- 📅 **"Add to calendar"** that generates an `.ics` file in the browser
- 🎟️ **Ticket selector** with quantity steppers and a running total
- 📝 **Mock forms** in a native `<dialog>`: join, volunteer, apply for a stall, affiliate, partner and tickets
- 📱 **Fully responsive**, with a mobile menu, scroll-spy navigation and a back-to-top button
- ♿ **Accessible**: skip link, visible focus styles, semantic landmarks, ARIA labels and `prefers-reduced-motion` support
- 🔍 **SEO ready**: meta description, Open Graph and Twitter cards, and `schema.org` Event structured data
- 🎨 **Illustrations hand-coded in SVG**: logo, icons, postcards, maps and portraits. No stock images and no icon library
- 📭 **Custom 404 page**: "Return to sender", in the same airmail style

## 🛠 Tech stack

| Layer | Choice |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, Grid, Flexbox), no framework |
| Interactivity | Vanilla JavaScript (ES6+), no dependencies |
| Fonts | Archivo and Kalam, self-hosted as `woff2` |
| Graphics | Inline SVG sprite and illustrations; AI-generated festival photos as WebP |
| Hosting | Vercel (static, with cache and security headers in `vercel.json`) |

**Why no framework?** A landing page doesn't need one. With no build step, the site loads fast, deploys in seconds, and any future maintainer can edit it with a text editor.

## 🤖 How we used AI

AI was a mandatory part of this hackathon. Our workflow:

1. **Content to structure:** we gave the official project brief and content to an AI model (**Claude by Anthropic**) and used it to plan the information architecture and the five required sections.
2. **Design exploration:** we used AI to brainstorm visual concepts and settled on the "Airmail" theme of postcards, stamps and boarding passes.
3. **Code generation:** AI generated the first draft of the HTML, CSS and JavaScript, including the SVG illustrations.
4. **Image generation:** the four festival photos were generated with an AI image model (`gpt-image-2.5` through ElevenLabs), using prompts based on the brief's `image_prompts`. We picked the best of several variations, cropped them to 4:3 to remove anything that didn't fit a London setting, and compressed them to WebP. The page labels them as AI-generated illustrations.
5. **Human refinement:** we then reviewed and hand-refined the output: fixing layout bugs, tuning the responsive breakpoints, checking accessibility, cutting unused code and testing with Lighthouse.

6. **AI-assisted review and testing:** we used **Claude Code** as a reviewer. It scored the site against the judging criteria, checked every `content.json` value against the page with a script, ran Lighthouse and automated browser tests (anchors, forms, tickets, overflow at 7 screen widths), found why mobile scored 99 and suggested the upgrades: maps, portraits, photos, day tabs and motion.

Every change was reviewed by a human before it shipped.

## 📁 Project structure

```
Rantau_UK/
├── index.html          # All page content and markup
├── 404.html            # "Return to sender" error page (Vercel serves it automatically)
├── styles.css          # Design system and responsive layout
├── script.js           # Interactions (vanilla JS, about 10 KB)
├── assets/
│   ├── fonts/          # Self-hosted Archivo and Kalam (woff2, SIL OFL)
│   ├── img/            # Festival photos (AI-generated, WebP)
│   ├── favicon.svg
│   └── og-image.jpg    # Social share preview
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

Lighthouse scores (Lighthouse 12, mobile = simulated slow 4G with a 4× CPU slowdown):

| Device | Performance | Accessibility | Best Practices | SEO |
|---|:---:|:---:|:---:|:---:|
| 📱 Mobile | 100 | 100 | 100 | 100 |
| 🖥️ Desktop | 100 | 100 | 100 | 100 |

What keeps it fast:

- No frameworks, deferred JavaScript, and inline SVG for illustrations
- Photos are WebP with set `width`/`height` (no layout shift) and `loading="lazy"`
- Two subset fonts, preloaded, with `font-display: swap`
- **`content-visibility: auto`** on every section below the hero, so the first paint only lays out the hero. This took Total Blocking Time from about 100–340 ms down to 0–40 ms. On the visitor's first tap, click or key press (or when they arrive on a `#link`), every section is rendered, so anchor links still land exactly.
- Animations change only `transform` and `opacity`
- Long-term caching for `/assets` through `vercel.json`

## 🧗 Challenges and what we learned

- **Making AI output our own.** The first AI drafts were generic. The "Airmail" concept only came together after several rounds of prompting and hand editing.
- **Accessible interactions without a library.** We built the dialog, tabs and mobile menu by hand. That meant learning the WAI-ARIA patterns properly: focus handling, `Escape` to close, and arrow-key navigation.
- **Motion that respects users.** Every animation, including the postcard landing and the stamps, switches off when the visitor has `prefers-reduced-motion` turned on.
- **Performance budget.** Drawing every illustration as SVG and subsetting the fonts kept the page light. Mobile still scored 99 because the browser was styling and laying out the whole page at once, then again when each font arrived. Skipping off-screen sections with `content-visibility` brought it to 100.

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
| Tey Yong Zhun |  Design and front-end | [@TeyYongZhun](https://github.com/TeyYongZhun) |


## 🙏 Credits

- **Fonts:** [Archivo](https://fonts.google.com/specimen/Archivo) and [Kalam](https://fonts.google.com/specimen/Kalam), both under the SIL Open Font License
- **Illustrations, icons and portraits:** hand-coded SVG, made for this project
- **Festival photos:** AI-generated for this fictional event
- **AI assistance:** Claude by Anthropic
- **Hackathon:** WEB '26

---

<div align="center">

Made with ❤️ for every *anak rantau* in the UK.

*Rantau UK is a fictional organisation created for the WEB '26 Hackathon. All content is for demonstration only.*

</div>
