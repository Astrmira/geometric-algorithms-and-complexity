# Two-track cross-boundary bridge: saturated source/sink exact multiplicity, no isolated label required

## Statement

In a real general-position d1 sector with directional parameters a,b≥1, negative edges C form strict caps whenever chained. Let S actual C-sources (no C incoming, some C outgoing), V actual C-sinks (some C incoming, none outgoing), W actual C-isolated. Use full-stock outgoing B rank ideals O_p in [a]×[b]: for each outgoing positive edge take the pair of longest all-positive B-cup and B-cap edge counts starting with that edge, and downclose the collection. Every B edge p→q is forced from a type containing a cell outside O_q; its exact pair belongs O_p\O_q. S types fit R_S=[a]×[b−1]; V types fit R_V=[a−1]×[b]. In each S∪W and V∪W types are injective. This remains valid for arbitrary C-height, not only h2. Previous proof constructed convex polygon using a common outer isolated W. Here no W is required.

Let D be any common-small ideal in R0=[a−1]×[b−1] with actual source and sink copies s_D,v_D, and let r_D be the number of actual labels of global type D. They are pairwise joined by C (equal type disallows B); ordered in increasing x, they form one strict negative cap from s_D to v_D with r_D−1 edges. Any other such label is a middle C vertex.

If **both actual source and sink groups are fully saturated**, i.e. the respective complete lattice census of R_S and R_V, then
  convex size ≥ a+b+r_D−2 for EVERY common-small D.
Consequently if K bounds maximal convex size, r_D ≤ K−a−b+2, regardless of existence of W. In particular at zero surplus K=a+b, no middle labels exist at all in the fully saturated actual S/V subfamily, because every middle type is common-small and acquires source and sink copies. Combining the preceding independently proved outer-W theorem, also no isolated W. Thus the extremal fully saturated exact subfamily at zero-surplus has exactly F_S+F_V = binom(a+b−1,a)+binom(a+b−1,a−1)=binom(a+b,a) points. This sharp subclass is not a closure for arbitrary deficient boundary types.

More strongly, full saturation is unnecessary for the individual D obstruction: it suffices that the two explicit type ladders below be occupied in S∪W and V∪W, with actual source/sink endpoints s_D,v_D. No same left label is assumed. This gives a new necessary deficient-boundary screen.

## Two actual nested paths

Use row widths d_j for D, 1≤j≤b−1, and column heights e_i for D, 1≤i≤a−1. Define source ideal A with row widths
  h_1=a; h_j=d_{j−1}+1 for 2≤j≤b−1
and sink ideal B with column heights
  k_1=b; k_i=e_{i−1}+1 for 2≤i≤a−1.
If row or column range empty, respective ideal is empty. These are valid downclosed ideals in R_S and R_V. For source path, J_j has first j rows width h_1,...,h_j and remaining rows original d_{j+1},...,d_{b−1}, with J_0=D,J_{b−1}=A. Strictly nested: h_j>d_j (h1=a>d1; otherwise d_{j−1}+1>d_j). Provided real occupants of each J_j in S∪W, all pairwise B, order must follow strict reverse inclusion. The actual edge from J_j to J_{j−1} has cup rank u in [d_j+1,h_j]. For successive path edges j→j−1→j−2, max u first=h_j=d_{j−1}+1=min u second. If positive orientation (cup) it would force strictly larger preceding cup rank by prepending, impossible. Hence all consecutive triples are negative and the real A→D path is a B-cap of b−1 edges. Its first edge, if any, has u≥d_{b−1}+1.

Transpose the construction for sink path: K_i fills first i columns to heights k, leaving others e, K_0=D,K_{a−1}=B. Its actual B edges run reverse nested order through V∪W. Their cap ranks in [e_i+1,k_i] force positive consecutive orientations, so actual B-cup of a−1 edges. Its first edge, if any, has c≥e_{a−1}+1.

## The cross-track bridge is always feasible

In the common rectangle R0, A and B are IDENTICAL: first row and first column are full, and every cell (u,c) with u,c≥2 belongs iff (u−1,c−1)∈D. Thus A\B consists only of last-column cells u=a, with cap-coordinate c≤min(b−1,e_{a−1}+1) when a≥2; B\A only of last-row cells c=b, cup-coordinate u≤min(a−1,d_{b−1}+1) when b≥2. These bounds follow directly from the width/height formulas. For a=1 the sink path is empty, and for b=1 the source path empty, so the corresponding rank-bound junction isn't needed.

Let p actual occupant of A in S∪W, q actual occupant of B in V∪W; for nonzero lengths A differs from D or B differs from D. For a,b≥2 A contains cell (a,1), B contains (1,b), so they are distinct types and real labels. For a=1 or b=1, if one path empty its occupant is the specified endpoint of the D C-track; if both empty they are its distinct source and sink. Thus p,q distinct in all cases.

Case x_p<x_q. If p→q is C, its slope is negative, and appending the B-cup q→v_D preserves strictly increasing slopes. If p→q is B and sink path nonempty, its cap rank c lies in A\B, hence c≤e_{a−1}+1; the first B-cup edge from q has c'≥e_{a−1}+1. A negative consecutive orientation would extend cap rank of p→q beyond c', impossible. Thus orientation positive; again p,q followed by sink path is a cup of a edges. If sink path empty, just single p→q edge (a=1), a cup trivially. Upper chain p→s_D is the source B-cap (b−1 edges) followed by the r_D−1 strict C-cap edges, with positive-to-negative junction. If source path empty, upper is just D C-cap. Both chains share endpoints p,v_D; all strict interiors on opposite sides of common chord. Thus all interior labels distinct in real GP stock (any shared label would itself contradict strict chord signs), and union is genuine convex polygon with a+b+r_D−2 edges/vertices.

Case x_q<x_p. A C edge q→p is impossible: q either V (no outgoing C) or W, p either S (no incoming C) or W. Hence B q→p. Swap axes. Positive B direction unchanged, cup/cap exchange under slope reciprocals, S,V transpose, W stays W, D C-track reverses but remains negative cap in new x order because d1 controls C-only cups. Now q is left source-side label, p right sink-side label; same proof applies with a,b exchanged and original B\A rank bound u≤d_{b−1}+1. This proves same convex size (convexity invariant under swapping axes).

Note: the theorem uses actual D-track endpoints and actual occupants of all needed type slots, and only asserts a true convex polygon under those hypotheses. No abstract order realization is inferred. Neither source nor sink fullness by itself forces existence of missing path labels under deficiency, and no general deficiency bound follows without additional work.
