# GDT Website – Project State

Last consolidated: 2026-12-25  
Purpose: canonical handover for future ChatGPT sessions. Read this file before any GDT website work.

## 1. Repository and deployment facts

- Repository: https://github.com/gdtkft/gdt-website
- Default branch: `main`
- Repository visibility: **public**
- Connected GitHub account has admin/maintain/push permissions.
- Known GitHub Pages URL: https://gdtkft.github.io/gdt-website/
- Intended company domain: `www.gdtkft.hu`
- Site languages: Hungarian, English, German.
- Repository root currently contains the website source, including `index.html`, `index-en.html`, `index-de.html`, `styles.css`, `script.js`, service pages, assets, `robots.txt`, and `sitemap.xml`.
- This document is stored at `.github/PROJECT_STATE.md`. The repository is public, so this file is also publicly readable on GitHub. Do not put credentials, private customer data, or confidential business information here.

## 2. Source of truth and version status

There are three distinct states; never conflate them:

1. **GitHub repository `main`:** the connected repository was inspected on 2026-12-25. This is the actual repository source of truth for future repository work, unless the user explicitly selects another base.
2. **Live GitHub Pages:** known URL is https://gdtkft.github.io/gdt-website/. Do not assume it exactly matches a local ZIP until checked.
3. **Latest ZIP delivered in this conversation:** `GDT_website_frissitett_v3.zip`. It was built from the uploaded `great_deal_trading_website_SEO_optimized_v8(1).zip`, not proven to be the same as repository `main`, and was **not confirmed committed or deployed**.

Never silently replace repository source with an old ZIP. Before editing, inspect current `main`, recent commits, and relevant files. If ZIP and repository differ, tell the user and clarify the requested base before overwriting or merging.

## 3. Mandatory working rules

- Make only changes the user explicitly requests. No unsolicited redesign, cleanup, copy editing, refactoring, SEO changes, or extra improvements.
- Preserve all unrelated content, structure, styling, assets, links, language versions, and functionality.
- If the user is listing changes and says not to create a ZIP until the end, only record requests. Do not edit files or create previews/packages until they authorize it.
- When the user says the ZIP can be prepared, apply all approved changes together, verify them, and provide one complete ZIP.
- Before packaging, inspect the diff and ensure it contains only authorized changes.
- Verify archive integrity and check referenced assets/pages.
- Never present a guessed or unrelated image as a screenshot of the GDT site. Use an actual rendered preview or verified live screenshot.
- Do not claim that a change was committed, uploaded, deployed, or is live until verified.
- If a required original asset/source is missing, ask for it. Do not redraw or substitute it without permission.
- Respond in Hungarian unless asked otherwise.
- Clearly distinguish verified facts from assumptions or unverified visual details.
- The latest explicit user instruction overrides older instructions. When a decision changes, update this document so contradictory old rules do not remain in the current-state section.

## 4. Brand identity and layout rules

- Company: Great Deal Trading Kft.
- Positioning: B2B marketing, consulting, project management, events and related services.
- Visual identity: deep navy, white, pale blue and turquoise; clean, spacious, modern, premium B2B look.
- Turquoise accent: `#00BFAF`; lighter turquoise seen in the source: `#35D6CF`.
- Deep navy used in source: approximately `#17245B`.
- Exact slogan: **`GLOBAL MINDSET. LOCAL EXECUTION.`** Preserve wording, punctuation and single-line presentation where layout permits.
- Header GDT logo: left edge aligned exactly with the left edge of the homepage hero headline “Stratégia.” Preserve logo size and proportions unless explicitly requested otherwise.
- Large hero globe watermark is a separate element from the header logo. Its left edge must align with the left edge of “Stratégia.” Do not confuse or change one while adjusting the other.
- Alignment is important to the user. Verify against actual browser rendering/screenshots and viewport sizes; do not rely on arbitrary CSS guesses.
- Do not change globe size, opacity, rotation, or other styling unless requested.

## 5. Homepage and content

Known homepage headline in Hungarian:
- Stratégia.
- Megvalósítás.
- Eredmény.

The website contains homepage sections for introduction, services, company/about, references, event management/sports events, contact and footer. Preserve current repository content unless the user requests changes.

Known service areas in the recent website source:
1. Marketingtanácsadás és projektmenedzsment
2. Online kampánymenedzsment
3. Weboldaltervezés és karbantartás
4. SAP x/T (preserve the current source wording; verify exact current spelling in repository before changing)
5. Rendezvényszervezés
6. Grafikai tervezés
7. Nyomdai kivitelezés
8. Reklámajándék-beszerzés

The source contains service subpages and language variants. Preserve existing file names and links. Do not infer missing content from this summary; inspect source.

## 6. Languages and SEO

