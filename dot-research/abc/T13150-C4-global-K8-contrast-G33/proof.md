# C4: global strict complete K8 exclusion through contrast 33

**Theorem.** In the original C4 two-fixed-coaxial-ellipse model, no eight distinct real planar points have all 28 pairs strictly separable by translations and positive uniform scalings of the two fixed shapes when their relative principal-axis contrast g is at most 33. In fact the finite exact lower-bound cover below gives a uniform margin above log 33, so the critical infimum g_8^* is strictly larger than 33. Together with the prior exact strict actual construction T2300, this yields
    33 < g_8^* < 39.80147061.
This upgrades the earlier complete G11 exclusion T8255. It is not a proof of the exact critical infimum, nor does it change the original seven-site endpoint or other C4 problems. No G37 global exclusion is claimed.

## 1. Scope and underlying geometric certificate

Use the independently established T6595 complete seven-class orientation atlas for eight distinct sites in strict complete-pair position, 1,644 admissible generic projection words modulo relabeling/reflection (class orbit sizes 216,252,204,180,360,216,216). The exact geometric reductions and forced real rank-four/rank-five minor signs, axis-order sign necessities, and log-positive-magnitude family are T2260, T6150 and T13040. T13040's independently audited framework is included unchanged as model.py (SHA in manifest), and defines exactly the 1,057 necessary axis-order cases, with sizes 119,119,119,119,221,180,180. Since a complete strict witness bank persists under a small site perturbation while preserving its two metric shapes, distinct coordinate projections may be assumed. The exact sign enumeration is necessary, not a claim that every chart is realizable.

In every actual strict stock, all row variables in model.py are logs of actual positive coordinate-gap, area, rank-one/rank-five minor and crossing determinant magnitudes. The three additional variables are gamma=log g and the endpoints L,H of the positive-metric-coefficient logs, satisfying H-L=2 gamma. Each convex crossing quadruple's true wall log |U/V| lies between L,H. All other necessary rows follow from literal positive sum identities, arbitrary-size real logs, and the positive weighted AM-GM entropy tangent described in T13040. No boundedness or angle-grid approximation is used. Every selected row is regenerated from the true orientation and projection order.

## 2. Full coarse base at contrast 29

For each of the seven classes the archive contains sparse supports of positive dual weights. A support consists of its zero-based originating axis order, a sorted list of selected affine-row indices, and exact free weight coordinates if required. The exact linear system for each support is
    sum_i lambda_i A_i = -e_gamma
on all 381 log coordinates. The supplied support selects rows only, not their numerical coefficients; the standard-library checker reconstructs all lambda_i by deterministic sparse rational Gaussian elimination. Every reconstructed weight is strictly positive, every nuisance coefficient is exactly zero, and the final gamma coefficient is exactly -1. It then obtains gamma >= -sum_i lambda_i b_i, a rational lower bound. Each support can cover other axis orders precisely when every selected affine row is literally present in their independently regenerated row bank. This is a valid implication for all possible true stocks, including arbitrarily small positive coordinate gaps; no floating objective or optimizer status is used.

The complete coarse corpus has 873 supports and 224415 strictly positive rational weights. No free weights are needed in any of them. By class:
- Class 0: 119 necessary order pairs, 107 exact supports, 27125 positive weights.
- Class 1: 119 necessary order pairs, 96 exact supports, 23456 positive weights.
- Class 2: 119 necessary order pairs, 103 exact supports, 27312 positive weights.
- Class 3: 119 necessary order pairs, 106 exact supports, 27979 positive weights.
- Class 4: 221 necessary order pairs, 193 exact supports, 51873 positive weights.
- Class 5: 180 necessary order pairs, 152 exact supports, 36635 positive weights.
- Class 6: 180 necessary order pairs, 116 exact supports, 30035 positive weights.
Every support is strictly above the exact atanh-series upper bound for log29. An independent exact native full replay explicitly tests literal support membership in every one of the 1,057 necessary order banks. There are no uncovered cases. This alone proves a global contrast-29 bound.

## 3. Strengthened global cover at contrast 33

Keep only coarse supports with rigorous rational log lower exceeding the exact upper bound on log33. Direct coverage replay finds exactly one uncovered case: class0, axis-order index63. In fact the same single case is the only coarse hole at log37, but the supplement below does not exclude contrast37 and no such global theorem follows.

The independent adaptive packet for that sole remaining case has 232 reconstructed strictly positive rational weights: 119 old coarse rows and 113 arbitrary rational entropy rows, including 13 rows from the new rank-one Jensen and weighted pair-variance true positive-sum identities on nonconvex quartets. Its proof and separate control are the independently frozen G33 local Jensen packet. The included check-adaptive.py and adaptive-packet.json reconstruct its exact support from the real orientation, verify every extra identity/entropy row, every coefficient of the full target, and its uniform rational gamma lower strictly above an exact upper bound on log33. Thus the unfilled case is also rigorously impossible when g<=33.

The combined checker in this archive reads both the coarse supports and the sole adaptive packet. It checks base-G29 coverage of each order and independently strength-G33 coverage. For G33 any case without a strong coarse support must be exactly one of the preverified adaptive cases. All seven classes together use exactly (0,63) from the adaptive packet. Hence every actual feasible stock is covered by at least one strict uniform rational logarithmic lower bound greater than log33. Finiteness gives a common strict positive margin over log33, so the infimum itself exceeds 33. This is not merely an infeasibility claim at the endpoint.

## 4. Complete native replay

Place all manifest-listed files together in one directory. No search code, SciPy, network access, floating geometry, or non-standard packages are needed:
    python3 -B check-global.py manifest.json
It can also replay any class subset by supplying its class indices, e.g.
    python3 -B check-global.py manifest.json 0 4
Subset output explicitly makes no global claim. The full invocation verifies byte counts and SHA-256 of all the JSON parts and both adaptive files, exact model source SHA, signs and all positive entropy lower constants, exact rational weight recovery and the full dual identity, literal membership cover for all axis-order pairs, and adaptive gap closure. All arithmetic assertions must remain enabled; -O is rejected.

The 57 per-class support pieces are each under 24,000 ASCII bytes, totaling 1,207,991 bytes, with no duplicate originating order within a class. The support-only format is lossless for these certificates: all supports have a unique exact solution and no free coordinates; this was independently verified both from the full original rational LP dual weights during compression and again in exact native coverage replay. The result file records the complete exact seven-orbit coverage outputs and full rational coarse lower numbers, not a rounded proof objective.

The known original T6595 orientation completeness, T2260 order-filter necessities, T6150 forced rank-five signs, and T13040 real-log geometry are dependencies of this finite lower-bound theorem. The included checker replays their signs/order filters and all new rows; the archived original exhaustive orientation atlas remains the reference for the seven-class coverage. The prior strict actual upper construction T2300 supplies the upper inequality, not this lower-certificate program.
