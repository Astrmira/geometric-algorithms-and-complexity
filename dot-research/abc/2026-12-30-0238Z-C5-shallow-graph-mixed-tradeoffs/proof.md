# Shallow-conflict-free pair graphs, sharp mixed trace inequalities, and local bounds at depths 2–4

This theorem is about ordinary finite Euclidean ball traces in R³. It uses the established near-pair reliability identity and the previously proved shallow-three-way sampling transfer. The results about two fixed planes/sphere surfaces are unconditional; unrestricted leading estimates explicitly remain conditional on external (P).

## 1. Exact reduction to an ordinary graph on the shallow deletion inventory

Fix an owner pair p,q in an affine- and sphere-general-position physical stock, and let m=n−2 be its outsider count. On the perpendicular bisector plane, every outsider imposes one strict affine inequality (its actual power must exceed the tied owner sphere power). Any two comparison boundary lines are nonparallel by affine GP, no three concurrent by sphere GP. Any two halfplanes therefore intersect strictly, and a family is infeasible iff it contains an infeasible triple, by finite Helly. We use this only for literal physical sphere centers.

Let D be a deletion set of outsiders, feasible iff the remaining inequalities have a strict common center. Let M_r be the family of inclusion-minimal feasible sets of size≤r. A shallow three-way conflict means an infeasible triple C for which each x∈C has some feasible deletion D_x of size≤r with D_x∩C={x}. A feasible set may equivalently be replaced by one of its minimal subsets when checking this condition.

Suppose the owner pair has NO shallow three-way conflict at depth r. For every infeasible triple C, at least one x∈C never occurs as the sole intersection of C with any feasible deletion of size≤r. Choose one such x, and put the other two labels e=C\{x} into an ordinary simple graph G on all m outsider labels (discard duplicate edges). Every feasible deletion D of size≤r hits C, and must also hit e, since otherwise D∩C={x}. Thus it is a vertex cover of G. Conversely every cover of G hits every original infeasible triple, so by Helly is feasible. We have proved the exact equivalence, through depth r,

  D physically feasible iff D is a vertex cover of G, for |D|≤r.

The construction does not assert that edges of G by themselves are physically infeasible pairs; indeed GP makes every two comparison halfplanes feasible. Nor does it assert equivalence for larger deletion sizes. If no feasible set exists through r, all the near coefficients through r vanish, and the argument still holds vacuously.

Write p_s=1−z, with z the independent outsider-deletion probability. Let F_G(z) be the probability that the deleted labels cover G. The reliability identity previously established for near balls gives, for each j≤r,

  Φ⁺_j = [z^j] F_G(z)/(1−z)^2.

Agreement through r is sufficient because every deletion set of size>r has probability divisible by z^(r+1). All coefficients are nonnegative by actual physical near-domain Euler cancellation.

If there is a feasible set through r, choose any minimum vertex cover T of G, with t=|T|≤r, and let O be its independent complement. For U⊆T retained in the sample, U must be independent in the subgraph G[T]. All of T\U are deleted and all neighbors of U in O must also be deleted; no remaining labels of O matter to the cover event. Set N(U)=neighbors in O, e(U)=t−|U|+|N(U)|. This gives the exact graph probability identity

  F_G(z)=Σ_{U independent in G[T]} (1−z)^|U| z^e(U),     e(U)≥t.

The inequality follows because (T\U)∪N(U) is a cover. In particular every independent U obeys the Hall-type inequality |N(U)|≥|U|. When t=r, the coefficient Φ⁺_r is exactly the number of tight independent U with |N(U)|=|U|, i.e. minimum covers. Every such cover is a true minimal physical deletion, and one can choose a center with all retained comparisons strictly positive and all deleted comparisons strictly negative: if a deleted comparison were positive it would not be needed, and if it were zero a small displacement increasing its nonconstant affine form would keep all retained strict inequalities, again contradicting minimality. Consequently tight U assignments on T are literal strict sign patterns of the t actual affine comparison lines. In particular no three chosen coordinates of T can be shattered by these assignments (three planar affine lines have at most seven open sign cells).

## 2. Sharp low-depth bounds and mixed inequalities

For readability write Φ_j=Φ⁺_j for this fixed physical pair.

