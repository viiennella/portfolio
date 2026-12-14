# BRIEF-v2: Redesign pass ("Maison Windsor")
Applies on top of BRIEF.md. If they conflict, this file wins. Palette tokens are unchanged.

## Concept
"Maison Windsor, Collection 2026": a couture atelier crossed with a Ferrari race sheet.
Projects are "Looks" numbered 01..N. Tone: restrained, expensive, a little playful.
Rule: couture words live in labels and headings; buttons and nav stay plain and clear.
Stitching motif: 1px dashed hairlines (ink at 25%) on polaroids, label panels and panel insets.
Allow exactly ONE scalloped edge on the whole site (top of the cherry contact section).

## Part A: Removals, type, hero

### Removals
- Delete the side ribbon completely: component, GSAP hook, CSS, overflow rules added for it,
  and the footer ribbon end. Keep ScrollTrigger only for existing section reveals.
- No new scrubbed animations, no new libraries.

### Typography
- Swap the display font from Instrument Serif to Bodoni Moda (roman + italic). Remove
  Instrument Serif so the total stays at 3 families.
- Use the display font only at 36px and above. Anything smaller that used it (card titles,
  milestone titles, small quotes) becomes Inter Tight 500.
- Load only the weights actually used, latin subset, display: swap, preload the display font
  only. Total display-font transfer must stay under ~60KB. If Bodoni Moda cannot meet that,
  revert to Instrument Serif, add nothing, and tell me.
- Headline: line-height 0.85, letter-spacing -0.04em, "Windsor" italic cherry.

### Hero recomposition (desktop; mobile stacks with the polaroid overlapping the right edge)
```
Portfolio — Collection 2026                              Based in [LOCATION]
─────────────────────────────────────────────────────────────────────────────
TEVIN                                                    ┌──────────┐
         WINDSOR (italic, cherry)                        │ polaroid │ bow pinned
                                                         │  still   │ top-left
                                                         └──────────┘ Fig. 01
─────────────────────────────────────────────────────────────────────────────
Tagline (max 36ch)                                  [View the work] [Say hello]
                                   Scroll ↓
```
- Size the headline so "Windsor" spans roughly 65-70% of the container at 1440px (tune by eye).
- The polaroid (white frame, 1px dashed inner stitch, soft cherry-tinted shadow, rotated 4deg)
  overlaps the end of "Windsor" by ~8% of its width. Polaroid sits above the text in z-order;
  text must stay legible. Caption in DM Mono: "Fig. 01 — Still life with bow".
- Move the existing bow onto the polaroid's top-left corner (~28% of polaroid width). Delete
  the free-floating bow.
- Bottom row: ONE strip, one baseline. Tagline left, CTAs right, "Scroll" centered and tiny.
- Delete the duplicate "Developer & general problem-solver" label above the tagline.

### Hero image entrance (the one new signature moment)
- CSS keyframes only, no JS. transform + opacity, 700ms cubic-bezier(.2,.8,.2,1), starting
  150ms after first paint: translateY(48px) rotate(-8deg) scale(.96) -> translateY(0)
  rotate(4deg) scale(1). Then the bow pops on: scale(.6 -> 1), 300ms, delay 600ms.
- Headline remains the LCP element and is never delayed.
- prefers-reduced-motion: show the final state with no animation.
- Desktop pointer only: reuse the existing mouse-parallax rAF handler for the polaroid
  (max 8px). No new listeners.
- Image: static import, `priority`, sizes="(min-width:1024px) 28vw, 60vw", blur placeholder,
  lavender wrapper background.

## Part B: Sections and pages

### Section rhythm
1. Hero: paper
2. Marquee: cherry strip (existing)
3. (01) The Collection: paper
4. (02) The Atelier: paper, polaroid on a lavender panel
5. (03) Kind Words: INK #0E0E10, full-bleed (the single dark section)
6. (04) Contact teaser: CHERRY, full-bleed, scalloped top edge (the single red section)
7. Footer: ink, one slim row
- Section padding: clamp(96px, 14vw, 200px) top and bottom.
- On ink: text is paper or paper at 70%; hairlines paper at 15%. Cherry on ink is only for
  type 24px+, numerals and graphics (contrast is ~3.5:1, which fails AA for small text).
- On cherry: text is paper (5:1, passes). Buttons are paper background with ink text; hover
  inverts to ink background with paper text.
