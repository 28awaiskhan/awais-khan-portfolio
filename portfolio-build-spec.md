# Awais Khan Portfolio: Complete Build Spec

## 0. Instructions for the coding model
You are an expert Next.js developer and motion designer.

- Edit the existing project. Next.js App Router, `gsap`, `@gsap/react` (useGSAP), ScrollTrigger, `lenis`.
- Build in phases: (1) tokens + layout + nav, (2) Hero, (3) sections 2-5, (4) sections 6-9, (5) mobile + performance. Run the build after each phase and fix errors.
- Text content comes only from this file. Never invent projects, clients, numbers or testimonials.
- The reference is ttm.supply (PDF + screen recording). Follow its layout rhythm and motion. Do NOT copy its logo, images, 3D shape files or wording.
- Attach the reference PDF to the chat together with this file.

## 1. Design system
| Token | Value | Use |
|---|---|---|
| `--ink` | #171717 | dark sections |
| `--paper` | #F0EFEA | light sections, light text |
| `--lilac` | #DCCFFF | primary buttons |
| `--mint` | #9BD897 | nav accent, ribbon |
| `--amber` | #EDAF31 | floating pills |
| `--pink` | #E9A0C4 | decorative shape |
| `--sky` | #AFBDEB | decorative shape |
| `--muted` | #8A8A86 | secondary text on dark |

- Font: Poppins via `next/font` (400, 500, 700).
- Display: uppercase 700, `clamp(3.5rem, 13vw, 12rem)`, line-height .88.
- Section heading: 400, `clamp(2rem, 4.5vw, 3.75rem)`.
- Body 16px minimum. Small labels 13px, 500.
- Container max 1120px. Corners 4px on buttons, 12px on frames, full round on pills.
- Section order of backgrounds: dark (1-3), light (4-5), dark (6-7), light (8-9).

**Decorative shapes:** make our own soft 3D-looking shapes (clover, flower ring, blob, plus, knot) as SVG with radial gradients, component `<Shape type color />`. Slow float (6-9s) + slight scroll rotation. `aria-hidden`.

## 2. Navigation (fixed, centered, top 16px)
Four joined blocks: `AK` (paper) | `Menu` (paper) | `GitHub` (mint) | `Connect` (lilac).
- Menu opens a panel with links to all sections.
- GitHub: https://github.com/28awaiskhan
- Connect scrolls to the contact form.
- Mobile: AK | Menu | Connect.

## 3. Sections

### 3.1 Hero + Orbit (dark)
**Layout**
- Small line above title: "Frontend Developer | " + rotating word list (vertical roll, previous words fading above, current word lilac).
  Words: `Aspiring Fullstack Developer`, `AI Agent Builder`
- Giant title on two lines: `AWAIS` / `KHAN`. One shape top-left, overlapping the title.
- Below: orbit stage about 100vh with 5 faint concentric circles.
- 8 image cards + 5 amber pills placed on an ellipse around the center. Some cards overlap the title.
- Center text, two tones (first sentence muted, rest paper).

**Content**
- Center headline: Hi, I'm Awais Khan. I build fast, beautiful websites and the AI-powered apps of tomorrow.
- Center subline: Frontend Developer. Aspiring Fullstack & AI Agent builder. Learning, creating and growing every day.
- Pills: Next.js, WordPress, Shopify, Bootstrap, JavaScript
- Cards: `/images/orbit-1.jpg` to `orbit-8.jpg`

**Motion**
- Cards and pills travel slowly along the ellipse (one lap about 60s), staying upright. Scroll adds speed.
- Title fades out and drifts up as scroll moves into the orbit.
- Mobile: smaller ellipse, 5 cards, 3 pills, no overlap on center text.

### 3.2 About (dark)
**Layout:** small centered label "About Me", then one large centered paragraph (~`clamp(1.5rem, 3vw, 2.5rem)`). Round avatar `/images/avatar.jpg` inline after the first words.

**Content**
> I am a frontend developer [avatar] who works with Next.js, WordPress, Shopify, and simple HTML, CSS, Bootstrap and JavaScript websites. I am constantly learning, and I love technology, learning and exploring. I have studied Prompt Engineering and Vibe Coding, and I now have solid hands-on skill in both and apply them in my work.

> Recently I have also started Social Media Marketing. I plan and create AI-generated images and AI-generated videos, use them to market apps and brands, and edit videos in CapCut at a very good level.

**Motion:** words go from muted to paper as you scroll (scrubbed).
**Below:** thin line, social avatars/icons, label "Connect With Me", thin line.

### 3.3 Brands & Ventures (dark)
**Layout:** row with "Brands & Ventures" left, "Gul-e-Hijab and Alphazafrani" right, one knot shape on the frame edge. Large 16:9 media frame. Under it: description left, lilac button right.

**Content**
- Text: Alongside development, I work with and lead small-level brands.
- Gul-e-Hijab: scarves for girls and ladies.
- Alphazafrani: night cream.
- Button: Connect With Me

**Motion:** frame scales from 0.85 to 1 on scroll, then cross-fades between the two brands with their name and description.
**Media:** `/images/gul-e-hijab.jpg`, `/images/alphazafrani.jpg` (real product photos only; until provided show a solid color panel with the brand name).

### 3.4 Skills (light)
**Layout:** huge centered vertical word list. The active word is dark, others faint. A horizontal strip of small thumbnails runs behind the active word.

**Content (in order)**
Next.js, WordPress, Shopify, HTML, CSS, Bootstrap, JavaScript, Prompt Engineering, Vibe Coding, Social Media Marketing, AI Image Generation, AI Video Generation, CapCut Editing

