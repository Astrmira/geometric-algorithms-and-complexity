# Parameterized separation for concentric shell strong nets

A quantitative variant of the repeated-direction shell theorem allows a fixed adjacent radial ratio rather than requiring every adjacent pair to be extremely separated. The resulting bound measures the thickness of the two boundary-level bands.

Keep the same finite angular bank, its distinct projective line classes, and the positive eta with at most one class nearly perpendicular to any unit vector. Let the positive radii decrease with every ratio rho_{j+1}/rho_j<=lambda<1, not necessarily an exact geometric progression. Let M0 be the maximum number of labels at one level, and C=1+1/eta² for unit direction shells. Choose an integer L>=1 with

    C lambda^L < eta/2.

For an actual ellipse avoiding the anchor, take the same at most two exceptional projective line classes E_Q and E_B. If there are nonexceptional hits, let a,b be their first and last levels. The endpoint inequalities are unchanged. At strictly interior levels j satisfying j-a>=L and b-j>=L, both radial ratios in the positive normalized power terms are at most lambda^L, so every nonexceptional label is hit exactly when g dot d<0. The only remaining nonexceptional possible hits are in two contiguous boundary bands of at most L levels each (possibly overlapping). The exceptional labels remain on at most two actual lines.

Select the per-line interval nets and the ordered hemisphere-excluding-two-line-classes net exactly as in the preceding theorem; they cost O(R), R=n/r. Partition all radial levels into blocks of L consecutive levels. Each boundary band intersects at most two such blocks, so the union of the two bands intersects at most four blocks. If the exceptional line classes carry >=r/3 actual hits, a line net at absolute threshold ceil(r/6) hits. Otherwise, if the boundary bands together carry >=r/3 nonexceptional hits, some level block contains >=r/12 true ellipse hits. In every block of n_b>=ceil(r/12) labels, use an ordinary bounded-VC ellipse strong net at threshold ceil(r/12). Ellipse traces have a fixed VC dimension by the quadratic lift (x,y)->(x²,xy,y²,x,y) followed by an affine halfspace in R^5, so the standard VC net size is O((n_b/r) log(2+n_b/r)). All other blocks need no such net. Since every n_b<=L M0, summing gives

    O(R log(2+L M0/r))

over all blocks. If neither exceptional nor boundary hits are heavy, the exact nonexceptional interior ordered-hemisphere trace has >r/3 hits and the ordered net hits. Include the anchor and handle small absolute thresholds by all labels. Together this proves the uniform bound

    tau_r <= O(R log(2+L M0/r)),

with the usual trivial all-label bound and empty heavy-family cases. In particular the order is linear whenever L M0/r=O(1), even if the adjacent radial ratio is merely a fixed constant. For singleton shells M0=1, it suffices that r=Omega(L). For the earlier sufficiently lacunary case L=1, the per-circle arc argument remains stronger and gives linear even with unbounded M0; use the better of the two estimates rather than replacing it by this VC bound.

If rational angular direction bit height is B and the dimension is two, separation of distinct line classes gives eta>=2^{-O(B+1)} by the nonzero 2x2 determinant bound. For fixed lambda<=lambda_0<1, this gives L=O(B+1). This parameterized result still concerns concentric stock geometry with radial gaps, not an unrestricted point-stock solution. It is an analytic corollary of the already independently replayed exact interior-sign and excluded-color net lemmas; it does not infer a bound from empirical sweep counts.