- Stop using cream (#F3ECE0) for large panels; it reads greige. Use white, lavender or sky.
  Keep cream only for tiny pills and tags.

### (01) The Collection
- Heading "The *Collection*", mono "(08 Looks)" right-aligned, hairline underneath. Use
  projects.length, not a hardcoded number.
- The 4 featured projects as large Looks, alternating layout (odd: image 7 cols left, text
  4 cols right; even: mirrored), 120px+ vertical gaps, even rows offset down 48px.
- Each Look: minimal browser frame (3 tiny dots, hairline border, 8px radius) holding the
  cover at 16/10 on a lavender or sky panel (alternate), with a 1px dashed stitch inset 12px.
  A giant Bodoni numeral ("01") at 6-8vw overlaps the panel's top-left corner.
  Meta row in DM Mono: year, role, "Made with" tags styled like small care labels.
- Hover (desktop): inner image scale(1.03), "View case study" arrow underline slides in.
- "View all looks ->" link to /projects.

### (02) The Atelier
- Left: heading "The *Atelier*", bio in Inter Tight 20-24px (max 52ch), "Download résumé"
  as an ink outline button.
- Right: SMALL polaroid (max 300px wide, rotated -3deg) on a lavender panel with
  tevin-polaroid.avif. Caption: "Fig. 02 — Tevin, 2026". The photo stays small by design.
- Below the bio: a "care label" panel (white, 1px dashed border, DM Mono 12px uppercase)
  with rows, all mapped from /content/site.ts:
  Fits: Web · Automation · Docs / Made with: Next.js · TypeScript · GSAP /
  Care: Replies within 48h / Origin: [LOCATION]

### (03) Kind Words (ink)
- Heading "Kind *Words*" in paper; mono "(03)" in paper at 60%.
- Featured quote (testimonials[0]): Bodoni italic, clamp(2rem, 4.5vw, 4.75rem), line-height
  1.05, paper. A giant cherry opening quote mark (Bodoni, ~12vw, aria-hidden) sits top-left.
  Attribution in DM Mono: name in paper, role in paper at 60%.
- Below, a split grid: left 5 cols = the other quotes stacked (Inter Tight 20px, paper at 85%,
  paper-15% hairlines, mono attribution); right 7 cols = "Milestones" ledger with NO box or card.
  Ledger row: year (DM Mono, paper) | title (Inter Tight 500, 20px, paper) | description
  (Inter Tight 15px, paper at 65%), hairline between rows.
- No carousel, no new JS.

### (04) Contact teaser (cherry) and footer
- Scalloped top edge: one static reusable SVG component.
- Giant Bodoni "Let's make something *worth keeping.*" in paper, clamp(3rem, 10vw, 11rem),
  line-height 0.9.
- Paper-filled "Say hello" button; email as a large Inter Tight link with an underline-draw
  hover (transform: scaleX); socials as DM Mono links in paper.
- Static wax-seal SVG (cherry-deep with radial highlight, embossed "TW" in Bodoni) ~140px,
  rotated -8deg, overlapping the section's bottom edge. No animation.
- Footer (ink, one row): "© 2026 Maison Windsor" · socials · "Back to top ↑".

### /contact page
- Remove the bordered, tinted form box. Page background is paper.
- Underline-only inputs (1px ink at 30% bottom border, no box). Labels above in DM Mono:
  "(01) Your name", "(02) Your email", "(03) What are we making?". Focus: border-color
  turns cherry (2px). Keep the honeypot and Web3Forms setup.
- Submit: cherry button "Send message ->". Sending state: "Sending…".
- Success: the form is replaced by the wax seal SVG (stamp: scale 1.25 -> 1, opacity 0 -> 1,
  300ms; none under reduced-motion) plus "Received. I'll reply within two days."
  (aria-live polite). Error: "That didn't send. Email me directly at [EMAIL]."
- Right column: statement in Bodoni 36px+, email as a Bodoni 40px link with underline-draw
  hover, then "Elsewhere" with 48px space above the label and 16px below, rows with hairlines.
  Both columns top-aligned.

### 404
"This page has been *retired* from the collection." with a link "Back to the collection".

## Copy (replace existing content in /content, keep the data structure)
Italics are marked *like this*.
- tagline: "Software, tailored to fit."
- heroSub: "Developer and problem-solver. I build fast, considered websites and the small
  things that keep projects moving."
- hero label: "Portfolio — Collection 2026"
- buttons: "View the work", "Say hello", "Download résumé"
- marquee: Developer · Problem-solver · Front-end · Automation · Documentation · Collaborator
- meta description: "Tevin Windsor, developer and problem-solver. Selected work, 2026."
- project labels: "Look 01", year, role, "Made with"

## Performance guardrails (v2)
- AVIF only, static imports (automatic blur), tinted wrapper backgrounds, explicit sizes.
  Only hero-still has `priority`; everything else lazy.
- Landing page image weight <= 450KB total; hero image <= 90KB.
- Animate transform and opacity only. No filter, backdrop-filter or blend modes.
- Removing the ribbon must reduce JS. Report landing-page JS size.
- No new dependencies.