**Motion:** pinned section; scroll moves the list one word at a time; the strip slides sideways and swaps by group:
- Web Development (first 7): `skill-web-*.jpg`
- AI-Assisted Building (next 2): `skill-ai-*.jpg`
- Marketing & Video (last 4): `skill-media-*.jpg`

### 3.5 Goals & Vision (light)
**Layout:** small label "Goals & Vision", heading, 3 columns with thin top lines and numbered squares (lilac, amber, dark green). Flower-ring shape overlaps into the next dark section.

**Content**
- Heading: Where I'm heading.
- 1: Become a Fullstack Developer.
- 2: Build AI-agent-based applications that solve real-world problems.
- 3: Become a businessman in the IT world, my biggest goal.
- Line below: I am highly interested in Crypto Trading and Web Development, and I intend to keep growing in Computer Science.

### 3.6 Currently Learning (dark)
**Layout:** row "Currently Learning" / "What I'm exploring now". Below, an app-window mockup built in HTML: left sidebar with 4 items, center preview, thin progress bar at bottom (decorative, no percentages).

**Content**
- AI Agents: studying how to build and use AI agents at PIAIC, with the main focus on Claude and OpenAI.
- New technologies: researching emerging tools and trends beyond the main focus.
- Crypto, Blockchain & Cryptocurrency: reading and researching the space, with a strong interest in crypto trading.
- Fullstack Development: building towards complete end-to-end application skills.

**Motion:** auto-switches every 5s; click selects; pause on hover and focus.
**Media:** `learn-agents.jpg`, `learn-tech.jpg`, `learn-crypto.jpg`, `learn-fullstack.jpg`

### 3.7 Life & Interests (dark)
**Layout:** fixed label "Outside of code, I love:" on the left, large scrolling word in the middle (neighbors faint, stepped diagonally), plus shape on the right that rotates with scroll.

**Content:** Reading Books, Historical Places, Football, Meditation, Nightly Exercise, Tech, Learning, Exploring

**Then a separate calm block:** "My ideal is Hazrat Muhammad (SAW)." Centered, plenty of space, simple fade only. No shapes, images or effects around it.

### 3.8 Education + Contact (light)
**Layout:** heading centered, two cards side by side, clover shape on the left.

**Content**
- Heading: Let's build something great together.
- Left card "Education": Intermediate in Computer Science, Grade A. Plans to continue studying Computer Science further.
- Right card form: Name, Email, Message, button "Send message".

**Behaviour:** labels visible, validation, success and error states. Send through a Next.js route handler or Formspree; keys in `.env.local`. If no email is configured yet, hide the form and show the social links.

### 3.9 Footer (light)
**Layout**
- Left: "Connect With Me". Right: link column.
- Giant `AWAIS` wordmark across the full width.
- A curved mint ribbon (SVG `textPath`) crosses the wordmark with moving text.
- Pink smiley ball and one plus shape. Bottom bar: © 2026 Awais Khan.

**Links**
- GitHub: https://github.com/28awaiskhan
- LinkedIn: https://www.linkedin.com/in/awais-khan-wd/
- Instagram: https://www.instagram.com/mr_awais_khan_28/
- TikTok: https://www.tiktok.com/@developerawaiskhan

**Ribbon text:** Frontend Developer / Next.js / WordPress / Shopify / AI Agents / Let's build something great together

**Motion:** wordmark rises with layered amber, mint and lilac copies that settle into one; ribbon text loops.

## 4. Images
Save all in `/public/images`, use `next/image`, WebP or JPG, under 250 KB each.

| File | Size | Source |
|---|---|---|
| avatar.jpg | 400x400 | Awais's photo |
| gul-e-hijab.jpg, alphazafrani.jpg | 1600x900 | Awais's product photos |
| orbit-1.jpg | 600x750 | https://unsplash.com/photos/black-flat-screen-computer-monitor-XmZ4GDAp9G0 |
| orbit-2.jpg | 600x750 | https://unsplash.com/photos/turned-on-laptop-7lJ7BwCG2Vw |
| orbit-3.jpg | 600x750 | https://unsplash.com/photos/computer-screen-displaying-colorful-code-evzHeMgbKOg |
| orbit-4.jpg | 600x750 | https://unsplash.com/photos/group-of-people-playing-soccer-on-soccer-field-8-s5QuUBtyM |
| orbit-5.jpg | 600x750 | https://unsplash.com/photos/a-large-building-with-a-pool-in-front-of-it-_ywPaLL1V-s |
| orbit-6.jpg to orbit-8.jpg | 600x750 | Unsplash/Pexels search: "books reading dark", "video editing screen", "trading chart screen" |
| skill-web-1..3.jpg | 480x360 | https://unsplash.com/s/photos/vscode |
| skill-ai-1..3.jpg | 480x360 | search: "artificial intelligence abstract" |
| skill-media-1..3.jpg | 480x360 | search: "content creator editing" |
| learn-*.jpg | 1200x750 | search: "ai robot", "technology", "crypto chart", "developer desk" |

Pick free photos (not Unsplash+). If a file is missing, show a colored placeholder card so the layout never breaks.

## 5. Quality rules
- Responsive 360px to 1920px, no horizontal scroll.
- `prefers-reduced-motion`: no orbit, pinning or marquee; show all lists as static.
- Animate only transform and opacity. Pause offscreen loops.
- On mobile, replace pinned sections (3.4, 3.7) with simple stacked lists.
- Keyboard focus visible, alt text on real images, one `h1`.
- Metadata, Open Graph image, sitemap. Deploy on Vercel.
