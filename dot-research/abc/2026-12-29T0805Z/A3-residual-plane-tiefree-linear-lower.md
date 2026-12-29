# A3 | Linear one-interior residual premium with a unique residual-plane optimum, no ties

This is stronger than using the monograph's existing linear total-weight counterexample. That construction's cheap residual links cross other residual links. Here, even when the unique unrestricted optimum has a **mutually noncrossing nonforced part**, one interior site can force a linear residual premium. Every site has a unique nearest other site; the construction can be generically perturbed onto all-distinct pair distances and no collinear triple.

**Theorem.** For every m≥2 there is a family of rational planar stocks with n=2m+4 and exactly one interior site, in which the unique unrestricted optimum is F plus a plane set of m+2 nonforced edges. The unique minimum-cost plane graph uses a different m+2 nonforced edges, and as ε→0+

    (C−W0)/(U−W0) → (m+2+√(793)/10)/(2+√(793)/10)
                    = 1 + m/(2+√(793)/10).

Thus no size-independent comparison holds even for **unique-nearest** inputs with just one interior point and an unrestricted optimum whose residual edges are already plane. This does not establish a superlinear lower bound; it leaves a gap to the O(n²) tie-free upper bound. It also does not contradict the separate six-point unbounded-ratio construction with nearest ties.

### 1. Two local/far chains and the forced barrier

For fixed m and sufficiently small positive rational ε, define

    r_i=1+i(i−1)/(m(m−1)),   i=1,...,m,
    A_i=3/5−(2/5)r_i,        φ(A)=10A−A².

The r_i range from 1 to 2 with strictly increasing consecutive spacing. Set the six kinds of points

    a=(0,0),                  d=(2ε,(3/2)ε²),
    b=(0,1),                  u=(4/5,3/10),
    c_i=(−r_i ε,(r_i/5+r_i²/10)ε²),
    t_i=(A_i ε,3+ε² φ(A_i)).

The local set is L={a,d,c_1,...,c_m}; the top set is T={t_1,...,t_m}. Write t_L=t_m (leftmost top) and t_R=t_1 (rightmost top). The hull order is

    c_m,...,c_1,a,d,u,t_R,...,t_L,

and b is strictly interior. For small ε this follows directly from the strict convex lower quadratic chain (r_i/5+r_i²/10), the increase of slope at a and then d, the far right station u, and the strict concave top chain φ. To spell out the connections: the slope of a d is (3/4)ε, the slope of d u tends to 3/8 with ε→0, and u t_R points up-left. Traveling the top chain right-to-left on its concave quadratic gives strictly positive cyclic turns. The left side t_L c_m points steeply down-left before the lower chain turns right. At y=1 its x coordinate is negative of order ε, while the right boundary is positively separated from x=0. Hence b lies strictly between both boundaries. These strict signs certify global convex hull except b (the exact controls additionally check *all* increasing hull triples).

### 2. Exact nearest forest and response orders

The unique nearest-neighbor edges give the following compulsory stock F:

- every consecutive edge of the local chain c_m,...,c_1,a,d;
- every consecutive edge of the top chain t_1,...,t_m;
- the two long edges ab, du.

For the c chain, neighboring x-gap squares dominate the y perturbations (order ε⁴), and the gaps strictly increase with r; every c_{i+1} is nearest to its preceding c_i. a's closest site is c_1 (x gap ε), and d's closest site is a (2ε versus at least 3ε to any c_i). For m=2, c_1's x gaps to a and c_2 are both ε, but its y difference to a is (3/10)ε² versus (1/2)ε² to c_2, so a wins strictly. That does not remove c_1c_2 because c_2's nearest is c_1. The top gaps are 2/5 times the strictly increasing r gaps at first order, yielding the top-chain nearest edges similarly.

At b, a has squared distance exactly 1. For each c_i the excess over 1 is

    ε²[(4/5) r_i²−(2/5)r_i]+O(ε⁴)>0,

and for d it is ε²+O(ε⁴)>0. The fixed b u squared distance is 113/100>1, and top sites approach distance 2. Thus a is b's unique nearest. u has closest local site d (positive x coefficient), strictly closer than b or the top cluster. No other long edge is nearest because all top and local vertices have short nearest partners. This proves the stated F (the original strict-demand singleton characterization). In particular every c_i d is nonforced.

The important target orders follow from expanding squared distances and retaining the first nonzero ε-coefficient. For t_i and a parameter r corresponding to c(r), their local distance difference is

    |c(r)t_i|²−|a t_i|²
      = ε²[(2/5)r²+(2A_i−6/5)r]+O_m(ε⁴)
      = ε²[(2/5)(r−r_i)²−(2/5)r_i²]+O_m(ε⁴).

