# B5 sharp joint old-count / false-twin-diversity / balanced-biclique paid-price law

Status: theorem, with exact finite physical replays of the new path certificate and independent real staircase lower stocks. Scope is ordinary fixed circular-boundary B5 no-self witnesses. The already proved Euler compression and active-type core/pumping theorem are used as named geometric inputs. The new novelty is the biclique/degree path cap and the resulting sharp three/four-parameter price law, not the previously known special-case exact staircase price or general quadratic price.

## 1. Definitions and statements

Delete isolated old vertices conceptually (they can be reinstated at no paid cost), but count them in n if present. Let m be the number of ACTIVE independent false-twin types, defined by their distinct nonempty open neighborhoods. Between two distinct types all cross demands are present or all absent; each type is independent. Let Q be this simple active type quotient. Write
  d = Delta(Q), the maximum number of different adjacent active types;
  b = beta(Q) = max{k : Q contains a K_(k,k) as a not-necessarily-induced biclique}.
Thus for a nonempty H, m>=2, d>=1, b>=1, b<=d, b<=floor(m/2). Define
  L = min{m-1, d, 2b}.

**Exact constructive upper bound.** For every feasible H on n old vertices with its specified circular order,
         t_min(H) <= min{ n L, 2n + (6m-3)L }                  (1)
if there is any old demand. For the empty graph t_min=0.

**Sharp joint asymptotic.** For integers n>=m0>=2, 1<=b0<=floor(m0/2), 1<=d0<=m0-1, let the maximum range over genuinely feasible fixed-order H on n old labels with at most m0 active types, quotient beta at most b0, quotient max degree at most d0. Then the maximum possible minimum true paid price is
       Theta( n + m0 min{b0,d0} )                            (2)
with absolute constants, uniformly in all four parameters. In particular ignoring the degree budget gives the new joint sharp order Theta(n+m0 b0), improving the earlier Theta(n+m0²) when the quotient has no large balanced biclique. Thus for fixed biclique bound it is linear even with arbitrarily many different type neighborhoods. The parameters are upper budgets, not a claim of all exact parameter tuples being attainable.

There is also a useful quotient-free corollary t_min(H)<=n min{Delta(H),2 beta(H),n-1} for nonempty H (and 0 for empty). The worst order based only on n and an upper budget beta(H)<=b0, 1<=b0<=floor(n/2), is Theta(n b0). Bounded maximum degree has its corresponding linear cap. All these are geometric paid-pair existence bounds, not claims about complexity classes or arbitrary infeasible graphs.

## 2. New strict path certificate in the existing exact Euler compression

Recall the earlier exact type-level Euler reduction (T8065 geometry with the type-equal contraction extension): productive trim, paired complementary SCC contraction, redundant comparison removal, exact old-incidence/degree-one absorptions, and contraction of any irredundant hidden-hidden arc whose projected source-type sets coincide or whose projected sink-type sets coincide. The type-coarsening contraction is safe because original true labels of the same independent false-twin type have identical neighborhoods; the proof and actual planar sign-block re-expansion are in the prior archive b5-type-euler-multiplicative-paid-cap. We do not assume all original comparison cycles disappear without these proved exact contractions.

In the resulting irreducible literal DAG, each hidden slot p is productive. Let A(p), B(p) be its actual old sources and old sinks. Along a path from an old source x through p to barred old y, the pair x-y is a true demand. Hence A(p) x B(p) consists of actual demand edges. No label can occur on both sides (self); no false-twin type can occur on both sides either (independent type, possibly two different labels). Let S(p),T(p) be the projections onto active types. They are nonempty disjoint sets, and every cross edge between them belongs to Q. This is a literal reach consequence, not a geometric assumption about complete banks.

Along any remaining hidden-hidden arc p->q, we have
  S(p) proper subset S(q), and T(q) proper subset T(p).
