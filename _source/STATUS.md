# National Snow Removal preview: round 1 status (2026-12-21)

Preview: https://itrapidsupport.github.io/national-snow-removal-preview/ (noindex). The live nationalsnowremoval.ca was not touched.
Rollback: tag `v5-pre-redesign-20261221` (the approved header build, 4566687). Earlier: `v4-pre-header-20261221`, `v3-approved`.

## How the office changes the status bar (5 steps)
1. Open https://nsr-site-status.pages.dev/ on any phone or computer.
2. Edit, add (up to 6), reorder or remove messages; pick a type (Bookings, Storm, Visit schedule, General) and, if you want, the page it opens.
3. Type your name and the office PIN (IT Rapid Support gives it to the office separately; it is stored only as a hash).
4. Press "Publish to the website". The site shows the new messages within about a minute.
5. "Show recent changes" lists who changed what and when. Five wrong PINs lock that device out for 15 minutes.

If the status service is ever down, the site shows its built-in messages (src/data/nsr.ts, DEFAULT_STATUS).

## NSR to provide / confirm before launch
- Client logos (src/data/nsr.ts, CLIENTS): NSR to confirm each client is OK to show. Shown now: Tim Hortons, Pizza Pizza (named by Nicholas), 7-Eleven (seen in NSR's own night-lot photo). Send any others to add.
- Stats (src/data/nsr.ts, STATS): 353+ residential, 21+ commercial, 21+ employees are the live site's counters; 15 years is from the 15th-anniversary logo (BBB lists the business as started 2010). Confirm current numbers.
- Properties per city (src/data/nsr.ts, AREAS.properties): placeholder split of the live totals (Brampton 170, Mississauga 130, Caledon 45, Vaughan 15, Etobicoke 14). NSR to provide real counts. Map dots are approximate (neighbourhood level, never an address); 12 come from Snow Log sites, rounded and jittered, the rest are spread inside each city until NSR sends its list (an export of client postal codes is enough).
- Badges: BBB Accredited + A+ verified on bbb.org today. WSIB and SIMA: confirm NSR's WSIB account and SIMA membership, and send the SIMA member badge/profile link and a WSIB clearance link if you want them linked to proof instead of the WSIB/SIMA home pages.
- Vaughan / Etobicoke wording: the site says commercial service now, residential (Woodbridge, Kleinburg, Etobicoke) from the 2027/2028 season. Confirm.
- Quote timing: Jobber's form says requests are answered within 48 hours; the old site said 3 days. The site no longer states a time. Confirm which to show.
- Photos: a 1080p/4K export of the hero film, and any daytime photos of crews/trucks, would suit the lighter design better than the night shots.
- Google Reviews link points at NSR's Google listing (maps cid 5854300621892281481). Confirm it opens the right profile.

## What changed in round 1
Light palette on the logo blue (#1c74a4), header retoned, desktop menu (Company info / Services / Service areas / Client hub), five service-area pages with map + radar + property dots, Sidewalks & walkways service pages, three-section FAQ, Jobber request form embedded on Request a quote, Client hub links to Jobber, live status bar, animated weather icons, client-logo strip, footer with socials and badges, stat tiles, Why choose National Snow Removal.
