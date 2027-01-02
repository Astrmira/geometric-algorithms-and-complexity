# Small-Q gap-profile compiler: finite shape reduction for Q=5 and Q=6

This is a rigorous finite **overapproximation** of every actual rank profile, independent of stock size. It narrows the remaining no-coherent Q-budget research to explicit pair-body shapes. It is not a proof that each surviving relaxed profile is realized, or that the remaining shapes satisfy the co-point inequality.

Use the established gap formula and exact tight full-tile markers. Let L,R be the strict d-cut sides, and p=g1(L),r=g2(L),s=g1(R),q=g2(R). Let g1,g2 be the full supplying heights. For any nonempty sides an optimizing positive marker has u<=p,v<=q (proved in the four-cell packet); its joined pair body has axis lengths max(g1,u+s), max(g2,v+r). If either length <=2, the prior ordinary-height-two theorem solves its entire fractional clipped budget, via arbitrary ordinary0 microchain weights and arbitrary marker multiplicity. Thus for a residual gap both lengths >=3 at **every** optimizing marker. The boundary arm inequality gives
    Q >= p+q+r+s-2-1_{u<p,v<q}
and hence p+s>=3,q+r>=3,p+q+r+s<=Q+3. All four dimensions are positive. This is the sole finite dimension cutoff, and uses the actual outside-tile cardinality. It does not assume that the optimizing marker has bounded ordinary0 height or any bound on the original number of roots.

## 1. Exact finite profile overapproximation

Use d ascending on the low side. There are three monotone unit-step functions:
   G_L prefix rank (increasing from 0 to p);
   H_L suffix rank (decreasing from r to 0);
   H_A suffix rank (decreasing from g2 to q).
At each original rank root, any subset of these three events may occur (including simultaneously); roots causing no events are irrelevant to these arrays and can be dropped from the event record. Each rank change is zero or one per root. For a G_L jump at t, record the *before-decrement* suffix values H_L(t),H_A(t), because the root itself participates in suffix and prefix thresholds with weak equality. The first event in the entire low sequence includes a G_L jump at the global minimum d. Every G_L jump includes a true low root, so H_L(t)>=1 at that event. At every state the global suffix height obeys
    max(q,H_L) <= H_A <= q+H_L
since all high roots remain available and any chain splits into low/high subchains. The initial and final values are as above. No further assumptions about simultaneous events are needed for safety.

Hence an upper envelope of all actual low jump-pair arrays is obtained by enumerating all words of nonzero 3-bit events with coordinate totals (p,r,g2-q), enforcing the displayed inequalities before and after each event, the first-event condition, and the positive local suffix at a G jump. Record the pairs (H_L,H_A) at G jumps and deduplicate identical arrays. This finite recursion has depth at most p+r+g2-q. For high arrays reverse d and exchange G/H: totals (q,s,g1-p); record (G_R,G_A) at each H_R jump, with identical conditions after relabeling. Every actual stock yields one array in each enumerated set. The converse is neither needed nor claimed.

For actual arrays L_i=(l_i,L_i) at the i-th low G jump, R_j=(r_j,R_j) at the j-th high H jump (j in decreasing d), the full pair body at marker (u,v) with u<=p,v<=q is exactly the union
   {(i,j): i<=p, j<=max(L_i,v+l_i)}
   union {(i,j): j<=q, i<=max(R_j,u+r_j)}.
This is the previous rank-curve formula. Since neither marker jump raises p or q at the cut, all compatible pairs have a low G output or high H input; their common rectangular intersection p-by-q is included, so there is no omitted marker-only pair. The original body is obtained by u=v=0 in these expressions. The arrays specify every row width, hence exact area, exact outside count (area-uv), actual global supply axis lengths, and the complete list of minimizing markers u<=p,v<=q. In the generator each array's expected first axis extreme is cross-checked (first low jump has global suffix g2, first high reverse jump global prefix g1). Empty sides are dealt with separately below.

## 2. Four safe structural exclusions

The following exclusions strengthen the overapproximation; their proofs are general, not limited to Q=4.

A. If p=q=1, both g1=s+1 and g2=r+1 cannot hold. Assuming both maxima, choose a role1 longest chain with low l then a high length-s chain beginning h, and a role2 longest chain with a low length-r chain ending y then high w. L's c decreases with d and R's a decreases with d. No unanimous pair gives c_y>c_w and a_l>a_h. If d_w<d_h, then c_w>c_h (otherwise prepend w to the high role1 maximum), giving c_y>c_l and d_y<d_l. The low role2 maximum prevents appending l after y, so a_y>a_l. Then w is unanimous above l. Otherwise d_w>=d_h gives a_w<=a_h<a_l and a_w>a_y. The low role2 maximum now forces d_l<d_y, hence c_l>c_y and h is unanimous above y. This proof uses arbitrary positive r,s.

