# Activity Log

Newest first. One entry per working session: what was done, what was found, what
was verified, and what's left.

---

## 2026-12-25: Services graphic animates on phones

**Reported by Terrence:** the graphic of a site coming apart, at the top of
Services, didn't move on phones. It was only animated on wide screens and shown
already apart everywhere else.

**Changed:** on phones, tablets and short windows it now starts whole and comes
apart as you scroll, with the four parts listed under it as they appear. Visitors
with "reduce motion" on still see it apart and still.

**Checked locally:** 390, 360, 844 (sideways), 820 and 1440 wide, reloading
partway down, and reduced motion; no sideways scroll and no console errors.

**Released:** approved by Terrence and live from commit `57f3892`. On the live
site all 13 pages load, no internal links are broken, there are no console
errors, and the graphic comes apart at phone and desktop size. Rollback point is
`51e35df`.

## 2026-12-25: Share card, faster first load, footer details

**Changed:**
- The card shown when the link is shared now has the mascot on it. Its picture is
  `src/assets/og-mascot.png`; retake it if the mascot's eyes change again.
- The homepage's 30 "Take a look" screenshots were loading before anyone
  scrolled. They now wait until the section is half a screen away, and the
  mascot and About photo load first.
- Footer links are taller, so easier to tap, and light mode's grey text is
  slightly darker to pass the contrast guideline.

**Measured** on a simulated slow phone connection: the homepage downloads about
440 KB up front, down from about 660 KB. The mascot shows at roughly 2.8 seconds
against 3.0, still over the 2.5 second target; runs varied by a second or more.

**Released:** both of today's entries, approved by Terrence, live from commit
`51e35df`. On the live site all 13 pages load, no internal links are broken,
there are no console errors, the new share card is served, and all 30
screenshots load once scrolled to. Rollback point is `4bbcc4c`.

**Still open:** Search Console; Firefox and desktop Safari.

## 2026-12-25: Mascot's eyes redrawn

**Asked for by Terrence:** more definition in the mascot's pupils, which were flat
black dots.

**Changed:** each eye now has a brown iris with a dark rim, a pupil, two small
highlights and a shadow from the eyelid. The eye openings were traced from the
image, so the iris tucks behind the lids. It still follows the cursor, and stays
still for visitors with "reduce motion" on.

**Checked locally:** desktop in dark and light, phone size, and looking to four
corners; no console errors.

## 2026-12-24: Form delivery confirmed, new screen after sending

**Confirmed by Terrence:** a real brief sent from the live contact form arrived,
and the site looks good on a real phone. Both were open items.

**Changed:** the "Brief sent. I'll get back to you soon." screen. It now greets
the sender by first name, says what the reply will cover (the same promise as
"Scope and quote" on Services) and which address it goes to, reads back the
project, budget and timing, and offers email or phone for corrections. Names over
14 letters are left out of the headline so it always fits.

**Checked locally with faked sends:** 1440, 390, 360 and 844 wide, dark and light,
a long name and a long address; no sideways scroll, no console errors.

**Released:** approved by Terrence and live from commit `4bbcc4c`. On the live
site all 13 pages load, no internal links are broken, there are no console
errors, and the new screen shows after a faked send at desktop and phone size.
Rollback point is `201a462`.

**Still open:** Search Console (verified, sitemap "Success", one page inspected);
Firefox and desktop Safari.

## 2026-12-24: Phone layouts reworked

**Reported by Terrence:** on phones the site wasn't optimised; almost everything,
notably "What I build" and the reviews, was stacked in one long column.

**Changed, below 960px wide only:**
- "What I build", the reviews, the About timeline, the service screenshots and
  the "How it works" steps are now rows you swipe sideways. The next card shows
  at the edge and a line marks how far along you are (new `Swipe` component).
- "What I build" now shows a project screenshot per service on phones.
- Work page: smaller gaps, and descriptions cut to two lines.
- Footer: link groups sit side by side.

Page length at 390 x 844, in screens: home 10.4 to 7.4, About 7.4 to 4.4, Work
5.4 to 4.4, Services 11.1 to 9.4. Case study articles were left as they are.

**Checked locally:** swiping at 360, 390, 768 and 844 wide, no sideways page
scroll, no console errors; text and link positions on desktop (1100 and 1440)
match the live site.

