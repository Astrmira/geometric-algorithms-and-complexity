# Linear stock compression for planar SPD shape-window packings

## Theorem and scope

Consider the ordinary free-SPD pair selection model for finite planar stocks, with strict selected/outside inequalities. Normalize SPD quadratic parts to trace one, so the shape domain Θ is the open disk of trace-one positive-definite real symmetric 2×2 matrices, a convex two-dimensional affine domain. Each feasible pair has its nonempty open convex shape window A_S(P)⊂Θ of shapes that can select it strictly with suitable request-specific affine terms. Let ν(P) be the maximum number of pair requests whose actual feasible shape windows are pairwise disjoint. If a pair is infeasible it is not counted among packed requests. Under stock inclusion, old feasible pair windows can only shrink (possibly become empty); for the following monotonicity statements assume all pair requests remain feasible on the stocks considered, as occurs for distinct strictly convex-position points with unrestricted SPD shapes. The compression statement itself only needs its chosen windows nonempty.

For any m pairwise disjoint nonempty physical SPD windows in a stock P, there is a substock W⊂P of at most C m points (absolute C suffices) such that those same m chosen pairs are present in W and their shape windows on W are still pairwise disjoint. Further, this certificate works on **every intermediate stock P' with W⊂P'⊂P**. One may choose separate witness sets W_S for the m pairs with total Σ_S |W_S|≤C m; in any such substock, every retained pair whose witness set is retained stays in its assigned disjoint polygon.

In particular, for any optimal packing of ν(P) windows, deleting a point x can lose at most the number of its chosen certificate sets containing x. Under the all-pairs-feasible monotonicity assumption,

    0≤ν(P)−ν(P\{x}),    Σ_(x∈P) [ν(P)−ν(P\{x})] ≤ C ν(P).

Thus even if a single feasible SPD window requires an unbounded collection of outsider constraints to describe it, **a whole disjoint packing has only linear total outsider certificate complexity** in the number of packed windows.

For a uniform random m-point substock P_m of a fixed n-stock P, if m≥2C, it follows that

    E[ν(P_m) | P] ≥ c (m/n)^C ν(P).

The same expectation inequality holds for fixed iid stocks. This is a polynomial subsampling stability bound of the packing number, not yet a concentration theorem.

Crucial limitations: we do **not** prove an individual deletion bound O(n) on ν (one outsider might be used in many certificates), nor that ν controls the integral repertoire E of arbitrary 2D convex windows within a constant or polylogarithmic factor. Pairwise-intersecting thin convex sets may have small disjoint packing but large transversal number. Thus this is a planar packing-compression theorem and does not transfer the actual circular palette's stronger all-moment equality to every general SPD palette.

## 1. Local strict inequalities for fixed shape Q

Fix selected pair S and stock outsiders O=P\S. For any fixed trace-one SPD Q, strict pair selection is equivalent to feasibility in the three affine coefficients u=(b_1,b_2,c) of

    b·p+c < −p^T Q p   for p∈S,
    −b·z−c < z^T Q z   for z∈O.

This is a finite strict linear inequality system A u < d(Q), with right-hand sides linear in Q. By the strict linear alternative (Gordan/Farkas), it is feasible iff every nonzero nonnegative vector λ with A^T λ=0 satisfies λ^T d(Q)>0. One can normalize λ by Σλ=1. The resulting bounded polytope of balanced coefficients, if nonempty, has extreme points of support size at most 4: the three homogeneous balance equations plus the mass-one equation make at most four independent equality rows; if more than four variables in an extreme vector are strictly positive, a nonzero affine dependence of their columns allows a sufficiently small positive/negative perturbation preserving constraints, contradicting extremality. Conversely positivity on all extreme vectors implies positivity on every normalized balanced vector by convex combination.

Hence A_S(P) is exactly Θ intersected with finitely many strict linear halfplanes in the trace-one two-dimensional plane, one from each extreme balanced coefficient vector. Every such constraint has at most four stock witnesses in its support. It persists on deletion of any other stock points, provided the selected pair survives: the same λ remains a valid nonnegative balanced vector among the remaining rows, whether or not it is still extreme there. Strict selection on the smaller stock must satisfy its inequality. This persistence is the only local-infeasibility fact used.

