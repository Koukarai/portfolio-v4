# Activity Log

Newest first. One entry per working session: what was done, what was found, what
was verified, and what's left.

---

## 2026-12-17 (late) — Clients section: quote first on phones, no jumping

On phones the review now sits above the bubbles. Switching between a short and
a long review used to change the section's height and push the page around.
Every client's review is now laid into the same spot and only the selected one
is shown, so the area is always as tall as the longest review. Measured the
section at 375px and 1280px while switching through all nine: its height
stays the same. Build passes. Not committed or deployed.

---

## 2026-12-17 (late) — Clients section always shows a review

The reviews were only visible on hover or tap, so most visitors never saw them.
The clients section now has the bubbles on one side and a review on the other
(stacked on phones). It opens on Seven Lugard's review; hovering, tabbing to
or tapping a bubble swaps in that client's review with a short fade, and the
selected bubble gets an accent ring. With a mouse, clicking a bubble still opens
the case study; on touch, a tap only selects and "View the project" sits under
the review. AZAP shows a one-line description instead of a quote.

Checked hover and click on desktop, tap at 375px, and both themes. Design
detector clean and production build pass. Not committed or deployed.

---

## 2026-12-17 (late) — Polish pass across the site

A refinement pass, keeping the existing look:

- **Keyboard focus.** One accent focus ring now shows on every link and button
  when you tab through the site. Before, most controls showed none.
- **Buttons.** The pill button was copied by hand in six places; it's now one
  `pill` style in `globals.css`, and it presses in slightly when tapped.
- **Light mode.** Image placeholders behind thumbnails and screenshots used a
  white tint that vanished on the light theme. They now use a `--surface`
  colour that flips with the theme.
- **Motion.** Sections fade in with a slight blur on one shared easing curve,
  instead of a mix of curves.
- **Type.** Headings balance across lines and paragraphs avoid single-word last
  lines. Case study body text is a little larger and darker for easier reading.
  Tool tags went from 10px to 11px.
- **Phone.** The menu, close and theme buttons were 32px; they're now 44px,
  the minimum comfortable touch size. The menu closes with Escape and blurs
  the page behind it.
- **Small things.** Accent text cursor in form fields, themed scrollbar,
  link underline spacing.

Checked in both themes on desktop and at 375px. Design detector clean, tests
and production build pass. Not committed or deployed.

---

## 2026-12-17 (night, last+1) — Section numbers removed, paging on Work

Removed the "(01)" to "(05)" page numbers from the section headings on About,
Work, Services, Contact and Privacy. The projects on the Work page keep their
numbers.

The Work page now pages at 8 projects. There are 7 today, so no page controls
show yet; once there are more, "Previous", "Page X of Y" and "Next" appear at
the bottom. Pages are `/work?page=2` and so on; a page that doesn't exist
returns 404. The page logic is in `src/lib/paginate.ts` with a test
(`npm test`). Tried with 3 per page locally (three pages, page 4 and junk
values 404), then set back to 8. Not committed or deployed.

---

## 2026-12-17 (night, last) — Arrows removed from buttons

On phones, some arrow characters on buttons (↗ in particular) were showing as
emoji. Removed the arrows from every button and link: back links, "visit site",
"get in touch", "send the brief", the footer links, the resume download, the
project cards and previous/next on case studies. The before/after slider handle
now uses a drawn icon instead of a ↔ character. The animated "scroll" cue on the
homepage keeps its ↓, which has no emoji form. Checked on a phone-sized screen.
Not committed or deployed.

---

## 2026-12-17 (night, later) — Appletop removed, reviewers named

Appletop Properties is off the site entirely: its bubble, its quote and its two
logo files are gone. The clients cluster is now nine bubbles in three rows of
three, the middle row set half a bubble to the right.

