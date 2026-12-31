# A1: Tight correlated score hull from finitely many genuine anchor observations and exact Gram metadata

2026-12-31. A companion mathematical theorem for certified cosine filtering. It uses a fixed small anchor bank, not arbitrary full-vector score scans, and makes no product modification or measured-performance claim.

## 1. Actual score feedback: inclusive inverse binary32 rounding

Use the previously proved pinned widened-cosine adapter `A1-pinned-cosine-f32-outward-score-adapter`, with its actual source pin `dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5`, supported finite nonzero raw vectors, dimension/denominator guard and stated IEEE operation model. It gives error at most E64(D) between true real cosine and the actual clamped pre-cast score.

If a real actual engine binary32 score f is observed on two nonzero inputs, its pre-cast clamped score belongs to the inclusive midpoint bin
\[
B(f)=[(\operatorname{prev}_{32}(f)+f)/2,(f+\operatorname{next}_{32}(f))/2]
       \cap[-1,1].
\]
At f=−1 use lower endpoint −1, and at f=1 use upper endpoint 1. Binary32 predecessors/successors are the adjacent finite floats in numeric order (the endpoints of interest are in or immediately next to [-1,1]). Even if ties-to-even excludes one exact midpoint, the inclusive closed interval remains conservative. For canonical zero (both signed zeros identified), B(0)=[−2^−150,+2^−150], half the magnitude of the minimal binary32 subnormal. All these endpoints are exact dyadics. Widen B(f) by E64(D) in both directions and intersect with [-1,1]. The resulting interval contains the true normalized real cosine. It may be intersected with another independently valid score sidecar interval. This observed-score feedback does NOT use a raw zero vector as a geometric unit center: a zero-vector or zero-query score is handled by the distinct kernel convention. Unsupported input, stale metadata or inconsistent bounds require fallback, not certified rejection.

This gives a precise way to reuse actual anchor score reads as real angular constraints. Reading an anchor still costs a true engine score fetch unless its score was already known/certified; no free observation is asserted.

## 2. Geometric information model and exact hull

Let a_1,...,a_r be fixed linearly independent actual unit anchor directions in R^D with 0≤r<D, and let G be their positive definite Gram matrix. For a particular actual unit data direction u, suppose its exact anchor products b_i=a_i·u are stored. Let an actual unit query q satisfy certified observations l_i≤a_i·q≤h_i. The underlying model considers all real unit q consistent with these observations (it deliberately uses only that information). If input Gram/products are rational, all constructions below use rational arithmetic and scalar radicals, with algebraic sign tests. Exact algebraic products can also be used provided their exact comparison operations are available. We do not claim the exact same result for an arbitrary quantized *uncertainty* in b or G.

Let H be the span of the anchors, let u_H be the orthogonal projection of u and r_u²=1−||u_H||². The visible projection x of a compatible query belongs to
\[
K=\{x\in H:\|x\|\le1,\quad l_i\le a_i\cdot x\le h_i\text{ for all }i\}.
\]
Because r<D, for every such x a query's omitted component of norm sqrt(1−||x||²) exists. Its maximum correlation with u's residual is achieved by aligning with u_perp when r_u>0 or by any omitted direction when r_u=0. Hence the sharp real score upper determined by these anchor constraints is
\[
\max_{x\in K}\;F(x),\qquad
F(x)=u_H\cdot x+r_u\sqrt{1-\|x\|^2}.
\]
The lower is the negative of the upper computed with candidate −u, i.e. replace b by −b. This continuous information-model hull does not assume finite-f32 direction realizability for every compatible q. It safely contains the actual value if the observations and metadata are correct. If K is empty, the supplied information is inconsistent and must not certify a rejection.

Equivalently in anchor score coordinates s_i=a_i·x, the feasible projection is an ellipsoid clipped by a box (s^T G^−1 s≤1, l≤s≤h). Its objective is
\[
s^T G^{-1}b+\sqrt{(1-s^T G^{-1}s)(1-b^T G^{-1}b)}.
\]
This explicitly preserves the nonorthogonal anchor correlations rather than intersecting independent one-anchor caps.

