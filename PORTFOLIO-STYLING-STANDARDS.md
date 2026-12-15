# AdeCole Digital — Portfolio Styling Standards

## 1. Purpose

This document records the visual design standards, styling corrections, and implementation lessons used across the AdeCole Digital website.

Its purpose is to:

- Maintain a consistent visual identity across all website pages.
- Prevent newly created case studies from introducing unnecessary styling differences.
- Encourage reuse of existing CSS components and shared styles.
- Record styling problems and their corrections for future reference.
- Make future website updates easier to maintain.

## 2. Core Design Principle

**Consistency before customization.**

New pages should follow the established AdeCole Digital website design wherever possible.

Before introducing new CSS rules, inspect the existing shared stylesheet (`style.css`) and established pages, particularly:

- `lead-measurement-case-study.html`
- `index.html`

Page-specific styling should only be introduced when the content requires a genuinely different layout or component.
## 3. Established Visual Design Standards

The following standards should guide new pages and future styling corrections.

### 3.1 Typography

- Primary font: Arial, with a sans-serif fallback.
- Maintain consistent font sizes and heading hierarchy.
- Use readable body text and consistent line spacing.
- Avoid introducing unrelated font families without a design reason.

### 3.2 Colours

- Page background: White (`#ffffff`).
- Primary dark text: Dark slate (`#1f2937`).
- Footer background: Dark slate (`#0f172a`).
- Maintain consistent link, button, border, and muted-text colours by reusing existing site styles.

### 3.3 Layout and Spacing

- Standard content maximum width: approximately 1,100px.
- Use consistent horizontal padding and section spacing.
- Maintain alignment between page content and the established site layout.
- Avoid unnecessary differences in margins, padding, and container widths.

### 3.4 Shared Website Components

New pages should reuse or follow the established implementation of:

- Site header and navigation.
- Logo and navigation links.
- Buttons and calls to action.
- Content containers.
- Cards and information panels.
- Tables and code blocks.
- Site footer.

### 3.5 Responsive Design

- Pages must remain usable on desktop, tablet, and mobile.
- Prevent horizontal overflow.
- Ensure tables, cards, diagrams, and navigation adapt to smaller screens.
- Test layouts at different viewport widths.
## 4. Styling Issues and Corrections Log

This section records visual inconsistencies discovered during portfolio development and how they are resolved.

### Issue 001 — Squarespace Contact Measurement Case Study

**Page:** `Squarespace-contact-measurement-case-study.html`

**Date identified:** 13 December 2026

**Issue observed:**

The page displayed correctly in the browser, but its visual styling differed from the established AdeCole Digital case-study pages.

**Likely cause:**

The page introduced a dedicated `.squarespace-case-study` CSS design rather than consistently reusing the existing site styles.

**Status:** Corrected and verified.

**Correction Implemented:**
- Updated `.squarespace-case-study .case-hero` in `Squarespace-contact-measurement-case-study.html`.
- Added `background: #f8fafc;`.
- Added `box-sizing: border-box;`.
- Retained the existing maximum width, centering, and padding.

**Verification:**
- Compared the Lead Measurement and Squarespace case-study hero sections.
- Confirmed both render with the intended light-grey background and spacing.
- Tested mobile navigation: menu opens and closes correctly.
- Tested desktop navigation.
- Confirmed navigation links redirect to the appropriate homepage sections.

**Outcome:** The identified hero styling inconsistency has been corrected. No unverified border styling was introduced.

**Additional Layout Corrections:**
- Added a Squarespace-specific `.section-container` CSS rule.
- Applied `.section-container` wrappers to all nine content sections.
- Standardized content width and horizontal alignment with the Lead Measurement case study.

**Responsive Verification:**
- Desktop layout: passed.
- Mobile layout at approximately 390px: passed.
- Cards, paragraphs, architecture diagram, and code blocks checked.
- Navigation open/close behaviour: passed.
- No horizontal overflow observed.
**Reference implementation:**

`lead-measurement-case-study.html`

**Shared stylesheet:**

`style.css`

**Required correction:**

- Align typography, colours, spacing, and content width with the existing case-study design.
- Reuse established components and CSS rules wherever possible.
- Retain Squarespace-specific content and the technical implementation diagram.
- Remove redundant page-specific CSS where shared styles can achieve the same result.
- Preserve responsive behaviour.

**Status:** Identified — correction pending.

**Verification required:**

- Compare both case-study pages side by side.
- Check desktop, tablet, and mobile layouts.
- Verify navigation, tables, cards, diagram, documentation link, and footer.
## 5. Styling Correction Workflow

Whenever a new page is created or an existing page is updated:

1. Compare its appearance with the established AdeCole Digital pages.
2. Identify inconsistencies in typography, colours, spacing, layout, and components.
3. Check `style.css` for existing reusable rules.
4. Reuse existing styles before creating new page-specific CSS.
5. Implement the correction without changing the page's underlying content or functionality unnecessarily.
6. Test the page on desktop, tablet, and mobile.
7. Record the issue, cause, correction, and verification result in this document.

### 5.1 Documentation Rule

Every significant styling correction should be recorded here so that future portfolio pages benefit from previous improvements.

### 5.2 Before Creating New Pages

Always inspect the shared stylesheet and at least one established page before writing new page-specific CSS.

---

## 6. Document Maintenance

**Document:** `PORTFOLIO-STYLING-STANDARDS.md`

**Website:** AdeCole Digital

**Repository:** `AdeCole`

This document should evolve alongside the website's design system.
