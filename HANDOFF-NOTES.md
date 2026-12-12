# Hand-off notes: Disenyos Advertising Services

Update of 2026-12-13, from the client's website form (Bhea Gabriana, Owner).

## Ask the client first
1. **Phone number:** the form says `08982007271` (0898…). PH mobiles start with 09, so this may be a typo for 0998 / 0918 etc. The site shows +63 898 200 7271 as given. Confirm.
2. **Business name:** form says "Disenyos Advertising"; the site says "Disenyos Advertising Services". Which one?
3. **Photos & video:** they shared 10 photos and 1 video on Google Drive (links in the form). They are not on the site yet. We need event backdrop photos most (that page uses a trade-show pedestal photo for now).
4. **Pages they also asked for:** Products, Blog/News, online payments. Not built in this demo; quote separately.

## What changed
- Services dropdown in the top menu (desktop panel + mobile accordion) with the client's 7 services, word for word.
- A page for each service at `/services/<slug>/`: hero, what we make, why choose us, finished jobs, other services, contact band.
- Home Services section rebuilt around the 7 services + "We take on all types of fabrication" card.
- About: "Why Choose Disenyos?" text (client's own words), Since 2015, Who we work with (client's audience list).
- Address now "Reparo Rd. Caloocan" (was "South Caloocan"). Footer lists all 7 service pages.
- Projects dropdown in the top menu: All Projects + 5 categories (3D & LED Signage, Lightboxes & Transit, Interior & Reception, Displays & Events, Vehicle Wraps), each with its own page at `/projects/<slug>/`. Home filter uses the same 5.
- 3 more jobs added from the client's own photos already in the folder (R. System icon lightboxes, Guadalupe night install, Nami truck rear wrap): 15 projects in total.
- Quote form: service list = the 7 services; "Request a Quote" on a service page pre-selects it.

## Sample content to replace (written for the demo)
- Each service page's headline, intro, 4 "what we make" items and "good for" tags (built from the client's list + their Facebook work).
- Home services intro line and the dropdown one-liners.
- "Made in our Caloocan workshop" photo caption.
- Project category headlines and intros, and the descriptions of the 3 new jobs.
- Category names are ours: the Facebook albums are not sorted by type. Ask the client if they want other groupings.

## Photos
- No new stock photos. Every service page reuses the client's own project photos already in `public/images/projects/`.
