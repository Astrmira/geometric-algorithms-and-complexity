# Pair-balanced graphic triangle banks: exact count energy, intrinsic twin partition, and macro target cubes

Pure finite-dimensional/combinatorial theorem on a measured graphic cut chart. Generalizes C3's complete tripartite Latin example and Graph's exact Latin energy/target classification. Credit the classical sign-pair identity, weighted graph cut and finite rank-sum dynamic programming; the exact count-invariance criterion and macro target decomposition are the point. No general graphic chart acquisition or favorable quotient size claim.

## 1. Verified triangle chart and exact pair energy

Let an actual finite loopless graph (parallel material-edge IDs allowed) have vertex set V. Assume every considered actual row is a triangle of three distinct vertices, with actual existing material edges between them, and that the verified full binary selected-bit chart is

x_{uv}=1+p_u+p_v (over GF(2))

on every material edge (parallel edges repeat this cut readout). For the full-chart assertions we require exact rank/mapping verification establishing that all true odd words are these and conversely; for merely evaluating a given chart the same energy identity requires only its actual rowwise triangle form. Every considered row is odd, and its count-three defect is exactly monochromaticity of its vertex potentials. Write s_u=(−1)^{p_u}, with either sign convention acceptable.

Let M be the number of considered actual rows, counting repeated row IDs separately. Define c_{uv}=c_{vu} for distinct vertices as the number of these actual rows containing the unordered pair {u,v}. Thus sum_{u<v} c_{uv}=3M. For any potential coloring,

Q3(p)=(M+sum_{u<v} c_{uv}s_u s_v)/4.

Each triangle contributes (1+s_us_v+s_vs_w+s_ws_u)/4 exactly, regardless of actual material multiplicity elsewhere. This is the classical sign expansion summed on actual pairs; no graph edge not associated with a considered row contributes to c.

## 2. Exact count-invariance criterion and mechanical coarsest partition

Partition V into nonempty parts V_1,...,V_k of sizes n_i. Suppose pair multiplicity c_{uv} is a constant c_{ij} for every u∈V_i,v∈V_j with i≠j, and a constant c_{ii} for every unordered pair of distinct vertices within V_i. For n_i=1 set c_{ii}=0 by convention: it encodes no actual pair, and must not be assigned an arbitrary free weight when measuring matrix rank/range below. Call this pair balance. Let S_i=sum_{u∈V_i}s_u∈{-n_i,−n_i+2,...,n_i}. The energy is exactly

Q3 = [M+sum_{i<j} c_{ij}S_i S_j+(1/2)sum_i c_{ii}(S_i²−n_i)]/4.

The diagonal correction uses sum_{u<v in V_i} s_u s_v=(S_i²−n_i)/2 and includes no self pairs. If C is the symmetric k-by-k matrix of these c_{ij}, equivalently

Q3 = [2M+S^T C S−sum_i c_{ii} n_i]/8.                 (1)

Conversely suppose Q3 depends only on the part color counts, over the full potential cube (taking the cut complement quotient does not affect it). Then it is invariant under independent permutations of the vertices within each part. The real functions s_us_v for unordered distinct pairs are unique degree-two Walsh characters, hence their coefficients in §1's identity must be invariant under those permutations. The pair orbits are exactly each cross-part product and each within-part unordered pair set. Thus c_{uv} is constant on those orbits: pair balance is necessary and sufficient for exact count-only energy. No pair balance is inferred simply from regularity or triangle type counts.

Once the actual graphic triangle representation is verified, the coarsest such partition is mechanically available. Define u∼v when u=v, or c_{uw}=c_{vw} for all w outside {u,v}. This is an equivalence relation. For three distinct u∼v∼w, equality for a fourth vertex follows transitively; comparisons at the third vertex in each relation give c_{uv}=c_{uw}=c_{vw}, providing the exceptional excluded-coordinate equality needed for u∼w. Symmetry and reflexivity are immediate. Each equivalence class has uniform internal weights (for size two trivial, for larger via triple comparisons), and cross-class weights are uniform by repeated external-coordinate comparison. Every pair-balanced partition has its parts inside these classes because its within-part vertices satisfy the very relation. Thus the classes are the unique coarsest count-invariant partition. Straight comparison costs O(|V|³) exact arithmetic, given actual c. This is just weighted twin acquisition in the verified representation; no small class count is guaranteed.

The variant u∼_0v iff u=v or (u∼v and c_{uv}=0) is also an equivalence relation by the same triple-equality argument. It yields the unique coarsest pair-balanced partition with zero internal pair weights. Thus if this no-internal condition is desired, it too is checkable/acquirable without assuming a hidden favorable partition. No assertion of low k for either partition.

## 3. Exact aggregate rank dynamic programming

All permitted sign sums S_i are independently realizable by choosing that many plus/minus vertices in each part. Let r=rank_Q C be the exact rational rank of the symmetric integer count matrix. Choose r independent actual rows R of C. Their row span is that of C. Let y=R S (an integer r-vector) be the aggregate state.

