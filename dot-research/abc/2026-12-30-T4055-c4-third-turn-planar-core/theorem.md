# Subcritical circle pair graphs have planar cores; exact third-turn strong-net resonance

## Main results

Fix kappa>1 and 0<Z=(a²-kappa^-2)/(1-kappa^-2)<1, so the limiting nonadjacent-pair rotation angle sigma=2 arcsin(sqrt(Z)) lies in (0,pi). Consider all traces of translates/rotations of the single prescribed ellipse with semiaxes a,a/kappa on a distinct finite unit-circle stock.

1. If sigma/(2pi)=p/q rational in lowest terms, there is a set of O_(kappa,a)(1)+O(kappa q) labels whose removal from the true exact-pair graph leaves a planar induced subgraph. This holds for the closed and strict pair conventions. Since all stock-adjacent pairs can be added in the planar core as well, the full threshold-two strong hitting number satisfies

      T_2(n;kappa,a) <= 3n/4+O_(kappa,a)(1)+O(kappa q).

   This improves the earlier rational-order upper for odd q. For irrational sigma/(2pi), an elementary rational approximation likewise gives a planar core on n-O_(kappa,a)(sqrt n) labels and thus T_2<=3n/4+O_(kappa,a)(sqrt n).
2. For **Z=3/4 (sigma=2pi/3)**, the bound is sharp in leading coefficient, with an additive constant depending on kappa only:

      3n/4-O(1)<=T_2(n;kappa,a)<=3n/4+O_kappa(1).

   The lower uses disjoint actual strict K4 subgraphs, not a graph-only relaxation. Combined with the earlier quarter-turn Z=1/2 and critical Z=1 results this establishes a second subcritical 3/4 resonance.
3. The key new geometric mechanism is a local root-order monotonicity theorem for the exact physical scale: sufficiently small singleton roots near the subcritical angular displacement have no inverted cross edges.

No leading coefficient is asserted sharp at other q values. The planarity statement concerns a large induced core after bounded deletion (rational rotation) and is not a claim that every exact-pair graph, or every graph of arbitrary ellipse shapes, is planar.

## 1. Root-coordinate strict signs

For a closed or strict exact nonadjacent pair the four proper or repeated transition roots can be lifted as r1<=r2<r3<=r4 in circular order. Boundary roots at labels are allowed in the relevant convention. The noncircular conic restriction to the circle is degree two in angle (four zeros counted with multiplicity). Since Z<1 implies a<1, an ellipse cannot contain the entire circle in its closure, so a positive outside arc exists. With alpha=(r2-r1)/2, beta=(r4-r3)/2, d=(r3+r4-r1-r2)/4, the positive-root-product scale law holds including zero widths and a zero excluded gap in strict traces. Orient the pair's lift in the direction of the positive angular shift sigma; for the near-sigma edges below d lies close to t0=sigma/2 in (0,pi/2). The normalized scale is

      Z(d,alpha,beta)=sin² d + L(d)[U(alpha,beta)+kappa² V(alpha,beta)],
      L=cos² d+kappa² sin² d,
      U=1-(cos alpha+cos beta)²/4,
      V=(cos alpha-cos beta)²/4.

For alpha,beta nonnegative and near zero, U,V>=0. On a compact small d-interval around t0, let c0=min sin(2d)>0. Then

      partial_d Z = sin(2d)[1+(kappa²-1)(U+kappa² V)] >=c0.
      |partial_alpha Z|, |partial_beta Z| <= C_kappa max(alpha,beta).

The latter follows directly by differentiating cos alpha/cos beta; for example |partial_alpha| <=L sin(alpha)(|A+B|+kappa²|A-B|)/2 <=C_kappa alpha with A=cos alpha, B=cos beta. Choose eta>0 (depending on kappa,t0) so small that both width derivatives are at most c0/4 for 0<=alpha,beta<=eta. In this domain, by the linear root-to-width/midpoint map,

      partial_(r1) Z, partial_(r2) Z <= -c0/8,
      partial_(r3) Z, partial_(r4) Z >=  c0/8.

These derivatives are valid on the closed nonnegative-width domain, including alpha=0 or beta=0. A convex line interpolation of two such root vectors stays within the derivative domain because d,alpha,beta are linear in roots.

Now consider two angular groups lifting locally with a fixed direction from the first toward the second, and two exact pair edges between them. If first labels i<i' and second labels j<j' in their own angular orders, the edges (i,j') and (i',j) cannot both occur in this domain. Indeed the first two roots of the latter edge each lie in a corresponding gap no earlier than that of the former edge; both second-pair roots move no later. At least one strict change occurs. For distinct selected labels, equality of both root endpoints in their adjacent closed gaps would require those labels to be consecutive and the roots equal to the two labels. A closed arc would include both, contrary to an exact singleton; a strict arc would exclude both, contrary to including the chosen label. Thus even when isolated or boundary roots are allowed there is a strict root-coordinate change. The derivative signs integrated along the linear interpolation force a strict decrease in the normalized scale, contradicting that both exact edges use the same value Z. This proves **noninverted order** across every such two-group strip; edges sharing endpoints are allowed.

