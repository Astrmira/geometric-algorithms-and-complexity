# Round capped budget multipliers to actual color subsets with measured loss; chronological common-threshold cores

C4, 2026-12-28. Parent approved exact actual min/max-count rounding, common-reduced-threshold global core and strict zero-loss hand face. Continues the direct weighted missing-color budget LP and capped Farkas compression. Pure finite proper colored bipartite matching, no generic small rank/large margin premise.

## 1. Capped certificate before rounding

From a failed endpoint of budget B on a specific actual ordinary perfect matching face, assuming ordinary face nonempty, the normalized Farkas color multiplier θ satisfies
    0≤θ_i≤w_i, and for EVERY actual ordinary matching M in that face:
    Σ_i θ_i(1−c_i(M))>B.
The preceding capped dependence compression preserves the full expression on all those matchings while leaving at most r+1 strictly partial multipliers 0<θ_i<w_i (r exact rational color affine rank of the face or verified bound). Fully saturated coefficients may be arbitrarily numerous. Missing weight dominates this expression since missing c=0 contributes at most its actual w, c=1 contributes zero and overcovered c≥2 contributes nonpositive. This sign is critical.

## 2. Actual range-aware rounding to owner subsets

For each strictly partial multiplier, compute on the SAME pinned ordinary matching face the smallest and largest actual count c_i(M) by exact weighted min/max perfect matching (assign weight1 to edges of the given color). Let L_i=1−max_M c_i(M), U_i=1−min_M c_i(M), so 1−c_i(M)∈[L_i,U_i]. Both extrema can be acquired by ordinary matching cost optimization, no target color or budget relaxation needed; ordinary face pins preserved.

Two possible coefficient roundings:
- round down θ_i→0: pointwise loss at most θ_i max(U_i,0);
- round up θ_i→w_i: pointwise loss at most (w_i−θ_i) max(−L_i,0).
Choose the smaller (fixed tie rule). For coefficients initially 0 or w_i do nothing. Both options preserve caps by construction. The sum ℓ of selected loss bounds controls the TOTAL pointwise loss of the rounded expression for every ordinary matching in this face, regardless of color correlations. Let θ'∈{0,w_i} be rounded coefficients and U its selected original color owner set. Then for all those ordinary matchings,
    actual missing weight on U ≥ Σ_i θ'_i(1−c_i(M)) > B−ℓ.
This is an actual owner-subset statement. With only universal c_i∈{0,1,2,3}, the two losses are bounded by θ_i and 2(w_i−θ_i), respectively, so their minimum≤(2/3)w_i. Since only at most r+1 coefficients fractional, crude loss≤(2/3) sum of their actual weights, or ≤2(r+1)/3 for unit weights. Actual ranges can sharpen significantly: if a color never overcovers in the face, upward rounding has zero loss; if never missing, downward rounding has zero loss. No loss assumed for arbitrary face.

Additionally compute exact ordinary weighted maximum matching over selected-color edge weights θ'_i (force/forbid original pins), giving exact signed lower
    L_true=Σ_i θ'_i − max_M Σ_i θ'_i c_i(M).
Then every face matching has actual missing on U≥L_true. This verifies the rounded certificate and can sharpen the conservative B−ℓ bound. It is a lower bound, not necessarily actual minimum misses, because overcover terms have negative sign. No LP budget/field residues used in this min/max verification.

## 3. Union of rounded owner subsets across chronological contradiction chain

Suppose the original weighted budget B closure proved no actual matching meets B by a sequence of failed opposite edge endpoints and a terminal pair of failed endpoints. Each failed endpoint was certified in its EXACT ordinary matching face with the preceding pins. For an ordinary-empty face no color subset needed; take loss zero and ignore it for the minimum signed bound. Otherwise produce rounded subset U_j and loss ℓ_j as above, strict statement valid on every ordinary matching of that face.