## 3. Finite active-face formula

For each anchor choose one of three states: unassigned, fixed to its lower observation endpoint, or fixed to its upper endpoint. Equal endpoints may give duplicate states. There are at most 3^r assignments. Let I be the fixed anchor set and v the assigned endpoints.

Using Gram submatrix G_I=G_{I,I}, define
\[
A=1-v^T G_I^{-1}v,\quad
C=1-b_I^T G_I^{-1}b_I,\quad
J=b_I^T G_I^{-1}v.
\]
For empty I use zero quadratic terms. Every principal anchor Gram is invertible. A<0 makes this face infeasible. C≥0 for a genuine unit candidate; a negative value indicates invalid metadata. The minimum-norm vector satisfying the assigned equalities a_i·x=v_i (i∈I) is
\[
x_0=\sum_{i\in I}(G_I^{-1}v)_i a_i.
\]
Write P_I for orthogonal projection onto the assigned anchor span. The maximum possible real cosine on this affine face intersected with the query unit sphere, ignoring all unassigned slabs temporarily, is exactly
\[
                     J+\sqrt{AC}.                          (1)
\]
Indeed in the full ambient space q=x0+y with y perpendicular to the active anchor span and ||y||=sqrt(A). The candidate contribution from x0 is J, and the residual candidate direction u−P_Iu has squared norm C. Cauchy-Schwarz gives (1). For C>0 take
\[
q_I=x_0+\sqrt{A/C}\,(u-P_Iu).
\]
It is a genuine unit vector with the specified equalities, including A=0. Its full anchor scores, computable solely from G and b, are
\[
s_j=G_{jI}G_I^{-1}v
       +\sqrt{A/C}\,(b_j-G_{jI}G_I^{-1}b_I).               (2)
\]
Retain (1) only if all scores (2) satisfy the original closed intervals, including the unassigned anchors. These comparisons use sign-aware squaring.

When C=0, u lies in the assigned anchor span and (1) is the constant J. Test the anchor scores of x0 alone (the first term in (2)). If they satisfy all slabs and A≥0, append a vector of norm sqrt(A) perpendicular to all the anchors (possible since r<D) to obtain a genuine unit query of score J. If the test fails, omit this state; another state will cover any global optimum on the flat face, as proved below. This explicit flat-state rule avoids treating an arbitrary maximizer of a constant face as an automatically feasible one.

Take the maximum retained value (1), or declare the information set empty if there is none. This is the exact upper. Proof of completeness follows.

## 4. Why an active state always reaches the true global optimum

Assume K nonempty, compact and convex. The displayed objective F is concave on K. Among its global maximizers choose x* of minimum Euclidean norm (existence by compactness). Let I be all slabs tight at x*, choosing either state whenever the interval is a singleton. Every unassigned slab has positive slack at x*. In the affine subset L={x∈H:a_i·x=v_i for i∈I}, x* is already a global maximum of F over L intersected with the unit ball. Otherwise a better point there, connected by a short initial segment from x*, stays inside the slack slabs and ball, and concavity would strictly improve F inside K.

When C>0, the unconstrained maximum over that affine subset and ball is uniquely attained in projection by the projection of q_I in (2). To see uniqueness, consider full q with the omitted residual aligned for F; equality in Cauchy-Schwarz on the active-orthogonal sphere requires the unique residual vector sqrt(A/C)(u−P_Iu) (if A=0 it is zero). The projection is therefore x*, so it passes the full slab test. When C=0, F is constant J on the entire affine subset intersected with the ball because u is in the active span (and has no residual). If x* differed from the minimum-norm vector x0, then a short move toward x0 remains on the active constraints and inside the slack slabs and ball, preserves F, and strictly reduces norm owing to orthogonality of x0 to L's direction space. This contradicts the chosen minimum-norm maximizer. Thus x*=x0 and the flat test passes. In every case the enumerator retains a genuine compatible query attaining the actual global upper. Every retained state already has such a feasible unit query witness, so there can be no overestimate in the exact information model.

