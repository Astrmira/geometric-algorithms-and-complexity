# A4/A5 — sharp dimension threshold for approaching the trivial fixed-K LP gap

We isolate a fixed-integer-optimum question, distinct from the unrestricted g₁(R^d) growth rate, from the stronger numerical three-dimensional K=3 bounds, and from a prescribed partial incidence table. The high-dimensional attainment direction is **already the main repository's R15M moment theorem**; the new derivation here is a uniform low-dimensional obstruction using Radon's theorem and weighted random restrictions, valid for arbitrary same-site navigation stocks and also the hyperbolic metric. We do not re-count the known moment construction as a new result.

## 1. Statement

For any integer r≥1 write K=r+1. Consider unit-cost single-source strict navigation in Euclidean R^d or hyperbolic H^d with the same finite sites acting as both candidate first steps and target rows, and let W be the fractional cover LP optimum. Restrict to stocks with integer optimum exactly K. Then the trivial upper gap K/W≤K can be approached arbitrarily closely in some fixed dimension d **if and only if d≥2r** (when the restricted family is nonempty; a dimension where no such K is possible cannot have such approximating stocks).

More quantitatively, for d<2r let

    m=d+2,        p=floor(m/2)≤r,
    F_d(β)=sum_{q=1}^p binom(m,q)[1−(1−β)^(m−q)],
    L_d=sum_{q=1}^p binom(m,q)(m−q).

The function F_d is continuous strictly increasing on [0,1], with F_d(0)=0 and F_d(1)>1. Define β_d as the unique root F_d(β_d)=1. Every true finite stock of integer optimum r+1 in either metric satisfies

    W≥1/(1−β_d),        K/W≤K(1−β_d)<K,                  (1)

and explicitly β_d≥1/L_d>0. This is a qualitative phase threshold with a concrete uniform margin. It does **not** improve the known stronger K=3,d=3 numerical constant in R17K or settle the general exact gap g₁(R³).

The converse for d=2r is the existing rational moment construction in main `paper/geometric-transversals/chapters/15-geometry.tex`, theorem moment (R15M, roughly line 186 onward), with m₀≥2r core points, integer optimum r+1 and exact fractional optimum (m₀+1)/(m₀−r+1). Sending m₀→∞ proves approaching K. Embedding in extra Euclidean dimensions or common small scaling into the hyperbolic Poincaré ball transfers the same finite whole-row table. The companion native script replays this known construction, including its LP certificates and hyperbolic comparison transfer, only as independent controls.

## 2. Every nonempty small subset has a low-mass cap

Normalize the source to zero by Euclidean translation or a hyperbolic isometry, and use the open unit Poincaré model for the latter. All candidates u are nonzero (distinct from the source); targets t are the same sites. Put v(u)=u/||u||². The Euclidean strict progress comparison is

    ||u−t||<||t||     iff     2v(u)·t>1.

The hyperbolic comparison is

    d_H(u,t)<d_H(0,t)
      iff ||u−t||²/(1−||u||²)<||t||²
      iff 2v(u)·t>1+||t||².

These equivalences follow by expanding the two squared-distance comparisons (the hyperbolic one after cancellation in the cosh formula). Thus the set of candidates missing row t corresponds to a **closed affine halfspace** in the inverted support R^d, in either metric. Ties are missed as intended by strict progress.

Let x_u≥0 be an optimal fractional cover, sum W (finite because all sites cover themselves; W≥1 because any row requires weight≥1). Define a probability measure μ on the finite inverted support by weights x_u/W. Every row miss-cap H_t then has

    μ(H_t)≤1−1/W = β.

If S is any nonempty candidate subset of size at most r, it is not a full cover, since the integer optimum is r+1. Hence some target row is missed by every candidate in S, and its cap H_t contains their inverted support points and has μ-mass≤β. This holds for all candidate labels, in particular any nonempty subset of the positive fractional support. There is no need for a common downward direction or a convex-boundary hypothesis; arbitrary closed halfspaces suffice.

## 3. A weighted Radon sampling lemma

Let μ be any finitely supported probability measure in R^d with the property that each nonempty subset of at most p support points is contained in a closed affine halfspace of μ-mass at most β. Choose one such witnessing halfspace deterministically for every such subset, once and for all (finite set of choices). We show F_d(β)≥1.

Draw m=d+2 independent samples X₁,…,X_m from μ, with replacement. For each index subset I of size q∈{1,…,p}, look at its distinct sampled points; they form some nonempty support subset of size at most q. Let H_I be the preselected halfspace for that subset. H_I is measurable as a function of the samples indexed by I alone. Conditional on those samples, the remaining m−q are independent μ draws. Thus the probability that at least one of them also lies in H_I is

    P(E_I | X_i : i∈I)
      =1−(1−μ(H_I))^(m−q)
      ≤1−(1−β)^(m−q).                                    (2)