- HU, EN and DE versions exist.
- Preserve language switchers and all existing cross-language links.
- Repository includes SEO-related files/metadata such as canonical/Open Graph metadata, sitemap and robots.txt.
- Preserve existing SEO implementation unless specifically asked to change it.
- If a requested URL/page change requires it, check and update canonical, hreflang, sitemap and structured data consistently; do not make unrelated SEO changes.

## 7. Széchenyi Terv Plusz project information block

Approved requirements:
- Use the original user-supplied Széchenyi Terv Plusz / EU co-financing information image unchanged. Do not redraw, crop, recolor or recreate it.
- Position it at the right side of the header.
- The lower blue strip of the image must reach exactly to the bottom edge of the white header band, where the pale-blue page background begins. The white header must not extend below the bottom edge of the logo artwork.
- The image must be clickable and open a separate project information page.
- It must link to the project information page, not an unrelated external destination.
- Current repository asset: `assets/kedvezmenyezetti-infoblokk-keretes.jpg` (JPG, uploaded by the user). The four relevant HTML pages currently reference the raw GitHub URL for this asset.
- Latest requested desktop header adjustment: `.site-header` height 86px and `.header-supporter img` max-height 86px. This is committed but its live visual result has not yet been confirmed.
- Do not assume the image loads just because the file exists in the repository. Verify the direct image URL and the actual live page before marking the issue resolved.

Latest delivered ZIP v3 contains:
- `assets/kedvezmenyezetti-infoblokk-keretes.webp`
- `projekt-tajekoztato.html`
- `header-supporter` link/style implementation.

Verification status: ZIP structure was checked, but pixel-perfect header alignment and all responsive/language variants were not browser-verified. Check the actual repository before assuming these files/changes are already present.

## 8. Project information page

Page: `projekt-tajekoztato.html`

Design requirements:
- Must fit the GDT identity: navy headings, turquoise accent `#00BFAF`, pale-blue background/gradient, white content area, matching typography and spacing.
- Include a link back to the homepage.
- Exactly one visible page title: “Projekt tájékoztató”. Do not repeat the same title as a second heading inside the content card.
- Do not rewrite or shorten official project text unless the user explicitly asks.

Official project details:
- Kedvezményezett neve: Great Deal Trading Tanácsadó, Szolgáltató és Kereskedelmi Korlátolt Felelősségű Társaság
- Projekt azonosítója: DIMOP_PLUSZ-1.2.6/B-26-2026-03807
- A fejlesztés tárgya: A digitális növekedés támogatása a projektben megvalósított fejlesztések által
- A szerződött támogatás összege: 6 695 100 Ft összegű, vissza nem térítendő támogatás
- A projekt tervezett befejezési dátuma: 2028.04.30.

Full official “A tartalom részletes bemutatása” text:

A projekt az Európai Unió támogatásával, a magyar állam társfinanszírozásával valósul meg. A DIMOP Plusz-1.2.6 konstrukció célja a mikro-, kis- és középvállalkozások digitális fejlettségének növelése, technológiai felkészültségük javítása és versenyképességük erősítése. A támogatás elősegíti a korszerű informatikai eszközök és digitális megoldások bevezetését, a meglévő üzleti folyamatok digitalizációját, valamint a hatékonyabb és biztonságosabb működést támogató technológiák alkalmazását. A fejlesztések révén egyszerűsödnek az adminisztratív feladatok, javul a munkafolyamatok hatékonysága, fejlődik a digitális kommunikáció és együttműködés, valamint mérséklődik a vállalkozások technológiai lemaradása.

A konstrukció keretében megvalósuló fejlesztések az informatikai infrastruktúra korszerűsítésére, a digitális szolgáltatások alkalmazásának bővítésére, az információbiztonság megerősítésére és a munkavállalók digitális kompetenciáinak fejlesztésére irányulnak. A beruházások eredményeként javul a vállalkozások digitális intenzitási szintje, növekszik működésük rugalmassága, valamint erősödik az üzleti folyamatok átláthatósága és megbízhatósága. A fejlesztések hosszú távon megalapozzák a fenntartható digitális fejlődést, javítják a vállalkozások alkalmazkodóképességét, és elősegítik a digitális gazdaságban való eredményesebb részvételüket.

## 9. Latest ZIP delivered (not necessarily live)

- File: `GDT_website_frissitett_v3.zip`
- Delivered: 2026-12-25
- Based on uploaded `great_deal_trading_website_SEO_optimized_v8(1).zip`.
- 39 files; archive integrity checked.
- Included the project information page, original support-block image, header link/styles, project-page GDT styling and duplicate-title removal.
- Verified in the ZIP: project page and image exist; Hungarian homepage contains the header-support link; project page has one H1.
- Not verified: committed to GitHub, deployed to Pages, exact header strip alignment, globe alignment in browser, EN/DE behavior.

## 10. Repository documentation maintenance

