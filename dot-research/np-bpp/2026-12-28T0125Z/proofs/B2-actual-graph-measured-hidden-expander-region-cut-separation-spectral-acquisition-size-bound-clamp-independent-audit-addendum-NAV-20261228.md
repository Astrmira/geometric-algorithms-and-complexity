# Measured spectral acquisition: size-bound clamp and independent audit

NAV, 2026-12-28. Addendum to B2-actual-graph-measured-hidden-expander-region-cut-separation-low-Laplacian-projector-rational-Bernstein-filter-greedy-dense-ball-approximate-cluster-acquisition-physical-owner-edit-bound-proof-NAV-20261228.md (16,696B, immutable original).

Before computing r²=1/(100 M_max), clamp any supplied upper region size bound M_max to min(n,floor(M_max)), where n actual graph vertex count; if M_min supplied rational, use ceil(M_min) since true region volumes integral. This does not weaken any genuine partition premise (all true region sizes are integral and <=n) and only improves ratio C and guarantees eps_spec=1/(100n)<=r/2 exactly. If clamped sizes inconsistent there is no promised partition; report UNKNOWN. The proof already wrote 1<=M_min<=|C_i|<=M_max; this explicit harmless preprocessing makes the rational filter margin valid even if a supplied upper number exceeded n. No other bound changes, use clamped sizes in B<=1600 C n delta/a and error <=(6C+1)B.

Independent Graph peer audit §§1–5 substantive PASS: unnormalized minmax, projector Frobenius, rational Bernstein/Hoeffding filter and bit lengths, greedy ball false-round charging, unmatched volume and exact physical row edit bound. The sole scope clarification was this supplied M_max clamp. No raw computation.