Reviews now carry the names and roles each client supplied: Temisan (Manager,
Seven Lugard), Jessica Osiobe (Director and Lead Broker, JO Properties), Dennis
Chinedu (Co-founder, The Iron League), Chinwendu (Head of Marketing, St. Peter's
Agro), Tee Pepper (Founder, Highend Escapes), Ajiro Sophia (Head of
Architecture, Artsterix) and Amaka Nwokoro (CEO, Laddove Cookies). Checked on
the homepage cards and the case study pages, desktop and phone. Not committed
or deployed.

---

## 2026-12-17 (night) — Border fix, brief form, results, services, before/after, audit

**Border colour bug.** The global `* { border-color }` rule sat outside Tailwind's
layers, so it beat every `border-*` and `hover:border-*` utility on the site.
Moved it into `@layer base` in `globals.css`. Checked that a utility now wins.

**Project brief form.** The contact form now asks for project type and budget
(both required) and timeline (optional), as pill choices in the same style as
the rest of the form. The budget bands and project types are in `content.ts`.
The API checks both against those lists and puts them in the email subject and
body. Validation was tested locally; no real email was sent.

**Reviews.** Clients gave permission for reviews to be written from the work
done for them. Box 55 keeps its two named quotes; the other eight are credited
to the company only, with no invented names. AZAP has none (co-founded).

**Case studies lead with results.** Each case study now opens with two or three
outcomes under the role/timeline row, taken only from facts already in its
write-up. Hero screenshots are anchored to the top so headers aren't cropped,
and three-image galleries use three columns.

