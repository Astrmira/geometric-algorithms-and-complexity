# Complete geometric price transfer replay

Local dependencies (all independently replayed): [mandatory baseline](../2026-12-30-T2940-a2-same-count-mark-baseline/), [straight ramp](../2026-12-30-T2970-a2-straight-ramp-parity/), [outward seam](../2026-12-30-T3070-a2-outward-wire-seam/), [A](../2026-12-30-T3020-a2-core-A-parity/), [B](../2026-12-30-T3025-a2-core-B-reverse-row/), [C](../2026-12-30-T3035-a2-core-C-turn-price/), [H](../2026-12-30-T3040-a2-core-H-three-port/).

Root reviewed the full compositional proof against the monograph's `19-hardness.tex` original strict covering model and its price baseline; independently ran the full local controls, seam, two physical assembly controls and all-candidate halo check. All complete native JSON outputs matched the frozen data. The halo estimate was sharpened in the proof after independent review.

```
node AB-replay.js
node CH-replay.js
node halo-replay.js
```

This is a same-count geometric price identity for the specified existing drawing, not a claim about other geometric stocks or any general solving algorithm.