When t=0, F_G=1, hence Φ_j=j+1. When t=1, G is a star with d≥1 outside neighbors, up to isolated labels; F_G=z+(1−z)z^d, giving Φ_j=j+1_{d≤j} for j≥1.

When t=2, write T={a,b}, degrees d_a=|N(a)|,d_b=|N(b)|,d_ab=|N(a)∪N(b)|, and ε=1 if ab is NOT an edge. Then

 F_G/(1−z)^2 = z²/(1−z)^2 +(z^(1+d_a)+z^(1+d_b))/(1−z)+ε z^d_ab.

Both degrees are at least one and, if ε=1, d_ab≥2. Thus for j≥2,

 Φ_j=(j−1)+1_{d_a<j}+1_{d_b<j}+ε 1_{d_ab=j}.

In particular Φ_1=0, Φ_2≤4 and Φ_3≤5. Equality Φ_2=4 requires ε=1,d_a=d_b=1,d_ab=2, exactly two disjoint graph edges and isolated labels. Conversely that graph has exactly four minimal deletion pairs, one from each of its disjoint edges, and Φ_2=4. When Φ_3=5, both degrees≤2 and d_ab=3, at most one degree can equal one; then Φ_2≤2. If Φ_3≤4, only the bound Φ_2≤4 is needed.

For t=3 at r=3, each tight independent U corresponds to a minimum cover. If at least seven of the eight subsets were tight independent, then G[T] could not have an edge (an edge forbids both its own subset and the triple). Every U is now independent and obeys Hall. The tight subsets are closed under union and intersection: exterior-neighborhood cardinality is submodular, whereas |U| is modular; both union and intersection have nonnegative deficit, forcing equality when the original two sets are tight. A family of seven out of eight subsets including the empty set cannot be closed under both operations: a missing singleton is the intersection of the two containing pairs, a missing pair the union of its singletons, a missing triple the union of any pair and the remaining singleton. Hence all eight would be tight. But their strict physical sign patterns on the three T lines would shatter three coordinates, impossible. Thus Φ_3≤6.

The cases with t>j have Φ_j=0. We have proved, whenever there is no depth-2 shallow conflict,

  **Φ_2≤4 and Φ_2+(1/2)Φ_1≤4.**                         (A)

Indeed t=0/1 gives at most (Φ_1,Φ_2)=(2,3), while t=2 gives (0,≤4). Whenever there is no depth-3 shallow conflict,

  **Φ_3≤6 and Φ_3+(1/2)Φ_2+(1/4)Φ_1≤6.**                (B)

For t=0/1 the coordinatewise maximum (2,3,4) attains the bound 6. For t=2, the possibilities Φ_3=5, Φ_2≤2 and Φ_3≤4, Φ_2≤4 each give at most 6; for t=3 the lower coefficients vanish and the preceding tight-family bound applies. Any t>3 or no shallow feasible set gives zero. The inequalities do not require the sample graph to be bipartite.

## 3. Depth 4 and the all-depth saturated-matching subclass

For t=0,1,2 at r=4 the preceding formulas yield maxima at most 5,5,6. For t=3, use the exact expansion above divided by (1−z)^2. U=empty contributes 2 at degree four, the three possible U of length one contribute at most one each (since e≥3), the three of length two at most one each, and length three at most one (coefficient either 1,0, or −1). Thus Φ_4≤2+3+3+1=9. Disallowed or negative terms only decrease this bound.

For t=4 at r=4 we count the tight independent U. If G[T] has no edges, it obeys Hall on all subsets and has a bipartite matching from all T into O. We first prove a general fact covering this case.

For any t=r and a graph G with a matching saturating T into O, each minimum cover of G picks exactly one endpoint of each of the t independent matching edges, and includes no unmatched outside label. Represent each choice by whether its T endpoint is retained. Every other edge gives a two-literal clause forbidding its endpoints from both being retained, or a one-literal clause when an endpoint is unmatched outside. Hence the exact family of tight cover assignments is the satisfying set of a 2-CNF on these t Boolean variables. It is closed under coordinatewise majority: any falsified binary clause in the majority would have both literals false in at least two of three assignments, so a common one would falsify the clause. The same holds for unary clauses.

