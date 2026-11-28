---
name: Asif Portfolio - Darkroom Contact Sheet
description: A darkroom proof sheet. Projects are numbered frames on warm black, the Sanity-featured one circled in grease pencil.
colors:
  warm-black: "#0C0B0A"
  frame-stock: "#171512"
  paper: "#EDE8DD"
  film-edge-amber: "#E3A832"
  film-edge-amber-hover: "#EDB946"
  grease-pencil-red: "#E5412D"
  ink-body: "#A8A295"
  ink-prose: "#B9B3A6"
  ink-long: "#D6D0C2"
  ink-meta: "#9C9689"
  hairline: "#2B2824"
  hairline-section: "#252320"
  hairline-hover: "#6B665C"
typography:
  display:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(30px, 4vw, 56px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  display-hero:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(36px, 11cqw, 180px)"
    fontWeight: 500
    lineHeight: 0.727
    letterSpacing: "-0.06em"
  display-feature:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 68px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Hanken Grotesk, Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.1em"
  edge-code:
    fontFamily: "JetBrains Mono, Fira Code, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  sharp: "2px"
spacing:
  gutter: "4%"
  section-y: "80px"
  grid-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.warm-black}"
    rounded: "{rounded.sharp}"
    padding: "14px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.film-edge-amber}"
    textColor: "{colors.warm-black}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.sharp}"
    padding: "14px 22px"
    height: "48px"
  frame-card:
    backgroundColor: "{colors.frame-stock}"
    rounded: "{rounded.sharp}"
  edge-strip:
    textColor: "{colors.film-edge-amber}"
    typography: "{typography.edge-code}"
---

# Design System: Asif Portfolio

## Overview

**Creative North Star: "The Darkroom Proof Sheet"**

The site reads as a contact sheet pulled from a darkroom. Projects are numbered frames on a matte warm-black ground, and the one project chosen as featured in Sanity Studio is circled in red grease pencil. Evidence leads: real cover images carry the page, type and chrome stay quiet around them.

Density is calm and editorial. Sections are separated by hairline rules, not by cards-on-cards or colored bands. Everything has sharp 2px corners, nothing glows, and nothing uses a gradient. Amber appears as film-edge print (frame numbers, codes, links, the active state); red appears once, as the select circle.

