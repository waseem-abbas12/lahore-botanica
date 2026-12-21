# The Living Garden state (read this instead of re-discovering)
Site: https://www.thelivinggarden.online · Vercel (static public/ + api/) · repo waseem-abbas12/lahore-botanica
Owner: Waseem Abbas (reply in Roman Urdu, never Hindi script). Goal: #1 in Lahore and Islamabad (never claim or promise it on the site).
Facts (only these): phone/WhatsApp +92 309 4720705 (owner confirmed 2026-12-12) · 8 AM-9 PM daily · turnkey landscaping projects, no retail plant sales · based in Lahore, serves Pakistan.
Not confirmed: street address, Islamabad office. No real project photos or reviews yet: never add ratings, project counts, before/after or portfolio claims; gallery is "design ideas".
Hard rules: keep the existing design/fonts · no invented projects, reviews, facts or prices · no doorway/near-duplicate pages · no link buying/exchanges/automation · never mention the owner's other sites.
Owner rule (2026-12-14): never write any price, rate figure, rupee amount or price range anywhere (pages, meta, structured data, posts). Where cost comes up, explain the factors and write "Free Site Visit" (confirmed by owner).
## Code map
scripts/build-pages.mjs builds service, city-service, blog pages + sitemap, robots, llms (title<=65, desc<=160 enforced). City hubs public/<city>.html and public/index.html are hand-edited. Build: npm ci && npm run build.
## Baseline 2026-12-20 (Google PK, Search Console 2026-11-22..12-19 via CrakSEO; prior 2026-12-13 window: 1 click, 19 impr)
Search Console connected (property https://www.thelivinggarden.online/). 28 days: 6 clicks, 1396 impressions (page totals). Pages: /islamabad 362 impr pos 7.0 (1 click); /landscaping-price-pakistan 697 impr pos 5.5 (1 click); /blog/landscaping-cost-pakistan 189 impr pos 8.7 (0 clicks); homepage 17 impr pos 13.5 (2 clicks). Queries: "the living garden" (2 clicks, pos 1.75). 5 IMPROVE items queued 2026-12-20.
SERP "landscaping company in lahore" / "in islamabad" (PK): not in top 7 organic; local pack and AI Overview present. GBP not connected. CrakSEO credits ~57 (avoid paid calls). 5 TOP items queued 2026-12-13.
Report: https://claude.ai/artifact/Ph2r2qUp4PrK2XG9vovPuU
## Token rules
Read only this file, seo/tasks/content.md, first 10 lines of seo/queue.md, last 5 of seo/log.md. grep/sed ranges only, never whole big files. No narration.
## Workflow
Branch -> commit (git -c user.name="Waseem Abbas" -c user.email="waseem-abbas12@users.noreply.github.com") -> PR via gh api -> wait Vercel success -> squash merge.