- This file is the canonical project-state document and mandatory handover source for every future GDT website session.
- **Mandatory workflow: after every requested code/content/asset/configuration change that is committed or included in a deployment, update this file in the same work sequence.** Do not leave the documentation update for a later session.
- Update the document with: what changed; exact affected file paths; commit SHA(s); current `main` HEAD; deployment workflow run ID/link and status/conclusion; and what has or has not been visually/live verified.
- If several commits are part of one change, document all relevant commits or the final commit plus the related commit list.
- If a deployment is still queued/in progress, explicitly say so. Once it completes, refresh this file again with the final result. Never label a queued or failed deployment as live.
- Keep a concise current-state section, remove or rewrite obsolete statements when facts change, and preserve useful history in dated release notes below or in `CHANGELOG.md`.
- Mark uncertain facts as unverified. Never claim a browser/live check that was not actually performed.
- Before ending any GDT task, verify that this file reflects the latest repository state and commit the documentation update to `main`. If that documentation commit itself triggers deployment, record its run/status in the next documentation update when the run completes.
- Always refresh repository facts (branch, latest commit, file presence) before significant work.
- Future sessions must read the latest `.github/PROJECT_STATE.md` from GitHub before starting GDT work, then inspect the actual relevant source files and recent commits.


## 12. Current GitHub state – 2026-12-25 (latest session)

Latest requested changes committed to `main`:
- The user-uploaded support graphic is present in `assets/kedvezmenyezetti-infoblokk-keretes.jpg`.
- Updated `index.html`, `index-en.html`, `index-de.html`, and `projekt-tajekoztato.html` to reference the image using the direct raw GitHub asset URL.
  - `index.html`: `c3c66f143133c0a94b5d179c11e4fc8630b7e906`
  - `index-en.html`: `44a0e738e6905be7172bac3cbb18488f00ab4d2b`
  - `index-de.html`: `fb455e662bf7135cf59c31f8e1d2830eef699a94`
  - `projekt-tajekoztato.html`: `d1b9f17beeb90887f85967d5f89fa59e30105460`
- Adjusted desktop white header height from 92px to 86px and support image max-height from 91px to 86px in `styles.css`.
  - Commit: `d74fed40f878b79de4b908c62f1557a2556f72b0`

Latest code-change commit: `d74fed40f878b79de4b908c62f1557a2556f72b0`.
Latest documentation commit before this refresh: `0d21f99791aeaf6a0b1a926203201ee384a504e7`.

Deployment:
- GitHub Pages workflow run: [51821583380](https://github.com/gdtkft/gdt-website/actions/runs/51821583380)
- The header-height change deployment (run [51821583380](https://github.com/gdtkft/gdt-website/actions/runs/51821583380)) completed successfully.
- The direct-image-reference deployment (run [51821357724](https://github.com/gdtkft/gdt-website/actions/runs/51821357724)) also completed successfully.
- The documentation update itself triggered run [51821833362](https://github.com/gdtkft/gdt-website/actions/runs/51821833362), which was `queued` at last check. This is a documentation-only deployment run.
- A successful Pages workflow confirms build/deployment workflow completion, not that every image renders correctly in a user's browser. Do not claim visual resolution without checking the live page.

Visual verification:
- User's latest screenshot showed the project support graphic's blue bottom strip with an unwanted white header extension beneath it.
- The 86px CSS adjustment was committed in response. The CSS change's Pages workflow completed successfully; the updated live rendering remains unverified.
- The user previously reported the support image still did not load. The HTML reference was changed to a raw GitHub URL, but successful image delivery/rendering has not been verified. This issue remains open.

Earlier historical entries above may describe prior states; this section and the current repository source take precedence whenever they conflict.


## 13. SEO metadata correction – 2026-12-25

User-approved changes committed to `main`:
- Fixed double HTML entity encoding in the English homepage Open Graph and Twitter titles (`&amp;amp;` → `&amp;`).
- Fixed the same issue in the German homepage Open Graph and Twitter titles.
- Corrected the corresponding JSON-LD WebPage `name` values to use a literal ampersand in JSON script content (not an HTML entity).
- Files changed:
  - `index-en.html`: commit `418563e523cf85335016dd1075635aab3f681225`
  - `index-de.html`: commit `97894d622e5db970b79da9e4f505007c5159353b`
- Post-commit readback confirmed no `&amp;amp;` remains in either homepage; OG/Twitter titles now contain one HTML encoding and JSON-LD names contain literal ampersands.
- Source audit covered the homepage and all eight service-page language groups (HU/EN/DE), plus the project information page. Canonical URLs were self-referential; `og:url` matched each page's canonical URL; each service-page hreflang set pointed to the corresponding HU/EN/DE page in that group, and each set included the same `x-default` homepage URL. No mismatched language-pair URLs were found in the inspected source.
- No canonical/hreflang changes were necessary. `sitemap.xml` and `robots.txt` were not changed.
- Deployment/live rendering of these latest commits has not yet been verified in this session.
