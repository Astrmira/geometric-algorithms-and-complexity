# C1: every ball on a bounded saddle misses a scale

Take N sites (x,y,xy), |x|,|y|≤1. Set

    U=asinh x,  V=asinh y,  s=U+V,  t=U−V,  X=e^(s/2),  Y=e^(t/2).

Assume the logarithm of the span divided by the least nonzero difference is ≤N^C separately for X and Y, with constant lists allowed. This includes x,y rational with polynomial bit budgets: X²=(√(1+x²)+x)(√(1+y²)+y) and similarly Y² with −y. Each value satisfies a bounded-degree integer polynomial of polynomial bit height by taking the product over the two radical signs separately and clearing denominators. So does a difference by a resultant. Remove zero factors and apply the reciprocal root bound for nonzero differences.

For **all** open three-dimensional balls, with L=ceil(log₂(2N)), J=log₂(2L),

    Σ_{r=1}^N τ_r = O_C(N L²/J^(1/64)).

In particular on every fixed polynomial band [N^a,N^b], 0<a<b<1, some integer r has τ_r=O_{a,b,C}((N/r)L/J^(1/64)), by harmonic averaging. The proof also works for either sign of any linear combination of 1,x,y,xy,||p||² and for any fixed compact parameter box with a box-dependent constant. A closed-ball trace can be made strict on the sample. The characteristic axes and the differential identity below are specific; this does not settle free C1.

## 1. No long traveling interval, regardless of the other components

Use the [saddle identity](../c1-saddle-contact/README.md): for ball power F and G=F/√(cosh U cosh V),

    G_st = k G,    |k|≤3/16,     P(X,Y)=X⁴Y⁴F is polynomial of bidegree ≤(8,8).

Cut the chart into a constant grid of rectangles of s,t side lengths at most 1/2. Write e=(3/16)·(1/2)²<1/16. All arguments use full continuous rectangles even if the sample has holes. On every subrectangle the alternating corner sum of G has magnitude ≤e times its sup norm there, by integration.

Inside one grid cell decompose the open negative region into a bounded number of vertical bands l(s)<t<u(s) on intervals of s, with each endpoint constant or continuous strictly monotone. This follows in X,Y coordinates by the bounded-degree root decomposition in [128 §1](../../../notes/128_separated_polynomial_scales.md): factor the polynomial, cut at leading-coefficient, discriminant, pairwise resultant and horizontal edge events, and also at derivative events for monotonicity. Constant branches are allowed. On finitely many vertical cut lines take intervals; similarly for cell edges. The zero polynomial has no negative region.

**Claim.** In a band where both endpoints strictly increase, there cannot be three pairwise disjoint interval slices at s₁<s₂<s₃. Indeed put S=[s₁,s₃], T=[u(s₁),l(s₃)]. The middle open interval is contained in T. Each t∈T is attained both by a lower and an upper boundary over S. At the lower root G_t≤0 and at the upper root G_t≥0, so G_t vanishes somewhere over S at this t. Multiple roots do not hurt. With M=sup over S×T of |G|, integration gives |G_t|≤(3/16)|S|M throughout the rectangle. At every s∈S some root lies in T: for s≤s₂ take u(s), otherwise l(s). Integrating from that root gives M≤eM, impossible since the middle interval is negative. Reflection handles two decreasing endpoints. No claim about signs between components is necessary.

Other monotonicity patterns give nested or one-ended intervals. For the finite set of sampled abscissae in a band, the interval piercing number is consequently ≤2, by the usual greedy rule (pick just below the least upper endpoint, close enough for the finite list). The abscissae containing each chosen height form an interval by monotonicity. On that interval split the band at the chosen height. Thus each query decomposes into O(1) rectangles and regions with one constant side and just **one** monotone root graph. Truncate to the sampled abscissa hulls when necessary. After reflecting either X or Y, and removing a bottom rectangle if necessary, the latter have the form

    u≤X≤v,     c<Y<f(X),     f(u)=c, f(v)=d, f strictly increasing.         (2)

Horizontal boundary lines can be treated separately as intervals. The two stabbing heights cover all relevant slices; no requirement that these pieces be disjoint.

## 2. Every subarc has positive power growth at its starting point

