# Simultaneous sharp atom-facet density and the exact Gale/order factorization

## Main theorem (actual rational convex polytopes)

Fix d≥m≥2, h≥1, a d-label core T, and h disjoint m-label outside atoms X_i (1≤i≤h), disjoint from T. Each G_i is a nonempty family of m-element subsets of T. The following conditions are equivalent.

1. There is a full-dimensional actual convex d-polytope on precisely these d+hm labels with T a strict simplex facet, and for each i and S∈G_i, the d labels (T\S)∪X_i forming an actual strict exposed simplex facet. Additional supported sets are allowed.
2. For each atom i there exists a matrix Z_i with d rows in R^(m−1) such that for every S∈G_i the m rows indexed by S form a positive spanning circuit: rank m−1 and a strictly positive kernel vector c_{i,S} for the transposed submatrix. There are also d total orders <_a on atom indices, one for each core coordinate a, such that for every i≠j and S∈G_i, at least one a∈S satisfies i<_a j.

Moreover whenever condition 2 holds, there is an actual rational realization. In particular arbitrary selected support families for disjoint outside pairs (m=2) have this equivalence with the matrix condition replaced by each G_i being an ordinary bipartite graph on the core labels.

This theorem concerns existence of the selected strict support facets. It does not assert that every unspecified facet is absent, nor that the resulting polytope is inscribed or Delaunay.

### Necessity

Use affine coordinates (u,w) with u∈R^d, Σ_a u_a=1, T consisting of its d unit barycentric vectors with w=0, and all outside points having w>0. Let v_{i,j}=u(x_{i,j})/w(x_{i,j}) be their normalized barycentric rows for j=0,...,m−1. A strict support for (T\S)∪X_i is
 f(u,w)=Σ_{a∈S} c_a u_a−ωw,
 where every c_a>0 and ω=Σ c_a v_{i,0,a}. Its vanishing on the atom gives Z_i^T c=0 on S for Z_{i,a,l}=v_{i,l,a}−v_{i,0,a} (l=1,...,m−1). Rank m−1 follows by quotienting the homogeneous marked contact vectors by the d−m retained unit vectors and subtracting the first atom row from the others: the remaining m normalized homogeneous vectors (v_{i,j}|_S,1) must be independent. This is exactly the positive circuit condition.

Strict positivity at the representative of any other atom j gives Σ_{a∈S} c_a (v_{j,0,a}−v_{i,0,a})>0, so some coordinate a∈S has v_{i,0,a}<v_{j,0,a}. Order the representative values increasingly in each coordinate, arbitrarily resolving equality. All required strict comparisons survive.

### Sufficiency, including rank and actual support inequalities

The positive circuit condition is open in the space of d-by-(m−1) matrices: the one-dimensional null vector of each transposed full-rank m-row restriction is given by signed maximal minors and all its entries have the same nonzero sign after a choice of orientation. Rational approximation therefore preserves all the finitely many specified circuits. Take rational Z_i and rational c_{i,S}>0, normalizing each c arbitrarily. Let r_a(i) be the zero-based rank of i in the given total order for coordinate a. Fix integer
 C > 4 max_{i,S} (Σ_{a∈S} c_{i,S,a}) / min_{a∈S} c_{i,S,a}.
 Let v_{i,a}=C^{r_a(i)} and choose a positive rational δ with |δ Z_{i,a,l}|<1/4 for every entry. The atom's m raw normalized homogeneous rows (v'_i,1) are defined by
 v'_{i,0,a}=v_{i,a},
 v'_{i,l,a}=v_{i,a}(1+δ Z_{i,a,l}), 1≤l≤m−1 .
 Divide each raw row by its positive sum of the first d coordinates to form actual affine points (u,w) with Σu=1 and w>0.

For own selected S, the exposing form is
 f_{i,S}(u,w)=Σ_{a∈S}(c_{i,S,a}/v_{i,a})u_a−(Σ_{a∈S}c_{i,S,a})w.
 On all own atom rows it vanishes by the circuit relation; on retained core labels it vanishes, and on omitted core it is strictly positive. At any other atom j, one coordinate a∈S has r_a(j)>r_a(i). Its contribution to f/w before subtracting Σ c is at least (3/4)C c_a, which exceeds Σ c by the chosen C. All other contributions are positive. Every other atom label is thus strictly outside this support, not just its representative. The contact rank is d since the row restriction diag(v_i|_S) Z_i|_S has rank m−1, via the same quotient argument used for necessity.

