---
name: DeepSeek Harness Plugins
description: Two-ink printed systems reference foldout for local-first multi-agent coding plugins.
colors:
  vermilion: "#b92b14"
  vermilion-hover: "#96210e"
  navy: "#0b1936"
  navy-mid: "#132347"
  claude-amber: "#d97706"
  agy-blue: "#3b82f6"
  paper: "#f0eee9"
  paper-bright: "#f8f7f4"
  pure-white: "#ffffff"
  ink: "#111827"
  ink-muted: "#465066"
  ink-on-navy: "#f3f1ec"
  ink-on-navy-muted: "#c2cde0"
  toggle-track: "#53617a"
  rule: "rgba(19, 35, 71, 0.2)"
  rule-strong: "rgba(19, 35, 71, 0.42)"
  rule-on-navy: "rgba(243, 241, 236, 0.16)"
typography:
  display:
    fontFamily: "Smooch Sans, Arial Narrow, sans-serif"
    fontSize: "clamp(3.3rem, 7.2vw, 6.2rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "0.015em"
  headline:
    fontFamily: "Smooch Sans, Arial Narrow, sans-serif"
    fontSize: "clamp(1.65rem, 2.5vw, 2.15rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.03em"
  title:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.06em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.75rem"
  xl: "2.5rem"
  2xl: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.68rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-hover}"
    textColor: "{colors.pure-white}"
  button-primary-copied:
    backgroundColor: "{colors.navy-mid}"
    textColor: "{colors.pure-white}"
  button-mini-copy:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0.25rem 0.6rem"
  toggle-pill-active:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.85rem"
  tab-install:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0.38rem 0.78rem"
  tab-install-active:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper-bright}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0.38rem 0.78rem"
  plate-frame:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 0.7rem 0.7rem"
  code-sheet:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.navy}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: "0.95rem"
  install-bar:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "0.72rem 0.9rem"
---

# Design System: DeepSeek Harness Plugins

## Overview

**Creative North Star: "The Systems Reference Foldout"**

This visual system treats developer documentation and tooling presentation as a two-ink printed systems-software box front and technical reference sheet. Rather than adopting the dark-mode, glowing-card SaaS template, it anchors the upper structural band in deep technical navy and opens onto warm uncoated matte paperboard below. Information is organized with editorial clarity: bold condensed display headings, tabular monospace specifications, crisp slate hairlines, and real product screenshots framed as numbered reference plates.

Density is disciplined and airy. Paperboard breathing room separates structural sections headed by heavy 2px navy rules, while interactive controls stay crisp, mechanical, and tactile—centered around a flat perforated tear-out command bar straddling the seam between navy and paperboard. Color is spent with print-shop restraint: signal vermilion is reserved for primary actions, active routing traces, and focus rings; agent identity dots appear only where Claude Code and Antigravity CLI are explicitly distinguished.

**Key Characteristics:**
- Two-ink print polarity: full-bleed Deep Technical Navy header band above warm Matte Paperboard body
- Condensed geometric display headlines paired with neutral humanist body copy and tabular JetBrains Mono specs
- Strictly flat, hairline-ruled information architecture—zero drop shadows anywhere on the sheet
- Real product workspaces framed as numbered reference plates linked by an animated vermilion routing trace
- Zero-dependency static craft: self-hosted WOFF2 fonts, native `<dialog>` lightbox, and crisp mechanical transitions with full reduced-motion support

## Colors

A restrained print palette built from deep technical navy and warm uncoated paperboard, punctuated by a single high-contrast vermilion signal ink and two dedicated agent status dots.