**Services page.** Rewritten to sell: five services, each with who it's for,
what's included and links to the case studies that prove it, then a four-step
"how it works" (brief, scope and quote in writing, build on a deposit, launch on
accounts in the client's name) and a "start a brief" button. No prices shown.

**Before/after.** Wayback Machine has no captures of the old Seven Lugard site,
and its Iron League captures are missing their images. A screenshot of the old
Seven Lugard home page from early August was in that project's folder, so the
Seven Lugard case study now has a drag (or keyboard) before/after slider against
the live site at the same size.

**Audit.** Removed ten unused AZAP images. Every page checked at 375px: no
horizontal overflow, 404 returns 404. Design detector clean on the changed files.
Lint, types and production build pass.

**Left alone on purpose.** No SEO work until a domain is bought, so the about
page's metadata still lists four projects. Nothing committed or deployed.

---

## 2026-12-17 (evening, later) — Homepage slider cut to three projects

Seven cards in the homepage slider was too many. It now shows three finished,
in-production projects: Box 55, Seven Lugard and JO Properties, numbered 01 to
03. The list is `featured` in `src/components/WorkTeaser.tsx`. All seven case
studies stay on `/work`. Checked both pages locally. Not committed or deployed.

---

## 2026-12-17 (evening) — Bubble restyle and three new case studies

Requested: smaller client bubbles, no backgrounds baked into the logos, bubble
background following the site theme (dark in dark mode, white in light), and
case studies for Seven Lugard, The Iron League and JO Properties.

**Bubbles.** Down from 140px to 99px on desktop and 74px to 63px at 375px. All
ten logos were cut out of their backgrounds and saved as `<slug>-light.webp` and
`<slug>-dark.webp`; marks that would disappear on one theme (AZAP, Seven Lugard,
Artsterix's lettering, Laddove) have an adjusted version for it. Bubble fill and
shadow are the `--bubble` tokens in `globals.css`. Removed the grayscale.

**Case studies.** Added as projects 05 to 07 in `content.ts`, written from each
project's own activity log and notes. Fees, client contacts, disputes and
credentials were left out. Screenshots are from the live sites for Seven Lugard
and JO Properties; The Iron League is not public yet, so its four are from a
local run (dev badge retouched out) and its page has no live link. Updated the
`/work` meta description.

Verified locally: all seven case study pages build, the three new pages and
their images return 200, all are in the sitemap, the bubbles link to them, both
themes, no horizontal overflow at 375px. Not committed or deployed.

Left: review the case study copy; confirm The Iron League is fine with being
shown before launch; reviews from the remaining clients.

---

## 2026-12-17 (later) — Client bubbles: ten equal circles, review on hover only

Feedback on the first version: bubbles should all be the same size, the review
card shouldn't be on screen until a bubble is hovered, and there should be about
ten clients. Terrence also wants to use this to update the portfolio's projects.

Rebuilt as a 3-4-3 honeycomb of equal circles. Added six clients from existing
projects, with logos from their own project folders: Seven Lugard Apartments,
JO Properties, Artsterix, Appletop Properties, The Iron League, Laddove Cookies.
The card appears on hover, keyboard focus or tap; with a mouse, clicking a
bubble opens its case study where one exists. The "+" contact circle is gone.
Only Box 55 has reviews; the others show a one-line description until real
quotes are added. No review text was written.

Verified locally: equal sizes at 1280px and 375px, hover, click through to
/work/box55, Escape to dismiss, card stays inside the viewport at 375px, no
horizontal overflow. Not tested on a real phone. Not committed or deployed.

Left: confirm all ten can be named publicly; collect reviews from the other
nine; choose which projects get new case studies.

---

## 2026-12-17 — Clients section rebuilt as a cluster of logo circles

Terrence shared a reference (a cluster of circular portraits) and asked for the
same idea with client logos, where highlighting a circle shows that client's
review.

The homepage Clients section is now that: one circle per case-study client
(Box 55, AZAP, Highend Escapes, St. Peter's Agro) plus a "+" circle linking to
the contact page. Hover, keyboard focus or tap selects a client and shows their
card. Box 55 shows its two existing testimonials; the other three have no
reviews yet, so they show the existing project description. No review text was
written. Logos came from each client's own project folder and live in
`public/images/clients/`. New code is in `src/components/ClientCluster.tsx`.

Verified locally: hover at 1280px, focus selection, tap at 375px (no horizontal
overflow), dark and light themes, typecheck. Not committed or deployed.

Left: collect reviews from the other three clients (add them to `testimonials`
in `content.ts` and they appear automatically). The `featured` flag on
testimonials no longer affects the homepage.

---

## 2026-09-20 — Added a fourth case study: St. Peter's Agro

Terrence wanted to add a new project to the work section. No candidate was
picked yet going in, so the session started with a survey rather than a write-up.

**Candidate search.** Scanned local project folders under `~/Documents/Code` and
GitHub (`gh repo list`) for client work from the last couple of months not
already featured. Nine repos looked plausible; most were ruled out fast — two
had no git history yet (`farmio`, a crypto site), one had two commits
(`laddove-cookies`), two were real estate sites that would have duplicated each
other (`Appletop-Properties`, `JO Properties`), one overlapped the existing
Highend Escapes case study (`artsterix-website`, another no-backend brochure
site). Two real candidates remained: `sevenlugard` (apartments site + PHP
admin panel, not yet commercially live) and `St-Peters-Agro` (storefront +
admin dashboard, live, 82 commits, the most active of the set). Terrence chose
St. Peter's Agro.

**Case study content.** Read that project's own `ACTIVITY_LOG.md` and `README.md`
for real material rather than inventing a narrative. Deliberately left two
things out of the public write-up: the client's name, and the payment-platform
scope dispute documented in that log — both are private business between
Terrence and the client, not portfolio material. What made it in: the "No
products found" bug (empty catalog state rendered as an error state before the
first fetch even returned), the category-rename bug that would have silently
deleted wholesale pricing on dozens of products, and the deliberate choice to
route checkout through WhatsApp instead of a payment gateway. Terrence approved
the draft copy as-is.

**Screenshots.** The site is live at stpetersagro.com but there were no
Claude-side admin credentials, so admin-dashboard shots (like Box 55 has)
weren't possible this round. Captured four screenshots of the public site
instead — home, the shop/catalog grid, a product page, and the cart with the
"Order via WhatsApp" handoff — using headless Chrome via a one-off
`puppeteer-core` script in the scratchpad (not added to the project). Plain
`page.goto("/cart")` lost the cart item on the first attempt, since it's
client-only React state and a hard navigation reloads the SPA; switched to
clicking the in-page cart link instead, which preserved it. Resized and
converted to WebP (`cwebp`) to match the file-size range of the existing
case-study images (~26–160 KB).

**Wired in.** Added the project to `src/data/content.ts` as project `04`
(`FULL STACK DEVELOPMENT`, 2026), with the same `Project`/`Study` shape as the
other three. `Work.tsx` (used on both the homepage and `/work`) maps over
`projects` with no slice or limit, so it picked up the fourth entry
automatically — confirmed live on both the homepage feed and its own
`/work/st-peters-agro` page, gallery images all returning 200.

**"The work page is completely glitching."** Turned out to be the dev server,
not the new data. The Turbopack process was stuck in a crash-reload loop —
`preview_logs` showed a repeating panic (`Failed to write app endpoint
/work/page` → `Next.js package not found`) and the browser console had over
2,000 `[HMR] connected` / `[Fast Refresh] rebuilding` messages piled up in a
few seconds, i.e. rebuilding roughly every 140ms. Checked first whether the new
project broke anything: `Work.tsx` and `ProjectCard.tsx` have no per-index or
count-dependent logic, and the scroll-reveal (`Reveal.tsx`, `whileInView`) was
behaving exactly as designed — cards below the fold sit at `opacity: 0` until
scrolled into view, confirmed via `getComputedStyle` on each card, then
confirmed they revealed correctly on scroll. So the "glitch" was the crash
loop's constant re-render, not a real bug. Fixed by stopping the dev server,
deleting `.next` (the panic pattern looked like corrupted persistent Turbopack
cache, not just an in-memory hiccup), and restarting. Verified clean afterward:
no server errors, no console errors, all four cards render and reveal
correctly.

**Also confirmed, not changed:** Terrence renamed the project's local folder
(now `my portfolio`, was something else on disk). The GitHub remote is still
`git@github.com:Koukarai/portfolio-v4.git` and the repo/Vercel project name is
`portfolio-v4` — a local directory rename doesn't touch either, so there was
nothing to update.

**Post-merge sweep.** Terrence asked to check the rest of the site for anything
else that needed updating now that there's a fourth project. `sitemap.ts` maps
over `projects` with no hardcoded count, so it needed nothing. Two spots did:
the `/about` and `/work` page `<meta description>`s both still named only the
original three projects by name, and a comment in `/work/[slug]/page.tsx`
referenced "all three projects." Fixed all three, committed separately
(`fc0d56d`). Checked `Services.tsx`, `Footer.tsx`, `/contact`, `/services` and
the root layout/OG-image metadata too — nothing else references specific
projects or a project count.

**Left open:** no admin-dashboard screenshot for the new case study, since
Claude doesn't have (and shouldn't be given) the admin login. If Terrence wants
one to match Box 55's dashboard shots, he'd need to supply it or grant
temporary access.

---

## 2026-08-04 — Log started

Created while auditing global Claude memory files across machines. This project
was the only one of the three active repos without an activity log.

**Nothing was changed in this codebase.** No prior session history exists —
whatever work produced the current state predates this file and was not
recorded anywhere recoverable. Treat the first real entry below this one as the
start of the written record, not the start of the project.

Current state as observed, not as documented by anyone:

- Next.js project. `CLAUDE.md` is a one-line `@AGENTS.md` import.
- `AGENTS.md` is tool-generated by Next.js (`BEGIN:nextjs-agent-rules` markers)
  and contains only the "read the bundled docs before writing code" warning.
  Leave the generated block alone.
- There is no hand-written project context anywhere in the repo — no status, no
  standing decisions, no conventions. Worth adding a `CLAUDE.md` body (alongside
  the `@AGENTS.md` import) next time someone works here with the context to
  write it accurately.