If R S=R S', then C(S−S')=0. By symmetry, (S')^T C(S')=S^T C S (expand S'−S; all terms vanish). Consequently (1) depends only on y. A dynamic program across the k parts tracks all attainable y, starting from zero and adding column R_{*,i} times any admissible S_i. Keep one witness or predecessor per reachable state, and at termination evaluate (1) from the associated witness S. This finds the exact minimum Q3 on the chart and an actual coloring attaining it. Rank zero is the one-state case.

Each coordinate of y is bounded in absolute value by the corresponding sum_j c_{ij} n_j. For i≠j, c_{ij} n_i n_j is the total pair incidence mass between the two parts, at least c_{ij} n_j because n_i>=1. For a part of size >=2, its internal mass is c_{ii} binom(n_i,2), so c_{ii}n_i is at most twice this mass. Singleton c_{ii} is zero. Hence any such sum is at most 2·3M=6M. The state count is at most (12M+1)^r, with k and |V| and other exact arithmetic polynomial overhead. This proves a measured M^{O(r)} poly(input) backend, even when k itself is large. The input describes actual pair incidences, so the numeric range is bounded by actual size, not arbitrary binary-large weights. For arbitrary weighted rows a similar proof would require explicitly measured bounded integer range (or would be pseudo-polynomial); no such generic weighted claim here.

One may count all coloring witnesses attaining the optimal energy by storing exact counts instead of only predecessor reachability, multiplying each transition for S_i by binom(n_i,(n_i+S_i)/2). All assignments with equal final y have the same objective, so add counts across optimal states. If the graphic chart is connected, its potential-to-material cut map has exactly the global complement twofold kernel, and Q3 is complement invariant. Hence divide the count by two to obtain the count of distinct actual optimal odd material words. For a verified graph with c connected components the factor is 2^c (independent component complements); use only when the full chart and actual graph map are verified. No general rank bound is inferred.

## 4. No-internal special class: endpoints and exact nonlinear macro cube description

Assume every part has c_{ii}=0. Then every actual triangle uses three distinct parts, and (1) is multilinear in the S_i. A minimum is attained at endpoint values S_i=±n_i: holding all other sums fixed, minimize the affine dependence on this S_i by an endpoint, proceeding one at a time. Equivalently the energy of any potential coloring equals the expectation of the actual energy of a random *constant-part* coloring, where part i independently has bit one with its current one-density p_i. To see this, every cross-part sign product has expected value (1−2p_i)(1−2p_j), and the global pair balance gives exactly the observed quadratic count expression. No balance per triple of parts is required. Thus weighted quotient MaxCut on k parts gives exact minimum over all within-part colorings (enumerate 2^k endpoint assignments as a simple measured backend).

There is a stronger full target classification. For each actual coloring define status σ_i=0 if part i entirely zero, 1 if entirely one, or * if mixed. Under the preceding independent constant-part distribution every binary completion of σ has strictly positive probability, and no other outcomes occur. Since Q3 is always nonnegative, the coloring has Q3 zero if and only if all these completions have Q3 zero. The latter condition is equivalent to

every actual triangle's three distinct part types include a part marked 0 and a part marked 1.

Necessity: if some row type lacks a fixed one or lacks a fixed zero, then set all its free part statuses to the one common color available among its fixed statuses (or choose either if all free). Extend arbitrarily elsewhere. This gives a constant-part coloring with that monochromatic actual row and positive Q3. Sufficiency: fixed opposite colors in every row prevent monochromaticity regardless of all free vertex choices. Thus all true targets are exactly the union of coordinate cubes indexed by valid ternary patterns, each allowing all individual potentials in free parts. This asserts actual rowwise validity, not a zero average that might hide a violating assignment.

The unique **status** count avoids overlapping-cube double counts: for each valid ternary pattern count one choice for each fixed part and 2^{n_i}−2 choices for each mixed part; sum the resulting products across valid patterns. A singleton mixed status naturally contributes zero. Divide by two for connected verified full graphic chart, as above. The state enumeration is at most 3^k, with actual row types checked and exact integer arithmetic. This specializes to the six overlapping affine cubes on the Latin three-part chart.

If every actual material edge appears in at least one considered triangle (as in native full row inventory), then in any valid ternary pattern no material can join two free vertices. Within a part this follows from no internal pair mass; between free parts a row containing their edge has at most one remaining vertex and cannot contain both fixed colors. Thus for any rational additive objective sum_e w_e x_e on all actual materials, after fixed-part potentials are set each edge term is either constant or depends on just one free vertex. Each free vertex can independently choose its cheaper bit. Minimize over all valid patterns, allowing constant choices inside free cubes (overlap has no effect on minimization), to get the exact best true target and actual witness. The same also finds a nearest true target to any binary material word using Hamming objective weights 1−2y_e and a constant. If the considered row bank excludes some material edges, this weighted claim is restricted to covered edges or to a separately checked absence of free-free edges among the requested objective edges. It does not silently extend to uncovered interactions.

This is an exact 3^k poly(input) target optimization on the measured no-internal pair-balanced chart. It offers a nonlinear cube alternative to relying on low derivative rank; neither k nor the rank parameter is claimed generically small.

## 5. Scope and limits

The pair-balance criterion is an exact if-and-only-if for energy determined solely by ordinary part counts, so an unbalanced representation cannot justify that aggregation. The coarsest partitions and matrix ranks are computed only after the actual full graphic chart is verified; no chart recognition from arbitrary parity data is asserted. A singleton partition is always pair-balanced but can be as large as the full vertex set. Generic dimensions, fixedgap transfer, and arbitrary physical inputs outside the chart are not addressed. No general solver or complexity inclusion claim is made.
