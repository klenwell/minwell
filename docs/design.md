# Minwell website design

**Status** — Draft for owner review · 2026-12-19

[Website epic](https://github.com/klenwell/minwell/issues/8) · [Design task](https://github.com/klenwell/minwell/issues/9) · [Approved launch milestone](milestones/20261219-minwell-launch.md)

## Purpose

Minwell Consulting is Tom Atwell's professional home on the web. It should give a recruiter a quick understanding of his qualifications and availability, give a hiring manager evidence of his hands-on engineering leadership and AI-assisted development practice, and invite appropriate consulting conversations.

The visual direction is light, elegant and minimal, evoking the typographic care of a well-made book or literary journal. The classic White Rabbit illustration and the literary and creative-writing background on the About page make the site recognizably Tom's. The proposed content uses a direct, unpretentious first-person voice.

## Visual prototype

The prototype is a pair of static, responsive HTML pages for reviewing the design and draft copy. It lives in the design documents, independently of the application's production build. From the local Vite dev server, visit:

- [Homepage prototype](http://localhost:5175/docs/design/prototype/index.html)
- [About prototype](http://localhost:5175/docs/design/prototype/about.html)
- [Typeface comparison](http://localhost:5175/docs/design/prototype/typefaces.html)

The [prototype homepage](design/prototype/index.html), [About page](design/prototype/about.html) and [stylesheet](design/prototype/styles.css) are checked in with the proposed typography and artwork. The portrait location is represented by a placeholder pending the owner's approved photo. Navigation in the prototype lets the owner move between both pages and inspect the contact and project sections.

## Page structure and content

| Page or section                | Purpose and proposed content                                                                                                                                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Masthead                       | Minwell Consulting wordmark, plus Home, About, Projects and Contact links.                                                                                                                                                              |
| Home (`/`)                     | Tom's name, hands-on engineering leadership identity, short first-person introduction, availability, a contact invitation and the White Rabbit illustration.                                                                            |
| Recent projects (`/#projects`) | Scrumbop, Primetime and Minwell with concise descriptions and links to their public destinations.                                                                                                                                       |
| How I work                     | A short explanation of the owner's AI-assisted development process with links to the original pitch, Project and a representative step PR.                                                                                              |
| Work with me (`/#contact`)     | Availability for full-time engineering leadership and modest consulting, contracting and part-time work, with the approved contact route.                                                                                               |
| About (`/about/`)              | An approved LinkedIn portrait, more personal introduction, English literature and creative-writing background, and concrete career highlights at Doxo and FormulaFolios. Include a link to the approved résumé or professional profile. |
| Footer                         | The Minwell identity and links to the public GitHub and LinkedIn profiles.                                                                                                                                                              |

The prototype contains the complete proposed copy for both pages. Tom’s [Recruiters wiki](https://wiki.klenwell.com/view/Recruiters) is a reference for his preferred direct language about building teams, improving development and being contacted by email. The website’s availability and career information follow the approved launch milestone and the current job-search direction. In particular, the About page draws on the career outcomes agreed in the milestone, including the Doxo team's AI-first transition and Rails upgrade, and the engineering organization Tom built at FormulaFolios. The projects and consulting section keeps the independent projects and practical experience central to the story.

The homepage should lead with Tom as a person and engineering professional. The wordmark identifies Minwell Consulting, while the White Rabbit provides the visual reference to literature. Consulting copy should describe areas where Tom can help, with full-time employment remaining a primary goal.

## Visual system

### Type

The [typeface comparison](design/prototype/typefaces.html) presents eight alternatives for each of the two primary type roles, using actual homepage text. Select a display and editorial family to preview any of the sixty-four pairings with the White Rabbit illustration. The initial selection matches the current prototype.

| Wordmark and H1       | Editorial headings and body |
| --------------------- | --------------------------- |
| Bricolage Grotesque   | Baskervville                |
| Instrument Sans       | Crimson Pro                 |
| Space Grotesk         | Source Serif 4              |
| Archivo Narrow        | Cormorant Garamond          |
| Asul                  | Newsreader                  |
| Fahkwang              | Libre Caslon Text           |
| Manrope               | Lora                        |
| Barlow Semi Condensed | Spectral                    |

The additional comparison fonts are sourced from the [Google Fonts repository](https://github.com/google/fonts/tree/main/ofl). The WOFF2 files and their individual SIL Open Font Licenses are stored in [typeface-samples](design/prototype/typeface-samples/). The selected pairing will be included in the site implementation after owner review.

- **Bricolage Grotesque** for the wordmark and each page’s H1, with a distinctive contemporary sans-serif character, medium-heavy weight and tight editorial tracking. The prototype self-hosts the variable font from the [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque) under the included [SIL Open Font License](design/prototype/assets/Bricolage-Grotesque-OFL.txt).
- **Baskervville**, a modern interpretation of Baskerville, for section headings, body text, subtitles and italic captions. Use its regular and italic variable fonts, weights 400–700. Fallbacks are Georgia and Times New Roman. The prototype self-hosts WOFF2 font files from the [Google Fonts Baskervville source](https://github.com/google/fonts/tree/main/ofl/baskervville) under the included [SIL Open Font License](design/prototype/assets/Baskervville-OFL.txt).
- **System sans-serif** for navigation, links used as buttons, dates and utility text. This distinction keeps long passages comfortable while making navigation easily identifiable.
- The proposed hero title ranges from approximately 52 to 84 px, section titles 34 to 42 px, body text 18 px, introductory paragraphs 20 px, and navigation and small labels about 14 px. Base text line height is 1.65, with tighter display headings. Limit longer prose to roughly 55–62 characters per line.

### Palette

| Token  | Value     | Use                                                                |
| ------ | --------- | ------------------------------------------------------------------ |
| Paper  | `#faf8f2` | Warm ivory page background.                                        |
| Ink    | `#272a24` | Main text and headings.                                            |
| Muted  | `#5a5d53` | Secondary text, availability, captions and dates.                  |
| Accent | `#345346` | Deep green links, focus and primary contact actions.               |
| Rule   | `#d6cdbd` | Thin decorative horizontal rules and image frames.                 |
| Inset  | `#eee9dd` | A restrained neutral surface for a photo or supplementary content. |

Computed contrast ratios are 13.70:1 for ink on paper, 6.33:1 for muted text on paper, 8.00:1 for accent and paper, and 5.55:1 for muted text on the inset surface. Text uses these combinations, and the decorative rules carry no information on their own.

### Composition and responsive behavior

- An editorial masthead, simple navigation and a single fine horizontal rule establish the identity. Keep the page surface quiet, with ample whitespace, thin rules, square or barely rounded edges and no heavy shadows.
- Use a centered page container approximately 73 rem wide with responsive side margins. The desktop homepage introduction has a roughly two-thirds text and one-third illustration composition. The About page shares the composition with the portrait. Stack the introduction on intermediate widths and place a compact image next to the heading on narrow phones, with the introductory copy and actions spanning the full width below.
- Use three restrained columns for the recent projects on larger screens and a single stacked list on phones. The methodology and consulting sections use a heading column next to readable text. Career history uses an editorial timeline of dated entries with descriptions.
- At 760 px and below, stack grids, let navigation wrap naturally and preserve a readable measure. Avoid fixed-width content that causes horizontal scrolling. Test at 320 and 390 px as well as a representative desktop viewport.
- Make contact links visually prominent, with understated deep-green rectangular actions and conventional underlined text links. Include navigation with `aria-current`, a skip link, meaningful headings, semantic `main` and section elements, visible keyboard focus and clear link names.

## Imagery and attribution

| Asset        | Proposed treatment and source                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| White Rabbit | The owner's specified John Tenniel black-and-white illustration of the White Rabbit checking his watch, from [Project Gutenberg's Tenniel illustrations, image 2](https://www.gutenberg.org/files/114/114-h/114-h.htm#alice02). Use the original public-domain illustration with a restrained printed-plate frame against the paper background, a caption identifying John Tenniel, and descriptive alt text.                                        |
| Portrait     | Use Tom's approved LinkedIn profile photo from [his profile](https://www.linkedin.com/in/klenwell/) or an owner-supplied copy of that photo. The public profile did not provide a retrievable full image during the design investigation. The neutral portrait placeholder reserves the proposed image space. Obtain the exact approved source and crop from Tom before implementing the About page. The portrait alt text will identify Tom Atwell. |

The two visuals are the principal images of the initial site. Include project screenshots only where the owner approves them and they add meaningful information. Store approved image and font assets locally for reliable delivery and document their sources. Preserve image proportions and avoid decorative images that distract from the professional content.

## Implementation approach

Use the existing React, TypeScript and Vite foundation. A static multi-page build with entries for `/` and `/about/` is the proposed approach, allowing both paths to work when opened directly or refreshed on GitHub Pages. Share the masthead, footer and styling between pages. Use ordinary links for page navigation and section anchors. Keep the site static, with the owner-approved profile, résumé and contact links.

Test the rendered headings, explicit page navigation, professional and project links, and meaningful accessibility attributes. Check the actual dev and production builds in a browser at desktop and mobile widths. Verify image assets, text contrast, keyboard focus, anchor navigation, direct About visits and refreshes, site metadata, and contact links. Add the project and consulting sections in the succeeding story once the core pages are working. The production deployment and custom domain are covered by the Publish website task.

## Owner decisions (2026-12-19)

- The owner generally likes the proposed visual direction and wants to evaluate a distinctive sans-serif wordmark and H1. The revised prototype uses Bricolage Grotesque for this treatment with Baskervville for the main editorial text.
- Tom identified the exact White Rabbit illustration in Project Gutenberg (image 2).
- Use [klenwell@gmail.com](mailto:klenwell@gmail.com) as the primary public contact route; retain the LinkedIn profile as an additional link. This is the contact email listed on Tom’s Recruiters wiki.

## Decisions for owner review

- Approve or revise the overall visual direction, typography, colors, homepage and About compositions, and the proposed copy in the prototype.
- Select the display and editorial typefaces using the interactive comparison.
- Provide or identify the LinkedIn portrait to publish and approve its presentation. The prototype currently reserves its place.
- Confirm whether the initial site links to LinkedIn for the résumé/profile, the [résumé document linked from the Recruiters wiki](https://docs.google.com/document/d/17uj7e9-M1CYo4t6z4yot6Nfr35Pnx946wv0_cV2QE-M), or an owner-approved existing résumé PDF ahead of the Professional launch epic.

Record agreed decisions here and in the corresponding issue comments before starting the page implementation. Tom's review and merge of the design step approve the proposed design and content direction.