Take union U of all actual color subsets used, and ℓ*=max_j ℓ_j over nonempty faces. Claim that every ORIGINAL ordinary perfect matching satisfies
    D_U(M)>B−ℓ*.
Indeed if a global matching had D_U≤B−ℓ*, it would satisfy every chronological pin by induction: violating that pin puts it in its certified failed endpoint face, where D_{U_j}>B−ℓ_j≥B−ℓ*, contradiction since U_j⊂U and weights nonnegative. At final edge, either binary endpoint contradictory in the same manner. This is a COMMON REDUCED THRESHOLD and uses MAX loss, not sum over unrelated branches. If use exact individually verified signed bounds L_j instead, every original matching has D_U≥min_j L_j (same induction for any proposed D_U below that minimum). Terminal ordinary-empty faces cause direct contradiction on their branch, not a spurious owner charge. If all such faces empty, original graph ordinary infeasible; in our cubic model ordinary matchings exist, so at least one nonempty separating face must be used in a complete chain.

No global lower bound claimed for a stalled budget closure without terminal contradiction, because its pins were necessary only for hypothetical small-on-U targets and there may remain integral candidates. Rounded lower can be negative or weak; no generic small rank or margin premise. When positive it gives an actual paid-color subset lower certificate with multiplicity, which can enter the earlier nonnegative fractional core packing (each actual color charged at most its weight) and can avoid enumerating almost-full subsets. It may use a large saturated subset; partial rank compression does NOT imply small total owner core.

## 4. Exact replay and strict zero-loss hand face

Companion `c4-pure-rainbow-capped-budget-Farkas-matched-color-range-exact-weighted-matching-rounding-global-core-chain-verifier-replay-20261228.js` extends the exact direct-budget rational phase-I replay using the fixed predeclared 61 graph/weight/budget controls (56 K44 partitions, NO6 budgets1,2 and three weighted NO6 patterns). For every fractional multiplier after cap compression, independently compute actual min/max color count via exact small subset-DP weighted ordinary matching respecting chronological edge pins, and compare with exhaustive ordinary face matching words; round and verify every actual matching separating-value loss. Compute exact weighted maximum ordinary matching for the rounded subset and check against direct profile enumeration. For contradiction chains verify union-core statement against EVERY original ordinary matching, with max loss and minimum exact signed bound separately. No union claim on the weighted false-negative stalled B8 case.

Results (same underlying budget decisions as prior note):
    178 nonempty-face budget certificates (including hand face), fractionalOrig123→fractionalCompressed118;
    118 independently checked actual color ranges after compression;
    178 exact rounded weighted max matching checks,470 direct rounded separating-value checks;
    103 zero-loss faces;
    27 complete rounded contradiction chains, only four achieved positive minimum signed core bound, only one preserved a strict bound beyond original budget.
For NO6 budget1, rounded union is all six colors, max loss2/3, minimum exact rounded signed lower1, actual core optimum2. Thus rounded method loses the original lower2 certificate there; do not claim improved bound. Weighted B7 and B8 strict refutations yield rounded exact common bounds5 and4 respectively, below original budgets. The theorem is valid but measured rank/range loss can be substantial.

Strict zero-loss hand face: prior NO6 support exactly two ordinary matching words A=[0,1,2,3,4,5], B=[0,13,2,3,4,17], both missing colors2,3. Original capped θ=(1/2,1/8,7/8,7/8,1/8,1/8) gives strict signed lower3/2 on both; cap compression yields θ'=(0,0,1,1/2,0,0). Remaining fractional coordinate is color3, absent from EVERY actual face matching, so its 1−c range is fixed1, round UP to full weight1 at zero loss. Result subset exactly {2,3}, signed lower2, actual missing lower2. This independently exercises exact min/max-based strict rounding improvement, not a natural-example guarantee. No raw or further search.

This rule provides a direct rank-error-controlled route from capped budget duals to actual owner-subset multiplicity cores, while preserving all signs, caps, chronological face semantics and a common global budget threshold.