**Key Characteristics:**
- Warm black ground (#0C0B0A), frame-stock panels (#171512), paper-white text (#EDE8DD).
- Amber is edge-code ink, not a fill color for large surfaces.
- Numbered frames with a mono edge-code line beneath each image.
- Hairline borders (1px #2B2824 or #252320) as the only structure.
- Non-featured frames sit in grayscale and develop to color on hover.

## Colors

Warm, low-chroma neutrals with one amber accent and one red mark. Amber and red never share a component.

### Primary
- **Film-Edge Amber** (#E3A832): edge codes and frame numbers, tech lists in mono, link hover, active tab border, selection highlight, outline-button hover, focus ring, the Skills toggle pill.
- **Amber Lift** (#EDB946): reserved hover step for amber fills.

### Secondary
- **Grease-Pencil Red** (#E5412D): the select circle stroke around the featured frame (hero strip and featured section) and nothing else.

### Neutral
- **Warm Black** (#0C0B0A): page ground, scrollbar track, primary-button text.
- **Frame Stock** (#171512): frame backgrounds, cards, active tab, modal surface, tag chips.
- **Paper** (#EDE8DD): headings, primary text, primary button fill.
- **Body Ink** (#A8A295): default paragraph color and secondary text.
- **Prose Ink** (#B9B3A6): lead paragraphs and descriptions.
- **Long-Read Ink** (#D6D0C2): dense text inside panels.
- **Meta Ink** (#9C9689): counters, metadata labels, mono secondary text.
- **Hairline** (#2B2824): borders on frames, cards, outline buttons and the sprocket strip.
- **Section Hairline** (#252320): rules between sections.
- **Hover Hairline** (#6B665C): inactive-tab border on hover.

### Named Rules
**The One Mark Rule.** Grease-pencil red exists only as the select circle. It is never a button, link, error or accent fill. If a second thing needs emphasis, use amber.

**The Edge-Ink Rule.** Amber is printed ink on the film edge: small mono text, hairline strokes, and hover states. Large amber surfaces are not part of this world. The one exception in the build is the hover state of the custom cursor card badge.

## Typography

**Display Font:** Bricolage Grotesque (fallback -apple-system, sans-serif), loaded via next/font as `--font-display`.
**Body Font:** Hanken Grotesk (fallback Inter), `--font-body`. Tailwind `font-utility` and `font-sans` alias it.
**Label/Mono Font:** JetBrains Mono (fallback Fira Code), `--font-mono`, used for edge codes.

**Character:** Bricolage carries the name and headings with tight negative tracking and a medium weight. Hanken Grotesk keeps reading text neutral. JetBrains Mono is reserved for the film-edge voice: numbers, codes, tech lists and dates.

### Hierarchy
- **Hero Display** (500, clamp(36px, 11cqw, 180px), 0.727, -0.06em): the split name "Asraful" / "Asif" in the hero, sized against container width.
- **Feature Display** (500, clamp(34px, 4.6vw, 68px), 0.98, -0.03em): the featured project title.
- **Section Headline** (500, clamp(30px, 4vw, 56px), 1.02, -0.03em): About, Skills, Qualification, Selected work. Contact scales larger at clamp(34px, 6vw, 88px).
- **Title** (500, 20px, -0.02em): frame captions and tab titles.
- **Body** (400, 16px to 18px, 1.625): paragraphs, capped at about 56ch to 62ch.
- **Label** (600, 11px to 13px, 0.1em to 0.12em, uppercase): hero subtitle tier and small headers.
- **Edge Code** (400, 11px, 0.14em, mono, amber): sprocket strip and frame-edge lines. Tech lists use mono 12px at 0.06em.

### Named Rules
**The Edge-Code Rule.** Mono type is for numbers, codes, dates and technology lists only. Sentences are never set in mono.

**The Tight Display Rule.** Display type runs negative tracking (-0.03em, -0.06em in the hero) and a line height at or below 1.02. Body text never takes negative tracking.

## Layout

Sections stack full-width on the warm-black ground with a 4% horizontal gutter (3% in the hero) and 80px vertical padding (112px from the lg breakpoint on About, Skills, Qualification). Each section opens with a 1px hairline top rule. Content grids are 12-column at lg: featured frame 7 columns beside text in 5, About pillars 5 beside detail 7, Qualification experience 7 beside education 5.

The work grid is 1, 2 then 3 columns (sm, lg) with 24px column gaps and 48px row gaps, all frames at 3:2. The hero is 100svh (760px min, 1000px max) with the name top-left, and a contact-sheet strip of up to eight 118px-minimum frames pinned to the bottom edge under a hairline. Tailwind defaults govern breakpoints (640, 768, 1024). The hero name uses container-query units so it scales with its container, not the viewport.

## Elevation & Depth

Flat. Depth comes from tonal layering (warm black to frame stock) and 1px hairlines, not shadows. At rest nothing casts a shadow. The only shadows in the homepage build are the modal's heavy drop (0 30px 80px rgba(0,0,0,0.95)) and a soft black shadow on the hero "Let's talk" button. The case-study modal also uses a 85% black scrim with backdrop blur.

### Named Rules
**The No-Glow Rule.** No colored glows, no amber halos, no gradients. Hover feedback is a border or text color change, a grayscale-to-color develop, or a scale of 1.03 to 1.04.

## Shapes

Sharp 2px corners on every control, frame, card, chip and panel (`rounded-[2px]`). Images are rectangles with a 1px hairline border. The only curved form is the hand-drawn select circle, an open SVG path drawn at 4px stroke (3px on the small hero version) with round caps, animated by stroke-dashoffset over 1100ms after a 400ms delay. The custom cursor is a 20px circle that grows to a 100px amber badge over a project card.

## Components

### Buttons
- **Shape:** 2px corners, 48px minimum height, 14px 22px padding, 16px Hanken Grotesk at weight 500.
- **Primary (`pill-btn`):** paper fill (#EDE8DD), warm-black text. Hover turns amber (#E3A832) and scales to 1.04; active scales to 0.98. Transitions run 250ms.
- **Outline (`pill-btn-outline`):** transparent, paper text, 1px hairline border (#2B2824). Hover shifts border and text to amber and scales to 1.04.
- **Small link chips (hero CV, GitHub, LinkedIn):** frame-stock fill at 80%, hairline border, mono 12px text, amber border and text on hover.

### Frame Cards
- **Corner Style:** 2px, with the image inside a 1px hairline border on frame stock.
- **Image:** 3:2, object-cover anchored at top, grayscale with 1.05 contrast at rest, full color and 1.03 scale on hover. The featured frame stays in color.
- **Edge line:** a flex row beneath the image in amber mono, frame number on the left and an "A" suffix code on the right ("SELECT" on the featured frame).
- **Caption:** project name in 20px Bricolage, turning amber on hover, with category and year in Body Ink beneath.
- **Focus:** 2px amber outline at 6px offset on the whole frame.

### Sprocket Strip
A mono amber strip with hairline top and bottom borders and a dashed perforation line running through its midline. Three labelled segments (roll, discipline, date) sit on warm-black chips that mask the dashes. It opens the featured section.

### Select Circle
Red hand-drawn ellipse wrapped around the featured frame, overflowing 22px to 28px beyond its edges (10px on mobile), non-interactive and hidden from assistive tech. Motion stops under prefers-reduced-motion.

### Panels (About detail, Qualification entries, Contact card)
Frame-stock fill, 1px hairline border, 2px corners, 24px to 32px padding. No shadow. Lists inside are separated by hairlines.

### Tabs and Accordion (About pillars, Skills rows)
Inactive tabs are transparent with a hairline border; the active tab fills frame stock with an amber border. Skills rows are hairline-divided grid rows with a mono index, a display title, and a 2px-cornered amber outline toggle that fills amber when open.

### Tech Chips
Frame-stock fill, hairline border, 2px corners, mono 12px text in a light ink.

### Case-Study Modal
Frame-stock dialog, hairline border, 2px corners, sticky header with a mono uppercase label and a Close button, 85% black scrim.

## Do's and Don'ts

### Do:
- **Do** keep every corner at 2px and every border at 1px hairline (#2B2824 or #252320).
- **Do** number frames in order and print the number and its code in amber mono beneath the image.
- **Do** use amber only as small ink (text, strokes, focus ring) and let paper and frame stock carry the surfaces.
- **Do** keep non-featured imagery in grayscale at rest and develop it to color on hover.
- **Do** use real project imagery from Sanity as the proof; cap reading text at about 56ch to 62ch.
- **Do** respect `prefers-reduced-motion` on the select-circle draw and other entrance motion.

### Don't:
- **Don't** use grease-pencil red for anything but the select circle.
- **Don't** add glows, colored shadows, or gradients; the neon-accent-on-black developer template is the explicit refusal of this world.
- **Don't** round corners past 2px, or use pill shapes, on new surfaces.
- **Don't** set sentences in JetBrains Mono.
- **Don't** reintroduce the previous orange-on-black system (#FF630F, MonaSemi, Mona).
