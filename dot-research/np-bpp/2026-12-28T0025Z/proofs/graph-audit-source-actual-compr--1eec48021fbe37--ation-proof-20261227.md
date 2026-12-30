# Signed cut reserve with bounded homology and fixed negative dual frustration

A rigorous conditional extension of the planar signed-cut separator. The actual union graph must have a verified cellular embedding (orientable genus g is sufficient), and the number t of odd dual vertices in the negative-edge subgraph is a separate parameter. No arbitrary-sign bounded-genus claim is made. The homology-cover and nonnegative labeled-walk ideas are classical. Primary context: Chambers, Erickson, Fox and Nayyeri, *Minimum Cuts in Surface Graphs*, SIAM Journal on Computing 52 (2023), Theorems 5.8 and 6.1, https://jeffe.cs.illinois.edu/pubs/pdf/surfcut-full.pdf . They give efficient positive-weight even-subgraph homology algorithms and relate them to the signed case with an even negative dual subgraph. Here we give a self-contained elementary bounded-frustration algorithm, applied to actual residue-period reserve separation.

## 1. Exact dual cut space and signature

Let the connected actual union graph have a verified cellular embedding on a closed connected orientable surface of genus g. Let D be the geometric dual retaining actual edge IDs, with edge space F2^m. Define Z=ker of its GF2 vertex-edge incidence (dual even subgraphs), and B the span of actual dual face boundary vectors. Loops contribute zero to mod-2 incidence; boundaries count edge occurrences mod2. Each dual face corresponds to an actual primal vertex. Its boundary vector is exactly the primal star cut incidence, with a primal loop counted twice and canceled. Consequently B equals the primal cut space and has dimension |V_primal|−1. The dual is connected, so dim Z=m−|V_dual|+1. Cellular Euler characteristic gives dim(Z/B)=2g=:β. These facts can also be checked directly by exact rank on the actual matrices. No topology is assumed from the graph alone.

Construct a linear signature σ:F2^m→F2^β with σ|Z surjective and kernel on Z exactly B. Choose a basis of B, extend to Z and assign the added β basis vectors the coordinate units, then extend arbitrarily to full edge space (e.g. zero on additional basis directions). Let σ_e be its value on an actual unit edge. For any edge subset S its signature is XOR of σ_e. On even subgraphs, σ=0 iff the corresponding actual primal subset is a cut. For paths, the arbitrary extension is fixed once; endpoint boundary and additive signature comparisons remain exact. An actual cut is reconstructed by primal BFS label-difference equations, verified as in the planar case.

For disconnected primal union graphs apply the construction to actual connected components with their own verified cellular embeddings and parameters (or use independent exact cut-space signatures without assuming one embedding splits). The following algorithm concerns a connected component.

## 2. Signed minimization reduced to a labeled nonnegative T-join

For any proposed rational reserve s, assign core edges +s_e and exception edges −a_j, with fixed nonnegative demand weights a_j. Let F be the set of strictly negative dual edges, T its odd-degree dual vertex set, t=|T|, and h=σ(F). The set T has even size. The negative set is fixed across reserve LP candidate points, because core weights never negative and exception weights fixed (zero ones omitted); thus t and h are measured structural parameters known before separation.

A signed cut Y is exactly an even dual subset with σ(Y)=0. Write J=F XOR Y. Then J has odd vertex set T and σ(J)=h, and its absolute-weight objective satisfies

    signed_weight(Y)=signed_weight(F)+Σ_{e∈J}|w_e|.

Conversely every such labeled T-join gives a real actual primal cut. Thus the signed optimum is exactly the minimum nonnegative-weight edge subset with boundary T and signature h, plus the known negative total. Ordinary T-join without signature would be insufficient in positive genus.

## 3. Labeled nonnegative walk and even-subgraph oracle

Use the finite cover graph with vertices (v,a), v∈V(D), a∈F2^β, and each actual undirected edge uv of signature σ_e lifted between (u,a) and (v,a+σ_e) with nonnegative weight |w_e|. Loops and parallel edges are allowed. A shortest path from (u,0) to (v,b) projects to a walk with endpoints u,v and signature b. Taking the mod-2 edge set of this walk preserves its boundary and signature and cannot increase weight. Conversely an ordinary edge trail in D with these endpoints and signature lifts to such a cover walk of its exact weight.

