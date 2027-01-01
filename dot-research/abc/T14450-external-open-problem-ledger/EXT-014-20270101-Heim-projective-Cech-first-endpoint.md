# EXT-014 — Heim (2020), Question 6.0.1: first closed critical value

Status: **partial answer to the external question** (exact first closed endpoint in every dimension, not arbitrary larger radii). Internal proof audit passed, no publication or priority claim.

Primary source: Mark T. Heim, *Metric thickenings and group actions* (2020), [institutional thesis](https://api.mountainscholar.org/server/api/core/bitstreams/7d984ed2-45ec-4ff2-834d-afb9b41ba9ca/content#page=42), printed p. 35, Question 6.0.1. It asks for the abstract Čech homotopy types of RP^n beyond the known interval r < 1/8, with the sphere great circle circumference normalized to 1. At exactly r=1/8, using CLOSED intrinsic balls (angular sphere radius π/4), our result for every n≥1 is

|Čech_closed(RP^n; π/4)| ≃ (RP^n/RP^1) ∨ (wedge of continuum many S²).

Proof: uniquely lift every simplex apart from the double orthogonal edges to the spherical cap complex modulo antipodes, whose homotopy type is RP^n. The identified double edges are genuine bigon attachments. The first kills the projective generator, and every other bigon attaches along a null-homotopic loop. The n=1 endpoint is already covered by Adamaszek–Adams's circle calculation. Higher-dimensional first endpoint proof and distinct metric result are in [T15900](../T15900-c5-projective-first-closed-cech/abstract-proof.md).

The actual Wasserstein metric Čech thickening has a different type, canonically equivalent to B_2(RP^n), the probability measures with at most two atoms, as is its all-probability completion. See [metric proof](../T15900-c5-projective-first-closed-cech/metric-proof.md). No claim about the remaining scales, Rips, or unrestricted C5 H(16,3).
