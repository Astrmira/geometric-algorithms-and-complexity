# Tropical parabolic-envelope reduction for the higher-dimensional ANN packing conjecture

## Finite local incidence transfer (proved)
Let x_i∈R^m be finitely many distinct slope/site vectors, with arbitrary real heights y_i. Define the parabolic translates
    P_i(t)=y_i−||x_i−t||²/2,   F(t)=max_i P_i(t).
Given any finite list of test query parameters t, or a finite list of subset-failure witnesses at additive tolerance 1/4, this weighted Euclidean envelope incidence can be realized by genuine small-slack external ANN in dimension m+1. For rational input and rational witnesses the embedded stock and witnessed original queries may be taken rational.

Choose ε>0, E=ε², λ=1+E/2, and construct actual inverted neighbors
    w_i=(ε x_i, 1+E(y_i−||x_i||²/2)).
At the actual unnormalized query ray v=(ε t,1), score difference is exactly
    v·w_i−v·w_j=E(P_i(t)−P_j(t)).
Pick a maximizing index i of F(t), fixed η>0 and
    h_t=v·w_i−E(1/4+η),   q_t=v/(2h_t)
in original query coordinates. Then h_t>0 for small ε. Neighbor w_j strictly improves at q_t (in original Euclidean metric after inversion of its site) iff v·w_j>h_t, equivalently
    F(t)−P_j(t)<1/4+η .
And q_t is genuinely bad for target underlying w_i: the exact cleared condition is
    δ||v||²||w_i||² < 4h_t E(1/4+η),
with δ=1−λ⁻². Dividing by E, the left side→1, right→1+4η. Thus badness holds for sufficiently small ε uniformly over any fixed finite list. Given a strict finite lower-bound witness F(t)−F_S(t)>1/4, choose η smaller than its margin; all selected members remain sinks, while some real original target is bad. For a finite family of failing subsets, choose positive η below the minimum of finitely many selected strict margins. This is exact transfer of a lower certificate to real Euclidean site/query coordinates, not an assertion based only on a Taylor approximation.

The corresponding normalized score expansion for fixed bounded t,x_i,y_i is u·w_i=1+E P_i(t)+O(E²), u=v/||v||. Also ||w_i||=1+E y_i+O(E²). Consequently the upper bad-ray threshold is 1+E(F(t)−1/4)+O(E²), agreeing with the exact incidence above.

## Periodic local cover-density problem
Let X be a full-rank Λ-periodic set in R^m with finitely many motif sites in a fundamental cell, and bounded periodic heights y_x. Its envelope F(t)=max_{x∈X}(y_x−||x−t||²/2) is Λ-periodic, finite, continuous, and uniformly bounded above and below. Fix a large buffer G independent of L such that every site farther than G from t has P_x(t) < inf F−1 (possible by bounded heights). For cube Q_L=[−L/2,L/2]^m set X_L={x∈X:dist(x,Q_L)≤G}; all envelope maximizers and all relevant near-acceptable sites for t∈Q_L lie in this finite set. Let a_L be the minimum number of sites from X_L such that
    F(t)−max_{x selected}P_x(t) ≤ 1/4    for every t∈Q_L.
The selector need not be periodic; thus arbitrary symmetry breaking and large supercells are allowed. Boundaries contribute only fixed-width buffers as L→∞.

Let Δ_m denote optimal Euclidean packing density of equal balls in R^m, and v_m unit ball volume. Put
    q_m = Δ_m/[v_m (1/(2sqrt2))^m] = 2^(3m/2) Δ_m/v_m ,
the maximal asymptotic center density at strict pair separation >1/sqrt2. Equal-height periodic strict packings approach q_m and require every site in Q_L to be selected, because at t=x every other site has loss >1/4. Such periodic packings approach Δ_m by repeating near-optimal large finite cubes with an arbitrarily small relative buffer/dilation. Therefore the worst possible asymptotic a_L/L^m is at least q_m.

There is a uniform simple local upper density bound. Greedily choose an actual maximizer x_i at any uncovered t_i. Whenever i is a later choice than j, the old query t_j had P_j(t_j)≥P_i(t_j), while at the new query P_i(t_i)−P_j(t_i)>1/4. Adding cancels heights and squared site norms:
    (x_i−x_j)·(t_i−t_j)>1/4.
For Minty arithmetic midpoints m_i=(x_i+t_i)/2, the identity
    ||m_i−m_j||²−(x_i−x_j)·(t_i−t_j)=|| (x_i−x_j)−(t_i−t_j)||²/4
forces strict midpoint separation >1/2. All chosen x_i lie within fixed G of their query t_i∈Q_L, so midpoints are in a fixed-buffer enlargement of Q_L. Euclidean packing asymptotics consequently give
    limsup_{L→∞} a_L/L^m ≤ 2^(m/2) q_m .
The greedy process terminates because it adds an unselected site from a finite list each time. The upper uses actual maximizers, not all near-acceptable sites. The factor 2^(m/2) is not asserted sharp.

