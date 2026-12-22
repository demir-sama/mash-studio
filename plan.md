# MASH | Studio portfolio: plan and skill log

Kind: service portfolio for a creative studio (AI video creation, clipping, customer support).
Stack: Vite + React 19 + TypeScript + Tailwind CSS 4 + Motion. Static build, deployed to Vercel.

## Page plan
1. Overview (hero): availability pill, MASH | Studio, positioning lines, pfp in a glass bezel, DM on X / Telegram / copy Discord. Below it, a three-card strip of the services.
2. Services: vertical tab list (ARIA tabs, arrow keys) and a glass detail panel with deliverables, platforms, steps taken from the client chats, and the $25 per episode / 5 clips price.
3. Proof of Work: segmented filter All (5) / Podcast Clipping (3) / Customer Support (2), glass cards with the five real client screenshots, and a full-screen lightbox (dialog) with prev/next, Escape, arrow keys and swipe.
4. Connect: glass card with X, Telegram and click-to-copy Discord (mashmusclees), plus a glass toast.

Content sources: Lee's bio lines, the handles Lee sent, and the five client screenshots. No invented metrics, client names or quotes.

## Skills loaded and what each changed
- apple-design: floating translucent nav that content scrolls under; glass material with a bright top edge (inset 0 1px 0 rgba(255,255,255,.28)); heavier glass on the nav, lightbox and connect card; system-like Geist with negative tracking on large headings and tight display leading; critically damped springs (bounce 0); reduced-motion, reduced-transparency and contrast fallbacks.
- taste-skill: no invented reviews, quotes or figures; real client screenshots as the proof; buttons step on hover and press on click; no scroll-triggered fade-ins on sections; the hero enters once on load. Its "no caption under images" rule was set aside because the brief asks for context badges and captions on the proof cards. Its palette dealing was skipped because the brief fixes the palette from the pfp.
- better-ui: hover styles only under (hover: hover); image outlines in pure white at 10%; concentric radii on the pfp bezel (outer radius = inner + padding); shadows for depth with a transparent border kept for forced-colors; overscroll-behavior: contain on the lightbox scroller; icons use currentColor.
- better-motion: press scale 0.96 over 150ms; nav and filter indicators travel with a 0.4s bounce-0 spring; lightbox enters at modal timing; exits shorter than enters; copy-to-check icon cross-fade (scale 0.25 to 1, blur 4px, 300ms); transitions name their properties; MotionConfig reducedMotion="user".
- better-accessibility: skip link; native button/a/dialog (showModal gives focus trap, Escape and inert background); focus returns to the card that opened the lightbox; :focus-visible ring in ivory; tablist with roving tabindex and arrow keys; filter buttons use aria-pressed with a polite status for the result count; a stable live region announces the copy toast; descriptive alt text transcribing each chat; no zoom limits in the viewport meta.
- avoid-ai-writing: copy kept plain and factual, no hype words ("elevate", "seamless", "unlock"), no em-dash flourishes, no invented specifics. An early draft had a made-up three-step AI video workflow; it was replaced with "Good for: Brands, Creators, Launches", which comes from the brief.
- deploy-to-vercel: checked project state and team (SAMA, sama-5806); deployed through the Vercel connector because the CLI is not logged in on the box.
- verification-before-completion: npm run build, then headless Chrome screenshots at 1440x900 and 390x844, console error count, broken-image and overflow checks, lightbox keyboard test and copy-toast test before any deploy; live URL re-checked after deploy.

## Fixes made during visual review
- Hero taglines broke so the arrow sat alone on its line: the block rule also hit the nested arrow span. Fixed.
- "Proof of Work" wrapped inside the nav pill: added nowrap.
- Mobile bottom dock covered the hero buttons: smaller portrait and tighter hero spacing on phones.
- The "View" chip covered message text at the bottom of screenshots: moved to the top-right.
- Tall screenshots made the masonry very uneven: capped thumbnails at 520px with a bottom fade; the lightbox shows the full image.
- Proof cards switched from CSS columns to a grid so the reading order runs left to right.

## Added after Lee's request (22 Dec)
- Disclaimer "Real client conversations. Names are changed for privacy." shown as a glass pill beside the Proof of Work filters (full width on mobile) and again in the lightbox header.

## Client clips (22 Dec)
- Added a Client clips subsection at the top of Proof of Work with the two client clips Lee shared from X (both 16:9 sponsored clips of Dr. Peter McCullough on The Steve Gruber Show for The Wellness Company). Each card: inline <video controls playsInline preload="metadata"> with the real X poster, duration pill, badge, caption-based summary, and a glass "View on X" link to the original post. Playing one pauses the other. Videos re-encoded to 1280x720 H.264/AAC with faststart (~5 MB each, down from ~16-17 MB).
- Section heading changed to "Work made for clients"; "Real conversations with clients" kept as the subsection heading, disclaimer unchanged.