The inclusions follow by concatenating directed paths and are strict by the equal-type contractions. Thus an arbitrary directed path visiting k hidden slots satisfies three bounds:
- each S is nonempty and proper in the m active type universe, with a strict increase at each internal step, so k<=m-1;
- each S is a subset of the neighbors of any one member of its nonempty T, so every |S|<=d. Since |S| grows strictly from at least one, k<=d;
- if k>=2b+1, at the (b+1)-st hidden slot |S|>=b+1 (from the strict increase), while |T|>=k-b>=b+1 (from the later strict decreases to a nonempty final set). Their true complete cross relation would be a K_(b+1,b+1) in Q, a contradiction. Hence k<=2b.

Combining gives k<=L. The third argument is particularly useful: it uses BOTH complementary monotone labels of a path, not just an out-degree or label cardinality. The same proof with actual individual old labels rather than type projections proves the simpler Delta(H),2 beta(H),n-1 path bound. Indeed d<=Delta(H), b<=beta(H) and m<=n already imply the quotient-free cap from the stronger version.

This path lemma is valid for any such exact irreducible witness. Isolated old vertices never contribute productive type labels.

## 3. Physical paid upper estimate via the exact prior Euler argument

Use the unchanged physical rotation/Euler counting and actual sign-ring restoration of T8065, as recalled in the prior type multiplicative theorem. For one connected productive reduced carrier with l>=3 old labels, h hidden spatial sites, e comparison edges and e0 temporary direct old-old comparisons, let S_extra be the sum of (number of cyclic sign changes minus two) at its hidden vertices. The rigorous facial break counting gives
    X=2e-4h <= 4l-6-S_extra.
Here all hidden states have at least two inputs and outputs, the reduced graph is acyclic in literals, comparison redundancy has been eliminated, old labels stay pure boundary sources/sinks, and bridges retain their two facial appearances. These are all ensured by the previously proved exact geometric reductions.

Pair incoming and outgoing literal arcs greedily, forming a directed-path decomposition (no directed cycles). The number of paths is at most X, each hidden physical site contributes at least four matched passages across its two literal states, and the two paths for each direct old-old comparison use no hidden states. The new lemma therefore gives
    4h <= (X-2e0)L.
Restoring true physical paid poles for all arbitrary sign-block rotations and all direct old-old comparisons costs exactly
    t = h + S_extra/2 + e0.
For L>=2,
    t <= (4l-6)L/4 + (2-L)S_extra/4 + (2-L)e0/2
      <= l L.
Components with just two old labels reduce to the single paid demand relay; isolated labels cost zero. Summing the physical component contributions gives t<=nL. This counts actual paid pairs after restoring the geometry, not merely contracted abstract sites. It uses no new assumption about degrees of the original comparison graph.

For L=1 (nonempty graph), either m=2 or d=1, since b>=1. In fact Q then has maximum degree one, so the graph is a disjoint union of full complete bipartite active type pairs, all other vertices being isolated. The previous all-order two-color run-price theorem (T8720 and the later exact refinements) gives price at most half the old count for each such active two-type component. Feasibility of H implies the old label sets of different nontrivial components do not interlace: take a connected carrier made of the actual demanded paths of a component, which joins all its old labels; another component's demanded carrier cannot meet it at a hidden physical pair. At a common literal one can switch paths and obtain a forbidden cross-component demand, and at mates first reverse one path. Thus the carriers are physically disjoint; alternating boundary spans of two connected carriers would violate Jordan separation. Equivalently their convex hull subdisks for a strict convex realization of the boundary order are disjoint. Component optimum witnesses can therefore be inserted in these disjoint subdisks, with arbitrarily thin sectors for two-point components, and isolated labels reinstated for free. This proves t<=n/2<=nL for L=1 as well, without misusing the Euler coefficient sign at L=1.

Now invoke the stronger previously proved exact active false-twin core theorem (b5-false-twin-exact-linear-old-kernel): for any currently feasible H, there is an induced responsive core on n0<=6m-3 old representatives retaining every distinct active type and its order information, such that any true witness of that core can be expanded to H with at most 2n additional paid pairs by the proved high alternating bank pump and contiguous-run fan reconstruction. The core has the SAME active quotient Q: every active type is present, all type-to-type demands are retained, and distinct neighborhoods remain distinct because a distinguishing neighbor type has a retained representative. Thus d,b,L of the core equal those of H. Applying the just-proved n0 L bound on the core and then its true physical reconstruction yields
        t_min(H) <= (6m-3)L+2n.