For each fixed m the gap against every other c_j is strictly positive in its leading coefficient; a is farther than c_i. For d the corresponding leading coefficient is −5−4A_i≤−21/5, while that of c_i is at least −8/5. Hence the **only local responder** in row c_i→t_i is d.

Further strict orders used below:

- Along the local chain, steps toward any local target monotonically improve (x separation dominates). Toward b, the c distance excess above is strictly increasing with r∈[1,2], and d improves through a. Toward u the distances strictly decrease with increasing local x, so d is the local minimizer. Toward any top target, d strictly improves every other local site by the preceding comparison.
- Along the top chain, steps toward any top target monotonically improve (x separation dominates). For every local target with coordinates (εX,ε²Y), the order of squared distance to top station t(A) is increasing in A. The leading ε² coefficient's derivative is 60−10A−2X>0 for |A|≤1/5, |X|≤2. The same order holds toward b (derivative 40−6A>0 at order ε²). Toward u the order is *decreasing* in A, due to the leading linear ε term −(8/5)ε A. Thus t_L uniquely minimizes top distance to every local target and to b, while t_R uniquely minimizes top distance to u.
- For any top target, b's only improving stations are top stations; u's only improving stations are b and top stations. This follows by strict limiting distances. Every exit from a top endpoint to b or u improves toward every outside target (the latter distances are bounded by about 1.1 while the top distances to outside are ≥2). Neither such exit improves toward any top target (top-to-top distances vanish).

For clarity, any tie in a nonnearest comparison would be irrelevant to the construction if the listed decisive comparisons remain strict. Our replay checks the precise required conditions and all actual demands independently.

### 3. The two proposed networks

Besides F, purchase in the unrestricted graph

    R_U={c_i d:1≤i≤m} ∪ {b t_L, u t_R}.

The local chain serves all internal targets. Toward a top target any other local station moves to d (using the fan and a d), then du strictly improves toward the top target, u→t_R enters its top chain, and the chain reaches the target. b enters the top chain at t_L. Top requests to local or b follow the top chain toward t_L then enter b; from b proceed through a as needed. Top requests to u follow toward t_R and exit directly to u. Local→u follows the local chain to d, local→b toward a, b→u can move to a since |au|<|bu|, and u→b can move to d since |db|<|ub| for small ε. Remaining local/b/u requests use the same F exits. These are explicit strict decreasing paths and therefore serve every first-step demand. The independent symbolic replay also verifies all rows directly.

The m fan edges c_i d meet only at d and the two far edges b t_L,u t_R do not cross them or each other. So **R_U itself is plane**. But each c_i d properly crosses the compulsory ab: its y value at x=0 is a positive order-ε² number strictly below 1. Each c_i u, the other potential nearby long responder to top target, also crosses ab (its intersection height is positive of order ε).

The plane alternative is

    R_C={c_i b:1≤i≤m} ∪ {b t_L, u t_R}.

Replace the d fan with a b fan. All local chain edges remain available. Now c_i→top can enter b directly; a,d→top still follow their earlier routes via u; all other rows remain covered. The graph F∪R_C is genuinely plane: c_i b share b with ab and b t_L, the other retained edges are hull boundary edges (including d u and u t_R) or the shared fan. These properties are stable under small perturbutions since the hull is strict and no edge is incident to an unrelated station.

### 4. Exact optimality, not a supplied near-optimal solution

All short edge costs vanish as ε→0 for fixed m; all long intercluster costs have positive limits. Write S=|bu|=√113/10 and K=lim |u t_i|=√793/10. We have

    4+S > 2+K, unambiguously (5.063... > 4.815...).

The two proposed graphs use b-T and u-T long edges of total limiting cost 2+K; the m fan edges in the unrestricted one are short.

In **every feasible graph**, b must purchase at least one b-T edge (row b→top); u must purchase either bu or a u-T edge; t_L and t_R must each have an outside connection (rows t_L→a and t_R→u, since they uniquely minimize the top distances for these targets). These two last edges are distinct. Every top-outside edge has limiting length at least 2, with b-T=2, u-T=K, local-T=3. If bu is bought, the two mandatory top exits and bu cost at least 4+S in the residual long stock, strictly greater than 2+K. If bu is not bought, a b-T edge and a u-T edge are both necessary; any additional long edge incurs a fixed positive limiting cost. Thus for all sufficiently small ε an optimum uses exactly these two long residual edges and no others. In order to provide the exits of t_L and t_R they must attach at different endpoints, giving just two assignments. The proposed assignment is strictly cheaper than the swapped one: b t_L<b t_R and u t_R<u t_L. Swapping the latter assignment to the proposed one preserves *every* demand, irrespective of any short edges: at b/u a top endpoint improves exactly their top-target rows and none of their outside-target rows, while at t_L/t_R either outside exit improves every outside target and no top target. This removes any concern that a saving in short edges could offset the small strict difference in attachment prices.

