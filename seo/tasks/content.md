# Daily content run
Owner rule: never write any price or rupee figure; where cost comes up write "Free Site Visit".
1. Read seo/STATE.md. If push access is refused, stop with one line.
2. Do the first 2 open FAQ/improvement items in seo/queue.md: answer-first lead (2 sentences), useful specific detail, 3 FAQs (one Roman Urdu), 2+ internal links.
2b. Also publish 10 NEW pages a day (owner asked 2026-12-14): take the first 10 open "NEW PAGE" items in seo/queue.md and add them to scripts/content/topics.mjs (same fields as existing entries). Each needs its own buyer question, its own text (at least 400 words), 3 FAQs, a "Free Site Visit" call and 3+ internal links. Never a copy of another page with the city or keyword swapped, no invented facts. If a topic cannot be made genuinely different, skip it. Log each as "YYYY-MM-DD NEW /slug" in seo/log.md. Keep at least 30 open NEW PAGE items (every kind of place or job: institutions, commercial, industrial, public, home; each must be a genuinely different topic).
3. npm run build must pass; check title<=65, desc<=160, one H1.
4. Tick items [x], append URLs to seo/log.md, PR -> merge.
5. If fewer than 6 open items remain, add 6 distinct buyer questions.
6. Final message <=4 lines Roman Urdu: changed URLs.
