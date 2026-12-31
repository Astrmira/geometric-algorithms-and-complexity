# Bold conjecture: leading-log strong-net hardness is an infinitesimal law invariant, not a curvature-coordinate artifact

Speculative, deliberately much stronger than the smooth finite-type/analytic/fat-cylinder theorems. Do not treat this as an open local lemma with an implied route to proof.

For a compactly supported Borel probability μ in R³ (arbitrary singular/atomic components allowed; no density assumption) define H(μ,R) as the minimum size of a **finite set of points from supp μ** hitting every ordinary open Euclidean ball of μ-mass ≥1/R, and

    h(μ)=limsup_{R→∞} H(μ,R)/(R ln R).

For an infinite iid sequence with law μ put

    h_iid(μ,ω)=lim_{D→∞} limsup_{N→∞}
         max_{1≤k≤N,N/k≥D} τ_k(P_N)/[(N/k) ln(2+N/k)].

These are dimensionless leading-log quantities, not a worst-case finite-stock extremum. Ordinary VC gives finite upper bounds. For iid nets, μ may have atoms, so P_N is a stock of N actual labels, repetitions count in the ball threshold, and chosen labels must be original; selecting duplicate coordinates is unnecessary. Open and closed traces on any finite stock are identical as set systems by a small radius adjustment. For measure nets an open-net at mass ε hits every closed ball of that mass by infinitesimal enlargement and finiteness of the net; conversely any open ball of mass ≥ε contains a closed inner ball of mass ≥(1−δ)ε for each fixed δ>0. Thus the two leading limsup coefficients are equal by letting δ↓0. Purely atomic laws already have both coefficients zero: select finitely many atoms carrying ≥1−ζ mass, using actual representatives when present, and repair the tail by generic VC; almost-sure prefix tail mass follows from SLLN. Send ζ→0. The conjectures include but are trivial on purely atomic laws. All conjectural statements have both measure and almost-sure iid interpretations.

## I. Smooth change-of-geometry invariance (the main conjecture)

For every C² diffeomorphism F from an open neighborhood of the compact support onto an open neighborhood of its image (with C² inverse; no global behavior outside those neighborhoods required),

    h(F_*μ)=h(μ),

and the analogous equality of h_iid holds on the same coupled sequence (X_i)→(F(X_i)), almost surely. Even the weaker equivalence of zero versus positive is a major claim; the equality is the natural strongest version.

This says that neither second-order curvature, anisotropic ambient distortion, nor coordinate-dependent focal contact can generate or eliminate the full leading logarithm of a fixed law by itself. It is not obvious or true for worst-case finite stocks: the main branch has genuine near-focal finite trace transfers giving full-log worst-case stocks on any nonumbilic patch, whereas planar ordinary disks have linear nets. The conjecture claims this dramatic finite-stock difference washes out only after the measure is fixed and the scales become unbounded. It does not claim linear or double-log rates.

**Consequence if true:** every compact law carried by a C² embedded surface chart has zero leading-log coefficient, regardless of its area density, singularity, fractal dimension on the chart, or infinitely flat focal mass. Flatten the chart to the plane, where true ball traces are disks; countably many charts then use measure decomposition and generic VC repair on a small tail. This goes genuinely beyond the earlier countably analytic-rectifiable/area-AC conjecture.

## II. Stronger local version: planar tangent law principle

Call ν a normalized tangent probability of μ at x if it is a subsequential weak limit of the pushforwards of μ restricted to a closed ball B(x,r_j), normalized to mass one, under y↦(y−x)/r_j with r_j↓0 and μ(B)>0. Suppose that for μ-almost every x, **every such tangent probability is supported in some affine plane** (the plane may depend on x and subsequence, and no density, uniqueness, rectifiable carrier or doubling is assumed). Then h(μ)=0 and h_iid=0 almost surely.

This would identify a common reason that smooth curved chart laws, arbitrary planar fractals and vastly more irregular asymptotically flat laws cannot sustain full-log hardness. It also suggests why real finite-scale trace/sign errors can be large while the leading-law coefficient is still stable. No convergence of the actual ball predicates under tangent limits is assumed: near-focal ball predicates can cancel the entire first-order geometry, so this is precisely the unresolved issue.

## III. Independent anticoncentration version: sufficient metric thickness without a tangent-carrier assumption

For normalized sphere/plane powers

    F(x)=a|x|²−2 b·x+c,  a≥0, a²+|b|²=1,

suppose there exist α>0,C<∞ such that uniformly over all such powers and 0<t<1,

    μ{|F|≤t} ≤ C t^α.

Then h(μ)=0 and h_iid=0 almost surely. This is separately conjectural and neither proposed as a proof of I/II nor a necessary condition (a law on one sphere violates the slab condition but has linear strong nets).

It would connect C1 and the genuinely metric content of C2: a fixed-law full logarithm would require arbitrarily severe concentration near normalized physical boundary powers, not only a combinatorially rich VC trace table. A fixed nonumbilic C² area law with bounded density has a quantitative gradient/transverse second-derivative mechanism suggesting such anticoncentration even when its focal envelope is infinitely flat; very irregular fractal laws might also satisfy it. Thus the conjecture embraces actual contact order, measure thickness and coordinate invariance, rather than an arbitrary tolerance on a preselected proxy.

## What a counterexample would teach

* A pair μ,F_*μ with one zero h and the other positive h would show curvature or coordinate geometry remains visible at the leading all-scale law coefficient, even though the transformation is fixed and locally affine to first order. The real mechanism would have to repeatedly exploit vanishing sphere margins, not merely one isolated finite hard stock.
* An asymptotically planar law with positive h_iid would show that tangent measures erase information essential for full-log geometry. It would force a new higher-order tangent or multiscale contact theory rather than ordinary rectifiability alone.
* A uniformly anticoncentrating positive-hardness law would separate sign robustness from combinatorial hardness and demonstrate that C2-like polynomial-thickness inputs can carry persistent strong-net difficulty despite no macroscopically crowded normalized boundary shell.

The current slow fat-Cantor example is compatible with all three and proves none of them. Its adaptive radial address mechanism is an illustrative test of how a true infinite-flat focal degeneracy can still have h=0. The ambitious conjecture is the law-level invariance/principle, not an assertion that all smooth focal envelopes reduce to that particular radial code.