For each signature b compute c(b), the cheapest base closed walk with label b, by minimizing over v the shortest cover distance from (v,0) to (v,b). Include empty cost0 at b=0; inaccessible cases are infinite. This needs one nonnegative shortest-path computation per base vertex in an explicitly 2^β-expanded graph, polynomial times 2^{O(β)}. The projected mod-2 witness is always an even subgraph of label b and weight at most c(b).

On the label group F2^β make a graph allowing transition a→a+b of cost c(b) for every finite b. Compute shortest distance from zero to every label. This is an ordinary nonnegative weighted graph of at most 2^β states and 4^β transitions. Backtracking and XORing the chosen projected closed walks gives an even subgraph of the desired signature with weight at most its label-distance. Conversely every even subgraph decomposes into edge-disjoint closed trails. Each trail cost is at least c(its label), and the XOR sum of labels is the whole signature. Hence its weight is at least the corresponding label-distance. The produced witness is exactly optimum. This elementary argument works even if several walks overlap, because XOR cancels edges with nonnegative weights. It handles zero-weight edges without choosing a minimal independent cycle decomposition.

Denote optimum even-subgraph cost at label b by E(b). The method is exact for any supplied edge signatures, not merely homology ones. In the surface case those signatures have the crucial bounded dimension β.

## 4. Add t frustrated vertices

Precompute, for every u,v∈T and b∈F2^β, the shortest cover distance P(u,v,b) from (u,0) to (v,b), retaining actual projected walks. Enumerate all pairings of T (one empty pairing for t=0). For a pairing {(u_i,v_i):1≤i≤t/2}, enumerate b_i∈F2^β for each pair. The candidate cost is

    Σ_i P(u_i,v_i,b_i) + E(h XOR b_1 XOR … XOR b_{t/2}).

Ignore infinite cases. For every finite candidate, XOR its projected path-edge sets and optimum even-subgraph witness. The result has odd vertex set T (each member is one endpoint), signature h, and weight at most candidate cost. Conversely an optimum edge subset J with boundary T decomposes into edge-disjoint trails pairing all vertices of T and additional closed trails. The boundary trails give a pairing and their actual signatures appear among the enumeration. Their costs bound the corresponding shortest labeled path costs from above, and the remaining even trails give an even subgraph whose cost bounds E at the remaining signature from above. Hence the minimum candidate is no greater than the optimum J cost. The produced feasible witness is no more expensive than this minimum candidate, so equality holds. This argument does not assume shortest labeled walks are disjoint. Their XOR is the exact feasible reconstruction.

The number of pairings is at most t^{t/2} for t≥2, and each uses 2^{β t/2} signature choices. All arithmetic is on nonnegative rational edge weights with polynomial bit length; projected walks have polynomial length in cover size. Thus one signed cut minimization takes

    2^{O(β(t+1)+t log(t+1))} poly(input bit length)

time. For t=0 this is simply the even-subgraph signature oracle, exponential only in genus. For β=0 and arbitrary t one should use the earlier polynomial ordinary T-join matching algorithm rather than enumerate pairings. For general β,t this theorem is useful when the displayed exponent parameter is measured small, e.g. O(log² input) for a quasipolynomial bound. It does not establish polynomial time for fixed genus with arbitrarily many frustrated vertices.

## 5. Exact reserve LP separation

For the actual reserve LP candidate, first test explicit equations, bounds and nonnegativity. Then run Sections 2–4 on its signed union graph, decode the minimizing actual primal cut and check its exact weight. A negative value supplies a real violated reserve inequality; zero proves all cut inequalities (empty cut is always available). The standard exact rational separation-to-feasibility framework applied to this bounded rational LP yields whole-cube reserve acquisition with a polynomial factor increase in the above oracle complexity. No new cut patterns are invented and all weights depend on actual reserve variables. The structural negative dual set and signatures remain fixed across these calls.

If reserve feasible and permitted residues exist, the previous adaptive graph-flow correction and integral period LP backfill provide an exact old-bank query witness. Reserve infeasibility only rejects this sufficient certificate, not the original query. The full actual normalized system must still be a graph incidence chart and have genuine complete-coin supports. No generic small genus, t, raw-source embedding or universal NP inclusion is asserted.
