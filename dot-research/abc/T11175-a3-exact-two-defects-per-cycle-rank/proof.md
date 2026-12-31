# Exact topology law: at most two relative-neighborhood defects per cycle rank

## Theorem (dimension and triangle inequality free)
Let X be finite with symmetric positive dissimilarity d(x,y)>0 for distinct x,y, d(x,x)=0. Let G be a strict navigating graph: every ordered s≠t has an incident neighbor u with d(u,t)<d(s,t). Let Q_RNG consist of its edges su having a third vertex a with d(a,s),d(a,u)<d(s,u) (nonempty open lune). Allow all distance ties. More generally take ANY subset Q⊆Q_RNG, put H=G\Q, let c be number of components of H, q=|Q|, and β_H=|E(H)|−|X|+c its total graph cycle rank. Since G connected by strict descent, β_G=|E(G)|−|X|+1.

Then
q ≥ 2(c−1), and q ≤ 2(β_G−β_H) ≤ 2β_G.

In particular at most two RNG-defect edges per independent graph cycle in the sense of global count. The bound needs neither Euclidean geometry, triangle inequality, doubling dimension, generic distances, nor the earlier degree-two-chain decomposition. It is sharp for every β even on actual planar GP Euclidean stocks with all pair distances distinct (Section 3). It applies to any subset of defective edges, especially the closed-diametral-disk (strong Gabriel) defects in Euclidean geometry.

## 1. Exact disjoint pairs from closest-current-component merging
Start partition of X by connected components of H. Repeat until one cluster, choosing each time x,y in different current clusters that globally minimize d(x,y) over all such cross-cluster pairs; any tied minimizing pair allowed.

Such xy has empty open RNG lune in the FULL stock: if a third item w were strictly closer to both x,y than d(x,y), then w's current cluster either coincides with x's, coincides with y's, or differs from both. In each case at least one pair wx,wy crosses current clusters and is strictly shorter, contradiction. Hence xy∉Q_RNG and in particular xy∉Q. If xy were an actual G edge, it would be in H and its endpoints originally in the same H-component, hence same current cluster. Contradiction: xy is absent from G.

Use actual strict navigation on row x→y. Some actual neighbor u of x has d(u,y)<d(x,y); by minimum cross-cluster property u must be in y's current cluster (otherwise u,y is shorter cross pair). Necessarily u≠y because xy absent. Likewise some actual neighbor v of y lies in x's current cluster, v≠x, and d(v,x)<d(x,y). The two actual cross-cluster edges xu and yv are distinct: equality of the unordered segments would force u=y and v=x, excluded. Both belong to Q, since H's edges never run between current clusters (which are unions of H-components).

Merge these two clusters and mark the two edges just identified. They can never be counted again at a later step: their endpoints now stay in the same cluster, whereas every later marked edge crosses two current distinct clusters. Exactly c−1 merges, each yields two distinct previously uncounted Q edges, so q≥2(c−1).

The cycle count identity is
β_G = β_H + q − c + 1.
Using c−1≤q/2 gives β_G−β_H≥q/2, as asserted. This is the full proof. It works even for an arbitrarily chosen subset Q of defective RNG edges; no assumption H itself navigates. For c=1 there is no merging and the stronger identity gives q=β_G−β_H directly.

## 2. Euclidean strong Gabriel transfer and sharpened A3 length coefficient
A closed diametral-disk witness a for Euclidean edge su of length L obeys squared sum |sa|²+|ua|²≤L². Since a distinct from both endpoints, each distance strictly<L; hence every such edge is an open-lune RNG defect. Thus we may apply the theorem directly with Q=all strong Gabriel defective edges of G. Earlier block-locality theorem showed these G defects are exactly those within original graph bridge blocks whose own closed diameter disks have a third block vertex: an external witness's strict routes to both endpoints pass a common inward gate g, which strictly lowers both squared distances and itself lies within the block and differs from both endpoints. Bridges have no defect.

For each core block C, the induced G[C] is strict navigating on its own stock (strict simple paths between same-block vertices cannot leave across bridge and return). Therefore |Q_C|≤2β_C, sharper than any previous dimension-dependent chain count, and sum Q≤2β_G.

The separately verified Euclidean A3 linear length-tax construction in a3-cycle-rank-linear-tax and its localized addendum gives
C_opt−W_0 ≤ W(R_b)+Σ_C (1+144|Q_C|) B_C
for GP and unique-nearest stocks, with B_C original residual length in C and residual bridges R_b charged exactly. Substituting the new defect-count theorem gives
C_opt−W_0 ≤ W(R_b)+Σ_C (1+288β_C) B_C
              ≤ (1+288β_G)(length(G)−W_0).