Consequently every stated support is an actual exposed simplex facet. T is itself a strict simplex facet (the supporting form is w), and the hull is full-dimensional because it also contains outside points. Each atom has some nonempty specified support family; its every vertex is part of a strict simplex facet, hence is an extreme point. Labels across different atoms cannot coincide because of the strict signs for a specified own facet against all other atoms. Distinct labels within an atom follow from its rank in any specified facet. All coordinates are rational.

For m=2 the rows of Z_i are scalars. A pair S is a positive spanning circuit exactly when its two scalars are nonzero with opposite signs, so every specified graph is bipartite. Conversely a bipartition of each graph gives Z entries ±1 for all labels, including arbitrary signs for isolated vertices.

## Sharp total facet-density for arbitrarily many disjoint atoms

Write r=d−m. The per-atom universal sharp bound F(d,m) is the number of facets of the cyclic d-vertex r-polytope for r≥2, and equals 2 for r=1, 1 for r=0. By the reverse-Gale theorem in the companion note, this is
 F(d,m)=binom(ℓ+m,m)+binom(ℓ+m−1,m) for r=2ℓ≥2;
 F(d,m)=2 binom(ℓ+m,m) for r=2ℓ+1≥1.
 The new conclusion is that the sum over all h disjoint atoms is bounded by hF(d,m), and this bound is simultaneously attained for every h, without sacrificing the sharp bound at any atom. In particular there is no loss of density with the number of arms when the requested omitted families may repeat.