This is a standard finite-dimensional strict separation description, not a new claim about all semialgebraic window families. In particular it does not imply that an individual window is the intersection of only a constant number of such halfplanes. Its boundedness in the trace-one slice follows from Θ being a bounded open disk. If nonempty it is an open full-dimensional subset of that plane (all inequalities and SPD strict).

## 2. Linear-complexity polygon covers of disjoint open convex windows

We use the classical planar result of Edelsbrunner, Robison and Shen, “Covering convex sets with non-overlapping polygons”, Discrete Mathematics 81(2), 1990, pp. 153–164, DOI 10.1016/0012-365X(90)90147-A, https://www.sciencedirect.com/science/article/pii/0012365X9090147A. It states that m≥3 pairwise disjoint compact convex plane sets can be covered individually by convex polygons with pairwise nonoverlapping interiors, with total side count at most 6m−9. (The result is cited, not reproved or claimed as new.) The m=1,2 cases admit a constant side count per set using bounding rectangles and a separation line.

Our feasible windows A_i are bounded **open** convex sets and their closures may meet, so apply the result via inner exhaustion, not by incorrectly assuming the closures disjoint. For small ε>0 choose compact convex inner cores

    K_i(ε)={x∈A_i: dist(x,R²\A_i)≥ε}.

These are nonempty for sufficiently small ε because each A_i is open nonempty (finite m), convex by erosion with a Euclidean ball, compact by boundedness and closed distance threshold, and pairwise disjoint because included in the disjoint A_i. Their union as ε↓0 is A_i. For a sequence ε→0 cover them with convex polygons P_i(ε) with nonoverlapping interiors and total ≤C_0 m sides, C_0 absolute (e.g. 6 with harmless larger special-case constant if needed).

There is a subsequential limit polygon cover appropriate to the full open windows. To see this rigorously, since a side count is an integer in a bounded list, pass to a subsequence where every polygon has a fixed number of defining side halfplanes (redundant constraints harmless), and enumerate these sides arbitrarily on each. Represent each side by a unit normal n_j(ε) and inequality n_j(ε)·x≤a_j(ε). Normals lie on the compact unit circle. Offsets cannot tend to −∞ since every K_i(ε) eventually contains some fixed interior point of A_i, which all its defining halfplanes must contain. Pass to one further subsequence on which every normal converges and each offset converges either to a finite real or +∞. Define P_i to be the intersection of the finite limiting halfplanes, ignoring those whose offsets tend +∞. These limit polygons may be unbounded, which is harmless for our compact shape domain. Total number of finite defining sides is still ≤C_0 m.

Every x∈A_i eventually lies in each K_i(ε), hence passes to every limiting inequality. Thus A_i⊂P_i. Since A_i is open in the plane, it is actually contained in the interior of P_i. If two limit polygons had intersecting interiors, a point x of common interior satisfies every finite defining inequality of both strictly (unit normal nonzero); the omitted offsets +∞ impose no restriction eventually on fixed x. Thus the approximating polygons would both contain x strictly in their interiors for all sufficiently late subsequence terms, a contradiction. So the resulting P_i have pairwise disjoint interiors. Degenerate cases of redundant inequalities or sides disappearing at infinity are explicitly allowed; no fictitious strict separation of touching closures is assumed.

## 3. Preserve every cover side with at most two local inequalities

For a chosen physical window A_i(P) and any defining limiting polygon halfplane H={x:ℓ(x)≤0} containing it, the intersection

    A_i(P) ∩ {x:ℓ(x)>0} = ∅.

Represent A_i(P)=Θ∩∩_j H_j^open as in §1. Apply the ordinary finite planar Helly theorem to this collection of convex sets including the wrong-side open halfplane. Since total intersection is empty, some subfamily of at most three sets has empty intersection. It must contain the wrong-side halfplane, because every subfamily of the actual window-defining sets has the nonempty A_i(P) as a subset. Thus at most **two** other sets suffice: they are either Θ or particular original strict linear constraints. Helly holds for arbitrary convex sets in finite families, including open ones; search for an infeasible closed relaxation is not required.