Together with t<=nL this proves (1). It strictly improves the old quadratic-in-m core cap for sparse quotient degree or biclique number. In particular for upper budgets d0,b0,
        t_min(H) <= 2n+12m0 min(d0,b0),
since L<=min(d0,2b0)<=2 min(d0,b0). The sharp lower construction is next.

## 4. A true staircase stock and an independent quadratic price lower

We use a particularly transparent two-boundary-block graph. Let rows indexed i=0,...,r-1, columns j=0,...,2r-1, r>=2, with demand row i--column j iff i<=j<=r+i. On the disk boundary take the rows in *decreasing* index order followed by columns in increasing order. This order matters. The row endpoints are denoted a_i, column endpoints c_j.

### True geometric feasibility, without a presumed optimum

Use a generic strict convex arrangement in exactly this boundary order (e.g. points on a parabola) and draw the straight chord for each demanded pair. At every internal crossing split into a paid pair with the same relative forward states, all chords oriented from row to column. These are actual physical comparison wires, and a crossingless chord may use one private paid relay to avoid a direct old-old comparison. Since the forward states never mix with their mates, all old reaches are row-to-column (or the reverse), with no self and no within-part conflict.

There is also no extra row-to-column conflict. Fix row i. Its left-extreme demand chord a_i--c_i divides the disk into two sides. A different forward demand chord crossing it can only end at a column strictly greater than i. Indeed a row k>i is earlier in the reversed row block, and its chord would cross a_i--c_i only if its column j<i, impossible since j>=k>i. A row k<i is later and can cross only with j>i. Consequently all intersecting forward chords cross the left barrier from the forbidden-column side into the allowed side, not out of it. Every chord from a_i initially lies in the allowed side or is the barrier itself. A directed path following forward strands and switching at their actual crossings cannot escape across this barrier; on the barrier itself any switch onto another crossing forward strand leads into the allowed side. This is ordinary Jordan separation for a simple chord, with no crossing at an old endpoint used as transit.

Apply the symmetric argument to the right-extreme chord a_i--c_(r+i): if k<i then j<=r+k<r+i makes a right-side crossing impossible; if k>i any crossing ends at j<r+i. All forward crossings of this second barrier enter its allowed left side. A path from a_i therefore cannot end at j<i or j>r+i. Every desired edge has its own forward chord, so exact learned H is the staircase, not just a subset. Generic distinct crossing positions can be obtained by rational perturbation of the parabola parameters; there is no reliance on approximate coordinates.

### Independent lower: at least one different paid pair for every i>k

For each i>k, choose in an arbitrary true physical no-self witness a simple implication path from a_i to barred c_i, and from a_k to barred c_(r+k), for the two corresponding extreme demands. Their four distinct old endpoints alternate around the required circle: the row a_i precedes a_k in the reversed block, and i<r+k in the increasing column block. Their physical carrier paths must meet by Jordan separation.

To justify the conversion from literal paths: a directed implication step u->mate(v) traverses the corresponding comparison wire to physical v and, if v is a hidden literal, its matching edge to mate(v). This describes a geometric carrier, NOT a directed matching-edge transit. Each literal path can be chosen simple. It cannot visit both opposite states of a hidden pair: that would be a subpath from a productive literal to its mate and, with the prefix from its old source and mate reversal, give an old self. Its geometric carrier is therefore simple after immediate splicing of consecutive segments (each hidden pair encountered at most once). Two carrier paths with alternating endpoints cannot be disjoint in a disk, and cannot meet at a true old vertex because no old endpoint is permitted as transit and all four endpoints are distinct. Hence they share some actual paid pair.

Charge one such pair to the ordered indices (i,k). All the row-source paths using a charged pair must use the same literal there: if two arrived at opposite states, reverse the second path by the mate operation and concatenate its appropriate outgoing segment with the first incoming segment to create a forbidden row-row conflict (or old self if their row is the same). Accordingly the shared literal is reachable from all their row sources and reaches all their barred target columns, giving every cross route.