### Primary
- **Signal Vermilion** (`vermilion`): Primary action button fill (`COPY`), focus-visible outlines, text selection background, active agent routing trace between plates, inline package/release links, hover underline accents, and native-support badge labels. *(Note: deepened from the direction contract's `#d9381e` to `#b92b14` in the shipped build for stronger WCAG contrast against white and warm paperboard.)*
- **Deep Vermilion** (`vermilion-hover`): Hover state for primary vermilion action buttons.
- **Deep Technical Navy** (`navy`): Full-bleed upper hero band background, active toggle/tab fills, heavy 2px section divider rules, primary headings on paperboard, and command/code text. *(Note: deepened from `#132347` to `#0b1936` in the shipped build for stronger ink contrast.)*
- **Mid Technical Navy** (`navy-mid`): Corner registration ticks on the tear-out install bar, copied confirmation state on the primary copy button, inline code inside specification tables, and scrollbar thumb hover.

### Secondary
- **Claude Signal Amber** (`claude-amber`): 8px circular status dot identifying Claude Code CLI in the native support matrix.
- **Antigravity Signal Blue** (`agy-blue`): 8px circular status dot identifying Antigravity CLI (`agy`) in the native support matrix.

### Neutral
- **Warm Matte Paperboard** (`paper`): Default page ground and scrollbar track.
- **Bright Stock Paper** (`paper-bright`): Subtle tonal step for framed containers—perforated install bar, screenshot plate frames, code sheets, `<kbd>` keys, and inverted text on active navy tabs.
- **Pure White** (`pure-white`): Command readout input wells, resting mini-copy button surfaces, and high-contrast button labels over vermilion and navy.
- **Charcoal Ink** (`ink`): Primary body copy and list text on paperboard.
- **Slate Ink** (`ink-muted`): Secondary descriptions, table column headers, stacked mobile `data-label` headings, plate metadata, footnotes, and inactive tab labels.
- **Chalk Paper Ink** (`ink-on-navy`): Primary headlines, brand mark, navigation links, and lightbox controls over deep navy.
- **Cool Mist Ink** (`ink-on-navy-muted`): Hero subcopy, version numbers, and lightbox captions over deep navy.
- **Slate Toggle Track** (`toggle-track`): Pill track background housing the `DESKTOP | WEB` profile switcher.
- **Hairline Rule** (`rule`): 1px structural borders for table rows, section head bottoms, command readout fields, inactive tabs, and spec list items.
- **Heavy Hairline Rule** (`rule-strong`): 1px framing borders for plate frames, code sheets, `<kbd>` keys, mini-copy buttons, and table header underlines.
- **Inverted Hairline Rule** (`rule-on-navy`): Subtle 1px dividers on deep navy surfaces (topbar bottom border and lightbox header rule).

### Named Rules
**The Two-Ink Signal Rule.** Signal Vermilion is spent only on primary actions, routing traces, links, and focus states—never as a background wash or decorative container fill. Its scarcity makes the `COPY` action and `CHANGED BY AGENT` trace immediately legible.

**The Scoped Agent Dot Rule.** Claude Signal Amber and Antigravity Signal Blue appear strictly as 8px indicator dots next to their respective CLI names; they never bleed into buttons, borders, or section headings.

## Typography

**Display Font:** Smooch Sans (fallback: Arial Narrow, sans-serif; self-hosted WOFF2, weights 400–800)
**Body Font:** Public Sans (fallback: system sans-serif; self-hosted WOFF2, weights 400–700)
**Label/Mono Font:** JetBrains Mono (fallback: system monospace; self-hosted WOFF2, weights 400–700)

**Character:** Monumental condensed display capitals give the header and section dividers the authority of a printed technical manual, balanced by clean humanist prose in Public Sans and crisp tabular JetBrains Mono for every command, version, keyboard shortcut, and specification cell.

### Hierarchy
- **Display** (700, `clamp(3.3rem, 7.2vw, 6.2rem)`, line-height `0.88`, tracking `0.015em`): Uppercase hero headline on deep navy, set with `text-wrap: balance`.
- **Headline** (700, `clamp(1.65rem, 2.5vw, 2.15rem)`, line-height `1`, tracking `0.03em`): Uppercase section headings framed inside 2px/1px navy rule bands; plugin row titles use the same face at `2rem`.
- **Title** (700, `1.2rem`, line-height `1.3`): Agent comparison column headings in Public Sans; hero subcopy scales fluidly at `clamp(1rem, 1.35vw, 1.18rem)` with `max-width: 72ch`.
- **Body** (400, `1rem`, line-height `1.55`): General reading prose constrained to `58ch–72ch`; specification table cells and bullet lists sit slightly tighter at `0.93rem` (`0.9rem` for feature definition descriptions).
- **Label** (700, `0.68rem–0.82rem`, tracking `0.04em–0.07em`, uppercase): Monospace metadata for table headers (`0.75rem`), stacked mobile `data-label` headings (`0.68rem`), plate titles (`0.82rem`), primary/mini copy buttons, toggle switches, and native-support badges (`0.7rem`).
- **Code** (400, `0.85rem–0.92rem`, line-height `1.65`): Monospace shell commands in the tear-out install bar (`0.92rem`, `white-space: nowrap`) and multi-line code sheets (`0.85rem`).

### Named Rules
**The Tabular Spec Rule.** Version tags, plate headers, and specification tables always enable `font-variant-numeric: tabular-nums` so columns, version numbers, and numbered plates align with mechanical precision.

## Layout

Content sits inside a centered shell (`width: min(100% - 3rem, 1320px)` on desktop, tightening to `min(100% - 1.75rem, 1320px)` below `720px`). Above the fold, a full-bleed deep navy band (`padding-bottom: 4.5rem`) transitions directly into the warm paperboard ground, bridged by a centered tear-out install bar (`max-width: 960px`, `margin-top: -2.45rem`, `z-index: 5`).

Below the seam, sections follow a consistent vertical rhythm (`padding-top: 3.5rem`) anchored by full-width section headers (`border-top: 2px solid var(--navy)`, `border-bottom: 1px solid var(--rule)`). Multi-column grids adapt cleanly across two breakpoints:
- **Wide / Desktop (`> 1040px`):** Dual-plate spread uses `minmax(0, 1fr) 92px minmax(0, 1fr)` with a horizontal vermilion connector; agent support uses a 2-column matrix (`gap: 2.5rem`); plugin rows use a `260px minmax(0, 1fr)` split with a 3-column feature `<dl>` (`gap: 1.5rem`); npm install sheets sit in a 2-column grid (`gap: 1.25rem`).
- **Tablet / Compact (`<= 1040px`):** Dual-plate spread, agent matrix, plugin rows, feature `<dl>`, and code grid collapse to single-column stacks; the vermilion connector switches to a horizontal row and rotates its arrow SVG `90deg` to point downward between plates.
- **Mobile (`<= 720px`):** Topbar stacks vertically; tear-out install bar collapses to a single column with a full-width `COPY` button; plate headers stack title over metadata; the specification table hides `thead` and stacks each row vertically with uppercase monospace `td::before` block headings pulled from `data-label` (`0.68rem`, `0.05em` tracking).

### Named Rules
**The Ruled-Band Cadence Rule.** Every major content section begins with a 2px navy top rule and a 1px hairline bottom rule rather than a boxed card wrapper, preserving open paperboard breathing room across the page.

## Elevation & Depth

This system uses **zero drop shadows**. Every surface is strictly flat by default. Structural hierarchy comes from color-blocked polarity (deep navy band vs. warm paperboard), 1px–2px hairlines, a `1.5px dashed` seam perimeter with corner registration ticks on the tear-out install bar, and a subtle tonal step from Matte Paperboard (`paper`) to Bright Stock Paper (`paper-bright`) for plates and code sheets.

The only overlay layer is the native `<dialog>::backdrop` scrim (`rgba(11, 25, 54, 0.82)`) behind full-resolution plate inspection.

### Named Rules
**The Flat-By-Default Rule.** All surfaces—including the seam-straddling tear-out install bar, reference plates, code sheets, tables, and specification lists—carry zero `box-shadow`. Separation is always drawn with ink, rules, perforation, or tonal stock.

## Shapes

Geometry is crisp, rectilinear, and technical—inspired by printed index cards and hardware manuals:
- **Micro corners (`3px`):** Install method tabs, mini-copy buttons, `<kbd>` keycaps, lightbox close button, and the inner screenshot frame.
- **Standard technical corners (`4px`):** Primary `COPY` button, command readout field, screenshot plate frames, and code sheets.
- **Card corners (`6px`):** Perforated tear-out install bar and lightbox dialog container.
- **Isolated pill (`999px`):** Reserved exclusively for the `DESKTOP | WEB` binary profile toggle inside the install bar.
- **Perforation & registration marks:** The tear-out install bar pairs a `1.5px dashed rgba(19, 35, 71, 0.48)` perimeter with four 8×8px corner registration ticks (`1.5px solid` in `navy-mid`).

## Components

Controls feel mechanical, legible, and print-sharp—instant color flips and subtle 1px presses (`120–180ms`, `cubic-bezier(0.16, 1, 0.3, 1)`). Between the two reference plates, the vermilion routing trace performs a single authored entrance (`draw-trace` `780ms` at `120ms` delay on `.connector-shaft`, followed by `fade-head` `420ms` at `520ms` delay on `.connector-head`, both using `cubic-bezier(0.16, 1, 0.3, 1)`). `@media (prefers-reduced-motion: reduce)` disables smooth scrolling and collapses both `animation-duration` and `transition-duration` to `0.01ms`.

### Buttons
- **Shape:** Tight technical rectangle (`4px` radius for primary, `3px` radius for secondary mini-copy).
- **Primary (`COPY`):** Signal Vermilion fill (`vermilion`), pure white uppercase JetBrains Mono text (`0.82rem`, weight 700, `0.07em` tracking), `0.68rem 1.35rem` padding, `min-width: 96px`.
- **Hover / Active / Copied:** Darkens to `vermilion-hover` on hover, presses `translateY(1px)` on active, and flips to `navy-mid` with label `COPIED` for 1600ms after clipboard write.
- **Mini Copy (Code Sheet):** Pure white fill, `1px solid` heavy hairline border (`rule-strong`), navy mono text (`0.72rem`, weight 700), `0.25rem 0.6rem` padding; shifts border and text to `vermilion` on hover, fills solid `vermilion` with white text when copied.

### Tabs & Toggle
- **Install Tabs:** Transparent background on paperboard with `1px solid` hairline border (`rule`), `ink-muted` monospace text, `3px` radius, `0.38rem 0.78rem` padding. Border and text sharpen to navy on hover; active state fills solid `navy` with `paper-bright` text.
- **Profile Toggle (`DESKTOP | WEB`):** Recessed pill track (`toggle-track`, `3px` padding, `999px` radius) containing transparent uppercase mono buttons (`0.75rem`, weight 600); active option fills solid `navy` with pure white text.

### Cards / Containers
- **Reference Plate Frame:** `paper-bright` background, `1px solid` heavy hairline border (`rule-strong`), `4px` radius, `0.65rem 0.7rem 0.7rem` padding. Houses a tabular monospace header row (`plate-title` + `plate-meta`) above a `16 / 10` clickable screenshot button (`cursor: zoom-in`, border shifts to `vermilion` on hover).
- **Code Sheet:** `paper-bright` background, `1px solid` heavy hairline border (`rule-strong`), `4px` radius, divided by a 1px hairline header bar (`0.55rem 0.85rem`) and scrollable `<pre>` body (`0.95rem` padding).

### Navigation
- **Topbar:** Single-row flex bar inside `.band-navy` (`0.95rem 0` padding, `1px solid` inverted hairline bottom border). Left-aligned `DSH PLUGINS` brand mark in Smooch Sans (`1.55rem`) + `v0.2.1` mono version; right-aligned Public Sans links (`0.92rem`, weight 500) that brighten to pure white with a vermilion underline (`text-underline-offset: 4px`) on hover.
- **Footer:** Anchored by a `2px solid` navy top border (`1.65rem 0 2.5rem` padding), pairing brand/MIT license on the left with monospace utility links (`0.8rem`) that shift to `vermilion` with underline on hover.

### Perforated Tear-Out Install Bar (Signature Component)
A centered 3-column command bar (`auto 1fr auto`, `max-width: 960px`) straddling the navy/paperboard seam (`margin-top: -2.45rem`). Styled as a flat tear-out reference coupon with `paper-bright` stock, `1.5px dashed rgba(19, 35, 71, 0.48)` border, four 8×8px corner registration ticks, pill profile switcher, scrollable pure-white command readout, and vermilion `COPY` button.

## Do's and Don'ts

### Do:
- **Do** keep the two-ink polarity intact: Deep Technical Navy (`#0b1936`) owns the top header band and structural rules, while Warm Matte Paperboard (`#f0eee9`) owns the document ground.
- **Do** use `font-variant-numeric: tabular-nums` on version strings, plate titles, and specification tables.
- **Do** reserve Signal Vermilion (`#b92b14`) for primary actions, active routing traces, links, and `:focus-visible` outlines (`2px solid`).
- **Do** frame real product screenshots as numbered plates in `paper-bright` frames with `1px` `rule-strong` borders and click-to-zoom lightbox support.
- **Do** honor `prefers-reduced-motion: reduce` on all animations, interactive transitions, and smooth scrolling.

### Don't:
- **Don't** add drop shadows to any surface—including the seam-straddling install bar, reference plates, code sheets, tables, or feature columns.
- **Don't** wrap specification sections in boxed cards when a 2px navy top rule and open paperboard spacing establish the boundary.
- **Don't** use pill radii (`999px`) on buttons or tabs; pill geometry belongs exclusively to the `DESKTOP | WEB` binary profile toggle.
- **Don't** use Claude Signal Amber (`#d97706`) or Antigravity Signal Blue (`#3b82f6`) outside their 8px agent indicator dots.
- **Don't** introduce decorative gradients, dark-mode glows, or synthetic testimonials/metrics onto the reference sheet.
