# Owner review — open content decisions

Everything below is built as configuration or clearly marked pending. Nothing here was invented as final.

## Story canon

| Item | Current state | Where to change it |
| --- | --- | --- |
| Victim / wife surname | `Johnson [A-surname TBD]`, `Eleanor [A-surname TBD]`. "Archer" rejected; "Ainsworth" suggested but **not** approved, so not used. | Admin → Settings → Story names (applies to every document at render time) |
| 1924 Keeper of Records ↔ 1926 victim | Kept separate. Batch 01 refers only to Johnson as the 1926 Proprietor; no 1924 backstory appears in participant content. | Story decision for later batches |
| The Industrialist's name | Provisional; not named in Batch 01. | Later batches |
| Reporting officer / medical examiner | "Thomas J. Callahan" and "Dr. Henry W. Alden" — the spec's *working names*. | `src/content/batch-01/documents.ts` (`EVENT`), then `npm run db:seed -- --refresh-content` |

## Batch 01 artifacts

- **BV-004 Registry — Edmund Vale.** Listed under *Register of Invited Guests* as "Attorney-at-Law", *Present*.
  The spec says he attends "under an assumed identity"; please confirm the section, business line and
  attendance state you want shown.
- **BV-004 Registry — other 96 entries.** Plausible fictional Boston names and businesses written for this
  build (members 40, guests 60; Johnson, Eleanor and Charles Whitlock among members). Review for tone and for
  accidental resemblance to real people.
- **BV-005 Floor plan — classification.** The spec does not say whether the plan is a Black Veil document.
  It currently carries **no** classification stamp. Set one in Admin → Evidence → BV-005 if wanted.
- **BV-005 Floor plan — layout.** Drawn from one canonical room list shared with BV-008 (checked by
  `npm run evidence:check`). The Proprietor's Office is beside the Library off the Main Corridor and is not
  marked in any way. Please review room positions and circulation.
- **BV-009 Photograph.** Without an uploaded image the viewer shows an illustrated stand-in print with the
  spec's reverse inscription. Upload the real period photograph in Admin → Evidence → BV-009 → File.
- **BV-002 Medical report** states "poisoning, suspected; agent pending laboratory examination" as the spec
  requires; no mechanism, no mention of the necklace.

## Program

- **Curriculum.** Restorations I–VIII are the eight built-in simulations (program weeks 2–9). Activity points
  and required status are editable in Admin → Restoration Stages; titles and descriptions come from the
  simulation content and are rewritten by the catalog sync on start-up.
- **Scoring.** Points = activity points × share of marks (automatic + Game Master rubric). No speed component.
  Leaderboards say "Scoring configuration pending" until you activate a configuration (Admin → Scoring) and
  choose whether offices are ranked by total or average points. Equal scores currently share a rank.
- **Release denominator.** Default: *active registered participants* per office at 80%. If you prefer the
  expected roster size, enter it per office in Admin → Settings and switch the denominator.
- **Batches 02–10.** Shells exist (withheld everywhere). Batches 02–08 are linked to Restorations II–VIII; each
  needs its documents (Admin → Evidence). Batches 09 and 10 are unlinked.
- **Program start.** Set to 2027-01-11 (the spec's "week of January 11, 2027").

## Decisions flagged for approval (simulations build)

These follow the simulations brief but change earlier behaviour, so they are flagged rather than final.

1. **Eight stages, not ten.** Restorations IX and X are removed when empty; Week 10 is the Final
   Investigation, not a stage. Batches 01–08 release on Stages I–VIII.
2. **Batches 09 and 10** have no linked stage. Release them manually (Admin → Regional Releases) or link them
   to the finale timing you choose. Nothing is released automatically.
3. **Secondary track earns a bonus, not full points.** The other track's simulation (optional, unlocked
   after the own-track submission) earns 50% of its points by default, recorded as a separate bonus and shown
   as "incl. N bonus" on leaderboards. Adjustable per scoring configuration (Admin → Scoring → Secondary
   bonus). Previously it earned the activity's full points.
4. **Stage II extension is required for the participant's own track.** The shared SQL core plus the own-track
   extension both count toward progression; the other extension is bonus only.
5. **No speed points.** The previous speed-related tooltip text was removed; results say quality, not speed.
6. **Batch 01 timing.** Stage I runs in program week 2, so Batch 01 releases then. If you want evidence in
   Week 1 (onboarding), release Batch 01 manually from Admin → Regional Releases.
7. **Final Investigation content.** Not written by this build, to avoid inventing canon or revealing the
   mystery. Game Masters write the introduction, questions, accepted answers and reveal in Admin → Finale.
   Finale points are hidden (and not added to leaderboards) until the Game Master sets the status to Revealed.
8. **Stage titles.** The catalog sync overwrites Restoration I–VIII titles and descriptions from the simulation
   content on every start-up; edits made in the admin to those two fields will not stick.
9. **Simulation fiction.** The modern-day scenarios (a trading platform with release 6.3, desks, services)
   are present-day training material and do not touch 1926 canon: no historical clues, names or relationships
   appear in simulation content, and no simulation implies the historical organisation used software.