## 2. Deletion and planar embedding at rational angle

Recall the near-rotation estimate from the threshold-two resonance theorem. An exact nonadjacent pair has circular midpoint half-distance t=min(d,pi-d)<=t0. With M=max(alpha,beta), its directed angular difference is within 6 kappa M of either +sigma or -sigma. If owner i has the larger width M then this error is <=3 kappa w_i, where w_i is the length of its predecessor/successor neighbor arc and sum_i w_i=4pi. Also E=Z-sin² t=O_kappa(M²) for M small; hence t tends uniformly to t0 as M tends to zero.

Choose a sufficiently small fixed eta0>0 so that M<=eta0 implies both widths <=eta used in section 1 and the directed +sigma lift has d in the chosen derivative interval around t0. Delete all labels with w_i>=2eta0. There are at most 2pi/eta0 such labels; after this deletion every surviving pair has M<=eta0 because we always measure w_i in the **original stock**, before any deletions.

For rational sigma=2pi p/q, partition circle into q equal physical angular cells under a common phase theta, and index the cells in their rotation orbit order j so that +sigma maps cell j to cell j+1 modulo q. Delete every label whose angular distance to either endpoint of its cell is <=3 kappa w_i (w_i always original). With uniformly random phase there is a phase avoiding boundary labels and deleting O(kappa q) labels: each of q boundaries incurs phase length at most 6 kappa w_i per label, divided by total phase length 2pi, so expectation <=3 kappa q sum_i w_i/pi=12 kappa q. Also delete first and last original label of every nonempty physical cell, at most 2q labels. These ensure all roots of a surviving singleton lie within its own physical cell, and every original circular adjacency edge between surviving labels stays within one cell.

For a surviving nonadjacent pair, take its larger-width endpoint i and the appropriate shift ±sigma. As its shifted angle lies more than 3 kappa w_i inside the neighboring orbit cell, the other endpoint, within that angular error, belongs to exactly that cell. Thus nonadjacent edges join consecutive orbit cells only. Orient each such edge along the positive orbit shift, using the next lift of the closing q-1 to 0 strip; the chosen cells' local coordinates are consistent, and roots belong to their respective cells. Its positive directed lift has d near t0 by the width deletion and the shift bound (alternatively choose eta0 even smaller to separate the +sigma and -sigma angular neighborhoods, which are distinct since sigma is in (0,pi)). It is therefore in the monotonicity domain of section 1. Any two edges in the same strip cannot be inverted.

Embed the surviving graph on an annulus: draw q radial spokes in orbit order, the local-angle labels of each cell placed along its spoke in increasing radial order. Between each pair of consecutive spokes draw their cross edges as straight cross-strip segments in an unwrapped rectangle, then map that rectangle homeomorphically to its annular sector (closing strip handled identically). Noninverted edges have no interior crossing: for two endpoints in the same left/right order, linear interpolation preserves their order across the strip; shared endpoints cause no issue. Original adjacency edges within a spoke join consecutive remaining labels and draw along that spoke. Add any missing such path edge if desired. Distinct strip interiors are disjoint. This is a crossing-free annular, hence planar, embedding of the induced exact-pair graph plus all original adjacency edges on the remaining labels. There are no other edge types. The planar four-color theorem supplies an independent set of at least one quarter of the remaining labels.

Take the complement H of this independent set in the original stock. Every ellipse's circle trace is a union of at most two circular runs (closed isolated tangent points counted as components). If an unhit ellipse range contained >=2 labels, all labels in it would belong to this adjacency-independent set. Each continuous arc component would then contain at most one original stock label, hence precisely two labels overall; their exact pair edge is forbidden in the set, contradiction. This proves the full threshold-two strong-net upper, not just a pair hitting bound, with n/4-O_(kappa,a)(1)-O(kappa q) omissions.

## 3. Irrational angle

