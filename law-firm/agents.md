MOST Partners website — Design 2.0

Use this skill for any frontend work on the MOST Partners site (mostpartners.com): new pages, components, reviews of the developer's code, or turning the client's colour decisions into code. The source of truth is the "MOST Design 2.0" preview (A4 PDF: hero, palette, typography, 8 design rules, segment tabs, footer). The site copy is in English. 

0. Before writing code
Look at the repo to find the stack (framework, CSS approach, where tokens live). Work in that stack and its conventions. Don't introduce a new framework.
Check for a most-design-2.0-kolory.json file. The client exports their final colour choices from the interactive preview into this file. If it exists, its values override the defaults below. Map each entry to the matching token by its label (e.g. "Deep Navy", "Hero — słońce"), and list any key you couldn't map.
All colours, fonts and spacing go through tokens. Never hard-code hex values in components.
1. Colour tokens

The palette tells a story: the night sky over mountains, light from the setting sun, and cool shadows on the slopes. Each colour has exactly one role.

Foundation (global)
Token	Default	Role
--color-deep-navy	#080B13	Deepest background: the night sky, base of the whole page
--color-navy	#161822	Content surfaces: cards, panels, footer
--color-light	#F0EBE9	Light: typography and light accents on dark
--color-orange	#FF612C	Energy signal: CTAs, accents, start of the trail
--color-orange-soft	#FFB077	Warm half-tone: gradients, highlights, glows
--color-trail-glow	#FFA86E	Trail light: route lines, checkpoints, dashed guides
--color-purple-dark	#6A6E86	Cool mountain shadow: secondary backgrounds, transition sections
--color-purple-light	#8087AD	Dawn mist: soft fills and illustrations
Hero scene (independent: never alias these to the globals)
Token	Default	Role
--hero-sky	#080B13	Hero background
--hero-mountain	#161822	Mountain and climber silhouettes
--hero-sun	#FAA064	Sun disc and glow near the climbers
--hero-glow	#CC6034	Outer glow: haze and light below the ridge
--hero-wash	#B27658	Broad warm wash across the whole hero scene
--hero-trail	#FFA86E	Hero trail line, checkpoints and guides
Segment accents
Token	Default	Use
--segment-founders	#D17E5F	Warm: Founders card curve and tab
--segment-companies	#AB8E82	Neutral: Companies
--segment-investors	#7391C4	Cool: Investors
Text tokens
Token	Default	Use
--text-primary	#F0EBE9	Headings and paragraphs (same as Light)
--text-accent	#FFA86E	Eyebrows, numbering, column titles. Independent of the trail colour
--text-caps	#F0EBE9	Neutral uppercase labels: stat captions, trail point labels
Contrast (WCAG, checked against the defaults)
Light on Deep Navy is 16.6:1 and on Navy 15.0:1. Fine everywhere.
Orange, Orange Soft, Trail Glow, Purple Light and all segment accents pass 4.5:1 on both backgrounds.
Purple Dark #6A6E86 is 3.9:1 on Deep Navy and 3.5:1 on Navy. Use it only for backgrounds, decoration or large text, never body text.
Light text on an Orange fill is 2.5:1 and fails. Any element filled with orange or light must use Deep Navy text (6.6:1).
If the client JSON changes colours, re-run these checks and flag any new failures.
2. Typography — "two voices, one narrative"
Urbanist for headings and numbers: weights 500–600. Use it for H1–H3, stats and numbering. Tracking is tight at -0.005em.
Outfit for body text, labels and signals: weights 400–500. Use it for paragraphs, lists and navigation.
Labels/eyebrows are uppercase with wide tracking of 0.16em–0.24em.
Load both fonts from Google Fonts or self-hosted, with font-display: swap and only the weights listed.
3. The eight hard rules
Trail line: A thin, glowing line runs through the whole page like a path along a ridge. Checkpoints pulse like camp lights. Dashed vertical guides connect data, such as the stats, to the trail. Build it as SVG paths with a stroke in --color-trail-glow / --hero-trail and a soft glow (filter or a duplicate blurred stroke).
Sun and glow: Light is an animated overlay. The sun "breathes" behind the ridge on a slow 9-second loop. It warms the scene but must never pull attention from the content.
Mountain as the stage: Use realistic mountain photography with a duotone wash: cool navy at the top, warm orange from the sun. The photo always sits under the content, never beside it.
Three depth planes: Night background (Deep Navy), content panels (Navy), and the light of the typography (Light). Hierarchy comes from contrast between these planes, not from ornament.
Pill buttons: Rounded outline with uppercase labels and wide letter-spacing (e.g. "LET'S START →", "CONTACT US"). Calm at rest. On hover they fill with light (text switches to Deep Navy). Add a visible :focus-visible state that matches hover.
Numbering and eyebrow: Muted numbers (01, 02, 03) sit in the card corner like trail distance markers. Section eyebrows are framed with em dashes, e.g. — FOR EVERY STAGE —, in --text-accent.
Architecture as texture: Concrete, glass and steel appear as texture, not subject: show the rhythm, grid and light, not "a building". No duotone on these photos. Pick images that already fit the palette (warm light, cool shadows). They cross-fade slowly like a living pattern, not a gallery.
Orange as the accent, the "one word" rule: One orange accent per page, no more. In headlines this means one italic word in orange, e.g. "Three routes. One partner." Orange is the brand's sign of energy and movement. Sparing use keeps it strong.
4. Page structure (homepage, from the preview)
Header: MOST PARTNERS logo (light), nav, pill CTA.
Hero:
Eyebrow: LET'S MAKE THE MOST AT EVERY STAGE
H1: "Your Legal Partner for Growth, Funding, and Global Expansion."
Subline: "Partners in your most ambitious journey."
CTA: LET'S START →
Background: mountain scene (hero tokens) with two climbers, one helping the other up, and the trail line with checkpoints rising across the ridge.
Stats row: Four columns, each tied to a trail checkpoint by a dashed vertical guide.
200+ FUNDING ROUNDS CLOSED: "Pre-seed through Series C and beyond, structured to keep growth on track."
300+ BUSINESSES SCALED INTERNATIONALLY: "From formation through cross-border expansion across Europe, the US, and the UK."
20+ YEARS OF EXPERIENCE: "Lawyers with backgrounds in Polish, English, and US law — working with founders, companies, and investors since 2016."
EU · US · UK CROSS-BORDER PRACTICE: "Multijurisdictional experience advising on venture, commercial, and M&A transactions across markets."
Architecture texture band: Rule 7 imagery, with the edge cut along a ridge-shaped line.
For every stage:
Eyebrow — FOR EVERY STAGE —
H2 "Three routes. One partner."
Intro: "Different priorities, different stages — but always the same long-term partnership in law and business."
Three expandable cards (01 Founders, 02 Companies, 03 Investors). Each card has its own segment accent and its own trail-curve shape, plus a SHOW MORE / SHOW LESS toggle.
Segment tabs: The tabs 01 FOUNDERS · 02 COMPANIES · 03 INVESTORS rotate on their own, and a click stops the autoplay. Each panel shows a title, a lead and a bullet list, with a chart-like trail curve in the segment colour.
Closing band: Mountain silhouette with a group of climbers. Eyebrow — LET'S MAKE THE MOST —, line "Long-term partners in law and business."
Footer (Navy):
Logo, tagline, CONTACT: bemost@mostpartners.com, Bracka 20, 00-028 Warsaw, Poland
NIP: 5252975057 · KRS: 0001061852 · REGON: 526603932
Privacy Policy, Terms & Conditions
Founders copy (final, from the preview)
Kicker "building from zero"
Lead: "You make decisions quickly and carry the weight of building something from zero. We make sure the legal side keeps pace — giving you clarity, confidence, and space to focus on what you are building."
Bullets:
Form your company correctly, plan founders' agreements and cap tables
Raise funding and negotiate fair, predictable terms
Hire and incentivise the right team — employment, contractors, ESOPs
Protect your IP, technology, and product

