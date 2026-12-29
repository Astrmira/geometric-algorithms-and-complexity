# Exact approximate Minkowski-chain width for a prescribed angle arc of congruent ellipses

Let Eθ be the centered planar ellipse with fixed actual semiaxes a≥b>0, major direction θ in a complete prescribed angular arc of length β∈[0,π] modulo π. Let K=a/b. For fixed 0<δ<1, choose for every θ an arbitrary compact convex replacement Vθ satisfying
                 (1−δ) Eθ ⊂ Vθ ⊂ Eθ.
No assumption that Vθ is elliptic, smooth, or centrally symmetric. Minimize the number W of Minkowski-summand chains covering all these replacements (comparability can be up to translation). The exact answer is as follows. Put D=−ln(1−δ). If β=0, K=1, or D≥ln K, then W=1. Otherwise define
               α=arcsin( sinh D / sinh(ln K)) ∈(0,π/2).
Then
                           W=ceil(β/α).                     (1)
The result is exact for the entire arc, including a full circle β=π. It is a fixed-size angular result, not an unconditional formula for varying real scales or arbitrary finite angle stocks. For fixed δ and growing K it gives W≍δ(1+Kβ), which agrees logarithmically with the previous robust strong-net phase, but does not identify strong-net cost with chain width.

## 1. Exact necessary and sufficient pair/group criterion

Minkowski summand comparison of replacements implies translated containment. If Vθ≤Vφ (up to translation), then some t satisfies Vθ+t⊂Vφ, and hence (1−δ)Eθ+t⊂Eφ. Since both source ellipses are centrally symmetric about zero, reflecting and averaging the two containments implies (1−δ)Eθ⊂Eφ without translation. The opposite comparison likewise yields reflected centered containment in the other direction. This necessity therefore does not depend on the chosen replacements being centered or symmetric.

For determinant-one normalized covariance shapes Bθ,Bφ of the same actual ellipse, let d(θ,φ) be half the logarithm of the largest generalized eigenvalue of one relative to the other. The two generalized eigenvalues are reciprocal, so d is symmetric and the shrunk centered containment in either direction is equivalent to d≤D. From the exact planar trace identity of the earlier hyperbolic metric theorem,
       cosh(2d)=1+2 sinh²(ln K) sin²(θ−φ),
and so
            d(θ,φ)=arsinh(sinh(ln K)|sin(θ−φ)|).             (2)
This applies equally to the original actual covariances since their common area scale cancels.

Consequently every group of angles whose chosen V form one chain has pairwise relative distance d≤D. Conversely for any angle group G with all pairs satisfying d≤D, take a common replacement
                           V_G=intersection_{θ∈G} Eθ.
For each θ∈G, the shrunken ellipse (1−δ)Eθ is contained in every other Eφ, hence in V_G. Also V_G⊂Eθ directly. Thus this common replacement is valid for every θ in the group and trivially forms one Minkowski chain (all bodies identical). It is compact, convex, nonempty and full-dimensional because it contains at least one shrunken ellipse. The argument works for finite or infinite G and need not choose any limiting angle. This proves that the optimal chain-cover problem is exactly the covering/partition problem of the prescribed angle arc into subsets of pairwise circular distance at most α, whenever D<ln K; and if D≥ln K all pairs pass and a single common replacement works.

## 2. Exact covering of a circular arc by sets of bounded pairwise diameter

The circular parameter space has circumference L=π. The circular distance is min_{k∈Z}|θ−φ+kL| in [0,L/2]. For 0<α<L/2, every subset of pairwise circular distance at most α has closure with the same diameter property. Any *closed* such set S has arc-length measure at most α. We prove this last fact, in particular without assuming the set is contained in an arc of length α (that assumption is false for e.g. 3 equally spaced points when α≥L/3).

Let p tend to infinity through primes. Partition the circle into p adjacent cells of arc length L/p, centered at the p uniformly spaced points. Put Q⊂Z/pZ consisting of indices of cells that meet S. Then |Q|L/p≥measure(S). Whenever i,j∈Q, their cell centers are at circular distance at most α+L/p, since each cell center lies within L/(2p) of some site in S. Thus
                 |Q−Q| ≤ 2 floor(pα/L+1)+1.
For all sufficiently large p this is less than p because α<L/2. If S is nonempty the classical finite-prime Cauchy–Davenport inequality says |Q−Q|≥min(p,2|Q|−1), so here |Q|L/p≤α+2L/p. Take p→∞. If S is empty the measure assertion is immediate. This proves the desired circle isodiametric inequality for arbitrary subsets after taking their closures.

The prescribed angular arc (including full circle) has measure β. A cover by W diameter-≤α sets must therefore satisfy β≤Wα by finite subadditivity on the closures. Conversely cut the given arc into ceil(β/α) consecutive subarcs each of length≤α (for β=0 just one point); any such subarc has diameter≤α. This gives equality (1), and by Section 1 each subarc can use its own common convex intersection as the actual replacement. This proof does not require optimal groups themselves to be arcs, measurable, or connected.

The full-circle case highlights the saturation: for α just below π/2, W is 3; at D=ln K, all pairwise distances pass and W drops directly to 1. A two-group phase is impossible in that case because of the circle measure lower bound. For a shorter prescribed arc there is no such forced discontinuity.

## 3. Exact controls

The companion Fraction-only replay verifies the angular threshold against both physical centered Loewner inclusions for multiple exact rational ellipse covariances, and checks actual shrunken-boundary points in every tested pair satisfying the threshold. It also enumerates every finite subset of small prime cyclic grids, confirming that among subsets of integer circular diameter h<p/2 the maximum size is h+1, achieved by consecutive cells; this independently controls the discrete extremal mechanism used in the measure proof. These are exact finite controls; the analytic containment and classical Cauchy–Davenport argument establish the continuum optimum.
