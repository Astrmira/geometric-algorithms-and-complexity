# Third-turn congruent ellipses: true threshold-four 8R/5 lower, exceeding the threshold-two resonance

## Result

Fix any kappa>1, normalized scale Z=3/4, i.e. a²=kappa^-2+(1-kappa^-2)*3/4 and minor semiaxis a/kappa. This is the subcritical third-turn rotation sigma=2pi/3. For the usual full strong point-net problem on arbitrary distinct unit-circle stock, threshold k=4, we construct actual strictly realized ranges forcing

      worst tau_4(n;kappa,a) >= (2/5)n-O(1) = (8/5)R-O(1),
      R=n/4.

This exceeds the sharp 3R/2 leading coefficient for threshold two at the same fixed common shape. Moreover cloud-copying gives the same 8R/5 lower for every threshold k=4ell, ell positive integer, on arbitrarily large stocks; these can be actual rational Cartesian circle stocks. No matching upper for threshold four or higher is claimed. This is a strong-net, not graph-only, lower. The finite 10-label gadget and all its 24 chosen 4-label traces are physically realized with one and the same ellipse shape.

## 1. Generic block midpoint overlap as true range geometry

For labels x_0<...<x_(m-1) in one local angular group, a contiguous block from x_i to x_j is cut by exactly one proper inside arc with midpoint y and half-width w whenever

      max(y-x_i,x_j-y) < w < min(y-x_(i-1), x_(j+1)-y),

interpreting absent predecessor/successor as finite exterior bounds. Such a positive w exists exactly when

      y belongs to J_[i,j] =
         ((x_(i-1)+x_j)/2, (x_i+x_(j+1))/2).

Indeed these two midpoint inequalities are precisely the two nontrivial comparisons of the required inside endpoint distances with the outside neighboring distances; the other comparisons follow from increasing order. This applies to singleton or arbitrary nonempty consecutive blocks.

Take neighboring angular groups of a rotation orbit of a fixed subcritical sigma=2 arcsin sqrt(Z) and put their local labels at angles anchor+lambda x, for a common sufficiently small positive shrink lambda. If two chosen nonempty blocks in consecutive groups have J intervals with a common strict interior point y, choose feasible half-widths in their respective local coordinates and use midpoints at the two anchors plus lambda y, with widths lambda times the local widths. Their directed half-separation is d0=sigma/2. The exact physical four-root scale is

      Z_root=sin² d+L(d)[1-(cos alpha+cos beta)²/4
                                  +kappa²(cos alpha-cos beta)²/4],
      L(d)=1+(kappa²-1)sin²d.

At initial d=d0, Z_root exceeds Z because the widths are positive. Shift the second midpoint earlier by lambda times a sufficiently small positive local margin, keeping widths fixed. The root gaps and inclusion conditions remain strict if this margin is chosen smaller than the local endpoint slack. The baseline decreases by order lambda with positive derivative sin(2d0), whereas the width term is O_kappa(lambda²). For sufficiently small lambda, Z_root at the shifted midpoint falls below the target. Continuity attains Z at an intermediate proper pair of arcs. The earlier exact four-root physical constructor gives an actual ellipse with the given a,a/kappa, containing precisely the two intended stock blocks, excluding every other label. This proves a geometric block-union realization, not merely a combinatorial midpoint condition.

A single contiguous block in one sufficiently small angular group is also realized by the same physical shape: put tangential major ellipse at the block angular midpoint with radial center c=x0+b sqrt(1-y0²/a²)>1 for small angular span, b=a/kappa, x0,y0 its endpoint coordinates. The physical score is decreasing in radial coordinate x<=1, with the endpoints at zero, all intervening labels inside and every outside label positive. A slight inward shift makes the endpoints strict, preserving outside exclusion. This is the prior actual same-shape contiguous-block construction. These realizations hold simultaneously for any finite list of intended block traces after choosing a common sufficiently small lambda. Their true negative arcs can be confined to the prescribed finite local exterior bounds enlarged by a fixed margin, since every chosen root stays within its actual adjacent gap bounds or selected small cap.

## 2. Explicit 10-label third-turn stock

Use angular orbit anchors 0,2pi/3,4pi/3 and the following local coordinate rows:

      A = [-1, 7]                             labels 0,1
      B = [-1, 19, 35, 127, 359, 1099]          labels 2,3,4,5,6,7
      C = [-1, 4375]                          labels 8,9.

These integer lists arise from the simple finite generic sweep word [A,B,B,B,B,B,C] with successive midpoint boundary times 3^t and initial label -1 by recurrence x_new=2b_t-x_old. But only the explicit coordinate stock and block interval tests below are needed.