By Radon's theorem, for every sample tuple (including repetitions or affinely degenerate tuples), there are disjoint nonempty index sets I,J with intersecting convex hulls of their sampled points and union size at most m. Indeed a nonzero affine dependence among m points in R^d has positive and negative coefficient sets whose normalized convex combinations agree; zero coefficients may be omitted. Choose the smaller of I,J as I, so |I|≤floor(m/2)=p.

Our fixed H_I contains all the samples of I, hence their entire convex hull by convexity. If all J samples lay outside H_I, their convex hull would lie in the strict open complementary halfspace and could not intersect the former convex hull. Therefore some sample indexed by J belongs to H_I; since J disjoint from I, the event E_I occurs. This is true for every tuple, so the union of all E_I over the listed sizes has probability one. Applying the union bound to (2) gives

    1 ≤ Σ_{q=1}^p binom(m,q)[1−(1−β)^(m−q)] = F_d(β).

This proof handles repeated sample points automatically, zero original LP weights (not in μ support), any support degeneracy, closed halfspace boundaries, and nonuniform weights. No generic perturbation or general position theorem is assumed.

Since 1−(1−β)^s≤sβ for β∈[0,1] and integer s≥1, we also have F_d(β)≤L_d β and β≥1/L_d. The specified unique root β_d is a slightly stronger constant. When d<2r, p≤r, so apply the lemma to §2 and substitute β=1−1/W; equation (1) follows. Equivalently, any finite stock in lower dimension has a strictly positive uniform distance from the ideal fixed-K integrality gap, even if its site count, coordinate precision, fractional support and weights all vary.

## 4. Prior high-dimensional attainment and interpretation

Main R15M already constructs for each r and m₀≥2r a rational **same-point** stock in R^(2r) realizing the following full incidence table. There are m₀ core candidates, all core rows served by all core candidates. For every nonempty subset S of the core labels of size q≤r there is an actual target in layer q; a core covers it iff its label is not in S; target points of a layer serve exactly all targets of that layer, and no core. All comparisons are strict. Any candidate selection of a≤r cores requires one target point per layer q=a,...,r, so at least r+1 total; r+1 cores suffice. The exact LP is (m₀+1)/(m₀−r+1), by the known moment theorem. Here is also an elementary dual certificate when r≥2: distribute one unit of dual weight uniformly over all top-layer r-subset target rows, and r/(m₀−r+1) units uniformly over layer r−1. Each core column has total load exactly one, each target layer column has load at most one, and the total dual weight equals the primal with weight 1/(m₀−r+1) on each core and on one top-layer target. The case r=1 is the known two-dimensional hyperbola/moment result.

The exact rational polynomial construction from that theorem is reproduced in the verifier (center c=(4,1,...,1), b_j=c+((εj)^ℓ), inverse core u_j=b_j/||b_j||², target normal from coefficients of ∏(s−i)² with monomial scaling); no new high-dimensional construction is needed here. A sufficiently small common scaling of this finite strict table into the Poincaré unit ball retains every Euclidean progress sign by the explicit quadratic comparison

    2u·t−||u||² > s²||u||²||t||²

for the scaled pair. Thus both Euclidean and hyperbolic models approach K in d≥2r.

Combining this known direction with the weighted Radon obstruction gives the sharp fixed-K dimension threshold. It is independent of the stronger A5 sign-rank lower for realizing a **specified partial candidate/target table**: the new necessary dimension applies to approaching the same LP ratio by *any* actual instance, not necessarily the moment table. It also differs from any fixed finite m extremum and from hardness/optimization complexity. Neither a general g₁ bound for all K nor a low-dimensional exact numerical gap is claimed.

## 5. Controls and attribution

The companion script independently reproduces six old R15M rational stocks in dimensions 4,6,8; it checks every strict actual candidate/target comparison, the moment layer table, exact primal/dual LP loads, and the hyperbolic scaled table. It also tests rational affine-dependence Radon extraction and exact missed-cap witness intersections on actual same-site stocks with arbitrary rational sampling weights, including duplicate sample indices; and brackets β_d by rational arithmetic. These checks are illustrative and independent; the dimension obstruction follows analytically from the union bound and Radon theorem. R15M is explicitly prior. Earlier three-dimensional stronger R17K and the A4 equivalence G3=3(1−δ_downarrow) are retained unchanged. Source repository main and its notes are authoritative for those prior statements.