The upper bound is the sum of the previous per-atom bounds; each selected facet is counted once because its m noncore labels identify its atom. For the construction choose one Gale bank Z with F(d,m) positive spanning m-circuits, e.g. the rational kernel bank of the d-point cyclic r-polytope: with t_a=a,
 Z_{a,j}=t_a^j / Π_{b≠a}(t_a−t_b), j=0,...,m−2.
 This also works for r=1 and r=0 (the latter has the only block consisting of all core labels, its kernel has rank d−1 and positive circuit relation). Let G_i be the complete family of these F(d,m) circuits for every arm. Pick a linear functional g on R^(m−1) nonzero on every row of Z (all rows in this explicit bank are nonzero). Every positive spanning circuit has at least one row of each sign: otherwise g applied to its strictly positive zero relation cannot vanish. Put the atom order 1<...<h at positive coordinates and the reverse at negative coordinates. Every i,S has a winning coordinate against every other j. Thus the exact factorization produces a simultaneous rational sharp bank. Since the individual upper bounds exclude any extras, in this bank the selected omitted sets are exactly the support sets for every atom. This gives a genuine global total count, distinct from the union of distinct block types (which may be much larger than one atom's F(d,m)).

## Pair atoms: matchable-edge union law, and the full-edge-union contrast

Suppose d=2k≥4, h≥2 disjoint outside pairs each having at least one perfect matching in the graph G_i of its actual supported omitted pairs. A supported pair is called matchable at arm i if it belongs to a perfect matching of G_i. Let H be the graph consisting of the union of matchable edges across all arms. Then

* Δ(H)≤k and |E(H)|≤k².
* At most k! distinct perfect matchings are available across all arms; both bounds are sharp.
* Equality in the perfect-matching bound forces H=K_{k,k}.
* In contrast, the union of ALL supported pairs, even with a perfect matching at every arm, can be the complete graph K_{2k}. Thus the matchability qualification cannot be removed even in a true rational convex realization.

### Sharp degree bound

Use the normalized representative values v_i from necessity. For two distinct arms i,j, a perfect matching at i requires at least k coordinates where v_i<v_j, one from each of its disjoint pairs. Similarly a perfect matching at j requires at least k of the opposite strict comparison. There are precisely 2k coordinates; thus all comparisons are strict, with exactly k signs of each kind. Every matchable edge at i has opposite comparison signs between i and j at its endpoints.

Fix core label a. For each b adjacent to a in H choose one representative arm i(b) supporting ab matchably. If the chosen arms include at least two distinct arms, select α with minimum value v_{α,a}, and β with maximum value v_{β,a}, among all these arms. Every i(b) is between α and β in coordinate a. In coordinate b, comparisons for edge ab reverse those for a whenever comparing i(b) against either α or β. If i(b) is neither extreme this gives v_{α,b}>v_{i(b),b}>v_{β,b}; if i(b) equals an extreme the comparison with the other extreme still gives v_{α,b}>v_{β,b}. Thus every neighbor b must have the opposite sign to a in the α/β comparison. There are exactly k such coordinates. If the chosen arms all coincide with a single arm i, compare it against any other arm j (h≥2), and again every neighbor b must reverse the sign of a. This proves the degree bound.

By summing degrees, |E(H)|≤k². Every available perfect matching is a perfect matching of H. The sharp general graph perfect-matching bound of Noga Alon and Shmuel Friedland, The maximum number of perfect matchings in graphs with a given degree sequence, Electronic Journal of Combinatorics 15 (2008), N13, https://arxiv.org/abs/0803.2578, states that their number is at most Π_v (deg(v)!)^(1/(2deg(v))) with equality precisely for disjoint unions of balanced complete bipartite graphs (assuming positive degrees). Since (s!)^(1/s) increases strictly with positive integer s, the bound here is at most (k!)^(2k/(2k))=k!. Equality implies every degree equals k and H is a disjoint union of balanced complete bipartite graphs; with 2k vertices this is K_{k,k}. Sharpness of both bounds follows from the cyclic Gale simultaneous construction with m=2, whose alternating scalar signs yield K_{k,k} at every arm.

### Full support union K_{2k} is nevertheless possible

Partition the core into W={w_1,...,w_k} and L={l_1,...,l_k}, and let M={w_a l_a:1≤a≤k}. Use 2k+1 arms: W-leaders I_a, center O, L-leaders J_a. Specify:
 G_O = all W/L edges.
 G_{I_a} = M together with the internal star {w_aw_b : b≠a}.
 G_{J_a} = M together with the internal star {l_al_b : b≠a}.
 Each graph is bipartite (at a leader it is a matching together with a star on one matching side) and contains a perfect matching. Give coordinate w_a a total order with all I-leaders first in any order having I_a first, then O, then all J-leaders in any order having J_a last. Give coordinate l_a the exact reversed order.

Each matching edge w_a l_a has opposite orders, so is favorable to every arm against every peer in one coordinate. Each W-star edge at I_a has the total-order minimum I_a in w_a, and likewise each L-star edge at J_a has the minimum J_a in l_a. Every cross edge at O has a favorable L coordinate against any I-leader, and a favorable W coordinate against any J-leader. The exact convex factorization therefore realizes the whole specified bank.

Every core pair belongs to some specified family: all cross edges at O and all internal pairs at their corresponding leaders. Even if the realized bank has additional supported omitted pairs, the full union is K_{2k}. And its matchable union is exactly K_{k,k}: the center provides every cross edge matchably, and the proven degree bound cannot allow any additional matched internal edge. This is a structural separation between the density of selected facets and the density of globally partitionable facet stars.

## Exact native controls

The standalone check.js constructs literal integer homogeneous rows, first and last coordinate conventions as above. It verifies every specified positive circuit kernel and full-rank restriction; checks every order requirement; reconstructs the facet-support normal of each of the h*binom(d,m) candidate simplices via signed maximal minors; checks all its marked zeroes, and all actual outsider determinant signs. For the pair banks it enumerates all actual perfect matchings and separately counts full support union and matchable union.

Quantitative summary:
* Pair full-union d4,m2,h5: 14 true vertices, 16 specified and 16 actual supported omitted pairs, full union 6, matchable union 4, 2 perfect matchings; 300 outsider signs.
* d6,m2,h7: 20 vertices, 39 specified and 45 actual, full union 15, matchable union 9, 6 perfect matchings; 1,470 outsider signs.
* d8,m2,h9: 26 vertices, 72 specified and 96 actual, full union 28, matchable union 16, 24 perfect matchings; 4,536 outsider signs.
* Simultaneous cyclic d6,m3,h3: 15 vertices, 24/24 specified/actual, 8 distinct omitted types; 540 outsider signs.
* d9,m3,h4: 21 vertices, 120/120, 30 distinct omitted types; 4,032 outsider signs.
* d8,m4,h3: 20 vertices, 60/60, 20 distinct omitted types; 2,520 outsider signs.

Run node check.js > replay.json and compare the complete JSON object with control.json. All exact homogeneous rows, selected/actual supports, and orders are recorded. No numeric LP or empirical feasibility assumption is needed.

## Scope

These are global sharp counts within the fixed simplex core/disjoint whole-atom facet model. This does not establish the maximum number of DISTINCT arbitrary equal-block partitions for m≥3; that is a different compatibility problem where each arm is required to expose its own partition. Nor does it give an inscribed realization or a general polynomial independence improvement for four-dimensional polytopes.
