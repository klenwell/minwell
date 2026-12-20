# Minwell website design

**Status** — Draft for owner review · 2026-12-19

[Website epic](https://github.com/klenwell/minwell/issues/8) · [Design task](https://github.com/klenwell/minwell/issues/9) · [Approved launch milestone](milestones/20261219-minwell-launch.md)

## Purpose

Minwell Consulting is Tom Atwell's professional home on the web. It should give a recruiter a quick understanding of his qualifications and availability, give a hiring manager evidence of his hands-on engineering leadership and AI-assisted development practice, and invite appropriate consulting conversations.

The visual direction is light, elegant, and minimal, evoking the typographic care of a well-made book or literary journal. The classic White Rabbit illustration and the literary and creative-writing background on the About page make the site recognizably Tom's. The proposed content uses a direct, unpretentious first-person voice and Oxford commas.

## Visual prototype

The prototype is a pair of static, responsive HTML pages for reviewing the design and draft copy. It lives in the design documents, independently of the application's production build. From the local Vite dev server, visit:

- [Homepage prototype](http://localhost:5175/docs/design/prototype/index.html)
- [About prototype](http://localhost:5175/docs/design/prototype/about.html)
- [Typeface comparison](http://localhost:5175/docs/design/prototype/typefaces.html)

The [prototype homepage](design/prototype/index.html), [About page](design/prototype/about.html) and [stylesheet](design/prototype/styles.css) are checked in with the proposed typography and artwork. The About prototype includes the owner-supplied portrait. Navigation in the prototype lets the owner move between both pages and inspect the contact and project sections.

## Page structure and content

| Page or section                | Purpose and proposed content                                                                                                                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Masthead                       | Minwell Consulting wordmark, plus Home, About, Projects, and Contact links.                                                                                                                                                       |
| Home (`/`)                     | Tom's name, hands-on engineering leadership identity, short first-person introduction, availability, contact and résumé links, and the White Rabbit illustration.                                                                 |
| Recent projects (`/#projects`) | Scrumbop, Primetime Mine, and Minwell with compact project icons, concise descriptions, and links to their public destinations.                                                                                                   |
| How I work                     | A short explanation of the owner's AI-assisted development process with links to the original pitch, Project, and a representative step PR.                                                                                       |
| Work with me (`/#contact`)     | Availability for full-time engineering leadership and modest consulting, contracting, and part-time work, with the approved contact route.                                                                                        |
| About (`/about/`)              | The owner-supplied portrait, more personal introduction, English literature and creative-writing background, and concrete career highlights at Doxo and FormulaFolios. Include links to the approved résumé and LinkedIn profile. |
| Style Guide (`/style/`)        | A live reference for the actual color palette, text contrast, type treatments, spacing, images, links, and shared project cards.                                                                                                  |
| Footer                         | The Minwell identity and links to the public GitHub and LinkedIn profiles and Style Guide.                                                                                                                                        |

The prototype contains the complete proposed copy for both pages. Tom’s [Recruiters wiki](https://wiki.klenwell.com/view/Recruiters) is a reference for his preferred direct language about building teams, improving development, and being contacted by email. The website’s availability and career information follow the approved launch milestone and the current job-search direction. In particular, the About page draws on the career outcomes agreed in the milestone, including Tom's management of the fully remote Doxo Platform API team and its AI-first transition, and the engineering organization he built at FormulaFolios. The projects and consulting section keeps the independent projects and practical experience central to the story.

The homepage should lead with Tom as a person and engineering professional. The wordmark identifies Minwell Consulting, while the White Rabbit provides the visual reference to literature. Consulting copy should describe areas where Tom can help, with full-time employment remaining a primary goal.

## Visual system

### Type

Tom approved **Barlow and Lora** after reviewing the [interactive typeface comparison](design/prototype/typefaces.html). Both prototypes now use these families. The comparison retains the final shortlist, opens with the approved pair, and allows the owner to revisit the thirty-two combinations.

- **Barlow** (standard width, semibold 600) for the wordmark and each page’s H1. The [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/barlow) is self-hosted as WOFF2 with its [SIL Open Font License](design/prototype/assets/barlow-OFL.txt).
- **Lora** for section headings, body text, subtitles, and italic captions. Use the regular and italic variable fonts, weights 400–700, with Georgia and Times New Roman as fallbacks. The [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/lora) is self-hosted as WOFF2 with its [SIL Open Font License](design/prototype/assets/lora-OFL.txt).
- **System sans-serif** for navigation, links used as buttons, dates, and utility text. This distinction keeps long passages comfortable while making navigation easily identifiable.
- Type sizes use rem relative to the root font size, with viewport-based scaling within rem bounds for fluid headings. The primary heading uses `clamp(2.25rem, 5vw, 4.5rem)`, section titles `clamp(2.15rem, 3.5vw, 2.65rem)`, body text 1.125 rem, introductory paragraphs 1.125–1.25 rem, and navigation and utility text 0.8–0.9 rem. Base text line height is 1.65, with tighter display headings. Limit longer prose to roughly 55–62 characters per line.

### Palette

| Token  | Value     | Use                                                                |
| ------ | --------- | ------------------------------------------------------------------ |
| Paper  | `#fdfbf7` | Light warm ivory page background.                                  |
| Ink    | `#272a24` | Main text and headings.                                            |
| Muted  | `#5a5d53` | Secondary text, availability, captions and dates.                  |
| Accent | `#345346` | Deep green links, focus and primary contact actions.               |
| Rule   | `#d6cdbd` | Thin decorative horizontal rules and image frames.                 |
| Inset  | `#eee9dd` | A restrained neutral surface for a photo or supplementary content. |

Computed contrast ratios are 14.08:1 for ink on paper, 6.50:1 for muted text on paper, 8.22:1 for accent and paper, and 5.55:1 for muted text on the inset surface. Text uses these combinations, and the decorative rules carry no information on their own.

The [live Style Guide](http://localhost:5175/style/) reads the palette values from the production CSS and calculates the contrast ratios for these foreground and background combinations. It renders the production type styles, image figures, and project section as live specimens.

### Composition and responsive behavior

- An editorial masthead, simple navigation and a single fine horizontal rule establish the identity. Keep the page surface quiet, with ample whitespace, thin rules, square or barely rounded edges and no heavy shadows.
- Use a centered page container approximately 73 rem wide with responsive side margins. The desktop homepage introduction has a roughly two-thirds text and one-third illustration composition. The About page shares the composition with the portrait. Stack the introduction on intermediate widths and place a compact image next to the heading on narrow phones, with the introductory copy and actions spanning the full width below.
- Use three restrained columns for the recent projects on larger screens and a single stacked list on phones. Place a 44 px project icon next to each linked heading. The methodology and consulting sections use a heading column next to readable text. Career history uses an editorial timeline of dated entries with descriptions.
- At 760 px and below, stack grids, let navigation wrap naturally and preserve a readable measure. Avoid fixed-width content that causes horizontal scrolling. Test at 320 and 390 px as well as a representative desktop viewport.
- Make contact links visually prominent, with understated deep-green rectangular actions and conventional underlined text links. Include navigation with `aria-current`, a skip link, meaningful headings, semantic `main` and section elements, visible keyboard focus and clear link names.

## Imagery and attribution

| Asset        | Proposed treatment and source                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| White Rabbit | The owner's specified John Tenniel black-and-white illustration of the White Rabbit checking his watch, from [Project Gutenberg's Tenniel illustrations, image 2](https://www.gutenberg.org/files/114/114-h/114-h.htm#alice02). Use the original public-domain illustration with a restrained printed-plate frame against the paper background, a caption identifying John Tenniel, and descriptive alt text. |
| Portrait     | Use the [owner-supplied photograph](design/prototype/assets/tom-atwell.jpg), provided for the About page. The public JPEG preserves the original image proportions and pixels with embedded metadata removed. Display it in the same fine printed-plate frame used for the illustration. The caption reads “Tom getting mogged by Archie,” and the alt text identifies Tom and his cat.                       |

The two visuals are the principal images of the initial site. The Scrumbop and Primetime Mine project icons use the existing favicon SVG files from their owner-maintained project repositories. Minwell uses a compact rendering of the approved White Rabbit artwork. Include project screenshots only where the owner approves them and they add meaningful information. Store approved image and font assets locally for reliable delivery and document their sources. Preserve image proportions and avoid decorative images that distract from the professional content.

The production homepage and About page use copies of the approved illustration, portrait, project icons, and fonts in [`public/assets/`](../public/assets/), including both font licenses. The prototype retains its original assets as a record of the approved design.

The proposed [link-preview image](../public/assets/share-preview.png) uses the approved wordmark, typefaces, introduction, palette, and White Rabbit illustration. Its [HTML specimen](design/share-preview.html) is rendered at 1200 by 630 pixels and can be recaptured from the local development server at that size. The site's static HTML uses the image alongside the page-specific titles, descriptions, and canonical URLs.

## Implementation approach

Use the existing React, TypeScript and Vite foundation. The static multi-page build has entries for `/`, `/about/`, and `/style/`, allowing each path to work when opened directly or refreshed on GitHub Pages. Share the masthead, footer and styling between pages. Use ordinary links for page navigation and section anchors. Open external web links in a new tab using `target="_blank"` and `rel="noopener noreferrer"`. Keep the site static, with the owner-approved profile, résumé, and contact links. On the About page, place the LinkedIn profile action before the résumé link. On the homepage, the contact section presents LinkedIn as the first, primary action, followed by the email address.

Test the rendered headings, explicit page navigation, professional and project links, and meaningful accessibility attributes. Check the actual dev and production builds in a browser at desktop and mobile widths. Verify image assets, text contrast, keyboard focus, anchor navigation, direct About visits and refreshes, site metadata, and contact links. Add the project and consulting sections in the succeeding story once the core pages are working. The production deployment and custom domain are covered by the Publish website task.

## Owner decisions (2026-12-19)

- The owner generally likes the proposed visual direction and requested a distinctive sans-serif wordmark and H1.
- Tom shortlisted Asul and Manrope for titles and requested six additional regular-width options, including Barlow. For editorial text, Tom shortlisted Source Serif 4, Newsreader, Libre Caslon Text and Lora.
- Tom approved standard-width Barlow and Lora as the final typeface pairing. See the [selection recorded on the design ticket](https://github.com/klenwell/minwell/issues/9#issuecomment-7876217402).
- Tom supplied the About page portrait. The prototype uses a metadata-free copy of the original image.
- Tom approved this [résumé in Google Docs](https://docs.google.com/document/d/1k-SOB2kpm5yhFdQIT9x5ROUYxtxNsxrrAM6gbiIWtlw/edit?usp=sharing). Link to it from the homepage and About introductions, with LinkedIn available for the professional profile.
- Tom requested the final design refinements in the [QA review notes](https://github.com/klenwell/minwell/issues/9#issuecomment-7876614299), including the smaller H1, lighter paper color, Oxford commas, new-tab external links, “Tom and Archie” portrait caption, LinkedIn-first About actions, project icons, and revised Scrumbop description.
- In [PR #14](https://github.com/klenwell/minwell/pull/14), Tom provided final copy edits for the About caption, the Doxo career paragraph, and the development-methodology sentence, and requested LinkedIn as the homepage’s primary contact action.
- Tom identified the exact White Rabbit illustration in Project Gutenberg (image 2).
- Use [klenwell@gmail.com](mailto:klenwell@gmail.com) and the LinkedIn profile as the public contact routes. Tom requested LinkedIn as the primary homepage contact action in the PR review. This is the contact email listed on Tom’s Recruiters wiki.

## Owner decisions (2026-12-20)

- Tom approved the public live style guide at `/style/` with a link in the shared footer in [#16](https://github.com/klenwell/minwell/issues/16).
- Tom requested the final [Primetime](https://github.com/klenwell/minwell/pull/17#discussion_r4994416735) and [Work with me](https://github.com/klenwell/minwell/pull/17#discussion_r4994428535) copy refinements. These are incorporated in the homepage, tests, and prototype in #16.
- Tom requested the full name Primetime Mine on the project card to match the PM logo.

## Decisions for owner review

- Review the applied PR feedback and approve the completed design by merging the PR.

Record agreed decisions here and in the corresponding issue comments before starting the page implementation. Tom's review and merge of the design step approve the proposed design and content direction.
