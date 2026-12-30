# Bounded original-provenance rank: exact simulation and a finite virtual-bank potential

## 1. Actual initial bank, fixed strong closure, and adaptive operations

Let L_0 be a genuine initial affine integer lattice chart with a finite original bank `(n_i)_{i∈E0}` of integer-valued affine readouts known Boolean on all exact targets. Write b=|E0|. Fix a rank cap K. Compute the earlier exact fixed-ORIGINAL-bank whole-normal-flat integer Boolean hull closure of rank at most K, by any complete terminating schedule, obtaining L_* or a verified empty target condition. If any actual Boolean menu is empty, this fixed-bank procedure already proves exact target infeasibility; nothing further needs simulation. If it terminates with a nonempty stable chart L_*, every original normal flat of rank ≤K on its CURRENT real affine homogeneous space has simultaneous Boolean menu whose integer affine hull equals its true current projection.

Consider a separate adaptive computation starting from L_0, using only:
1. exact whole-normal-flat Boolean integer hull refinement on the current bank of true affine integer readouts;
2. acquisition of new affine Boolean virtual readouts from the exact full simultaneous Boolean menu of such a flat (the complete affine-menu enumeration theorem, or any subset of its certified readouts).

All true physical target semantics and original constraints remain in force. A virtual readout is an actual affine function of that local menu's independent basis coordinates on the current real affine hull, proved Boolean on the whole menu and integer-valued after the prescribed hull operation or by independent verification on the current chart. We explicitly allow new labels to have nonlocal affine dependencies and to change the shape and closure of later normal flats.

The following is a sufficient structural limitation and cardinality bound, not a generic bound on the number of adaptive virtual labels.

## 2. Exact original provenance sets

Give each original label i provenance S_i={i}. For any new certified affine readout f generated from full CURRENT flat C (including all dependent readout labels, constants, and repeated/affine labels used for its menu), define its original provenance S_f as the union of S_i over EVERY i∈C. Use the same full union S for a subsequent adaptive flat hull test. It is IMPORTANT to include all dependent labels used in Boolean menu membership, not merely an independent normal basis or the final nonzero terms of f's affine expression. Their Boolean conditions can be essential even if their coefficient directions cancel in a calculation.

By induction every generated f is an affine function of the original readouts S_f on its generation chart and every later subchart, because its independent basis coordinates are among the generating labels and each of those is an affine function of its previous original provenance. Record the affine expression (or its checked defining relation); if only the current chart identifies two readouts they can be deduplicated there.

Assume that for every adaptive virtual generation AND every adaptive hull step, the union of the original provenance sets of all labels in the tested flat has original normal rank at most K. A sufficient mechanical check is the original affine homogeneous rank on L_0, since real rank cannot increase under restricting to L_*. Alternatively use the measured rank on L_* itself (known from its genuine full basis), which may be smaller. There is no universal reason local rank t of the current virtual flat implies this provenance rank bound, even when t=3.

## 3. Simulation by fixed original rank-K stable closure

We prove simultaneously by induction along the adaptive computation:
- L_* is contained in every adaptive physical affine integer chart L_j.
- For any original or acquired readout f with its recorded provenance S_f, every x∈L_* which is Boolean on the ORIGINAL labels S_f has f(x) Boolean.

Initially immediate because L_*⊆L_0 and original labels read themselves.

For virtual generation at a current flat C, take x∈L_* Boolean on every original label in its full union provenance S. By the preceding inductive second statement, every current label in C evaluates Boolean at x. The first statement ensures x belongs to the actual generation chart. Hence its independent basis-label values lie in the true local simultaneous Boolean menu used to certify f. The new affine readout f is Boolean on that menu, giving the second statement for its full S_f=S. This does not assume every x∈L_* is all-coordinate Boolean, nor does it require an unknown target. If a local hull refinement is applied before the virtual introduction, use the following argument first.

For an actual adaptive hull step, let S be the full union provenance and J the independent basis of the CURRENT readout flat C. Choose an independent tuple I from the ORIGINAL labels spanning S's normal space on L_*, rank at most K. Let C_0 be its full ORIGINAL-bank normal closure on L_*; it contains every label of S. By fixed-bank stability of L_*, the exact simultaneous Boolean menu on C_0, in I coordinates, has integer affine hull equal to the entire current I projection. Therefore for any x∈L_*, its vector n_I(x) is an integer affine combination of actual menu profiles, each with a genuine integer lift x_l∈L_* Boolean on all original C_0 and hence on S. The coefficients of that affine combination sum to one; negative integer coefficients are allowed as required by affine integer hull, not a probability mixture.

