# The virtual phase-majority Hall conjecture (a new, unproved statement)

**Status: conjecture, not theorem.** Two earlier natural models requiring an actual enclosing hull subset were falsified: balanced-hull Hall on classical XES K=5, mere-containment Hall on seven integer points h=K=4. They remain explicitly withdrawn. The present proposal uses a different invariant that permits composite, non-enclosing hull codes. It has exact positive controls, but no general proof. The singleton-three-phase fixed-partition theorem and classical XES explicit bijection are separate proved subresults.

## 1. Phase partition from the actual rotating-line copoints

P is a planar finite stock in general position. H is its full convex hull, h=|H|, and K its largest convex-position subset. At each inner label x, the m_x=2r+1 copoints are maximal open-halfplane traces avoiding x, indexed cyclically by their gain→loss local maxima. The opposite minima alternate with them. Each other label y belongs to exactly r+1 consecutive copoints and is excluded from exactly r consecutive ones: its allowed normal semicircle starts at gain and ends at loss, containing one from every antipodal pair of extrema and starting and ending with maximal gaps.

For each hull label y attach its phase index, the first index of its r consecutive excluding copoints. Group equal phase indices; this partitions H into at most m_x nonempty phase classes G_j. Equivalently their angular loss events occur in the same maximal loss-run: the first maximum excluding a label is the first after that loss-run. Different loss-runs are followed by different maxima. The nonempty classes are consecutive cyclic hull arcs, because the rays from inner x to its hull labels have the same cyclic order as H.

At least three classes are nonempty. Otherwise the excluded copoint intervals of all hull labels would cover at most 2r=m_x−1 copoint indices. Some copoint would contain the whole H, impossible since x∈int conv(H).

Define a **permitted phase-majority virtual odd code** for x as an odd subset S⊂H with 3≤s=|S|≤m_x such that
  |S∩G_j| ≤ (s−1)/2 for every phase class G_j.
This is equivalent to every r+1-consecutive copoint window having more than s/2 labels of S in the union of its excluded hull arcs. In fact the complement of such a window has r consecutive indices. A hull label is absent from the window's excluded-union precisely if its entire r-interval of exclusions equals that complement; all absent labels form one phase class (possibly empty). This is a majority-window invariant, not actual geometric containment.

## 2. Conjecture and exact implications

**Phase-majority Hall conjecture.** If h=K, all inner labels of P admit an injective assignment to permitted virtual odd codes.

Every hull label can separately receive its own singleton. A positive answer gives N≤2^(K−1), the Erdős–Szekeres bound in the full-hull maximum regime h=K. Moreover, because every code has size at most its root's actual m_x, it simultaneously gives the exact candidate grading bound
  #{x∈P:m_x≤t} ≤ Σ_(odd j≤min(t,K)) binom(K,j)
for all odd t≥1. This bound's equality is realized by the classical binary-block construction. The conjecture does **not** on its own solve the general h<K case.

The previously proved three-copoint special case is recovered directly: if m_x=3, exactly three phase classes are nonempty, a permitted odd code can only be a triple containing one of each class. Such a triple is a true hull triangle enclosing x (the three exclusions are the three disjoint classes). But for higher m, codes may represent several local angular supports rather than an actual enclosing hull simplex.

The seven-point counterexample to mere containment illustrates the essential difference. H by cyclic order is (-6,0),(0,-6),(6,0),(0,6), and inner roots are (1,-1),(2,-3),(3,-2), with maximal convex size K=h=4. The first root has m=5 and four singleton phase classes, so its allowed virtual triples include all four masks 7,11,13,14. The last two roots have m=3 and classes of sizes 1,1,2, allowing precisely masks 7,14 (the two enclosing triangles). They can now be assigned different codes. This is not a rescue by allowing arbitrary codes: every code still satisfies the root's actual angular majority condition.

If the stronger actual copoint graph can be properly colored using each copoint's excluded hull labels as its allowed color list, the virtual Hall conjecture follows. In such a coloring apply the odd cyclic majority-subspace lemma to the basis vectors of the assigned colors at each root. It yields a subset S of odd size at most m_x meeting each majority-window assigned-color set in a strict majority. Its colors lie in the corresponding union of excluded-arc labels, hence it obeys the phase condition. Distinct roots have two copoint majority blocks with complete cross adjacency (those containing the other root), so the selected odd subsets cannot coincide: the two blocks would then share a color, contradiction. A hull root has its own singleton color, eliminating all singleton possibilities for inner roots. But the virtual conjecture does not require such a global coloring; it is a logically weaker local-code assignment requirement than this sufficient approach (strict separation for actual h=K stocks is not demonstrated here). An earlier four-wrap brush geometry refutes the specific strict forward-offset coloring method, not arbitrary list coloring; the new Hall controls succeed on that geometry without claiming a full coloring.