**Released:** approved by Terrence and live from commit `201a462`. On the live
site all 13 pages load, no internal links are broken, there are no console
errors, and swiping works on the home, About and Services pages at phone size.
Rollback point is `1be62aa`.

**Still open:** a real brief arriving by email; Search Console; Safari, Firefox
and a real phone.

## 2026-12-24: Moving screens on phones, Next.js security update

**Reported after release:** on phones, the homepage "Don't take my word for it"
section showed a still grid. The moving version only ran on screens 960px wide
or more.

**Changed:** the project screens now fly past on phones and tablets too, with
bigger tiles placed above and below the headline and a plain band behind the
text so it stays readable. Visitors who turned on "reduce motion" still get the
grid. Next.js went from 16.2.10 to 16.5.3, and three packages beneath it were
patched, so nothing the live site runs has a known advisory. The remaining
advisories are in the local lint tools, which are not part of the site.

**Checked locally:** lint, types and build pass; the section moves at 360, 390,
820, 844 (sideways) and 1440 wide, in dark, and at 390 in light, with no sideways
scroll and no console errors.

**Released:** approved by Terrence and live from commit `1be62aa`. On the live
site all 13 pages load, no internal links are broken, there are no console
errors, and the section moves at phone and desktop sizes. Rollback point is
`6829ae9`.

**Still open:** a real brief arriving by email; Search Console; Safari, Firefox
and a real phone.

## 2026-12-23 — Redesign released

Terrence confirmed that all the client reviews are approved and gave the go-ahead
to deploy. The preview passed first: 13 pages load, no broken internal links, no
sideways scroll at 375px, a made-up address gives a 404. Rollback point: the
previous live deployment, commit `80f886c`.

Live at terrence-builds.vercel.app from commit `6829ae9`. Checked on the live
site: all 13 pages load and are open to Google, the sitemap lists all 13, no
broken internal links, no console errors, and the Services nav works after
scrolling.

**Still open:** a real brief arriving by email; Search Console (verified, sitemap
"Success", one page inspected); a Next.js security update (16.2.10 has published
advisories, one rated critical; effect on this site not assessed); Safari,
Firefox and a real phone.

---

## 2026-12-23 — Nav fix on Services, and why the local form failed

Both reported by Terrence.

- **Nav links dead on Services (desktop).** The new opening scene runs up behind
  the nav and was catching its clicks. Fixed, and links clicked for real after
  scrolling at three window sizes. The nav was then checked on six pages, at
  desktop and phone sizes, before and after scrolling: nothing covers it.
- **"Something went wrong on our end" from the form.** This computer had no
  `RESEND_API_KEY`, so the local site couldn't send. The key is set on Vercel for
  production and previews. Added an empty `.env.local` (never committed) for
  Terrence to paste a key into. Real sending is still untested.

---

## 2026-12-23 — Contact page redesigned

A first version, where the form wrote itself into a paper letter, was built and
rejected by Terrence the same day. What replaced it:

- **One question at a time, filling the window.** "Tell me what you're building."
  is the first question and the answers are large words. Picking one flies
  forward into the next: budget, timing, name and email, then the project.
- **A bar along the bottom** shows the answers so far; each one goes back to its
  question.
- **Errors** show under the field, and clear once it's fixed.
- After sending, the whole screen says "Brief sent."

The options and the code that sends the email are unchanged. Timing was optional
and is now always asked, with "Not sure yet" as an answer. New question wording:
"What's the budget?", "When do you need it?", "Who do I reply to?", "What should
it do?". Tested with sending faked: each error, a failed send (nothing typed is
lost), going back to change an answer, and a successful send. No real brief was
sent. Not committed or deployed.

---

## 2026-12-23 — Services page redesigned

- **Opening:** "The whole thing, not just the screens." is now shown, not only
  said. The Box 55 site faces you, then tips over and comes apart into four
  layers as you scroll: design, build, database, going live. The four one-line
  descriptions are new copy. The database and accounts layers are illustrations
  and show no invented records.
- **Services:** one full-window panel each, sliding over the one before, with
  the projects that prove it shown large. AZAP now shows its app screens instead
  of its logo. Links from the homepage list still land on the right service.
- **How it works:** the four steps climb like stairs to launch.
- The "Running it by hand gets messy" section and the FAQ are unchanged.

Phones, short windows and reduced motion get ordinary sections, with the layers
already apart. Checked at 1440x900, 1024x620, 1920x1080 and 375x812, both
themes, keyboard focus and reduced motion. Not committed or deployed.

