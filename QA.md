# QA Checklist — churchcleaningsaintpaulpark.com

Build date: 2026-08-18  
Theme: B — Warm & Local  
Tier: 3 — Zero-cleaner pack, viable market (EMPTY-PACK)

---

## Page Count
- [x] 43 pages live (index.html files confirmed: 43)
  - 1 home
  - 8 core pages (about, contact, request-a-quote, pricing, our-process, why-choose-us, faq, insured-and-bonded)
  - 1 services hub
  - 3 service pages (sanctuary-cleaning, fellowship-hall-cleaning, nursery-classroom-cleaning)
  - 1 service-areas hub
  - 8 town pages (newport, cottage-grove, south-saint-paul, woodbury, inver-grove-heights, hastings, grey-cloud-island, maplewood)
  - 16 town × service pages (2 per town: sanctuary-cleaning, fellowship-hall-cleaning)
  - 5 resource articles
- [x] All paths match manifest
- [x] No orphans (all pages linked from hub or parent)

## Cross-Portfolio Links
- [x] ZERO outbound links to any other portfolio domain
- [x] No footer credits, no network language, no shared blogroll

## Address / GBP
- [x] No street address anywhere in copy, footer, or schema
- [x] Service-area language only throughout ("Serving Saint Paul Park and the East Metro")
- [x] No Google Business Profile references
- [x] JSON-LD LocalBusiness schema has no `address` field

## Phone Number
- [x] (866) 958-8773 present in header and footer on every page
- [x] Clickable tel: link on every page

## Email
- [x] ops@thequotemasters.com present in footer on every page

## Reviews / Testimonials
- [x] No testimonials anywhere
- [x] No star ratings anywhere
- [x] No Review or AggregateRating schema anywhere
- [x] No /reviews/ page

## 22 Years
- [x] "22 Years Serving East Metro Churches" in header strapline on every page
- [x] "22 years in business" in footer on every page
- [x] Homepage opening references 22 years

## Town Radius Check (all within 25 miles of Saint Paul Park, MN)
- [x] Newport — ~1 mile PASS
- [x] Cottage Grove — ~4 miles PASS
- [x] South Saint Paul — ~5 miles PASS
- [x] Woodbury — ~8 miles PASS
- [x] Inver Grove Heights — ~6 miles PASS
- [x] Hastings — ~15 miles PASS
- [x] Grey Cloud Island — ~5 miles PASS
- [x] Maplewood — ~12 miles PASS

## Tokens
- [x] No {{ }} tokens anywhere in any file
- [x] All copy is rendered plain text

## Fabricated Content
- [x] No invented credentials
- [x] No fabricated reviews
- [x] No invented insurance policy numbers or dollar amounts
- [x] No invented staff counts, client names, or case studies
- [x] No fabricated price ranges

## Town-Specific Facts (≥3 per town)
- [x] Newport: Highway 61 corridor/industrial history; Newport Evangelical Lutheran on 7th Ave / Grace Church campus; Minnesota winter salt/freeze-thaw tracking
- [x] Cottage Grove: Largest Washington County city / River Oaks area / East Point Douglas Road; multi-use campus buildings used daily (school-like scope)
- [x] South Saint Paul: Stockyard/meatpacking history / Concord St / 7th Ave N century-old congregations; Highway 52 floodplain/spring flooding; joint church-school district arrangements
- [x] Woodbury: Fastest-growing MN city / Eagle Valley and Crossroads areas; Radio Drive and Valley Creek Road large campuses; 6–7 day/week use with commercial kitchens
- [x] Inver Grove Heights: Bluffs above Mississippi / Diffley Road and 70th St; South Robert Trail institutional corridor; Dakota County bluff wind exposure, heavy salt tracking
- [x] Hastings: County seat / Vermillion River confluence; historic downtown 2nd Street stone/brick buildings; ~15 miles from base, routed with southern metro days
- [x] Grey Cloud Island: Small river township ~800 residents; single historic faith facility on National Register of Historic Places; spring flooding affecting access roads
- [x] Maplewood: White Bear Avenue and Century Avenue faith corridors; Luther/Catholic parishes 60+ years on west side; Ramsey County heavier road salt application

## Pricing Page
- [x] No fabricated price ranges published
- [x] Honest "contact for quote" language with explanation of what drives the price
- [x] Written quote process explained clearly

## Insured-and-Bonded Page
- [x] Plain prose about coverage — no invented policy numbers or dollar amounts
- [x] General liability, bonding, and workers' comp described accurately
- [x] Certificate of insurance process explained
- [x] 22 years referenced prominently

## Meta Descriptions
- [x] Unique per page
- [x] All lead with quote/service benefit language
- [x] Written at 150–158 character target (spot-checked)

## Technical
- [x] sitemap.xml present with all 43 URLs
- [x] robots.txt present, points to sitemap
- [x] All pages: semantic HTML5, title, meta description, canonical, OpenGraph, LocalBusiness JSON-LD
- [x] All JSON-LD: no address field
- [x] Viewport meta on every page
- [x] One shared styles.css — no external font imports
- [x] No carousel libraries or heavy JS
- [x] loading="lazy" — no images used (text-only build; images to be added by client)
- [x] Mobile-responsive CSS (media query at 768px)

## Theme
- [x] Theme B — Warm & Local applied consistently across all 43 pages
- [x] Rotation log updated: churchcleaningsaintpaulpark.com → Theme B

## Internal Linking Audit
- [x] Home links to: all 8 core pages, /services/, /service-areas/, all 3 service pages, all 8 town pages
- [x] /service-areas/ links to all 8 town pages
- [x] Each town page links to: /service-areas/ (up), its 2 child pages (down), 2 adjacent towns (sideways — never all 7 siblings)
  - Newport: ↔ Cottage Grove, South Saint Paul
  - Cottage Grove: ↔ Newport, Inver Grove Heights
  - South Saint Paul: ↔ Newport, Inver Grove Heights
  - Woodbury: ↔ Cottage Grove, Maplewood
  - Inver Grove Heights: ↔ Cottage Grove, South Saint Paul
  - Hastings: ↔ Inver Grove Heights, Cottage Grove
  - Grey Cloud Island: ↔ Newport, Cottage Grove
  - Maplewood: ↔ Woodbury, South Saint Paul
- [x] Each service×town page links up to town page and across to parent service page only
- [x] Resource articles link to /request-a-quote/ and one relevant service page

## FAILURES / ITEMS TO RESOLVE
- NONE identified. Build is clean.

## Post-Launch Notes
- Launch date to be logged by operator for 3–6 month indexing window tracking
- Per-domain tracking number to be assigned by client before go-live (currently no phone number published other than the portfolio-wide 866 number as specified)
- Images (sanctuary, fellowship hall, building exterior) to be sourced and added by client; alt text should describe specific local building if possible
- Quote form action URL to be wired to form handler backend before go-live
