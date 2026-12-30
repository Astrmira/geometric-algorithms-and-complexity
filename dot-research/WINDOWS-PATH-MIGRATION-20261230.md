# Windows path compatibility migration — 2026-12-30

Parent commit: `46f6f53816032e27c3a2410860cb6f09100ed5a703a7557a79f6fed0af8ece83` (original files and historical evidence remain retrievable by that immutable commit).

- Renamed 2953 overlong archive paths; deterministic descriptive short names include an original-basename hash.
- Rewrote literal prior filename references and associated checksum/index fields in 887 files. No theorem, experiment, result data or code behavior was redesigned.
- Every untouched blob remains bit-for-bit identical. The [mapping](WINDOWS-PATH-MAP-20261230.tsv) lists every renamed or reference-adjusted file, including original and new Git blob identities.
- All current repository-relative paths are at most 180 UTF-16 code units; use a checkout root no longer than 78 characters for legacy Windows 260-character full-path compatibility. No case-insensitive path collisions or invalid Windows components detected.
- Manifest fields matching parent content were recalculated when path-reference changes changed a file. Already mismatching or unresolved historical records were preserved rather than falsely certified (1705 mismatching, 4 unresolved references). They can be checked at the pinned parent commit.

This is an administrative archive-path migration only. No research was resumed or recomputed.