Companies and Investors copy is not in the design file. Don't write legal-service copy for them. Use clearly marked placeholders ([COPY NEEDED: Companies lead]) and list them in your summary so the firm can supply the text.

5. Motion and accessibility
Animate only transform, opacity and filters. Motion includes the sun breathing (9s), checkpoint pulses, image cross-fades and the tab autoplay.
Under prefers-reduced-motion: reduce, turn off breathing, pulses, cross-fades and tab autoplay. Show static states instead.
Autoplaying tabs need pause on hover/focus, stop on click, proper role="tablist"/tab/tabpanel with arrow-key navigation, and aria-selected.
Expandable cards use a <button aria-expanded> that controls the hidden region.
Decorative SVGs (trail, mountains, sun) get aria-hidden="true". Content photos get meaningful alt, and texture photos get alt="".
Hero text must stay readable over the image at every breakpoint. Add a gradient scrim from --hero-sky if needed.
Mobile: stats stack 2×2 then 1 column, and dashed guides can be dropped below tablet width. The trail line simplifies but stays present. Segment cards stack.
Performance: hero image in AVIF/WebP with explicit dimensions, lazy-load everything below the fold, and preload only the hero image and the two fonts.
6. Review checklist (run before handing work back)
[ ] No hard-coded colours; hero tokens are separate from globals; client JSON applied if present
[ ] Urbanist only for headings and numbers, Outfit for everything else; label tracking is 0.16–0.24em
[ ] Exactly one orange accent per page; orange italic "one word" only where intended
[ ] Pill buttons fill with light on hover and focus, with Deep Navy text
[ ] Purple Dark not used for body text; any changed colours re-checked for contrast
[ ] Trail line and checkpoints present and aligned with the stats guides
[ ] Architecture photos have no duotone; mountain photos do
[ ] Reduced-motion works; tabs are keyboard-accessible and stop on click
[ ] Footer legal details exactly as above
[ ] Missing copy marked as placeholders and listed in the summary
[ ] Checked visually at mobile, tablet and desktop widths