If three variables were pairwise shattered (each two-variable restriction realizes all four patterns), then any desired triple pattern is the majority of three solutions witnessing its three pair restrictions. This would shatter the triple, contrary to its true planar line signs. The graph of shattered coordinate pairs is therefore triangle-free. The number of assignments does not exceed the number of its shattered subsets: inductively split on one coordinate, count the union of the two slices and their intersection separately, and extend every shattered subset of the intersection by that coordinate. This is the standard elementary shattering bound with the proof just given. No triple is shattered, and a triangle-free graph on t vertices has at most floor(t²/4) edges (sum d(u)+d(v)≤t over edges and Cauchy on degrees). It follows that

  **Φ_r≤1+r+floor(r²/4)=floor((r+2)²/4)**

when there is no depth-r shallow conflict, minimum deletion size is r, and the graph can be chosen with a matching saturating one minimum cover into its complement. The elementary marriage theorem applies if G[T] is edgeless, since all subsets then obey Hall. This all-r statement is not asserted without its stated matching and minimum-depth hypotheses.

It remains to finish t=4 with internal edges. If G[T] has two disjoint edges there are at most nine independent subsets. If it has two adjacent edges, the corresponding graph of a two-edge path and an isolated label has exactly ten independent subsets; an additional edge removes at least one. If all ten were tight, its three independent labels opposite the degree-two vertex would have their eight subsets tight, impossible by physical line shattering. Hence in both cases there are at most nine tight sets. This covers every internal graph with at least two edges.

If there is just one internal edge ab and two other labels c,d, let k0,ka,kb be the numbers of tight sets among the four possible subsets of {c,d} with neither, only a, or only b retained. On each of the independent triples {a,c,d} and {b,c,d}, Hall holds on all subsets and the tight sets are union/intersection closed as above. Seven tight subsets would force eight, physically impossible. Thus k0+ka≤6 and k0+kb≤6, with each block at most four. To have total≥10 requires k0=2 and ka=kb=4 (k0≤1 gives ≤9; k0≥3 gives ≤12−k0≤9). But then the a-containing and b-containing blocks jointly realize every strict sign pattern on {a,c,d}, again impossible. We conclude

  **Φ_4≤9** whenever there is no depth-4 shallow conflict.

This is a genuine physical bound, not merely a graph-family assertion: the no-three-coordinate shattering condition is necessary because true center queries in the bisector plane have only two coordinates. The included finite abstract replay independently enumerates every internal graph on t=2,3,4 and every possible family of tight independent subsets containing the empty set, imposing the necessary union/intersection closure for pairs whose union is independent and no shattered triple. It finds maxima 4,6,9 for the case t=r. These finite controls are an overapproximation of actual physical assignments, not realization claims.

## 4. Sharp physical no-conflict lower construction for every r

For arbitrary r≥2 choose s=floor(r/2),t=r−s and B=t+2. In the actual center plane, use two independent axial families. For each j=1..s on x, take x>j+1/4 and x<j−1/4; on y take the analogous t pairs. Add r+1 guards on each of the four box sides ±x<B, ±y<B. Perturb every coefficient and threshold by at most δ=1/[1000(B+1)] so boundaries become generic. A center satisfying all but r constraints must satisfy at least one guard from each side. With M=max(|x|,|y|), the four inequalities imply M≤B+δ+2δM, hence M<B+1. In this box each opposing core pair is still incompatible, and more generally x>j+1/4 and x<k−1/4 remain incompatible for j≥k (and likewise for y): their total error is at most 2δ(2M+1)<1/2. Therefore at least r core labels must be deleted. Every size≤r feasible deletion uses exactly one from each opposing core pair, no guard, and retains the lower-bound x inequalities of the first a indices, the upper-bound inequalities of the remaining s−a indices, for some a=0..s; analogously b=0..t on y. Every such pattern is witnessed by x=a+1/2,y=b+1/2, with original margins ≥1/4 and the perturbation too small to change them. These are precisely the (s+1)(t+1)=floor((r+2)²/4) distinct minimal deletions, all of size r.