For Q large, Dirichlet's elementary rational approximation supplies reduced p/q with q<=Q and |sigma/(2pi)-p/q|<=1/(qQ). For a fixed sigma/(2pi) in (0,1/2) irrational, q>=3 and 0<p/q<1/2 once Q sufficiently large. Partition by this rational shift as above, but enlarge each cell-boundary buffer by L0=|sigma-2pi p/q|. If an exact edge's larger-width endpoint survives, the actual shift differs from the cell-permuting rational shift by at most L0, so the other label is still in the expected adjacent orbit cell. Expected extra deletions are <=n q L0/pi<=2n/Q. Width deletion and first/last removal remain unchanged. For each strip use the actual root midpoint d near t0; the rational lift merely provides consistent local ordering, which remains valid once the approximation is sufficiently close. The same derivative monotonicity and annular planar embedding apply. Take Q asymptotic to sqrt n, obtaining deleted count O_(kappa,a)(1)+O(kappa sqrt n)+O(sqrt n). Thus the planar independent-set and full-range argument give T_2<=3n/4+O_(kappa,a)(sqrt n).

## 4. Actual third-turn K4 lower

Now specialize Z=3/4, sigma=2pi/3, a²=kappa^-2+(1-kappa^-2)*3/4. Use three angular groups centered at 0,sigma,2sigma. For each b=1,...,m choose a local block center s_b=(10b+5)epsilon for some sufficiently small epsilon>0 (depending on m,kappa); all these local coordinates and their neighbors fit far within the three physical cells, and adjacent blocks are spaced 10epsilon. In group A (angle 0) put two labels s_b-epsilon and s_b+epsilon for each block. In each of groups B,C put single labels sigma+s_b, 2sigma+s_b for that block. Thus n=4m distinct true circle labels.

We verify that each block's four labels form a strict K4 for the prescribed common shape. For edges between groups adjacent in the oriented orbit (A to B, B to C, C to A), choose a common local root-midpoint coordinate y=s_b±epsilon if one endpoint is an A label of that offset, otherwise y=s_b. The first midpoint is the first anchor+y, the second is the next anchor+y with lift +sigma. Choose half-width epsilon/2 for any A label and 2epsilon for a B or C label. Every inside arc contains its intended label strictly and otherwise meets no stock label: A has nearest same-block separation 2epsilon and outer neighbor much farther, B/C label offsets from y are at most epsilon and other blocks are 10epsilon distant. All width/gap statements remain strict when the second midpoint is moved earlier by angular distance at most epsilon/4 with the widths unchanged. The other orbit groups are disjoint.

At zero midpoint correction d=t0=pi/3, the actual normalized scale is Z+E> Z because the widths are positive. At second midpoint shift earlier by epsilon/4, d=t0-epsilon/8. Its baseline sin² d decreases from Z by >=c epsilon, while its error E=O_kappa(epsilon²) uniformly. For sufficiently small epsilon (and m fixed), this is below Z. Continuity gives an intermediate shift strictly between 0 and epsilon/4 at which the fixed target scale equals Z exactly. The four roots remain proper singleton gaps, so their physical ellipse contains exactly the chosen pair labels. This applies independently to A1-B, A2-B, B-C, C-A1, C-A2, including the closing lift back to A; no common center is required, only the same a,b axes.

The remaining pair A1-A2 is physically adjacent in the entire stock. Orient the major tangent at its angular midpoint and translate its minor radial center slightly inward from the tangency-centered choice c=x0+b sqrt(1-y0²/a²), with x0=cos epsilon, y0=sin epsilon<a. This is the actual strict adjacent-pair construction; monotonic circle score for x<=x0 gives exact exclusion of every other label.

Each block is now a real K4 with strict exact pair traces even in the presence of all other blocks. A strong net of either range convention must select at least three of those four labels in each block, since otherwise an unhit exact pair exists. Thus T_2(4m)>=3m. For any n extend from nearest prior multiple of four by replacing a few labels by small distinct circle clouds; each strict pair witness now contains the union of its two selected clouds and is still heavy, so any net induces a vertex cover of the original disjoint K4 blocks. This gives lower 3n/4-O(1). Every chosen ellipse is strict, so perturbation to rational Cartesian stock on the genuine unit circle preserves all signs and common axes.

The rational-core planar upper at q=3 yields T_2<=3n/4+O_kappa(1), matching the lower. This result coexists with the earlier linear edge-count law at all fixed a≠1: the repeated complete blocks require only O(n) chosen edges, unlike the dense critical a=1 bipartite phenomenon.

## 5. Independent exact controls

The companion script constructs genuine rational Cartesian circle K4 blocks in the three physical angular groups, using the explicit normalized scale formula's exact linear solution for sin² d with fixed unequal widths. Interval inequalities verify the midpoint correction's entire feasible interval, then the true root product score at every stock point. Internal A adjacent pairs are checked separately with their actual ellipse quadratic. Aspect 1+10^-12 is included along with larger aspects. A second independent rational angular root-order test checks strict inequality of normalized scales for actual inverted root-box tuples across a range of κ,d0, including closed zero-width examples. Finally finite monotone edge staircases are checked in their ordinary annular strip order. These are physical and geometric replay controls; the analytic proof supplies the uniform planar-core and asymptotic statements.