With exact rational products, inversion and evaluation of one active Gram subset cost O(r³) rational arithmetic operations (or submatrix inverses may be precomputed and reused), and the final radical comparisons are exact by squaring with signs. Thus O(3^r r³) arithmetic is a simple fixed-anchor-count bound per hull. It is an explicit exponential dependence on anchor count, not a general growing-r efficiency or bit-time claim. It can be reserved for ambiguous candidates or cluster centers with a small preinstalled anchor bank. The anchor observations are shared for a query, but each data row/center needs its own genuine exact b metadata; this is not a free oracle for arbitrary query-specific pairs.

## 5. Strict nonorthogonal physical example

Take dimension three, anchors a1=(1,0,0), a2=(3/5,4/5,0) (actual raw vectors (1,0,0) and (3,4,0)), candidate u=e2, and real query observation intervals [−epsilon,epsilon] for both anchors. Since q_y=(5(a2·q)−3(a1·q))/4, the exact joint upper is 2epsilon whenever 0≤epsilon≤1/sqrt(5). It is genuinely attained by the unit query q=(-epsilon,2epsilon,sqrt(1−5epsilon²)). The lower is −2epsilon. A true q=e3 is also compatible. The single a1 cap gives upper 1, and the independent a2 cap for epsilon<4/5 gives (4/5)epsilon+(3/5)sqrt(1−epsilon²). For epsilon=1/10 these are both strictly greater than the true joint upper 1/5. The latter single cap is exactly 2/25+sqrt(891/2500). Thus the correlated hull materially tightens even two nonorthogonal genuine anchor observations, not just an abstract score box. With both observations exactly zero the joint hull collapses to score 0, whereas one anchor alone need not identify it.

For actual pinned engine score intervals, form the anchor real observation intervals by §1 if those observations are actual scores. Then use the exact joint cosine hull (or rigorous outward brackets of its radical endpoints) and widen by E64(D) again for the candidate actual clamped engine score, followed by monotone exact RN32 conversion of both endpoints. These are separate error directions: observation inverse bin to real query constraints, then real candidate hull to actual requested score. Equality/ties at an engine cutoff are included. This uses only valid pinned semantics, not a real-cosine approximation assumed equal to actual f32 ranking.

The resulting per-row intervals may safely intersect the previous individual sidecar or hierarchical real center score bounds; the latter still must use an actual unit center. This is a possible exact-certification refinement with shared small anchor observations, not a benchmark or guarantee of reduced retrieval time. Exact high-bit b/G storage may not be preferable to quantized coordinates on every data set; metadata costs and true anchor reads are charged separately. No change to production software or general ANN claims are made.

## 6. Independent exact physical controls

Run `node replay.js` and compare `data.json`. Rational Gram matrices come from actual linearly independent rational unit anchor vectors, each represented by finite integer-valued binary32 stereographic raw coordinates. The replay evaluates the active-state formula with BigInt rational arithmetic, independently reconstructs every retained ambient witness using projection onto the selected actual anchors, verifies norm exactly one and all anchor slabs (with sign-aware radical bounds), and checks feasibility also by minimum-norm feasible affine-state enumeration. Direct actual rational query directions are tested against the exact two-sided hull. Independent one-anchor caps are computed and compared.

Archived: 294 geometric banks, 293 feasible and one infeasible, 37,596 active assignments and independent feasibility checks, 6,488 valid ambient witness states including eight flat states, and 599 actual feasible query directions tested. Joint upper is strictly tighter than the minimum of individual caps in 233 banks; joint lower in 232. The literal nonorthogonal example above is exact. For the actual feedback direction 72 banks emulate the earlier pinned widened f32 operation sequence in JS on genuine finite raw binary32 vectors: 216 anchor score inverse observations, including 16 canonical zero bins and eight endpoint bins, all contain the actual real cosine. Their resulting two-sided joint candidate intervals widened back to actual f32 contain all 72 actual candidate engine scores. This is an arithmetic model replay, not compiled Rust or a real-data performance benchmark. Total assertions 244,135.
