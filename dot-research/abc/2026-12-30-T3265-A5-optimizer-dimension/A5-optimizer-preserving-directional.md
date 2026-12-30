# A5: the optimizer-preserving classification survives arbitrary unequal radii

## Stronger result

A5-optimizer-preserving-dimension-margin.md establishes, in the symmetric equal-radius shared-site model, the full optimizer-preserving table classification for the balanced complete bipartite reference table. This packet removes the equal-radius and a priori symmetry assumptions from the classification, minimum dimension, and sharp fixed-dimensional angular-margin tradeoff.

Let m≥3, and label groups A,B of size m. Consider ANY actual single-source Euclidean navigation stock of 2m distinct nonzero sites sharing the candidate and target labels, with arbitrary positive source radii. Suppose its unit-cost LP has the unique optimizer x_i=1/(m+1), and every mixed pair a∈A,b∈B is a feasible two-site cover (in particular these conditions hold if preserving all optimizer sets of the reference K_{m,m} table, whose minimum integer cost is 2 and LP value is 2m/(m+1)). Then the actual directed coverage table is necessarily symmetric and is one of exactly two types:
* the original complete bipartite graph across A,B (plus self coverage),
* two cliques A and B joined by a perfect matching and no other cross edges.
The latter has the arbitrary matching permutation. No other directed sign table can occur.

Consequently the minimum geometric dimension for preserving the entire integer optimal solution set and the unique LP optimizer is exactly 3 even when unequal source radii are freely allowed. For fixed d≥3 and m>d the best possible optimizer-preserving true normalized angular margin, with arbitrary radii, is still Θ_d(m^{−2/(d−2)}). Unequal radii cannot improve this margin above the equal-radius feasible optimum. This is preservation of the stated optimizers, not arbitrary linear edge objectives or price alone.

## 1. Physical one-way ordering

Invert the non-source sites with the source at zero: u=p/||p||². For a candidate v and target u in the same inverted stock, strict coverage is 2v·u>||u||². Denote inverted radii r_v=||v||, r_u=||u||.

If v covers u but u does not cover v then
||u||² < 2v·u ≤ ||v||²,
so r_v>r_u. In particular every one-way coverage edge strictly decreases radius in candidate-to-target direction; a directed cycle composed solely of such strict one-way edges is impossible. Every self row is always served.

## 2. Algebraic optimizer constraints classify row types first

Write each row for a target as the zero-one indicator of its serving candidates. Because the unique LP optimal vector is uniform x_i=1/(m+1), strictly interior to the box [0,1]^{2m}, the tight rows at that optimum must have rank 2m. Otherwise their nullspace would contain a nonzero feasible movement of either sign for sufficiently small amplitude: slack constraints and box inequalities stay feasible, and the objective either decreases in one sign or is constant, contradicting optimality or uniqueness, respectively. There are exactly 2m row inequalities, so all are tight and linearly independent. Hence each row contains exactly m+1 ones, and the row patterns are all distinct.

Every mixed pair is a cover, so the m−1 missed candidate labels of any row must lie entirely in A or entirely in B. Thus every row is of one of 2m possible patterns:
                 (all A, singleton b),  b∈B,
                 (all B, singleton a),  a∈A.
All these patterns occur exactly once. Further, if the target belongs to the singleton's group, that singleton must be the target itself, because every self row serves.

Call a target of group A (or B) own-type if its full group of m candidates is its own group; call it cross-type otherwise. Write A_o,A_c,B_o,B_c for the resulting four sets. Counting rows whose full group is A shows |A_o|+|B_c|=m; similarly the two own-type sets have equal size r. A cross-type target b∈B_c must use the row all A plus singleton b. Thus the unused all-A row patterns have exceptional singletons exactly in B_o, and are assigned bijectively to A_o. The symmetric statement gives a bijection from B_o targets to exceptional labels in A_o. The classification at this stage does not assume symmetric coverage.

For completeness, every such algebraic row assignment on the 2m distinct row patterns would indeed have the required price/optimizers abstractly: each column occurs in m full-group rows and one singleton row, so uniform is feasible and summing rows gives optimal value. The underlying system of distinct row patterns is just a row permutation of the invertible matching-clique neighborhood matrix from the preceding packet, so uniform is unique. Every mixed pair covers; every same-group pair fails some row when m≥3 by choosing the singleton of that group distinct from both. What excludes most assignments is actual geometry via the one-way radius condition.

## 3. Strict radius cycles eliminate all mixed row types

Suppose 0<r<m. All four type sets are nonempty; choose labels a_c∈A_c, a_o∈A_o, b_c∈B_c, b_o∈B_o. Read the row patterns:

* a_c covers a_o (own row includes all A); a_o does not cover a_c (cross row has only self from A), so r(a_c)>r(a_o).
* a_o covers b_c (cross row includes all A); b_c does not cover a_o (own row's exceptional B label lies in B_o), so r(a_o)>r(b_c).
* b_c covers b_o (own row includes all B); b_o does not cover b_c (cross row has only self from B), so r(b_c)>r(b_o).
* b_o covers a_c (cross row includes all B); a_c does not cover b_o (own row's exceptional A label lies in A_o), so r(b_o)>r(a_c).

The strict cycle is impossible. Therefore r=0 or r=m.

If r=0 every target is cross-type, so its row has all opposing labels and self only: precisely the reference K_{m,m} symmetric table.

If r=m every target is own-type; within each group all coverage is mutual. Across the groups each target has exactly one covering candidate, and the exceptional-label assignments in each direction are bijections. The directed cross graph therefore has indegree=outdegree=1 at every vertex. Its components are alternating directed cycles. Any cycle of length greater than two consists entirely of strict one-way edges (a reciprocal edge would constitute a separate two-cycle in a functional graph). Radius strictly decreases around such a cycle by section 1, impossible. Consequently all cross cycles are reciprocal two-cycles, giving exactly a perfect matching. Thus actual geometry reduces the huge directed row-pattern family to the 1+m! symmetric tables claimed.

This uses shared-site geometry, not the arbitrary bipartite candidate/target representation with separate roles.

## 4. Normalize symmetric tables without losing anything relevant

Now any actual table under these conditions is symmetric by section 3. For u,v distinct, put ŷ_u=u/r_u and ŷ_v=v/r_v. If both directions serve then
ŷ_u·ŷ_v > (1/2) max(r_u/r_v,r_v/r_u) ≥ 1/2.
If neither direction serves then
ŷ_u·ŷ_v ≤ (1/2) min(r_u/r_v,r_v/r_u) ≤ 1/2.
Hence normalization of any such realization gives an equal-unit realization of precisely the same table in the same dimension, preserving all graph optimizer sets.

For a genuine normalized angular slack at least γ, define the signed directional margin to be
ŷ_v·ŷ_u − r_u/(2r_v) ≥ γ for served u by v,
r_u/(2r_v) − ŷ_v·ŷ_u ≥ γ for nonserved u by v.
If every directed pair has its appropriate inequality, symmetry implies after normalization that every mutual edge has dot ≥1/2+γ and every mutual nonedge has dot ≤1/2−γ. Thus normalization cannot reduce this angular margin. Conversely equal radii are available amongst arbitrary radii, so the supremum of optimizer-preserving angular margins is the same in the free-radius and equal-radius models. This compares normalized angular inequality slack, not arbitrary dimensional Euclidean length differences.

The preceding packet proves that in equal radius dimension 2 a two-site navigating set forces a stock-free arc of at least π/3; cutting there gives interval rows and an integral unit-price LP, so W=2. Our W=2m/(m+1)<2 cannot occur in that model. Normalization transfers this exclusion to every directionally optimizer-preserving free-radius realization, so dimension≤2 is impossible. The actual matching construction in dimension 3 attains the optimizers. This proves the exact minimum 3 even without requiring equal radii.

Likewise for fixed d≥3, m>d, the original complete bipartite table is impossible by the previously proved d≥m full-table lower bound even under unequal radii. Hence only the perfect-matching clique table can occur and after normalization the previous sharp Θ_d(m^{−2/(d−2)}) angular-margin bound applies. The actual equal-radius lower constructions attain the order, so free radii cannot improve it.

## 5. Distinct radii and generic physical perturbations

The equal-radius construction has a strict angular margin γ≥1/Q where Q is polynomial in m for fixed d. If distinct radii are required, replace the i-th inverted unit vector z_i by r_i z_i with r_i=1+i/(100 n Q), n=2m, i=0,...,n−1. Then all radii are distinct and every ratio r_i/r_j differs from 1 by at most 1/(100Q). In the directional comparison threshold r_u/(2r_v), the resulting perturbation is ≤1/(200Q). Every edge/nonedge sign remains strict with true normalized directional margin ≥1/(2Q). The actual original positions are z_i/r_i (invert again), a rational realization in the same dimension with O_d(log m) bits.

More generally all unordered source-and-site distance ties, affine degeneracies, and ordinary cospherical degeneracies can be removed by sufficiently small independent rational perturbations of the actual sites in their fixed dimension. Here each strict physical comparison has a polynomially bounded margin and all norms stay in a bounded neighborhood away from zero, so a perturbation box of polynomially small size preserves the full table and a constant fraction of the margin. Each unwanted equality is a nonzero polynomial of bounded degree (distance-square differences, affine and lifted sphere determinants) in the free point coordinates, with the source fixed. The number is polynomial in n for fixed d. Choose a Cartesian product of rational coordinate grids within the small boxes, with common grid cardinality larger than the sum of degrees of those finitely many nonzero polynomials. By the elementary polynomial-grid zero bound, there is a grid choice avoiding them all. This uses O_d(log m) extra bits and proves existence of generic rational points, not an assertion that the specific radial-only replay already removes every distance tie. It follows that requiring distinct radii or general position does not change the asymptotic dimension/margin law and does not block the dimension-three price/optimizer construction.

## 6. Independent exact controls

A5-optimizer-preserving-directional-replay.js exhaustively constructs all possible algebraic row assignments with the distinct main-group-plus-singleton patterns for m=2,3,4,5, and checks row/column degrees, all optimal pairs for m≥3, and acyclicity of the actual one-way radius constraint graph. For these m the total algebraic assignment counts are 9,82,1313,32826; exactly 3,7,25,121 survive the radius acyclicity check, i.e. 1+m! as predicted. Every surviving table is symmetric; all intermediate own-type counts are rejected; all own-only nonmatching permutations are rejected. This is an exhaustive abstract pattern control distinguishing the geometric constraint, not an assumption that every arbitrary directed matrix is Euclidean.

The same replay builds 12 genuinely unequal-radius rational stocks (m=3,5,12,33 in d=3,4,5) using the exact preceding azimuth constructions and distinct radial scalings. It checks 14,886 true inverted directional inequalities AND 14,886 original squared-distance comparisons after actual inversion, 306 distinct-radius comparisons, and the normalized angular margin guarantee ≥1/(2Q). A5-optimizer-preserving-directional-data.json records all. The classification and normalization proofs above establish the universal conclusions; the independent exact controls do not replace them.