## 3. Actual edge-dominance test and hereditary reduction (theorems)

A phase cut between two adjacent cyclic hull labels a,b occurs iff there exists another label z with x strictly inside triangle(z,a,b). The angular gap between the loss events of a,b is less than π because x is interior to the convex hull. Each maximal loss-run itself spans less than π: otherwise the antipodal gain of one of its first losses would be inside it. Thus a and b belong to different phase classes precisely when at least one gain event lies in their intervening short circular arc. Its own label z has a ray from x opposite the cone toward edge ab. This is precisely the condition that the ray from z through x hits the open hull edge, with x strictly between z and the edge. It is equivalent to strict triangle containment; GP excludes all boundary ambiguities.

Choose affine coordinates a=(0,0), b=(1,0) and the positive inner halfplane v>0. Every nonendpoint stock label is there. Define
  Q_e(u,v)=(u/v,(1-u)/v).
The strict triangle condition is exactly Q_e(x)>Q_e(z) componentwise. Indeed from x=λz+μa+νb, λ=v_x/v_z, ν=u_x−λu_z, μ=1−λ−ν, positivity of μ and ν is precisely the two strict inequalities; they imply 0<λ<1 by addition. So each phase cut is the statement that x is nonminimal in an actual 2D dominance order specific to the hull edge. This characterizes all phase partitions without any numerical angle calculation.

Delete any set of nonhull roots while retaining H and a given x. The circular type-event sequence at x loses pairs of events; maximal same-type runs can merge or disappear but not split among surviving events. Consequently the phase partition of H only coarsens, and the odd copoint number does not increase. (The edge-dominance characterization also directly shows cuts can only disappear.) A code permitted in a thinned stock is therefore permitted in the original: its size cap may only have become more restrictive, and a bound for each merged phase implies the same bound for each old constituent.

It follows that the conjecture is equivalent to the simpler **total available code count** assertion for every stock with h=K:
  | ⋃_(x∈P\H) Allowed_P(x) | ≥ |P\H|.
Indeed necessity is immediate. Conversely, for any subset U of the inner labels, consider Q=H∪U. The hull remains H; its largest convex-position subset has cardinality K=h because H is retained and Q⊂P. Apply the total count assertion to Q. By the hereditary inclusion of allowed-code sets, their union for U in P has size at least |U|. Hall's marriage condition now gives the desired injective assignment. This is an exact reduction; it does not prove the total count assertion.

## 4. Positive controls (not proof of the conjecture)

Run `node check.js`. The exact checker enumerates every maximal copoint by integer halfplane masks, computes its angle order by exact signed cross-products, checks that every hull label has precisely its expected contiguous r-interval, constructs the phase partition and enumerates every permitted odd code by its class intersections, then constructs and checks a complete bipartite matching by augmenting paths. The largest convex-set size is computed by exact slope-ordered longest cup/cap paths with common endpoints: their union is convex, and lower/upper chains of any convex set provide such paths. For the random banks the integer coordinate generator may round trigonometric starting hull positions, but all admissibility, general position, hull, convex-size, phase, and matching checks are exact on the resulting integers.

The controls include:
- the exact seven-point former weak-Hall counterexample, now matched;
- XES K=3..9, all inner roots matched in each;
- the actual 81-point h=K=16 brush stock used earlier to disprove the one-direction strict-forward representative conjecture (a thinned form of main experiments/erdos_szekeres_20261231/brush.py, parameters 10,3,11,4,1), with 65 inner roots and over 2 million candidate edges, all matched;
- 1,708 independently generated actual h=K stocks with tiny affinely transformed XES or random clusters inside convex outer hulls, 9,215 inner roots, all matched.

Numerical counts and seed are in control.json. These are supporting checks only. Neither finite tests nor the singleton-three-phase local theorem eliminate the general Hall difficulty across distinct phase partitions, and the failure of both preceding models cautions against optimistic inference.