There is no shallow depth-r conflict: an infeasible triple must meet all these product deletions. Since guards are never in any deletion, either the triple's x labels hit every x deletion pattern or its y labels hit every y pattern (otherwise choose unhit patterns independently). In one axis, the deleted upper-bound label at index j is selected if a≥j, and the deleted lower-bound label at j if a<j. A set of these labels hits every a iff some upper and lower label together already hit all a (their two index threshold intervals cover all a=0..s). Thus the infeasible triple contains a pair hitting every feasible deletion. Its third label can never be its sole hit. This proves absence of the exact shallow conflict definition, not merely absence of sunflowers.

An equivalent graph through depth r consists of all the incompatible ordered opposite-direction core pairs on each axis, with isolated guards. It contains a matching of r disjoint original opposing pairs, hence satisfies the saturation condition for every minimum cover. The local bounds at r=2,3,4 and the stated general saturated-matching subclass are all sharp.

For actual rational 3D realization, with owners (0,0,±1), map each desired (rationally perturbed) inequality A x+B y<C to an outsider w=(λA/2,λB/2,1+hλ), where h<C/2 rational and λ=(C−2h)/(h²+(A²+B²)/4)>0. Then its true power comparison at tied center (x,y,0) is λ(C−Ax−By)>0. A sufficiently small additional rational perturbation in 3D obtains affine/sphere GP if needed, preserving the strict witnesses and the normalized comparison coefficient bound (all intended line inequalities have positive orientation/scaling). This is possible by density of GP in full physical coordinate space and continuity of coefficients. The supplied explicit rational constructions already satisfy full GP and need no additional perturbation.

## 5. Consequences for true ordinary trace counts

Write b_k(P) for actual ordinary exact-k ball traces. The previously established exact near identity (its subtracted correction is nonnegative at k≥2) gives b_k≤Σ_{pairs} Φ⁺_{k−2}. At every pair the previously proved general local bound is Φ⁺_j≤binom(j+2,2) for j≤m−3. We use fixed thresholds and sufficiently large n; finitely many small n can be absorbed into the linear remainder. Let M_j(P) now denote the NUMBER of pairs with a depth-j shallow conflict, as in the prior sampling theorem (not the family of blockers in Section 1).

For unrestricted GP stocks the results immediately give

 b4+(1/2)b3 ≤4 binom(n,2)+(7/2)M_2,
 b5+(1/2)b4+(1/4)b3 ≤6 binom(n,2)+(31/4)M_3,
 b6 ≤9 binom(n,2)+6M_4.

For the second exceptional bound the per-pair weighted maximum is 10+(1/2)6+(1/4)3=13.75, excess 7.75; for the first it is 6+1.5=7.5, excess 3.5. These inequalities are unconditional finite statements. Under external (P) (the edge-disjoint triangular packing hypothesis, still not independently kernel-rebuilt), the previously proved M_j=o(n²) for fixed j gives corresponding asymptotic leading bounds 2,3,4.5 times n² for the left sides. Arbitrary finite non-GP stocks can transfer their existing strict traces to an arbitrarily close GP stock, so those conditional leading bounds also upper-bound the original count. No unconditional assertion of (P) is made.

Now suppose the original points lie on any two fixed affine planes or sphere surfaces, with a partition into m_1,m_2 labels (n=m_1+m_2). Use the previously established selected all-subset-apex perturbation, which preserves ALL actual strict original traces (the collection is finite). In this chosen physical GP stock every sampled substock of h labels has at most 24h strong pairs, therefore M_j=O_j(n) by the prior sampling transfer. Moreover the union of true same-group pair graphs over all ≤j deletions has size≤10(j+1)n. Any pair with Φ⁺_j>0 has some feasible deletion set of size≤j by the reliability identity; if it is a same-group pair, the same actual sphere witness is valid on its subgroup, so it belongs to that sparse union. Thus same-group pair contributions to the weighted inequalities above are O_j(n), and cross-group exceptional contributions are O_j(n). The remaining at most m_1 m_2 cross pairs obey (A), (B), or Φ_4≤9. Returning to the original unperturbed counts yields the unconditional statements

  **b4+(1/2)b3 ≤ 4 m_1m_2+O(n) ≤ n²+O(n),**
  **b5+(1/2)b4+(1/4)b3 ≤ 6 m_1m_2+O(n) ≤ (3/2)n²+O(n),**
  **b6 ≤ 9 m_1m_2+O(n) ≤ (9/4)n²+O(n).**