For each of the at most two actual linear constraints, retain its at most four stock witness points from §1. Also retain the two selected endpoints of the pair. If any smaller stock retains these points, strict selection on it still implies those original linear inequalities and membership in Θ. Thus its feasible window, even if enlarged by loss of other constraints, remains on the correct side H. Repeat for every defining halfplane of P_i. Let W_i comprise the selected pair plus all these retained linear-constraint witnesses. Then

    |W_i| ≤ 2 + 8 (# defining sides of P_i).

Consequently

    Σ_i |W_i|≤2m+8 C_0 m=O(m).

For convex-position stocks some support counts can be tightened (balanced pair circuits use both selected endpoints and two outsiders), but no such improvement is required. Define W=∪_i W_i. It has O(m) stock points. For every W⊂P'⊂P the selected pairs survive; their feasible windows are contained in the same P_i. Old selecting shapes still work after deletion, so these windows are nonempty, open, and hence contained in int(P_i). Distinct P_i have disjoint interiors; the windows are genuinely pairwise disjoint. Similarly retaining just the individual W_i preserves that window's containment, regardless of what happens to other certificate sets. This proves the claimed linear compression.

Note the role of Helly is not to assert that one entire physical shape window is determined by two constraints. Instead a fixed polygon side containment is certified by at most two constraints; the planar geometry bounds the total number of polygon sides across the whole packing. This specifically circumvents unbounded local descriptions of individual windows.

## 4. Total deletion influence and random subsampling

Take an optimal packing of ν(P) physical windows and its certificate sets W_i as above. For any deletion x, discard only those packed pairs with x∈W_i. The windows of all retained pairs on the smaller stock remain inside their mutually nonoverlapping polygon interiors, so

    ν(P\{x}) ≥ ν(P)−#{i:x∈W_i}.

Under the all-pairs-feasible assumption (true on strictly convex-position planar stocks with unrestricted SPD), old feasible windows always remain nonempty on insertion; since they shrink, any old disjoint packing remains disjoint. Hence ν is inclusion monotone, giving the nonnegative deletion decreases. Sum their upper bound over x:

    Σ_x[ν(P)−ν(P\{x})] ≤ Σ_i |W_i| ≤ C ν(P).

This inequality applies even though one certificate set may be large if its polygon has many sides; it is the *aggregate* polygon side count that matters. Also Δ_x≤ν(P) trivially. No improved universal bound on one deletion is proved.

For a deterministic n-stock, uniformly deleting one site therefore gives conditional mean packing at least (1−C/n)ν(P). Repeated uniform deletions produce a uniform m-substock and iterating conditional expectations yields

    E[ν(P_m)|P]≥ν(P) ∏_(j=m+1)^n (1−C/j).

For m≥2C, all factors positive and log(1−C/j)≥−C/j−C²/j² up to increasing C in the quadratic remainder. Summing the harmonic term gives ≥−C log(n/m)−O(C/m) and the square summation a fixed bounded remainder (for fixed C). Hence the product is ≥c (m/n)^C. For iid stocks taking expectations preserves this comparison because a uniform m-substock is iid with the same underlying law.

This is a new packing-side geometric compression and polynomial substock regularity consequence of the classical planar polygon-cover theorem plus finite-dimensional strict LP witnesses. It does not prove an improved bound on the fractional cover F: a large fractional packing need not contain many pairwise disjoint windows, and in arbitrary planar convex-window families the piercing/packing gap can be very large. The previous fractional deletion-influence theorem should not be applied without those additional hypotheses.

## 5. Possible direction (not a claimed theorem)

In the physical SPD plane, a side witness can involve a particular critical outsider across several chosen windows. If one can bound the number of certificate sides sharing the same stock point by O(n) or a comparably useful influence scale (perhaps by converting the polygon separator constraints to an incidence graph in the original point geometry), the total-deletion bound above would immediately combine with the earlier moment method for ν. Separately, if actual physical SPD windows satisfy a stronger disjoint-packing versus fractional-piercing relation than arbitrary convex sets, that could transfer a result on ν back to the repertoire cost E. Neither ingredient has been established in this packet. The circular model avoids both difficulties via exact interval packing and constant local nearest neighbors.
