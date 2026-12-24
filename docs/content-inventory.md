# Content ownership and editing

Edit [site.json](../frontend/src/lib/content/site.json) for company text, service descriptions, the hero, approach/values, contact details and route metadata. All routes import this file through the typed [content module](../frontend/src/lib/content/index.ts); there is no CMS or delivery backend.

On 2026-12-24 the owner chose construction, industrial and school holiday work as the audiences, removed drones, allowed all listed clients to be named, and supplied photographs of a company vehicle. This replaces the direction of 2026-10-30 to use six services and sample contact details.

| Content | Source and current placement | Review state / release action |
| --- | --- | --- |
| Company name, tagline | Existing header/hero; now JSON, header, hero and footer | Retained identity; final spelling/legal-name sign-off before publication |
| Cape Town, Atlantis, West Coast | Existing About copy; now hero, About, footer and metadata | Owner to confirm geographic coverage before publication |
| Five services | [site.json](../frontend/src/lib/content/site.json), homepage and `/services` | Drones removed by the owner on 2026-12-24. The control room is not confirmed, so the site does not promise 24-hour monitoring. |
| Industries | `industries` in JSON, one page each | Audiences chosen by the owner. Risks and answers are drafts for the owner to approve. |
| Guard dogs | Former homepage highlight only | Excluded from the service catalog; original photo/source retained in the repository |
| Contact details | Response number from the vehicle. Office number, email and address from the company's current website, oakshield.co.za, read on 2026-12-24 | Live. WhatsApp stays hidden until its number is confirmed. |
| Vision and values | About section, from the company's current website | Owner to approve with the rest of the wording |
| Ownership, B-BBEE, PSiRA | `proof` in JSON, empty | Hidden until the owner supplies the numbers. OS04 on the vehicle is a unit number. |
| Client names | `clients` in JSON, homepage and industry pages | The owner allowed all names on 2026-12-24. Durations stay omitted. The [logos](../frontend/src/lib/brand/clients) are kept but not shown. |
| Vehicle photographs | Landscape view in “Look for the shield”, side on industry pages and the homepage response card, rear on `/services` | Supplied by the owner on 2026-12-24. Cropped so that no number plate or house number shows. |
| “10 Years” | Former footer | Removed; operating history is unverified |
| Homepage and service photographs | Unsplash, free licence, downloaded on 2026-12-24: [Table Mountain](https://unsplash.com/photos/OoW1DMDCV1Y) by Janan, [guard on patrol](https://unsplash.com/photos/_D6rTxw4HAI) by Krzysztof Hepner, [event guard](https://unsplash.com/photos/YQ9aFeawqeo) by Avesta, [keypad](https://unsplash.com/photos/eNxYF6cexYU) by rc.xyz NFT gallery | Chosen by the owner on 2026-12-24. They replace the AI-generated pictures and do not show Oakshield's own staff or equipment. The event photo is cropped so that no bystander's face shows. |
| Gatehouse and cameras | [Gatehouse reference](https://www.figma.com/design/uQupCDD9Ct2cFMsvqD9SiM/Oakshield-Security?node-id=2323-1146) for About, cameras from [V2](https://www.figma.com/design/uQupCDD9Ct2cFMsvqD9SiM/Oakshield-Security?node-id=2323-771) for CCTV | Confirm rights and permission for public use. The petrol station reference is excluded. |
| Social profiles | Former footer links | Omitted until current official profiles are confirmed |
| Page titles/descriptions | JSON `seo` | Draft metadata; confirm regional wording before publication |

## Brand and imagery

The [Figma cover](https://www.figma.com/design/uQupCDD9Ct2cFMsvqD9SiM/Oakshield-Security?node-id=2323-1187) and the vehicle livery inform the look. The [shield and lettering](../frontend/src/lib/brand) are vector drawings: the shield and tree are traced from the owner's close-up of the badge on 2026-12-24, straightened and with a gold gradient, and the letters are redrawn from the vehicle photographs. `shield-small.svg` has thicker branches for the header. Replace them if the original vector artwork is available. Inter is used for all text. The local [fonts and licences](../frontend/static/fonts) come from Fontsource Inter Variable 5.2.8.

Edit `hero.title` and `hero.accent` together for the white and gold lines of the headline. Keep `company.tagline` in sync for the footer and social metadata. Regenerate the sharing image with `npm run generate:social-card` from `frontend/` after changing these fields or the region.

[Service photos](../frontend/src/lib/images/services.ts) are keyed by the stable service IDs in the catalog. Both pages use this mapping. When changing a service, check the corresponding photo, links and enquiry context on both pages.

## Change the contact details

1. Update the visible number and its international form together: `contact.phone` with `phoneE164`, and `officePhone` with `officePhoneE164`.
2. Fill `contact.whatsappE164` only with a confirmed WhatsApp number. The WhatsApp buttons then appear by themselves.
3. Run check, lint, build and the browser tests. Inspect the links without opening a phone or email application.

`contact.status: "placeholder"` turns every phone and email link off. Example email addresses stay inactive even when the status is `live`.

The original project components/assets remain available for later approved case studies but are not imported by the current homepage. Editing those legacy files does not change the rendered site.