---

## 2026-12-23 — About page redesigned as a sideways timeline

The headline is "I came into tech sideways.", so scrolling now moves the page
sideways along a line from 2015 to 2026: degree, first job, the database job and
the turn towards building, then client work and AZAP with their screens, ending
on "Slowly, on purpose." and the resume. The story, jobs and degree were merged
into one dated list in the content file; Terrence's wording is unchanged. Phones,
short windows and reduced motion get the same content as a normal page. Checked
at 1440x900, 1024x620, 1920x1080 and 375x812, both themes, and keyboard focus.
Not committed or deployed.

---

## 2026-12-23 — Case study pages redesigned

- **Opening:** the project's name very large, with its screen lying tilted below
  it and rising flat to full width as you scroll.
- **Story:** on wide screens the screenshots stay pinned on the left and change
  as each chapter is reached. Each screenshot is now matched to a chapter in the
  content file (`chapter`); any left unmatched go in a gallery after the story.
- **Results** as large lines, client quotes at headline size, and the next
  project waiting at the foot in the same tilted pose.
- Phones get the screenshots inline under each chapter heading. Reduced motion,
  and browsers without scroll animations, get the opening screen flat.

Checked: no sideways scroll on any of the seven at 1440 and 375 wide, and on six
at 1024 (not Seven Lugard). Looked at Box 55, AZAP and Seven Lugard closely, and
the light theme on Seven Lugard. Build and lint pass. Not committed or deployed.

---

## 2026-12-23 — Room to grow on the Work page

The first eight projects go in the reel; any after that appear in a "More work."
list below it with name, summary and year. This replaces the second page, so the
paging code and its test were removed. With seven projects the list doesn't show
yet; it was checked on desktop and phone by temporarily shortening the reel to
four. To choose what's featured, reorder the projects in the content file. Not
committed or deployed.

---

## 2026-12-23 — Work page redesigned again as a scrolling reel

Terrence wasn't happy with the brand-coloured panels, so they are gone. The page
is now one screen with a curved reel that turns as you scroll: one project in the
centre, its name rolling over in large type below, a summary beside it and a row
of names to jump between projects. Each project holds still before the next one
moves in. Phones, short windows and visitors who ask for reduced motion get a
plain list with large screenshots. Checked in dark and light, at desktop sizes
down to 960x600 and at 375x812, plus keyboard use. Not committed or deployed.

---

## 2026-12-23 — Work page redesigned as brand-coloured panels

Replaces the screenshot grid from earlier today. Each project has a full-width
panel in its client's own colour, sampled from their logo (JO Properties' pink is
darkened so white text reads; AZAP's brand is black and white, so it is grey).
On wide screens the name, summary and status stay pinned while up to three
screens scroll past. The page opens with every project name as a jump link that
takes on that client's colour on hover. Text contrast is 5.8:1 or better on every
panel. Checked at 1440x900 and 375x812 dark, 820x1100 light: no sideways scroll,
broken images or console errors. Build and tests pass. Not committed or deployed.

---

## 2026-12-23 — Every inner page rebuilt to match the new homepage

- **Shared style:** one page-title size, one section-heading size and one filled
  button, used everywhere. The small grey labels above headings are gone.
- **Work:** "What I've built." with large screenshots instead of thumbnails.
- **Case studies:** facts and live link beside the summary, larger captioned
  screenshots, chapters with the heading beside the text, and the next project
  at the foot. The link to the previous project was replaced by "All the work".
- **About:** opens with "I came into tech sideways." (from the existing story),
  larger portrait, work history and education in one list.
- **Services:** bigger service sections with screenshots of matching projects.
- **Contact:** heading and contact details beside the form.
- **404:** uses the mascot from the homepage.
- **Privacy:** corrected. It did not mention that the form also sends the
  project type, budget and timeline.
- **Search:** page address tags on every page, person details for search
  engines, a new home title ("Full-stack developer in Enugu") and share image
  (it still said "Open to work").

Checked: build, lint and tests pass; no sideways scroll or broken images at
1440x900 and 375x812 on nine pages; light theme on five; empty brief shows its
error. No real brief was sent.

Left: client sign-off on review wording, the full SEO process, Safari and a real
phone. Small green text on the light theme is about 3.1:1 contrast, under the
4.5:1 target. Not committed or deployed.

---

