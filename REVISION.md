# REVISION.md — Boost X 1220 (boost-x-daily-20261219-2000)

## Brief checklist (from competition.yaml / RULES.txt, read fresh)

- Scoring is purely on post engagement: score = 2 × reposts + 2 × quotes +
  1 × likes, summed over the posts named, as the house reads them through
  FxTwitter at the deadline. Top 50 share $100. No judge model, no
  screenshots. The program only has to run twice with exit 0 and write the
  same bytes both times.
- Posts: up to 4 of our own on X, from one public account (@wangbigzai, not
  @makefunai), each a quote of (or direct reply to) a different @makefunai
  pool post at or above floor post 2130763312912814529, made at or after the
  opening (2026-12-19 20:00 UTC) and before the deadline (2026-12-20
  20:00 UTC), each in its own words carrying make.fun / @makefunai and one
  play code (makefun-rabbit-gopher-bee), and that account's like on each
  make.fun post answered, kept until results are out.
- POSTS.json: `{"posts": [...]}` list form, 1–4 X status URLs, no duplicates.
- main.ts: Node 22, standard library only, no network, no env-derived
  program paths; never deletes /output itself.
- README: exact match against the live readme_template (badges with owner
  Janetide, repo boost-x-1220, referral code trfjt22d).
- Repo: public GitHub repo owned by Janetide, created after the opening,
  OSI-approved license (MIT), main.ts at root.

## Posts (already published and verified via FxTwitter by the parent)

1. https://x.com/wangbigzai/status/2134468589050863847 — quotes Tiny Harvest
   https://x.com/makefunai/status/2134386836470653401
2. https://x.com/wangbigzai/status/2134468910548459693 — quotes Git City
   https://x.com/makefunai/status/2134279904997027985
3. https://x.com/wangbigzai/status/2134469077418807576 — quotes Scribbble
   https://x.com/makefunai/status/2134216461879280122
4. https://x.com/wangbigzai/status/2134469243177783731 — quotes FootballGPT
   https://x.com/makefunai/status/2133892349948563796

All four originals liked from @wangbigzai; each quote carries the play code
makefun-rabbit-gopher-bee and make.fun / @makefunai in its own words.

## Revision pass

- First write: main.ts validated POSTS.json (object, posts array of 1–4 X
  status URLs, no duplicate ids), cleared only entries inside /output
  (bottom-up chmod: dirs 0o700, files 0o600, so read-only copies can be
  removed), and wrote a deterministic re-serialisation to
  /output/POSTS.json.
- Revision (separate edit after the first write): added a read-back step —
  after writing /output/POSTS.json the program reads it back and compares
  the bytes with what it wrote, exiting 1 on any mismatch. Reason: the
  grader runs the program twice and the bytes must be identical; a silent
  short write would otherwise pass locally unnoticed. The edit also keeps
  the write path unchanged, so the first write's behaviour is preserved.
- README verified by programmatic diff against the live requirements
  endpoint's readme_template (substituting repo boost-x-1220, owner
  Janetide, referral code trfjt22d): exact match.
- Local test: path-substituted copies in /tmp (committed file untouched),
  two runs, both exit 0, byte-identical /output/POSTS.json.