## v2 refinements after Lee's request (22 Dec): small font look, premium touch, Proof of Work grid, AI Video
- AI Video: Lee's "Elon Musk vs. Nikola Tesla" ultra-widescreen clip (1280x548, ~2.34:1, 42.84s) added as a full-width Liquid Glass cinema card at the top of Proof of Work, labelled "AI Video". Badge "AI Video · Cinematic 2D Anime", duration 0:43 (from ffprobe), title and the one-line description. Poster taken at 0:15.6 (mech punch vs. blue lightning), inspected for sharpness. Source kept at native quality (10.8 MB) and remuxed with faststart. A page-wide play listener pauses every other video, so the AI video and the client clips never play together.
- Compact typography: body 14px, leads and descriptions 12.5-13px, eyebrows/badges/nav 10.5-12px, card titles 14.5px, subsection headings 16-18px, section headings clamp(1.5rem, 2.4vw, 1.95rem), hero MASH | Studio clamp(2.25rem, 4.2vw, 3rem) with -0.03em tracking. Buttons, chips, nav and contact rows tightened; section spacing kept generous.
- Premium glass: blur(28px) saturate(190%), hairline rim, inset top specular highlight, deeper obsidian #06080d, cooler silver secondary text, blush #f4a7a3 accent, softer ambient orbs, soft glow behind the hero portrait and the cinema card.
- Proof of Work grid: conversation cards in a strict uniform grid (3 columns desktop, 2 tablet, 1 mobile). Thumbnails share a 4:3 container with object-fit cover from the top plus a bottom fade and a "View full chat" pill; summaries reserve 4 lines on tablet/desktop so every card has the same height. The filter-dependent wide-card span was removed. The lightbox still shows the full uncropped screenshot. Filters and the disclaimer "Real client conversations. Names are changed for privacy." are unchanged.
- Order in Work: AI Video cinema card, then Client clips (2-column grid), then Real conversations with clients (3-column grid).

## v3: official banner (22 Dec, Lee: "Let me share you banner for Mash | Studio add it to the site too")
- Banner (1500x500, 3:1) saved as public/assets/banner.jpg (155 KB, q1 4:4:4, PSNR ~47 dB) and public/assets/banner.webp (116 KB); the page serves the WebP where supported.
- Hero rebuilt as one Liquid Glass studio header card: panoramic banner across the top with a soft bottom fade into the glass, the profile picture in its glowing glass bezel overlapping the banner's lower-left edge, then "MASH | Studio" with the "Open for new clients" pill, the tagline, the two lines, the support line, and the DM on X / Telegram / Discord buttons on the right (below the copy on tablet, stacked on phones). The hero's two floating chips were removed because the avatar now sits inside the card. The nav sits above the card on desktop and mobile, so it never covers the banner.
- On phones the banner frame is 2.4:1, cropped slightly at the sides, so the face and fist stay clear of the avatar.
- og:image and twitter:image point to https://mashmuscles.vercel.app/assets/banner.jpg; twitter:card is summary_large_image.

## v4: light / dark mode toggle + professional polish (22 Dec, Lee: "add light mode and dark mode toggle, make it more professional")
- Theme toggle: round Liquid Glass sun/moon button at the right end of the top nav pill, visible on desktop and mobile (on mobile it sits beside "MASH | Studio"). The icon swaps with a short rotate/scale transition. aria-label says which mode it switches to.
- Persistence: choice saved in localStorage "mash-theme". An inline script in index.html sets data-theme before first paint (dark unless "light" was saved), so there is no flash. It also sets color-scheme and theme-color. Color transitions (300ms) start only after load and are off under prefers-reduced-motion.
- Light mode: pearl canvas #f4f5f8 with soft blush, ivory and ice-blue orbs. Frosted white glass rgba(255,255,255,0.72), blur(28px) saturate(190%), white inner top highlight, hairline slate borders and soft layered shadows. Text is charcoal #0b0f19, slate #475467 and labels #5b6474; sampled text contrast is 5.4:1 or higher. Primary buttons and the service icon become deep ink (#0f172a) with white text. Badges use darker rose, blue and indigo text. The banner fades into the light glass over a shorter, lighter gradient. The lightbox stays a dark theater in both themes so the chat screenshots read naturally.
- Dark mode: unchanged obsidian #06080d base; the toggle was added to the nav.
- Polish: card radii made consistent (26px large cards, 20-22px smaller cards), a hairline rule above the footer, calmer section spacing. All copy, facts, prices, handles and the privacy disclaimer are unchanged.