With those two long edges fixed, every c_i→t_i must buy c_i d, its only local improving neighbor; no extra long edge is possible in the optimum. F already contains the short chain edges. The stated R_U therefore includes every necessary edge and is feasible, so strict positivity of all lengths makes it **the unique unrestricted optimum**.

For the plane optimum, each c_i→t_i may only use b or top stations: d and u are both blocked by the compulsory ab, and no other local station improves the row. Hence every c_i needs a different long residual edge incident to it. Select one such edge for each c_i. If j selected connections go to top rather than b, their total limiting cost is m+2j. A b-T connection and the u→top choice remain mandatory and are distinct from these m selected edges. If j≥1 and bu is chosen, the total limiting cost is at least m+2j+2+S≥m+4+S>m+2+K. If j≥1 and bu is not chosen, the cost is at least m+2j+2+K>m+2+K. Extra long edges only increase cost. Thus every plane optimum buys all c_i b. None of these edges is a top exit or supplies b/u→top, because b→top cannot improve via a local source. The same preceding two-exit argument applies to the remaining long edges, with the additive m cost already fixed. Therefore the plane optimum also uses exactly b t_L,u t_R (the swapped pair is strictly more costly, even independent of its geometry). The proposed plane graph is feasible with F and needs no extra short edge. Positivity proves uniqueness.

All lower-bound uses of limiting costs concern finitely many possible graph masks for each fixed m; their strict limiting gaps imply a common sufficiently small positive ε range. Within that range the only close attachment comparison is settled by the exact strict target-order inequality above. Hence

    U−W0 = sum_i |c_i d| + |b t_L| + |u t_R|,
    C−W0 = sum_i |c_i b| + |b t_L| + |u t_R|,

giving the claimed limiting ratio. Every constraint used for the lower bound and the two optima's feasibility has strict margins, including nearest choices and the two different-length attachment sums. For fixed sufficiently small ε an arbitrarily small generic rational perturbation can therefore eliminate all collinear triples and all pair-distance coincidences while preserving the strict hull status, F, both unique optima, the plane residual stock, and both strict crossing obstructions. Choose its size smaller than the finite margins (and take it tending to zero faster than ε if desired). This establishes the all-distinct formulation and leaves the limit unchanged. No claim is made that the unperturbed polynomial stock itself lacks all nonnearest ties or collinear triples.

### 5. Two exact independent replays

The symbolic replay scales all polynomial coordinates to integers (50[m(m−1)]²), reads the first nonzero ε coefficients in every distance comparison, and verifies exact nearest orders, F, strict hull/interior signs, every ordered demand of G, the c_i→t_i unique local responder, proper crossing with ab, residual planarity and the strict attachment-choice conditions. For m=2,3,4,5,8,12,16,32,64 (largest n=132), it checks 24,704 ordered rows and 425,059 increasing hull triples (counts also in data).

A separate finite checker substitutes rational ε=1/K, scales actual positions by K², computes squared distances and orientations from the resulting integer coordinates, and gets F by singleton demand disjunctions rather than assumed nearest orders. It performs complete search over possible row-covering edge choices with exact integer square-root lower/upper cost intervals (10⁻⁸ in its scaled units). Since all positive edges contribute to the cost, exploring uncovered-row choices suffices to include every inclusion-minimal feasible stock. The unrestricted search exhausts every candidate whose rigorous lower interval can beat the proposed solution's upper interval, finding exactly one qualifying optimum in each bank. The plane search independently enforces F and added-edge conflicts, and checks the exact lower bound contributed by each compulsory long responder row. For six banks (m,K)=(2,100),(2,1000),(3,1000),(4,1000),(5,1000),(8,10000), both proposed stocks agree with the actual search. Search pruning uses only integer enclosures and exact conflict signs. These finite controls are not used in lieu of the all-m asymptotic comparison.

**Interpretation.** The nearest forest alone cannot give a constant-factor residual repair with one interior station; the obstruction remains even when the inexpensive residual stock is already noncrossing and all distances are generic. The remaining sharp uniform-in-n issue is whether the known tie-free bound can be cut from quadratic to linear.