For an unrestricted length optimum this is the improved coefficient in the established sharp linear order; unique nearest still needed for the local base-edge length bound in that construction. The current count theorem itself permits ties. Its tie robust two-parameter extension becomes B_C+96β_C(2B_C+max(B_C,L_C)) per block by same substitution (a3-tie-two-parameter-tax). The five-site β2 divergence remains compatible: q small but long compulsory internal edge scale huge relative residual. The upper cost coefficient288 is not claimed sharp.

An even more structural inference: all original strong Gabriel edges and bridges can be simultaneously retained in a plane strict completion, and at most four new actual edges per defective original edge suffice via common bridge ray visibility and fixed Delaunay wedges (previous sparse bridge completion). Now at most8β new edges are needed while preserving ALL other original edges, independent station count and even nearest ties. This count statement does not guarantee that each inserted edge is short for arbitrary β; the high-lift length construction handles costs using a somewhat larger constant record count.

## 3. Sharp q=2β on actual Euclidean GP stocks for every integer β≥1
Use the earlier exact six-point greedy Hamiltonian cycle:
P=(17,14),(14,14),(9,24),(9,23),(15,17),(8,25)
in cyclic vertex label order 0-1-4-5-2-3-0. All stationary strict rows verified; pair distances all distinct. Edges45 and03 have strictly interior diametral-disk witnesses: for45 squared length113, witness2 sum87 (witness3 sum77); for03 squared length145, witness1 sum115 (witness4 sum85). Thus at least two strong Gabriel defects, exactly two by β=1 theorem. Its diameter anchors are vertices0,5.

Apply an integer similarity that subtracts 0's position and takes dot and oriented determinant with vector v=5−0=(−9,11). The rotated/scaled stock (distance scale sqrt202) is
(0,0),(27,33),(182,−2),(171,7),(51,−5),(202,0)
in same labels. Two arcs from 0 to5 strictly increase x projection: 0-1-4-5 and 0-3-2-5. Thus any non-left/right gate vertex has a strict projection step in either needed direction.

For integer b≥1 put b copies of this cycle along horizontal shifts iT, i=0,...,b−1, with T sufficiently large (e.g. 10000 works for integer bank). Join right gate5 of each copy to left gate0 of next by one bridge. Every same-copy target row already navigated on cycle. For any target strictly to the right in another copy, from a source that is not its own right gate choose a cycle neighbor of larger x projection. In squared distance difference relative local coordinates,
|q−t|²−|p−t|²=|q|²−|p|²−2 t·(q−p),
the large positive t_x and strictly positive projection gap dominate all bounded local/y terms, uniformly for all target copies once T sufficiently large. Thus strict improvement. At right gate use next bridge: both endpoints have y=0, next gate x closer to target's x which is at least its shift. Left direction symmetric. This yields strict station navigation on all b copies, with exactly b cycles, b−1 bridges, 6b vertices and 7b−1 edges, β_G=b.

Every copy retains its two strict diametral witnesses, so q_Gab≥2b; universal upper q≤2b gives equality, no need further checking outside witnesses. All nearest-internal comparisons strict (old distinct pair distances and far separated copies), navigation and witness inequalities strict. For fixed finite b, arbitrarily small generic rational perturbation removes all collinear triples and all interpoint distance coincidences without changing graph, strict rows or at least2b strict witnesses. Then exact upper again forces q_Gab=q_RNG=2b. Thus sharpness on GP actual rational Euclidean stocks with unique nearest and all pair distances distinct. Graph is a feasible strict navigating graph, not claimed globally length-optimal for the glued stock.

## Independent controls
check.js independently implements closest-current-component merging in exact symmetric integer dissimilarities (some genuine finite metrics, some not), checks each absent closest pair's empty open lune, actual two distinct navigation edges entering opposite current clusters, no double spending, rank identity/cap. It repeats for arbitrary random subsets Q of actual defects, not just full set. 1500 actual G and 1500 subset controls, 31992 edges, 17743 defects, 154 primary merge steps /308 distinct charged cross edges, 253516 strict rows. Separately actual Euclidean integer-perturbed glued stocks b=1,2,3,5,10,20 (n up to120), verify all nearest/order uniqueness, 320176 noncollinear orientation triples, every strict row by squared BigInt comparisons, all defects and same merge certificate. Exact q_Gab=q_RNG=2β in each, total β41 and each defect count82. Full outputs control.json. No numerical conjecture substitutions for proofs.