Use artificial local predecessor/successor bounds -100000,+100000 in each row. For each oriented neighboring row pair A to B, B to C, C to A, and each possible split r+s=4 with r,s>=1, test the midpoint windows J of its two consecutive blocks. Their strict overlap gives the following exact set of 24 four-label ranges, including three single-row B blocks. All endpoints and midpoint-window inequalities are explicit rationals, and their physical realization follows section 1. Labels are listed in increasing integer name order:

      0123  0134  0145  0156  0167  0189
      0234  1234  1345  1456  1567
      2345  2348  2389
      3456  3458  3489
      4567  4568  4589
      5678  5679  5689  6789.

Each notation like 0134 denotes the four distinct labels {0,1,3,4}, not an interval request. The list is a chosen subsystem of true shape ranges; there may be additional ranges. Since each chosen midpoint overlap is strict and its finite root-width margins are positive, shrink lambda can be the same for all listed edges; actual rational perturbation along the circle preserves their strict signs.

## 3. Elementary hitting lower, and independent exhaustive check

The following direct argument shows any point net for these 24 ranges uses at least four labels.

Suppose H had at most three labels.
1. If H never selects A or C labels, the range 0189 (all of A and C) is missed. Otherwise there is some selected outer label.
2. If one outer row has no selected label, then all five ranges formed from that entire outer two-label row plus any adjacent two-label B block occur in the list (A: 0123,0134,0145,0156,0167; C: 2389,3489,4589,5689,6789). To hit them, H must hit every adjacent pair on the B path of six labels, requiring at least three B labels (the three disjoint pairs suffice as a lower witness). Together with the selected outer label this needs at least four, contradiction.
3. Hence H must have one label from A, one from C, and at most one from B. It must have a B label to hit the three single-row B runs 2345,3456,4567. To hit all three using one label, that label must be 4 or 5.
4. If the single B label is 4, its suffix 567 is unhit, and both ranges 5678 and 5679 occur. The unselected label among C's 8,9 completes an unhit four-label range. If the single B label is 5, the prefix 234 is unhit; ranges 0234 and 1234 similarly make one missed regardless of which of A's two labels was selected.

This excludes all nets of at most three labels. In fact there are 44 size-four subsets hitting all 24 chosen ranges, as exhaustive enumeration in the replay independently verifies. The exact value four here refers to the chosen range subsystem; we require only its lower for the full family.

## 4. Repetition and arbitrary large R

The root witnesses in the finite construction can all be confined to bounded local coordinates around their one block. For m replications, put disjoint copies of the ten labels in the same three orbit groups with common local translations 4B t, t=0,...,m-1, B=100000. All original root-component bounds stay within their respective translated local block region, and adjacent block regions are far separated in that local coordinate line. Shrink the entire finite local construction by one sufficiently small lambda so different orbit groups remain disjoint. For every chosen pair-of-blocks trace inside one ten-label copy, use the appropriately translated local midpoint geometry; the directed physical displacement between groups is unchanged. Proper root adjustments stay inside their originally reserved local gaps, excluding every label in all other copies. Single-run witnesses similarly have sufficiently short caps. Thus at least the same 24 actual strict 4-label ranges occur independently within each copy.

Any strong net hitting all ranges with at least four labels must spend at least four labels per copy, giving n=10m, tau4>=4m=(8/5)(n/4). The bound is not merely a finite ratio; it repeats to arbitrary m with actual circle stocks, and the replay checks cross-copy exclusion on a multi-copy stock. Arbitrary total n can be handled by taking nearest smaller multiple of ten and adding the remaining labels as distinct near-cloud copies at a chosen original location, small enough to retain all strict original witness inclusion/exclusion patterns. Every old range remains heavy and any selection of additional labels can be mapped to their original label cloud, yielding the same lower; loss is O(1).

For threshold k=4ell, replace every label in the construction by ell sufficiently close distinct circle labels, preserving all strict witness signs through finite continuity. Each prior four-label range now contains exactly 4ell labels, the four full clouds. A strong net induces a point net for the original chosen subsystem at the cloud level, hence requires at least four selected clouds per ten-group copy. Thus n=10m ell, k=4ell, R=5m/2, and again tau_k>=4m=8R/5. This works for every positive integer ell and arbitrary large m; it does not assert anything for thresholds not divisible by four.

## 5. Exact physical and discrete controls

The companion replay recomputes all strict midpoint interval overlaps for this integer three-row stock, prints the 24 chosen hyperedges, and independently counts every candidate net of sizes 0 through 4. It then constructs actual rational Cartesian circle stocks with one and three copies at fixed aspect 1+10^-12, 2 and 7. For each two-block range it uses the explicit normalized-scale solution for sin²d at fixed two widths, rigorously checks d lies inside the feasible root-midpoint correction interval, and checks the real four-root physical score on every point of the entire stock. Three single-row block ranges per copy are checked with their actual translated ellipse quadratic. In particular all labels in other copies are explicitly excluded, not assumed independent. The complete geometric signs are strict, making this simultaneously a lower for closed and open heavy-range conventions.