By the inductive second statement, each such x_l is Boolean on every current label of C, and first statement gives x_l∈L_j. Thus n_J(x_l) are actual menu profiles for the adaptive hull step. Every current label in J is affine in its original provenance S_i⊆S and, on the included real affine L_* span, all original S coordinates are affine functions of n_I. Therefore the same integer affine combination expressing n_I(x) also expresses n_J(x) using the true adaptive menu profiles n_J(x_l). It follows that x lies in the inverse image of the adaptive menu's integer affine hull and survives the refinement. This proves the first statement after the step; restricting the chart does not invalidate any existing affine readout definition or second statement.

In particular a claimed empty adaptive menu cannot occur under these hypotheses while L_* is nonempty: any original flat menu lift used above supplies actual simultaneous Boolean readout values of C. All rank drops and finite-index changes of the adaptive chart are allowed in this induction; we do not assume its real span fixed. We only use the actual affinely stable original reference L_* and the measured provenance rank there.

Thus no sequence of these bounded ORIGINAL-provenance-rank virtual/hull operations can refine beyond the fixed ORIGINAL-bank rank-K closure. Any extra strict shrink beyond that chart, arising from these specified operations, must have used a provenance union of rank exceeding K (measured in the relevant original normal chart). This is a conditional structural limitation, not an assertion that the fixed rank-K closure itself decides exact feasibility.

## 4. Finite bank potential if working inside L_*

Start instead with the stable chart L_* itself and only allow adaptive operations satisfying the same measured provenance-rank condition there. By the simulation proof all hull steps are no-change (they are intersections containing the entire current chart). Hence the physical affine lattice and normal chart remain fixed.

For any virtual readout f let F be the full flat of original normals spanned by its provenance S_f, on the actual L_* chart. Its rank r≤K. The induction proves f is Boolean on every actual integer point of L_* Boolean on the original closure F (since this includes S_f). It also is an affine function of an independent basis readout of F, so it defines an affine Boolean function on this ORIGINAL flat's exact complete menu. This menu affinely spans its r-dimensional real projected space by stability. Choose r+1 affine-independent menu points; their Boolean values determine such affine function uniquely. Thus at most 2^(r+1) different affine function restrictions on L_* can have this provenance CATEGORY F, regardless of how many derivation paths produce them. This includes constants and complements.

There are at most sum_{r=0}^K binom(b,r) original flats of rank≤K. Consequently the total number of distinct admissible virtual readout functions under the bounded provenance-rank rule, working inside L_*, is at most

    sum over original flats F of rank≤K of 2^(rank(F)+1)
    <= 2^(K+1) sum_{r=0}^K binom(b,r).

Deduplicate by actual affine offset and homogeneous normal on L_*; identical functions obtained from different provenance records need not be counted twice. Every new distinct readout can be charged to this finite potential. No strict lattice refinement occurs; virtual additions themselves may continue only within the finite bank budget. For K=O(log n), b polynomial in n, this bound is quasipolynomial. This is a cardinality bound; it does NOT by itself bound the computation of all adaptive flats on a bank that has grown to that size (and no adaptive generation is needed to obtain L_*'s lattice restrictions in this situation). Fixed K closure acquisition has its separate previous complexity theorem.

If a larger provenance union is allowed, no such finite low-rank potential or simulation is claimed. In particular normal rank of the CURRENT flat may be small while original provenance rank is high; cancellations of linear forms do not delete the old menu-certification dependencies.

## 5. Connection to sharp rank-three exponential virtual growth example

In the previously frozen algebraic Walsh-code simplex chart with q=2^r true Boolean message points, original dimension d=q−1, the original coordinate readouts x_ell are indexed by all nonzero Walsh linear forms. They give independent original coordinate normals on the actual full real affine chart (the message codeword simplex affinely spans it). Every original flat of every rank is already integer-hull stable. Rank-three virtual acquisition nonetheless produces all 2^q affine Boolean functions on that simplex, including individual point indicators.

For a desired point m0, its affine function on original readouts is determined uniquely by its values at the affine-independent message vertices. Its Walsh expansion is

    1_(m=m0) = q^-1 Σ_{ell∈F2^r} (-1)^(ell·m0) chi_ell(m),

with chi_0=1 and chi_ell=1−2 x_ell for nonzero ell. Every coefficient of an original nonzero readout x_ell in this unique real affine function is therefore nonzero, namely −2 q^-1 (-1)^(ell·m0). Any provenance set of original labels expressing this point indicator must include ALL d original coordinates. Complements or constants do not reduce the number of needed original normal directions. Thus even obtaining one such final readout by rank-three local operations can require original provenance rank d, not merely a growing count of virtual labels. This explicitly explains why the fixed-K provenance simulation and potential do not contradict the rank-three exponential bank construction. The local rank was always three, but the hidden original span is full-dimensional.

This is an abstract algebraic provenance control, not an actual highgirth cubic native instance or an arbitrary solver lower bound. General adaptive virtual generation may use different operations or readout certificates than the two specified here; no universal small provenance rank, efficient closure or NP inclusion is claimed. The theorem is an actual target-safe structural criterion about verified Boolean menu derivations. No raw stock rerun.