No single physical paid pair can serve two different index charges (i,k),(i',k'). If i'>i, the shared pair would give row i' -> column i using the two left-extreme path segments, violating the required inequality i'<=j for a demand at row i' (specifically j=i<i'). If k'>k, the shared pair gives row k -> column r+k' from the two right-extreme path segments, which exceeds its allowed upper endpoint r+k. Thus both i and k must agree for a shared charge. It follows that every true witness of the staircase requires at least r(r-1)/2 different paid pairs. This is an independent simple lower sufficient for the parameter sharpness; the earlier exact price r(r-1)/2+2 is not needed here.

### Exact quotient parameters of the staircase

There are 3r old labels. All r row neighborhoods are distinct. Column neighborhoods are distinct except for columns r-1 and r, both adjacent to all rows. They form a single repeated type; all other columns are distinct. Therefore m=3r-1 active types and quotient maximum degree d=r: each row has r+1 actual column neighbors but those central two have merged, and each column type has at most r neighboring row types.

A balanced biclique of size k>=1 uses k actual rows and k actual columns (or interchanged; the graph is bipartite). The common column interval of any k distinct rows has length at most r-k+2, with equality for consecutive rows. Thus its actual beta is floor((r+2)/2). In the quotient every such common interval contains the central two columns r-1,r, now one type, so its common column TYPE count is at most r-k+1, again sharp for consecutive rows. Hence quotient b=floor((r+1)/2). These formulas are independent of the price theorem and are exactly checked in the finite native controls.

## 5. Uniform sharp joint lower for all budgets

Prices of disjoint active graph components add when they are placed on disjoint consecutive circular boundary arcs: a paid pair used by a directed demanded path of two different components would, by the equal/mate switch argument in section 4, imply a forbidden cross-component demand. Restrict each component's paths to its used comparisons/pairs, retaining all its demands; no false reach can be introduced by restriction. Thus every witness costs at least the sum of the separate component minima. Conversely embed separate physical witnesses in disjoint disk subregions, so those sums are attained as upper bounds for the disjoint placement.

Write q0=min(b0,d0). When q0=1 or m0<=7, the alternating complete bipartite stock on the n old vertices already gives price Omega(n), two active types, quotient b=d=1. For even n use K_(s,s), s=n/2; for odd n use the balanced-as-possible alternating order, or add one isolated old vertex. The prior exact alternating two-color bank theorem gives price s for s>=3 and at least one for the small nonempty cases, so this is uniform Omega(n). In these small parameter regimes n+m0 q0=O(n) since m0<=n and q0 is bounded.

For m0>=8 and q0>=2, reserve two active types for one large alternating component. Set M=m0-2 and
   r=min{d0, 2b0-1, floor(M/3)} >=2,
   q=floor(M/(3r)) >=1.
Place q disjoint staircase stocks of parameter r in consecutive boundary arcs. They use 3qr old vertices, at most q(3r-1)<=M active types, quotient degree r<=d0, quotient biclique number floor((r+1)/2)<=b0. Their total paid minimum is at least q*r(r-1)/2. Their active false-twin types never coalesce across disjoint components because every nonzero neighborhood lies in its own disjoint old component.

Use the remaining n-3qr vertices for a balanced alternating K_(s,s) stock with s=floor((n-3qr)/2) and, when necessary, one isolated old vertex (not an active type). Since 3qr<=M<=m0-2, there are at least two such remaining old vertices. This uses at most two additional active types, quotient d=b=1, has true price Omega(s), and respects the budgets on all parameters. The total graph is physically feasible by placing the genuine staircase and alternating stocks in disjoint boundary subregions.

The size estimate is uniform: M>=3m0/4 for m0>=8; r>=q0/4 since d0>=q0, 2b0-1>=q0, and floor((m0-2)/3)>=m0/8>=q0/4. Since q>=M/(6r) and r(r-1)/2>=r²/4 for r>=2, the staircase contribution is at least M r/24=Omega(m0 q0). The alternating contribution is Omega(n-m0), using n-3qr>=n-m0+2. Because m0 q0>=m0, their sum is Omega(n+m0 q0). Together with the upper bound section 3 this proves the sharp joint law (2) for every admissible budget tuple.

If only the actual balanced biclique number of H is bounded by b0 (without a type limit), use r=min(2b0-1,floor(n/3)) and as many disjoint staircase stocks as fit, replacing any leftover old vertices by disjoint single-demand matched edges and an isolated vertex. Then actual staircase beta=floor((r+2)/2)<=b0, residual beta=1, each block costs Omega(r²), and the sum is Omega(n b0); for b0=1 or very small n the ordinary disjoint noncrossing matching suffices. Combined with the upper n min(Delta(H),2 beta(H),n-1), this proves the quotient-free sharp order in the beta parameter. The quotient-aware n+m min(d,b) is stronger when many same-type labels occur.

## 6. Native exact controls and scope

The native replay independently modifies the prior exact type-contraction/rotation reduction, recomputes actual and typed banks at every iteration, and checks the stronger strict-inclusion and all type cross products in the final true carrier. It computes the actual maximum min(|S|,|T|) of its hidden typed biclique labels, the quotient maximum degree and active type count, and independently measures the longest hidden-slot path by DAG DFS. Thus the new path cap is checked directly, not assumed from the Euler estimate. For quotient size at most 13, all tiny graph subsets are examined to compute the exact balanced quotient biclique number; this is only a finite exact control of the claimed graph parameter. The actual paid sign-ring restoration and complete old reach including all self/nonedges are still separately checked exactly.

- 1148 prior genuine input networks (488 rational convex-chord stocks, 480 physical signed trees, 180 physical fan carriers); 21075 intermediate exact old-reach/rotation checks, 2388910 darts, 7374 final actual paid pairs and 132508 expanded rotation darts. All 42052 unordered old demanded reaches and all forbidden pairs preserved. The new strict biclique/path certificates hold on every final carrier; 707 have a stronger path cap than the active-type-only bound, 467 have a graph degree improvement, 480 a still sharper observed biclique cap. In 883 small quotient stocks beta is independently exact, with 192 where its graph-level twice-beta bound improves the previous degree/type cap. Actual longest hidden path and tighter Euler paid bound are checked separately. Pruned and ring states remain physically reconstructed as in the established proof.
- Staircase labels r=2..16 independently tested for exact types, actual beta, quotient beta and d by enumeration of row sets with their common column neighborhoods. Nine actual rational convex-parabola straight chord stocks r=2..10 checked with complete literal BFS, exact paid split rotation, prescribed outer face and distinct charged crossings; the physical construction deliberately uses all demanded strands, not an alleged optimal paid count. This supports the independent geometric feasibility and charge proof.
- Uniform budget-lower construction counts replayed for 284050 (n,m,b) triples with n<=150, and 225700 (n,m,b,d) tuples with n<=48. All budget constraints checked, not used as a surrogate for the analytic uniform argument; smallest observed construction lower/target ratio is 2/45.
- The compatibility and price-additivity arguments are for true physical paid pairs in arbitrary witnesses. The theorem's scope is the fixed boundary B5 graph family; no extrapolation to unrelated problems or complexity classes is made.

Relevant prior internal theorem references, for reproducibility in the existing archive: T8065 fixed-circle Euler compression, b5-type-euler-multiplicative-paid-cap (type-safe equality contraction), b5-false-twin-exact-linear-old-kernel (at most 6m-3 active representatives and at most 2n paid pump reconstruction), T8720 exact alternating two-color bank/run price. The new lower staircase proof above is self-contained and does not depend on the earlier exact +2 formula.

This joint law identifies the **balanced complete biclique scale of the false-twin quotient** as an intrinsic geometric price driver, different from vertex count, degree alone or number of neighborhood types alone. Its matching lower family shows that the dependence on n and on m times the smaller degree/biclique budget cannot generally be removed at the level of asymptotic order.
