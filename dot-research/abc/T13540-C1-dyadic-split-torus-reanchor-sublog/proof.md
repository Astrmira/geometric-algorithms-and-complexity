# 258. Dyadic rather than metric doubling is enough for actual projected-torus ball nets

This packet gives a different genuine ordinary-ball subclass beyond 256–257: full-interval laws with uniformly nondegenerate binary splits. It includes explicit singular laws which are not pointwise doubling at almost any point. The method is a finite reanchoring recursion, not a substitution of a dyadic-ball lower bound for an ordinary-ball lower bound.

## 1. Setting and conclusions

Let ν_i, i=1,2, be probability laws on [0,1] having the following fixed dyadic child-ratio property: there is λ_i>0 such that for every binary dyadic interval Q, each of its two children Q' satisfies

    ν_i(Q') >= λ_i ν_i(Q).                                      (1)

Use the usual half-open convention and assign 1 to the last cell. Both child probabilities are therefore also at most 1-λ_i. In particular the laws are atomless, since the maximum cell mass at depth m is at most (1-λ_i)^m, and have full interval support. Hence closed vs half-open dyadic-cell mass does not matter.

Choose a monotone angular chart θ_i(t), t∈[0,1], with angular span at most 2 pi and fixed bilipschitz bounds on the *unwrapped* angle:

    m_i |t-u| <= |θ_i(t)-θ_i(u)| <= M_i |t-u|,
        0<m_i<=M_i<infinity.                                  (2)

The chart may cover a whole circle, identifying the two endpoints of measure zero, or any arc. As in 256, take the product of the two resulting circle laws, orthogonally embed with positive component radii a,b and a²+b²=1 into S³, and stereographically project to R³ (one can first apply a fixed spherical Möbius map). The transformed compact support must avoid the projection pole. Let μ be the resulting physical law.

Then:

* Every actual ordinary ball, both open and closed, has a cover of its supported hits by a uniformly bounded number of groups, each inside a product parameter rectangle O=O_1 x O_2, and the same ball contains an actual inner rectangle I⊂O with ν_i(I_i)>=c_i ν_i(O_i) in each coordinate. Constants depend on (1),(2), not query, precision, or mass threshold.
* The population strong ε-net size using actual support points is O(1/ε).
* For iid labelled samples coupled by prefixes, almost surely the joint empirical strong-net leading coefficient is zero, with exactly the quantification of 256 equation (1), including k comparable to ln N. The expectation upper of 256 equation (2) also holds with the new constants.

These last two assertions apply by the local rank rectangle transfer in 256. Its proof only uses a uniform constant number of outer groups and coordinatewise inner ratios; replacing four by a different constant changes the small-cell occupancy threshold and fixed alpha, not the argument.

Unlike 256 the hypothesis is not metric doubling. Unlike 257, it does not require pointwise doubling almost everywhere. Section 5 gives a strict example.

## 2. Two one-dimensional interval mass lemmas

Fix a marginal ν with child lower bound λ. Iterating (1), every depth-m descendant of a dyadic cell Q has mass at least λ^m ν(Q).

Use an oriented current dyadic interval C, with the orientation specifying the increasing-cost direction. Write prefixes as [x,x+u] for the rightward orientation; reflection gives the other case. Fix any C0>=8. All subintervals below can be taken closed, and zero-length intervals cause no problem.

**Endpoint case.** Let x be the near endpoint of C, and O=[x,x+u]⊂C. Let I=[x,x+u/C0]. For u>0 choose the same-end dyadic descendant J of C whose length h satisfies u<=h<2u (including equality u=|C|). Then O⊂J. A further m0=ceil(log_2(2C0)) same-end dyadic descendant of J has length h2^-m0<=u/C0 and is contained in I. Therefore ν(I)>=λ^m0 ν(J)>=λ^m0 ν(O). For u=0 equality is automatic.

**Local-own-cell case.** Suppose x is any point of C and O_full=[x,x+u]⊂C with u>0. Choose the dyadic depth within C whose cell length h satisfies u<=h<2u, and take the cell J of that depth containing x in the forward direction (if x is a boundary, select the cell on the forward side). Then O_full meets at most J and its immediate forward neighbor K, apart from their endpoints; if no nondegenerate forward neighbor lies in C there is only J. Let O=O_full∩J, a prefix of J starting at x but not necessarily its endpoint. Put I=[x,x+min(u/C0,|O|)]. If |O|<=u/C0, I=O. Otherwise I has length u/C0>=h/(2C0), so it contains a complete dyadic descendant D of J with length in (|I|/8,|I|/4], as in the dyadic interval lemma of 256. Its relative depth is at most a fixed m1=ceil(log_2(16C0))+1, and ν(I)>=λ^m1 ν(J)>=λ^m1 ν(O). The entire neighbor K, if used, is a dyadic cell within C, and its near endpoint lies on O_full. If O_full touches only the far cell at its near endpoint, that endpoint is already in closed J, so no additional group is needed. If x lies at the far endpoint of C then u=0; no positive-length cell selection is made.

In both cases the inner interval begins at the anchor and extends at most u/C0 in the increasing-cost direction. The mass comparisons are solely whole-dyadic-descendant comparisons inside a selected cell, not statements about arbitrary-centered metric balls. If the endpoint case is applied to a clipped part of C whose near endpoint remains x, it is unchanged since all the selected shorter descendants lie within the outer prefix.

## 3. Cap costs and a recursion which terminates after at most two reanchorings

By the genuine inverse stereographic cap identity of 256, every physical ball is equivalent on the torus to

    f_1(t_1)+f_2(t_2) < H  or <= H,
    f_i(t)=A_i (1-cos d(θ_i(t),alpha_i)), A_i>=0,              (3)

where d∈[0,pi] is the short circular angular distance. Split each angular chart at the cost extrema alpha_i and its antipode, and at the chart endpoints. Each resulting closed parameter interval Γ_i has constant monotone orientation for f_i. There are at most four such intervals per coordinate, and if A_i=0 take just the entire chart. Their endpoints may overlap; this is harmless for covering supported hits. Along a nonconstant branch orient parameters toward increasing cost, so a forward displacement increases angular distance to alpha_i and stays within [0,pi].

Consider any state consisting of a Cartesian product of current dyadic cells C_i, intersected coordinatewise with the fixed original branches Γ_i; initially C_i=[0,1]. Empty intersections are discarded. Let x_i be the near endpoint (minimum cost point) of the respective clipped interval. Such points are genuine support points by full interval support. Mark a nonconstant coordinate fixed if x_i is the near dyadic endpoint of C_i; constant coordinates can always be considered fixed. Other coordinates are unsettled.

The surplus for the state is

    T=H-f_1(x_1)-f_2(x_2).

Discard if T<0 in the closed case or T<=0 in the open case. For each nonconstant coordinate let u_i be the largest forward displacement within C_i∩Γ_i at which

    Δ_i(u)=f_i(x_i+oriented u)-f_i(x_i) <= T.

This exists by compactness and monotonicity, and every actual cap hit in this state has displacement <=u_i (because its two cost increments are nonnegative). For a constant coordinate its entire clipped interval is outer and inner.

Choose C0 as an integer at least 8 max_i M_i/m_i. If u_i>0, a forward displacement of at most u_i/C0 has its angular displacement at most one eighth the angular displacement for u_i, by (2). The sine is nonnegative concave during the increase of angular distance in [0,pi]; the integral in the first eighth of a positive interval is at most one quarter the full integral, since the latter is at least half length times the maximum. As in 256 this gives

    Δ_i(s)<=T/4   whenever 0<=s<=u_i/C0.                     (4)

It also holds for u_i=0 with the sole choice s=0. Thus any product of such inner intervals is physically contained in the actual range, since the sum of increments is at most T/2, with strictness whenever T>0 for the open convention. This key margin reserve uses the true cap, no local Taylor expansion.

For every fixed nonconstant coordinate apply the endpoint lemma of section 2 to O_i=[x_i,x_i+oriented u_i]; retain this outer interval and its inner prefix of length u_i/C0. For an unsettled coordinate with u_i=0 retain the singleton outer/inner together with its unchanged dyadic cell. For an unsettled coordinate of positive u_i apply the local-own-cell lemma. Its whole outer prefix O_full splits into the own-cell piece in J and, only if there is a positive-length forward neighbor piece, the piece in K. The own-cell piece already has a valid true inner prefix and comparable mass, at the current surplus. Take all Cartesian choices of own/neighbor pieces in the unsettled coordinates; the fixed coordinates do not split.

The choice with no neighbor piece is a terminal group: the product O with each inner interval furnished above contains its covered hits, the inner product I is contained in the physical cap by (4), and each mass ratio satisfies a uniform bound from section 2. The possibility that O also contains some nonhits does not matter.

For each choice with at least one neighbor piece, start a new state rather than using the old surplus. In every coordinate choosing a neighbor piece, set C_i=K_i. The near endpoint of K_i lies within the original clipped branch, because the forward piece is nonempty and was reached by the interval from x_i. Thus the new minimum-cost anchor is exactly that near *dyadic endpoint*; that coordinate is now fixed for all descendants. In unset coordinates choosing the own piece set C_i=J_i (if u_i=0 keep C_i); the anchor remains the same because J_i includes the original near point x_i in the forward orientation. In already fixed coordinates retain C_i and the anchor. The clipped branches Γ_i themselves never change. Every original hit in the chosen product of pieces lies within the new state's domain. Recompute its exact surplus T from the new anchors and repeat. The new state might contain additional true hits not in the earlier piece; this is permissible. Its inner ranges are always independently tested by its own valid surplus. No false label is accepted merely because of cell membership.

On each recursive branch at least one previously unsettled coordinate becomes fixed at an endpoint, and previously fixed coordinates never change their cells or near anchors. There are only two coordinates. Thus the depth of reanchoring is at most two, with at most four choices at every state. Every hit belongs to some terminal group: at a state its actual coordinates lie in the split cover, and after at most two recursive steps all remaining positive-length coordinates are fixed or the no-neighbor terminal branch has been taken. A uniform bound on the total terminal groups, for example 4²(1+4+16)=336, follows from the initial branch pairs and the recursion tree. The per-coordinate mass constants are the minimum of the two lemmas with λ=λ_i. These constants are independent of all chosen dyadic depths and of T, including arbitrarily small clearances.

The argument uses closed intervals to cover exact endpoint hits, including T=0 in the closed convention. Closed overlap at cell boundaries does not lose any label. In the open convention T>0 and every inner product is strictly included by (4). Zero-length outer/inner choices have equal mass zero and fit the small-outer empirical repair (an adaptive query can meet such a rank singleton). Constant-cost coordinates retain their entire clipped interval. This proves the first assertion in section 1.

## 4. Rank transfer with no metric doubling hypothesis

Map each marginal to its uniform rank using the same generalized inverse procedure in 256. Parameter intervals become rank intervals, and O_i,I_i remain nested with the proved mass comparison. Each terminal group is covered by its O, and true product I remains in the actual ball. The rank rectangle D and its deterministic bounded padded neighborhood W(D) of 256 therefore exist with constants depending on the new fixed ratios. The digital population net hits any range of mass ≥ε by selecting a group of mass at least ε divided by the group bound; it is an actual-support strong net of O(1/ε) points.

For iid prefixes the same repair proof applies word for word except the at-most-four groups are now at most G*=336. In a dyadic (M,K) window a group of a k-heavy trace holds >=K/G* sample labels. Small O is covered by at most nine depth-total L cells, so use K/(9G*) as the overfull-cell threshold and choose alpha small enough that 16 alpha remains a fixed small fraction of 1/(9G*). The large-cell repair, W(D), and the ordinary planar strong rectangle net are unchanged. All binomial tail, leave-one-out, coupled-prefix dyadic Markov/Borel–Cantelli arguments use only these constants. Thus the expectation and almost-sure joint empirical conclusions follow, including all k near ln N. No approximation of metric counts by dyadic counts or unproved relative sample regularity is invoked.

This also proves directly the same finite local-rectangle property for d fixed separable monotone costs on a product of d dyadic-split laws when (4) is strengthened to the per-coordinate margin T/(2d) by enlarging the fixed shrink factor: the recursion depth is at most d. The population digital-net transfer extends in fixed dimensions where the usual digital grid with all split profiles is used. The empirical sublog conclusion from this proof requires a sublogarithmic rectangle/box strong-net theorem in the rank dimension (d=2,3 are the relevant known cases); the asserted R³ physical result here uses d=2. No high-dimensional generalization of the physical embedding is needed for the proof.

## 5. A singular full-support law which is dyadic-doubling but almost nowhere pointwise doubling

Fix p>1/2, q=1-p>0. Let ν be the law of a binary real with iid bits, probability p for digit 0 and q for digit 1. Then (1) holds with λ=q, support is all of [0,1], and the law is singular to Lebesgue: the strong law of large numbers gives digit-0 frequency p on a set of full ν measure while the same set is Lebesgue-null. Atomlessness follows from the child bound above.

For a word of prefix P, consider the neighboring depth-(|P|+m+1) dyadic intervals L,R whose binary suffixes are 0 followed by m ones, and 1 followed by m zeros, respectively. They are consecutive numbers of the same width h. The exact mass ratio is

    ν(R)/ν(L) = q p^m/(p q^m) = (p/q)^(m-1).                 (5)

For a typical ν-observation x, for every m the finite pattern consisting of 0, m ones, and the subsequent four bits 1011 occurs infinitely often (apply independence to disjoint blocks and Borel–Cantelli, then intersect the countably many m). If an occurrence begins immediately after prefix P, x lies in L with fractional position in [11/16,12/16], off the exact dyadic endpoints almost surely. Its distance to the right endpoint is between h/4 and 5h/16. The closed real-line interval B(x,h/4) lies in L, while B(x,h/2) covers the first h/8 of R (indeed reaches at least 3h/16 into R). The first h/8 of R is its leftmost depth-three descendant, of mass p³ ν(R). Thus

    ν(B(x,h/2))/ν(B(x,h/4)) >= p³ (p/q)^(m-1).

Choose m increasing and occurrences arbitrarily far along the bit sequence; h→0 and the ratios tend to infinity. Hence at ν-almost every x the pointwise-doubling limsup is infinite.

Under the linear angular chart t→2 pi t modulo the endpoints, the law on the circle also fails pointwise doubling almost everywhere. A fixed interior point has arbitrarily small neighborhoods not wrapping at the cut. For an angular interval of sufficiently small radius r, its equivalent chord radius is 2sin(r/2). Doubling that chord radius produces an angular radius at least 2r, since arcsin is increasing and convex with value zero at zero. Thus the same unbounded angular doubling ratios force unbounded chord ratios. The same conclusion holds for a fixed affine angular chart onto a proper arc. Taking two independent copies of this law and actual projected orthogonal torus balls, theorem 1 applies even though the pointwise-doubling condition of 257 fails in both marginals at almost every point.

This is a genuine separation of sufficient hypotheses. It does not assert that every Borel law admits a dyadic tree as in (1), nor that dyadic child bounds follow from pointwise doubling. In particular highly varying conditional splits, with ratios tending arbitrarily close to zero, are not covered by this proof.

## 6. Checks and scope

Native controls test a rational proper-arc parametrization with bounded angular derivative (θ(t)=2 arctan t), exact integer stereographic ball powers, finite exact monotone branch restrictions and dyadic endpoint recursion, interval child-mass comparisons on biased binary product weights, and the explicit adjacent-cell doubling failure. The analytic proof is uniform all queries and depths; the native controls are independent finite checks. This is a new actual homogeneous-geometry subclass, not a lower bound or unrestricted C1/C2 closure.
