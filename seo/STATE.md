# The Living Garden state (read this instead of re-discovering)
Site: https://www.thelivinggarden.online · Vercel (static public/ + api/) · repo waseem-abbas12/lahore-botanica
Owner: Waseem Abbas (reply in Roman Urdu, never Hindi script). Goal: #1 in Lahore and Islamabad (never claim or promise it on the site).
Facts (only these): phone/WhatsApp +92 309 4720705 (owner confirmed 2026-12-12) · 8 AM-9 PM daily · turnkey landscaping projects, no retail plant sales · based in Lahore, serves Pakistan.
Not confirmed: street address, Islamabad office. No real project photos or reviews yet: never add ratings, project counts, before/after or portfolio claims; gallery is "design ideas".
Hard rules: keep the existing design/fonts · no invented projects, reviews, facts or prices · no doorway/near-duplicate pages · no link buying/exchanges/automation · never mention the owner's other sites.
## Code map
scripts/build-pages.mjs builds service, city-service, blog pages + sitemap, robots, llms (title<=65, desc<=160 enforced). City hubs public/<city>.html and public/index.html are hand-edited. Build: npm ci && npm run build.
## Baseline 2026-12-13 (Google PK, CrakSEO SERP)
Not in top 7 organic for "landscaping company in lahore" or "landscaping company in islamabad"; local pack and AI Overview present, AI Overview names other firms. Search Console not connected for this site; GBP not connected. CrakSEO credits ~57 (avoid paid calls). 5 TOP items queued 2026-12-13.
Report: https://claude.ai/artifact/Ph2r2qUp4PrK2XG9vovPuU
## Token rules
Read only this file, seo/tasks/content.md, first 10 lines of seo/queue.md, last 5 of seo/log.md. grep/sed ranges only, never whole big files. No narration.
## Workflow
Branch -> commit (git -c user.name="Waseem Abbas" -c user.email="waseem-abbas12@users.noreply.github.com") -> PR via gh api -> wait Vercel success -> squash merge.
