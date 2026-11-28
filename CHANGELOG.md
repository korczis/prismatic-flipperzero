# Changelog

## 0.3.5 — Find, Majordomus 1.4.0 (preview)

- The repository's Majordomus layer vendors the 1.4.0 standard rules (unchanged from 1.2.0
  apart from the source revision), and CI installs v1.4.0, the release the baseline names.
- The app and the pack are those of 0.3.4 apart from the version; the pack format stays 1.

## 0.3.4 — Find, governance in scope (preview)

- The Majordomus scope reads the explorer's tests (`site/tests/**`), where the
  `fleet-flowbite-pro` skill marker lives, and the root documents (CHANGELOG, CLAUDE, GEMINI,
  CONTRIBUTING, SECURITY) it used to drop as undeclared with a warning on every start.
- The app and the pack are those of 0.3.3 apart from the version; the pack format stays 1.

## 0.3.3 — Find, a usable drawer (preview)

- Pages explorer: on a narrow screen the sidebar drawer sat under its own backdrop, so a tap
  on a link hit the backdrop and closed the drawer instead of navigating. The drawer now sits
  above the backdrop and every link closes it after navigating; a Playwright test at 390x844
  opens it, follows a link, and closes it from the backdrop.
- `just release-record` refuses by name what it used to crash on: a failed `gh` or `git`
  call, an asset GitHub reports without a digest, an empty asset, a malformed `SHA256SUMS`
  line, a draft release.
- The app and the pack are those of 0.3.2 apart from the version; the pack format stays 1.

## 0.3.2 — Find, steady captures (preview)

- Device tools: the RPC session waits for the echo of `start_rpc_session` instead of any
  newline. A CLI prompt arriving late left the echo in the RPC buffer, and a capture failed
  now and then with "unsupported wire type 4"; 12 of 12 captures and a walk passed on the
  device with the fix. The app and the pack are unchanged apart from the version.
- Every published release has a Majordomus record (`.ai/repo/releases`), written by
  `just release-record <tag>` from the release GitHub serves, each digest checked against its
  `SHA256SUMS`.
- Proven on official 1.5.1 with the 0.3.2 build: parity 24 of 24, the device gallery
  recaptured.

## 0.3.1 — Find, rendered pages (preview)

- The compiler renders the Kompendium's page templates: shared passages pulled in with
  `{% include %}`, the technique metadata row rendered from front matter and data files, and the
  chapter indexes that loop over derived listings. Earlier packs, 0.3.0 included, carried 2 214
  raw template tags in 279 objects in place of that text; the pack now carries none, and a tag
  outside the supported subset refuses the page instead of reaching a pack.
- Kompendium pinned at `f3d8cb3e` (was `2d08d1bf`): 14 upstream commits, the technique metadata
  table moved into one partial. Relations 37 567 -> 37 899 (links inside rendered listings now
  resolve), alternatives 3 792 -> 3 812.
- Device scripts wait 6 s after the loader opens the app: the pack open with its whole-pack CRC
  measured 3 551 ms on the device. Proven on official 1.5.1 with the 0.3.1 build: parity 24 of
  24, the device gallery recaptured.

## 0.3.0 — Find (preview)

- **Find by name** (Library, first entry): type a title, alias or code a letter at a time on a
  wheel that offers only letters with matches, so a query never reaches zero; the best three
  under the wheel, every match on OK, strong matches (the title's first word, the code) first.
  Prefix search on the device; the Pages explorer keeps its substring search.
- The pack carries a search index in two new optional sections (10 keys, 11 postings: 6 440
  keys, 17 220 postings, 137 480 bytes). The format version stays 1: the v0.2.0 app opens the
  new pack and offers no search, and this app opens a v0.2.0 pack without one (both proven in
  `tests/native/run.sh`). Sections 12-14 are reserved for a multi-pattern detector.
- `app/core/search.c` (1.2 KiB, no allocation), checked against the reference
  `tools/pocket.py search` on every prefix of one to three letters and every key typed in full;
  `tools/cache-bench.sh` measures what each Find step reads from the card in the simulator.
- Proven on official 1.5.1: Find typed and browsed on the device, 14 of 14 frames identical to
  the simulator (`docs/evidence/find`); parity and the device gallery recorded on the 0.3.0
  build.
- Fix: a lead-in sentence ending in ':' is no longer compiled as a marker or a list item.

## 0.2.0 — Bridge (preview)

- Host bridge, `tools/bridge.py` (`just bridge`), over the Flipper's own USB interfaces, with no
  interface added to the app (ADR 0005, `docs/bridge.md`): device and card status over RPC, a
  pack installed over the storage CLI in acknowledged chunks with MD5 checks on the device
  before the swap and after it, saved sessions and quiz progress pulled and decoded against the
  pack with every object, marker and question named.
- Proven on official 1.5.1: status, a 20 MB install (479 s), pull, and decoding of a session
  saved through the detector. The bridge never ends a session or releases the port while the
  device is still working, which is what stopped the Flipper four times during development.
- ADR 0001 to 0005 accepted; a UI workflow for the Pages explorer.

## 0.1.0 — Pocket (preview)

- The full Kompendium (2 241 objects, 66 chapters, 11 kinds, 37 567 relations) compiled by
  `tools/pocket.py` into a deterministic, read-only `.pkp` pack; a new object changes only the
  pack, never the FAP (acceptance test, also on the device).
- Portable pack reader with bounds-checked records, an LRU block cache, ASan/UBSan, mutation
  fuzzing, a C-vs-Python differential test and a line-coverage gate.
- Interface of four hubs on a tile grid (Library, Detect, Act, Train), structured reader with
  contents outline, map of links, context menu and side-by-side confusables.
- Detector with saved sessions (JSON Lines, only when asked); assessments (Admiralty code, DD
  evidence levels, OSINT confidence), scorecards and the Bayesian fusion calculator from the
  Prismatic Platform, all live on the device.
- Training: term and manipulative-or-benign quizzes, spaced repetition in Leitner boxes with a
  torn-write-safe progress file, nine crisis simulations.
- Host simulator with the firmware's fonts, a screen atlas of every screen, device parity frame
  for frame; Pages explorer over the same pack; wiki rendered from README and docs.
- Release ships `kompendium-<version>.pkp` with its build report next to the FAPs.

## 0.0.1 — First Light (preview)

- Native dialog FAP: prism mark, name, milestone, version; firmware version read at runtime.
- Pinned, checksum-verified SDK matrix: official 1.5.1 (API 88.2), Momentum mntm-012 (API 87.1).
- Device tooling behind a lock: launch, deploy, real RPC screenshots and key walks.
- `just` recipes, a single `tools/verify.sh`, a line-coverage gate over `tools/*.py`.
- CI: tools, FAP matrix, Majordomus governance, prerelease with verified checksums.