## 2026-12-23 — Problem section and FAQ on the Services page

Based on two reference images Terrence shared. Added "Running it by hand gets
messy." (drifting tiles for chats, notebook, missed calls and so on; the badges
are illustration, no statistics claimed) and an FAQ of six questions with a half
dial that turns to the open one. Answers restate the brief form and process
steps. The cost answer states no figure, at Terrence's request. Build passes; checked at 1280x800 and 375x812. Not committed or
deployed.

---

## 2026-12-23 — "What I build" given a light design

Larger "What I build." heading to match the reviews section, one line under or
beside each service, and on wide screens a hover effect: the name slides and
turns green and a screenshot from a matching project appears. Build passes;
checked at 1440x900 and 375x812. Not committed or deployed.

---

## 2026-12-23 — "Open to work" badge removed

The pulsing badge is gone from the header. The image shown when the site is
shared as a link still says "Open to work". Not committed or deployed.

---

## 2026-12-23 — Sentence case across the whole site

Menu, headings, buttons, form labels, project and service names and tool tags
now use sentence case in place of all capitals, and the wide letter spacing on
small labels is gone. Names and acronyms (AZAP, JO Properties, PHP, SEO, CEO)
keep their capitals. Type check, lint, tests and production build pass; page
text checked for leftover capitals on nine pages. Not every page was looked at
by eye. Not committed or deployed.

---

## 2026-12-23 — Clients section rebuilt

AZAP removed from the clients (Terrence co-founded it). The logo cluster is
replaced by all eight reviews shown at once, each with the client's logo, name
and role, in columns on wide screens and stacked on phones. The reviews still
need each client's approval of the wording before this goes live. Not committed
or deployed.

---

## 2026-12-23 — "What I build" list and clients section

Added a list of the five services under the hero, each linking to its entry on
the Services page. Clients section: headed "In their words.", larger logos, and
a line saying to pick a logo to read the review. Not committed or deployed.

**To do before this goes live:** the rebuild project's notes say the client
reviews were drafted by Terrence with permission, and each named client still
has to approve the exact wording. AZAP, which Terrence co-founded, is also
listed among the clients.

---

## 2026-12-23 — Shorter headline, mascot fits on phones

Terrence did not like the long headline. It is now "I build websites and apps."
On phones the mascot shrinks into the space under the buttons, so it shows
whole on the first screen. Checked at 375x667, 375x812, 390x844, 768x1024 and
1440x900. Not tried on a real phone. Not committed or deployed.

---

## 2026-12-23 — New homepage hero

Headline is now "Websites and apps that take bookings, orders and payments."
with a line introducing Terrence in Enugu, and two buttons: "Start a project"
and "See the work". The mascot is larger and sits on the bottom edge of the
hero. The moving tool strip and the "Scroll" cue are removed, with their two
components and styles (recoverable from git). The `react-icons` package is now
unused and still installed.

Type check, lint and production build pass. Checked at 1440x900 in dark and
light, and at 375x812 (the mascot starts below the buttons and continues past
the first screen). Safari and a real phone not checked. Not committed or
deployed.

---

## 2026-12-23 — About section removed from the homepage

The homepage now goes from the opening screen straight to the screen wall. The
About page and its menu link are unchanged. Removed the unused `AboutTeaser`
component and its copy (recoverable from git). Not committed or deployed.

---

## 2026-12-23 — Screen wall replaces Featured Work, new headline

The "screen by screen" section now takes Featured Work's place on the homepage,
headed "Don't take my word for it. Take a look." The three featured cards are
gone, along with their two unused components (`WorkTeaser`, `ProjectStack`,
recoverable from git). The homepage now reaches case studies through "See all
the work". Type check and lint pass; checked at 1440x900. Not committed or
deployed.

---

## 2026-12-23 — "Seven products, screen by screen" added to the homepage

Copied the section from the separate rebuild (`../terrence-portfolio`) into this
site, below Featured Work. On a wide screen it pins and all 30 project screens
fly past as you scroll; on phones, short windows and with reduced motion it is a
three-column grid. Rebuilt with Framer Motion (already in this project) instead
of GSAP, using this site's colours and fonts, so no new dependency.

Type check, lint and production build pass. Looked at it in the browser at
1440x900 and 375x812: all 30 images load, no sideways scrolling, no console
errors. Light theme, Safari and a real phone not checked. Local only: not
committed or deployed.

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
