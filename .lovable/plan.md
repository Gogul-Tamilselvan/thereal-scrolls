# Aroo Artifacts — Ancient Scroll-Story Homepage

## Goal
Create only the customer-facing homepage as a distinctive ancient-artifact experience. The page will use an ivory, parchment-white, and layered brown palette, classical display typography, sculptural imagery, GSAP motion, and a restrained Three.js centerpiece. Admin, checkout logic, payments, product management, and data storage are excluded.

## Visual Direction
- Build the page like an unfolding temple manuscript rather than a conventional ecommerce landing page.
- Use warm ivory as the main field, with umber, walnut, bronze, and aged-ink accents.
- Pair an ancient/classical serif display face with a highly readable serif or humanist body face.
- Favor carved borders, archival labels, engraved linework, asymmetrical compositions, and large artifact photography over rounded cards or generic feature grids.
- Generate a cohesive set of premium deity, sculpture, casting, and workshop visuals specifically for the homepage.
- Keep ornament deliberate and sparse; avoid gradients, floating blobs, glass effects, excessive pills, and generic startup layouts.

## Homepage Composition
1. **Opening tableau** — Aroo Artifacts name, “Bringing Divine Artistry to Life,” one primary collection action, one quieter custom-order action, and an immersive deity centerpiece.
2. **Craft disciplines** — Custom idols, 3D modeling and printing, metal casting, and finishing shown as an editorial sequence rather than equal feature cards.
3. **From vision to form** — A horizontal/scroll-linked making journey from reference sketch through model, print, casting, and finish.
4. **Material collection** — 3D printed, brass, copper, silver, and Panchaloga categories presented as a curated artifact gallery.
5. **Craftsmanship manifesto** — Precision, customization, end-to-end creation, and passion expressed with large typography and workshop detail.
6. **Custom idol journey** — A visual requirements path covering reference, size, material, and design support, ending with a WhatsApp-style contact action without submitting real data.
7. **Worldwide shipping** — A restrained geographic moment for India and international delivery.
8. **Closing invitation** — Shop, custom order, and contact actions in a ceremonial final composition.

## Motion and 3D
- Use GSAP for staged text reveals, image masks, gentle section transitions, and transform-based parallax.
- Use scroll-linked timelines only where they support the narrative; avoid animating every element.
- Create a full-bleed Three.js artifact scene in the opening area with subtle pointer response and slow sculptural movement, not a boxed demo.
- Provide simplified mobile motion and honor reduced-motion preferences.
- Prevent layout shifts and keep effects performant by animating transforms and opacity.

## Navigation and Interactions
- Add a minimal persistent navigation with Home, Collection, Craft, About, Contact, and Cart visual entry points.
- On this homepage-only phase, navigation items and calls to action will scroll to relevant homepage sections or act as visual placeholders where future pages are required.
- Include a compact mobile navigation and clear keyboard focus states.

## Technical Details
- Replace the placeholder `/` screen with the completed homepage and app-specific metadata.
- Define the ivory/brown/bronze palette, typography, borders, and depth as semantic theme tokens.
- Install and register Three.js and GSAP React integrations; isolate browser-only 3D rendering from server rendering.
- Build the homepage from focused sections and one reusable artifact/media treatment rather than a single oversized file.
- Add generated image assets locally to the project and meaningful alternative text.
- Record the animation/3D architecture decision in the project guidance file.

## Verification
- Check the page at desktop and mobile sizes for framing, readable text, non-overlapping content, and visible next-section cues.
- Confirm the Three.js scene renders and moves, parallax responds to scrolling, mobile navigation works, and reduced motion disables nonessential effects.
- Confirm there are no runtime, console, or build errors and the homepage metadata is complete.

## Out of Scope
- Admin panel and all admin screens
- Functional shop catalogue, product detail pages, cart, checkout, Razorpay, or order processing
- Database, authentication, forms that submit, and persistent content management