## Global implication / counterexample transfer (proved)
If for some periodic weighted motif
    limsup_{L→∞} a_L/L^m > q_m ,
then this yields a counterexample to the original high-dimensional asymptotic collective packing conjecture P in dimension d=m+1: along λ↓1 actual finite stocks have optimal degree/strict spherical packing bounded strictly above 1. Thus global P would imply the exact upper density q_m for every such periodic envelope. The following transfer proves this rigorously.

Choose a fixed large L with a_L/L^m ≥ q_m+ξ for positive ξ, eventually taking L arbitrarily large. For every subset S⊂X_L of size<a_L there is some t_S∈Q_L with strict loss F−F_S>1/4. There are finitely many subsets, so choose finite witnesses and a uniform η>0 less than each of their positive margins (and η≤1/4). Use the finite transfer above in each embedded patch. All local maximizers for these witnesses belong to X_L, by its fixed buffer.

The motif heights are bounded by y_max and F has fixed lower bound F_min. Embedded inverted site norms satisfy ||w_i||≤1+E(y_max+1) for sufficiently small ε (for this fixed L); normalized original-query support thresholds h_t/||v||≥1+E(F_min−1) by the expansion. Select a second buffer H independent of L so large that
    y_max+1 − H²/3 < F_min−2.
For small ε, any external site whose radial direction is at angular distance at least H ε from a local test ray has score at most
    (1+E(y_max+1)) cos(Hε) ≤ 1+E(y_max+1−H²/3)
(the cosine approximation bound holds for small ε, and negative cos only makes things easier). Such external sites cannot improve the local witnessed query. We can enlarge G,H by fixed constants without changing asymptotic density, and angular directions of w_i and v differ from their standard tangent embedding by O(ε³) uniformly for fixed local lists.

Now partition the unit sphere S^m into finitely many near-isometric smooth coordinate patches up to arbitrarily small discarded area. Within each choose a regular grid of disjoint small coordinate cubes of side εQ, where Q=(1+σ)(L+2G+2H+2) for arbitrarily small fixed chart-distortion allowance σ>0. In each grid cube center, use the tangent orthonormal frame close to the coordinate frame, rotate one copy of the above local site/query patch to that center, and occupy only its central L core and G site buffer. Uniform chart derivative bounds and the first-order tangent coordinate map show that for all sufficiently small ε (L fixed), all chosen sites lie inside their reserved cube, and every local query ray is at angular separation ≥H ε from every site of a different cube. For explicit geometry, the sites' local sup-coordinate radius is L/2+G, the queries' radius L/2; choose grid spacing at least L+2G+2H with the stated distortion slack. Across adjacent cubes at least one chart coordinate separates query and foreign site by H ε plus slack. Charts can use compact subpatches with separated boundaries, eliminating interactions across different charts at sufficiently small ε. The number J_ε of installed patches satisfies
    liminf ε^m J_ε ≥ (1−o_σ(1)) area(S^m)/Q^m
by ordinary cube grid volume counting and Jacobians close to 1. This is a fixed-L-then-small-ε construction; no uncontrolled interchange of local Taylor expansion with growing L is used.

Every globally admissible selected set must contain at least a_L sites from each copy: otherwise that copy's finite chosen witness gives a true bad query and no local chosen site improves (strict margin), while no foreign site improves by the angular buffer estimate. Therefore total minimum degree is at least J_ε a_L. On the other hand α_λ∼ε/sqrt2, and the standard spherical packing asymptotic (local near-isometric charts and periodic Euclidean packings) gives Pack_{S^m}(α_λ)∼q_m area(S^m) ε^(−m). The lower ratio is consequently at least (1−o_σ(1)) a_L/(q_m Q^m). Choose L sufficiently large from the hypothesized violating subsequence so that the fixed buffers' penalty (Q/L)^m, with σ small, is less than the density excess. The ratio is then strictly >1, proving the transfer.

## Immediate consequence of the already-proven exact plane formula
For m=1, global d=2 strict spherical packing equality has already been proved for every λ. By the preceding transfer no periodic weighted one-dimensional parabolic envelope can have limsup a_L/L>q_1=√2. The periodic equal-height strict packing achieves the supremal leading density √2. Therefore the one-dimensional periodic max-plus parabolic cover problem has an exact worst asymptotic density with arbitrary motif weights and arbitrary nonperiodic selections. Its stalk is an actual mathematical consequence of the plane ANN theorem, not a numerical statement about circle samples.

## Conjecture for m≥2 (not proved)
The exact worst periodic weighted-envelope selection density is q_m (densest Euclidean strict spacing-1/sqrt2 packing density), for each m≥2. This is a natural max-plus / periodic power-diagram coreset law with arbitrary heights, not just an isolated finite query wish. A counterexample would rigorously transfer to the original high-dimensional P through the proved buffered embedding; a positive proof would be meaningful intermediate structure but the reverse implication to full P is not established (general varying spherical stocks may not admit a single locally periodic model). The true finite 3D guard/three-cycle motif is a warning that one cannot prove this merely by counting individually mandatory local planes.