Consider **any** subarc of f joining (o,z) to (o+h,z+w) in oriented X,Y coordinates. The following works also after interchanging the axes and reversing both coordinates. Let M be the sup norm of G on its bounding rectangle. Write A(X)=G(X,z), B(Y)=−G(o,Y), viewing G by change of variables. Then

    |G(X,Y)−A(X)+B(Y)| ≤ eM.

The origin corner is zero and the mixed sum estimate in s,t is unchanged by the coordinate maps. On the arc |A(X)−B(f(X))|≤eM. Since the arc spans both axes, the sup norms of A,B differ by at most eM and sum to at least (1−e)M. Each is therefore between (1/2−e)M and M. Here M>0 since a nonzero polynomial cannot vanish on an open rectangle.

Expand P(o+q,z)=Σ a_i q^i and P(o,z+q)=Σ b_j q^j, indices from 1 to 8. On the fixed compact chart the multiplier between P and G is bounded above and below by positive constants. Interpolation at nine equally spaced points on a unit interval shows that the sup of a polynomial controls each coefficient; rescaling and the triangle inequality give

    max_i |a_i| h^i ≍ M ≍ max_j |b_j| w^j.                          (3)

In particular no identically zero axial polynomial occurs for a nonconstant arc. **For a fixed start** the coefficients in (3) are fixed as h varies. Dominant indices switch only boundedly often, since h and w increase. Thus f(o+h)−f(o) is comparable to a constant times h^(i/j) on O(1) intervals with i,j∈{1,…,8}. No zero exponent, regular-gradient condition or lower bound on slope is needed.

For (2), (3) at the full length and the half length shows f((u+v)/2)−c ≥ c₀(d−c) for an absolute c₀>0: the horizontal maximum decreases by at most a factor 2⁸, and decreasing w by a factor θ≤1 decreases the vertical maximum to at most θ times its old value. This gives a central included rectangle at the lower right of fixed relative side lengths in both axes.

## 3. Transfer to the missing-scale argument

Here are the exact inputs for applying [128 §§1–3](../../../notes/128_separated_polynomial_scales.md) and [127 §§2–5](../../../notes/127_axis_ellipse_scales.md). Treat the pieces themselves as ranges. Their trace counts are polynomial with bounded VC dimension: the ranges are described by bounded-degree polynomial tests, fixed-order choices of real roots and interval endpoints. Equivalently, root order is expressible by boundedly many real quantifiers (count distinct smaller roots), hence admits fixed-complexity quantifier elimination and the usual monomial lift. All sign and tie choices are finite.

* The central rectangle costs O(NJ/r) by [120 §4](../../../notes/120_all_balls_on_digit_samples.md). Outside it either X is a fixed fraction of the width away from v, or Y a fixed fraction of the height away from c. For the latter arm use (−Y,−X) and the reversed inverse graph. Both arms obey the same estimates.
* On a group wholly to the left of v the full piece is a horizontal suffix for each eligible Y. Two suffix thresholds change order boundedly often by the bounded-degree common-factor argument of 128 §1. This includes all endpoint clips. Use the same rank split of 128 §2: early children are paid by these suffixes. In the final child the least abscissa o is in [u,v) and an eligible X>o has X−o≤(1−δ)(v−o) for a fixed δ>0. The lower part through Y=f(o) costs a rectangle or boundary interval. The remaining hits obey exactly 0<Y−f(o)<f(X)−f(o).
* Formula (3) supplies the scale comparison of 128 §3 on boundedly many intervals. In its notation H=−(i/j)log₂(X−o), A₀=−(i/j)log₂(v−o), so H−A₀≥−log₂(1−δ)/8. H spans O(N^C) since o is a sample coordinate. A power-piece endpoint affects only a bounded number of enlarged time windows as there, with single-step cost. Upper-boundary comparisons on the shared tree prefix use the **actual** root graphs on the overlap; a mark above both lower reference levels and below the other upper boundary within its horizontal span is in the other piece. The algebraic-arc comparisons again have bounded order changes. Thus the short-window nets, shifted-grid near-boundary charge and interior two-prefix estimates apply just as in 128. They do not replace actual membership by (3).

Consequently each piece family has the integrated estimate of 128. For clarity, one can take a common family of all pieces and sum the O(1) orientations. If a ball holds r sites, one of a bounded number of included pieces holds at least a fixed fraction of r. Rescaling the threshold by this constant preserves the order of the integral. All estimates use sample sites for the net.