Constants are fixed because all thresholds here are fixed; no growing-k bound or arbitrary-perturbation statement is made. These include individual upper bounds for b4,b5,b6 but we do not claim their single-coordinate leading constants are sharp.

The first TWO mixed upper coefficients are sharp for the class, already on the same two fixed parallel planes. In the earlier alternating weighted score product construction with W=2 on both groups, the limiting number of strict scalar lowest-rank sets per group label at ranks 1,2,3,4 is (1/2,3/2,1,1). The physical realization is the exact tensor of independent true projected distance rank tables, with the z-coordinate determining the two squared disk thresholds independently. Using one common coordinate scale chosen for maximum rank four, these witnesses simultaneously give

 b3≥(3/8)n²−O(n), b4≥(13/16)n²−O(n), b5≥n²−O(n).

Indeed the scalar profile convolutions are 3/2,13/4,4 and the two equally sized groups contribute n²/4 times each. Their weighted sums reach respectively 1 and 3/2 times n² up to linear terms. Hence both displayed mixed leading inequalities are attained in the class (and every fixed pair of distinct parallel planes by similarity). This is an exposed joint tradeoff, not a statement that each b_k is separately extremal. No analogous lower matching the b6 upper is proved.

## 6. Independent exact controls

Six pre-existing literal rational/integer GP stocks are independently re-read. Every ordinary ball trace of sizes 2..5 is reconstructed via actual four-contact sphere powers, and every deletion of up to three outsiders at every pair is separately checked by exact integer Fourier-Motzkin. Every infeasible triple is tested by its actual positive-cofactor Farkas sign. For each non-shallow pair at r=2 or 3, the graph is built by the explicit chosen transversal in Section 1, EVERY small deletion is compared to graph cover, and the probability coefficient is checked a second way via the conditional formula on a minimum cover. Individual and mixed bounds are verified, including the four-component equality pattern. Four new full-GP true physical axis stocks at r=2,3,4,5 verify the exact normalized perturbation bounds, every minimal-deletion sphere witness, the complete deletion catalog for r≤3, and every actual triple's infeasibility and shallow status (zero shallow conflicts). For r≥4 the analytic box/monotonicity proof, strict certified witnesses and validated coefficient bound are used rather than an unperformed full deletion enumeration.

The independent finite abstract tight-family checker covers t=r=2,3,4, with necessary closure and physical no-shattering only. Finally four new common-coordinate-scale double-parallel-plane score stocks, N=8,16,32,64 per group, literally check all chosen true k=3,4,5 sphere traces simultaneously on each same stock. The shared-stock finite counts for the largest n=128 are 6,016 triples, 12,804 four-traces, 15,560 five-traces (lower catalogs only); all distinct true sphere signs and rank gaps are exact.

These results do not settle H(16,3), unrestricted sharp exact-k leading coefficients, the external packing statement (P), or unrestricted all-r graph bounds without the matching and minimum-depth conditions. They give rigorous new high-order geometry and joint tradeoffs.

Exact aggregate:
{
  "A": {
    "n": 91,
    "catalogChecks": 112975,
    "pairChecks": 653,
    "deleteChecks": 291955,
    "conflictChecks": 225950,
    "transversalChecks": 10931,
    "coverChecks": 293660,
    "coefficientChecks": 2351,
    "mixed4": 583,
    "mixed4Tight": 425,
    "mixed5": 535,
    "mixed5Tight": 415,
    "M": [
      70,
      118
    ]
  },
  "B": {
    "n": 108,
    "m": 100,
    "perturbChecks": 300,
    "powerChecks": 918,
    "witnessCount": 31,
    "fullQueries": 1931,
    "fullFeasible": 10,
    "triples": 11360,
    "conflicts": 159,
    "shallow": 0,
    "pairTransversals": 159,
    "affine": 99996,
    "sphere": 570570
  },
  "C": {
    "n": 240,
    "physicalChecks": 4994240,
    "rankChecks": 41120,
    "rankWitnessChecks": 124800,
    "witnessed": 44888
  },
  "D": {
    "graphs": 74,
    "families": 56500,
    "closed": 8021,
    "physicalPossible": 7825
  }
}
