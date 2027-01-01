# EGSW28 two-port macro obstruction beyond the single-pivot orientation bound

This is a finite exact constraint on a natural extension of the EGSW28 construction in main notes/47_egsw28_all_m_certificate.md and notes/58_egsw28_orientation_limit.md. It is NOT a universal bound on downward pair depth δ↓, nor a bound on the full self-induced LP if additional target-point candidate masses are used. The new ingredient is an independent collection of noncritical full-six traces; the older note58 balanced critical orientations enter one case explicitly as a prior theorem.

## Model and exact claim

Let the 28 fixed planar EGSW integer projections from main experiments/exp09b_3d_egsw28_shatter.py be replaced by label clusters, with positive total weights w_i normalized by Σ_i w_i=1. Assume

    min_i w_i > 3/98.

This includes an open neighborhood of uniform weights 1/28. In the macro model each cross-cluster pair of labels i,j must have an assigned witness whose positive/full macro trace comes from a disk trace T of the original stock, containing i and j. A witness may partially include either or both endpoint clusters (the included masses may be arbitrarily small positive); every other label in T must be included in full. Other labels are excluded. Assigning a partial endpoint of a witness costs one port at that label, even if the witness can be geometrically produced together with another. Each label has at most two such ports over distinct pair witnesses. No restriction on actual local two-port tangency slopes or within-cluster masses is used.

The macro witness weight is at least the sum of w_i over its full labels. We prove that **some pair witness must have weight ≥3/14**. Thus the two-partial-endpoint extension cannot improve on the EGSW28 threshold in this near-uniform two-port model.

The hypothesis deliberately allows arbitrary dual-port local arrangements but excludes partial nonendpoint clusters, more than two endpoint ports per label, changing the base geometry, and very nonuniform weights. In a geometric limiting construction, one may take the macro labels of a finite circle's boundary to be selected exactly when their microcluster has nonzero selected mass/partial assignment: no four base sites are cocircular and no three collinear (as certified below), so any prescribed signs on the at most three boundary labels are realizable by sufficiently small changes of the plane after paraboloid lift, keeping all strict other signs. Thus the assumed disk trace convention is natural, without claiming that all arbitrary hierarchical deformations have this form.

## All-pair disk minima

We independently reconstruct every pair's minimum-size macro disk traces; no floating-point optimization is used. Under paraboloid lifting p_i↦(p_i,||p_i||²), a disk cap has affine score f_i(c)=||p_i||²−2c·p_i. Every label is strictly individually exposed (take c=p_i). Given any disk trace T containing i,j, suppose f_i(c)<f_j(c) at an initial center c (if tied no move needed). Move c along the segment toward p_j where f_j is uniquely smallest. For every excluded k, f_k−f_j remains strictly positive along the center path, since it is positive at both ends; at an intermediate location f_i=f_j. The new disk through both i,j excludes all outside T. This proves that some through-pair trace is contained in T. Make an arbitrarily small bisector perturbation to remove any ties with other labels; excluded labels retain strict signs. This argument applies to closed disk traces, and any strict disk trace can be made closed with the same trace.

Write d=p_j−p_i, v=(-d_y,d_x). Centers through the fixed pair are p_i+d/2+t v. For label k put a=p_k−p_i,

    A_k=||a||²−a·d,   B_k=2v·a.

Its inside condition is A_k−t B_k≤0. For all 378 pairs each of the 26 other labels has B_k≠0 and all rational events A_k/B_k are distinct; these properties follow directly from the integer controls and certify projected no-three-collinear and no-four-cocircular. Enumerate all 27 open intervals using their rational midpoints and the two extreme samples ±1 beyond the adjacent event. The exact distribution of minimum cardinalities is

    cardinality    2   3   4   5   6   7
    pair count    78  69  66  56  55  54

All 54 minimum-seven pairs are exactly the critical edges E defined by HEADS in main experiments/verify_egsw28_all_m.py. Each has a unique minimum-seven trace T_e, the original note58 seven-label set: its prescribed tangent disk through its endpoints attains cardinality seven, and a small bisector perturbation retains all labels strictly inside/outside. Of the 55 minimum-six pairs outside E, 54 have a unique minimum-six trace J_e and one has multiple minimum-six traces. The verifier outputs and independently checks the lexicographic list of these 54 J_e.

Every disk trace of cardinality at most six containing one of those 54 pairs must equal its unique J_e, since a minimum through both is contained in it. Similarly any cardinality-seven trace containing a critical pair must equal T_e.

## Separate balance certificates on the 54 noncritical full-six masks

A nonnegative integer list b_e on some of these six-label traces is called balanced when

    Σ_{e:h∈J_e} b_e = D > 0  for each h=0,...,27.

Counting incidences yields 6Σ_e b_e=28D. Therefore

    (Σ_e b_e w(J_e))/(Σ_e b_e) = D/(Σ_e b_e) = 6/28 = 3/14

for every normalized weight vector, without any near-uniform assumption.

The verifier contains five such integer certificates (all entries on their listed support positive), with D=(39,27,24,66,915). Each is checked exactly against the independently reconstructed physical disk traces. Their support intersection is empty: for every one of the 54 pair labels, at least one of the five certificates does not use it. Thus the remaining 53 noncritical full-six constraints are still balanced after removing any single one. No LP solver is part of verification.

## Two-port capacity argument

Suppose all assigned macro witness weights were strictly less than 3/14. Because 7×min w_i>3/14, every witness has at most six full labels.

For each critical edge e∈E any macro trace contains at least seven labels. Each must have at least one partial endpoint, consuming at least 54 ports out of the total 56. Consider t, the number of distinct unique-six noncritical pairs whose assigned witnesses use any partial endpoint. Necessarily t≤2.

- If t=0, all 54 unique-six pairs use no partial endpoints. Their entire trace is full and hence of cardinality ≤6. Their trace must be precisely their respective J_e. Any of the five balance certificates gives some such witness weight ≥3/14, contradiction.
- If t=1, the remaining 53 unique-six pairs likewise have full trace J_e. Use the balance certificate avoiding the one removed mask; same contradiction. This case allows the other spare port to be used for a double-pivot critical edge.
- If t=2, both spare ports are consumed at the two noncritical pairs. Then every critical edge has exactly one assigned partial endpoint and its macro trace has size seven (size ≥8 would already give ≥7 full labels). Its unique trace is T_e. Removing its assigned endpoint gives the old single-pivot six-mask J_{e,i}=T_e\{i}. All critical assignments have degree ≤2 per label. The exact finite lemma of main notes/58_egsw28_orientation_limit.md applies to all such orientations: for each there is a balanced cover of critical six-masks (its independently verified 189-row certificate table covers all 186,820 possible orientations). Only its incidence equality is needed here; side signs and target candidate masses are not invoked. Averaging over that critical bank gives a critical six-mask weight ≥3/14, again contradiction.

This exhausts every port allocation, including spending spare ports on other smaller-depth pairs, and allows both spare ports to be spent on double-pivot critical pairs in the first case. We never assume that double-tangent endpoint local rank profiles have the old note58 single-tangent geometry.

## Boundaries

The new constraint characterizes a construction strategy, not an extremal theorem for all spatial sites. In particular the extra independence of noncritical balance removes the tempting two-port/double-pivot escape at the original base stock; it does not forbid changing the macro stock, passing to curved hierarchical copies with more effective ports, keeping extra boundary clusters partial, using different global side constraints, or allocating very nonuniform cluster masses. The prior note58 bound exploits additional target-side coverage constraints for the actual self-induced LP. The new balance bank, used here on 28 normalized cluster masses, should not be substituted for that additional target-side step.