B. If r=s=1, both g1=p+1 and g2=q+1 cannot hold. Choose a role1 longest chain with low length-p chain ending y then high h, and role2 with low l then high length-q chain starting z. L's a decreases with d and R's c decreases with d. No unanimous pair yields a_y>a_h,c_l>c_z. If d_l>=d_y, maximal low role1 gives c_l<=c_y, so c_h>c_y>=c_l>c_z and d_h<d_z. Maximal high role2 forces a_h>a_z>a_l, giving h unanimous above l. If d_l<d_y, then a_l>a_y>a_h; d_h<=d_z would force a_h>=a_z>a_l by high role2 maximality, impossible. Hence d_h>d_z and c_h<c_z; now z is unanimous above y. This generalizes the four-cell exclusions to all dimensions.

C. If p=r=1 and g2=q+1, at each high prefix the mixed G_A rank equals the pure G_R rank. This is exactly the separately proved ordinary0-side mixed rank exclusivity theorem. Thus require R_j=r_j for every recorded high H jump. D. The dual low restriction L_i=l_i applies when q=s=1 and g1=p+1.

These are the only extra pair-consistency exclusions used. In particular no generation step silently rejects a difficult real stock or assumes a specific no-coherent decomposition.

## 3. Removing already solved shapes, and the remaining tables

A supplying profile is "solved for use in the Q reduction" if its pair body has an axis length <=2 (ordinary-height-two theorem), is an L shape (area equals width+height-1, the separated-bank theorem with absence of a universal permitted (copoint-separated-all-orders-no-universal)), or is a full rectangle (the direct exact outer-rank chain coloring). These already proved lemmas apply to the full *no-coherent* class when making the actual K=V transfer, and to all ordinary0 microchain weights/marker multiplicities because the supplying bank macro endpoints, compatibility and dimension are invariant under cloning. If the original palette area<=Q and has such a shape, full K>=|A'| for all clone expansions gives C_m(A')+mQ>=|A'| directly via sum H_b<=C_m+m|D_A|. If any optimizing marker has such a shape, the marker identity gives the same inequality. Both mechanisms are exact; they do not merely infer an integer color limit from an area bound.

For each remaining relaxed profile, pick an optimizing marker with the smallest number of interior (non-axis) cells, then least tile area, then u,v lex order (any tied choice is fine). Its shape is recorded. This is just deterministic selection among complete minimizing lists, not a search heuristic that deletes profiles. The native tables are:

Q=5: 41 dimension states, 1127 unique profile pairs after the structural exclusions, 125 with this optimal Q, of which 55 solved by original small body and 33 by some minimizing marker; 37 remaining relaxed profiles. They select exactly the seven oriented shapes
  [3,2,1], [4,2,1], [3,2,1,1], [3,3,1],
  [3,2,2], [4,3,2], [3,3,2,1].
Up to transpose this is **four** shape types:
  [3,2,1] (one interior cell),
  [4,2,1] (one interior cell),
  [3,3,1] (two interior cells),
  [4,3,2] (three interior cells).
Thus proving K>=|S| on the no-coherent class of these four finite supplying shape types, with no cardinality/ordinary0-height restriction, would close the entire Q=5 fractional gap budget. It is enough to prove the ordinary unit count on each shape, since microcloning preserves the supplying shape. None of these type counts is asserted newly solved here.

Q=6: 85 dimension states, 4857 unique profile pairs, 440 with optimal Q, 139 original-small-body solved, 62 optimizing-marker solved, 239 residual relaxed profiles. The 27 oriented shapes and their exact frequencies are in native.json. This is a finite upper envelope for all nonempty-side Q=6 residual gaps. No complete claim for them.

If either gap side is empty, the original palette is contained as a pure translated shape outside the tile, so its area<=Q. For Q=5 any such body is already solved: if both axes>=3 it must be exactly the 3-by-3 L shape (minimum total five). For Q=6 the only additional unsolved shape is [3,2,1] (both axes 3, one interior); axes 3 and 4 imply the six-cell L shape, and an axis<=2 is solved. Thus empty-side Q6 is covered by adding the already-present [3,2,1] type but applying the putative future count directly to the original small palette. The empty-side cases are intentionally not included in the numerical profile counts.

The compiler is exact standard-library JavaScript (integer ranks and finite arrays), and runs entirely independent of actual point generators. Its outputs are counts of relaxed profiles, not realized stocks.
