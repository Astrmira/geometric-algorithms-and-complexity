# C7: covering bad leading-signature colors by rank-two groups

## Grouped endpoint theorem (unconditional)

Consider any subset G of k cubic labels whose leading coefficient triples (A_i,B_i,C_i) lie in an affine plane (dimension at most two), with arbitrary constants D_i. The number of distinct times at which a strict winner run terminates or begins with a tied comparison between two labels of G, in the full stock (possibly containing arbitrary other labels), is at most 9k (more precisely 9k-18 for k>=3, or 3 for k=2; zero k<=1). The same applies after arbitrary constant offsets. This includes ordinary strict winner changes and isolated ties bounding strict runs.

Subtract a common polynomial from G and choose two basis polynomials U,V for its leading affine span. Its local score functions then equal

    a_i U(t)+b_i V(t)+D_i.

In the query plane (x,y), the affine functions a_i x+b_i y+D_i have a planar polyhedral lower-envelope subdivision into convex minimum cells. Merge identical affine functions; remove representatives that never attain an open strict minimum. This leaves at most k full-dimensional cells whose closures cover the plane, without altering the minimum value (off the finitely many comparison lines there is a unique representative winner, and continuity extends to the lines). The graph with one vertex per full-dimensional cell and an edge for each pair sharing a one-dimensional boundary is simple and planar. Indeed each pair shares at most one convex interval/ray/line, and one can draw cell-internal straight spokes from a generic interior representative to chosen points of its shared boundaries, giving a planar embedding. Thus E<=3k-6 for k>=3 (or <=1 for k=2).

If the polynomial query t->(U(t),V(t)) is not wholly contained in a line, each supporting line of a subdivision edge is met at most three times, because substituting the query into its nonzero affine equation gives a nonzero polynomial of degree<=3. A tie at a strict-run endpoint in G lies on the boundary of a full-dimensional cell, hence on closure of one of its one-dimensional adjacent edges; a point-only cell contact is also counted by an incident edge. Even an inactive/tangency-only competitor cannot give a tie inside an open unique-minimum cell (an affine inequality equal at an interior point and nonnegative on a neighborhood is identically zero). Identical functions cannot be uniquely strict winners against one another. Hence all relevant local tie endpoints occur among at most 3E times. If the query is wholly contained in a line, restrict the affine functions to that line; their scalar lower envelope has at most k-1 breakpoint values, each found at most 3 times under its polynomial scalar parametrization (constant query has no endpoints). This also satisfies the claimed bounds for k>=3 or k=2.

In the full stock, a strict global owner in G is certainly strict within G on its run; a tie with another label of G is thus a relevant local event. No assumptions concerning outside labels or generic coefficients are needed.

## Improved bad-color discard budget in fixed-leading generic theorem

The earlier fixed-leading-fiber generic bound (dot T2175) fixes all A,B,C, calls certain unordered comparison colors bad because of zero leading difference, zero centered norm, or coinciding trace/norm (including factor-three norm collisions) in a common owner star, and proves generic-in-D linear bound after discarding all marks touching bad colors. Its count was m<=6t+3 log_3(29)(N-1), t the number of bad colors, by at most 6 events per color over the two banks.

Suppose some bad colors can be covered by subsets G_s of affine leading rank at most two, in the sense that both endpoints of each such color belong to a G_s. Write L=sum_s |G_s| and let t' count the uncovered bad colors. By the grouped endpoint theorem, the number of distinct old/new endpoint events involving grouped colors is at most 18L. Disjoint marked spans ensure that a single event cannot belong to two different marks, even if it has several tied colors. For uncovered bad colors keep the prior 6t' bound. Therefore all the other arguments of T2175 yield, on the same admissible fixed-leading generic constant fiber,

    m <= 18L + 6t' + 3 log_3(29)(N-1).

This does not remove the exceptional constant locus of that theorem. The grouped endpoint budget itself is unconditional.

A natural cover for trace collisions: comparison mean -Bdiff/(3 Adiff) coincides for two colors at a common owner precisely when their projected leading points (A,B), with nonzero A differences, lie on a common line. All labels on any one such line have leading triples in an affine plane over that line. Thus rich projected lines may cover quadratically many bad colors at linear total incidence if only a small number of such lines is needed. In particular one size-n/2 rich line mixed with n/2 generic projected points has Theta(n²) bad trace colors but a single O(n) group budget. Choose distinct A's, place first k points on B=0, and choose each remaining B outside the finite set that would create a new collinear triple; choose C values avoiding the finite nonidentically-zero linear equations for zero/equal/factor-three centered norms. This gives rational leading triples of affine rank three with precisely those rich-line internal bad colors. No global leading-plane assumption.

Also, if the entire label stock is covered by K affine-leading-plane groups of total incidence L, each group local envelope has O(|G_s|) breakpoints. Union all their breakpoint times. On each complementary interval one cubic representative for each group suffices, so the global lower envelope is that of at most K cubics. Hence total ordinary compressed changes O(lambda_3(K)L), or O(K² L) even counting all isolated strict-break ties by pair-root enumeration. For fixed K this gives a universal linear total run/mark upper, including bad constants.

## Exact control

Run python check.py. It builds eight rational stocks N6..24, one rich line group k=N/2 and outsiders chosen by projected collinearity exclusion; actual centered norm/trace tests show the complete internal color set binom(k,2) is exactly the bad set, with full leading affine rank3. It then isolates every actual real pair root for both old and offset stock, evaluates the physical whole-axis local and global winners, and checks that the grouped global switches are a subsequence of local ones and within the planar bound. This is a finite ordinary-switch control; the analytic boundary argument also handles nonordinary isolated ties.

8 stocks; 28 actual grouped switches across old/new. SHA-256 42facb4b486a16409924ee4b1fce04046d7033b1bc15903572c5513ed4f6257c.
