# A1: two adaptive exact probes versus arbitrary-rank fixed linear probes, on true unit cosine stocks

## Theorem

For every integer m≥2 there is a genuine unit-vector stock with a specified nonzero exact anchor query coordinate, residual dimension m+1, and unit-priced exact linear residual measurements, such that deterministic adaptive exact top-1 (any maximizer) has worst additional probe count **exactly two**, whereas every nonadaptive exact fixed linear probe set has count at least m+1.

The fixed-set lower holds even when arbitrary residual linear measurement directions are allowed, not just coordinate axes. The adaptive policy uses only the selector coordinate followed by at most one hidden coordinate. Thus two is the smallest possible adaptive depth at which an unbounded exact separation against fixed probes can occur: depth one is already a fixed plan.

The construction exploits nonconstant known anchor offsets, and is compatible with the previous equal-offset 2τ theorem. This is an exact reliable real-score information theorem; it does not claim physical page I/O, practical production speedup, or floating-point prescribed-ID tie behavior.

## 1. True unit stock and known anchor

Take orthogonal axes e0 (anchor), e_s (selector), and e_1,...,e_m (hidden). The query's anchor coordinate has already been measured as L=3/5. Thus every compatible physical unit query is

    q = L e0 + y e_s + sum_j z_j e_j,
    y²+sum z_j²=η², η=4/5.

The known base-plane vector is Bvec(y)=L e0+y e_s after just the selector read, of norm B(y)=sqrt(L²+y²)≥L.

Choose m distinct rational unit directions u_j in the two-dimensional base plane E=span(e0,e_s), with positive anchor component and |u_j·e_s|/(u_j·e0)<1/2. For instance the rational unit-circle parameters

    t_j=(2j−(m−1))/(5(m−1)), j=0,...,m−1,
    u_j=((1−t_j²)/(1+t_j²), 2t_j/(1+t_j²))

lie in [-1/5,1/5], have distinct selector coordinates and satisfy the ratio bound. Let

    Δ=min_{j≠l} ||u_j−u_l|| >0, ε=Δ²/32.

Choose rational a,r>0 with a²+r²=1, r sufficiently small that

    ε+rη/L < Δ²/8.

For example choose rational Pythagorean parameter p=Δ² L/(1000η), so a=(1−p²)/(1+p²), r=2p/(1+p²); p<1, rη/L<Δ²/500, and the displayed inequality follows.

The m hidden branches each have two actual unit candidates

    x_{j,+}=a u_j+r e_j,
    x_{j,−}=a u_j−r e_j.

Add finitely many **deterministic base-plane unit candidates** d_k, with no hidden components. Make them a rational angular net of the circle fine enough that for every unit base direction v some d_k·v≥1−ε. Also include each u_j among the deterministic candidates. An explicit rational net: take t=i/N over [0,1] in the rational unit-circle parametrization, rotate through the four quadrants, and deduplicate. The parametrized angle is 2 arctan t with derivative at most 2; thus nearest grid point angular error ≤1/N and cosine ≥1−1/(2N²). Pick integer N so that 1/(2N²)≤ε. All candidates are actual rational unit vectors. Their known score offsets are their e0 coordinates times L and are deliberately unequal.

## 2. At most one hidden branch needs probing after the selector read

After reading y, all deterministic scores are known exactly. Write

    B0(y)=max_k d_k·Bvec(y)≥(1−ε)B(y).

Each hidden branch's possible maximum is at most

    U_j(y)= a u_j·Bvec(y)+r sqrt(η²−y²).

If U_j(y)>B0(y), then writing v=Bvec(y)/B(y),

    a u_j·v >1−ε−rη/B(y) ≥1−ε−rη/L.

The right side is positive by our choice of parameters. Since 0<a≤1 this implies u_j·v>1−ε−rη/L, equivalently

    ||u_j−v||² < 2(ε+rη/L).

Two hidden branches both potentially exceeding the deterministic baseline would then have mutual distance strictly less than sqrt(8(ε+rη/L))<Δ, contradiction. Thus **at most one branch has U_j>B0** on every possible selector read.

The adaptive policy reads only e_s first. If no branch has U_j>B0, output the maximal deterministic candidate. Otherwise read only the competitive branch's hidden coordinate e_j, then compare its two now-exact labels and the best deterministic candidate; all other branches are certified no better than that baseline. This gives exact robust score maximum for every compatible query with worst-case at most two probes. Equality U_j=B0 poses no difficulty for any-max score semantics.

Notice this is not a bounded-rank input: the active hidden directions can be arbitrarily many. The selective candidate envelope, rather than the raw residual span, induces the small adaptive measurement tree.

## 3. Every hidden branch is genuinely active

For every j put

    y_j = L (u_j·e_s)/(u_j·e0),
    B_j = sqrt(L²+y_j²),
    z_j = sqrt(η²−y_j²).

Then Bvec(y_j)=B_j u_j. By the chosen ratio bound |y_j|<L/2, hence B_j² < (5/4)L²=9/20 <1/2. Since B_j²+z_j²=1, we have z_j>B_j>0.

Consider the two actual physical unit queries

    q_{j,+}=L e0+y_j e_s+z_j e_j,
    q_{j,−}=L e0+y_j e_s−z_j e_j.

Their best deterministic score is B_j (u_j is included). The matching hidden label has score a B_j+r z_j >B_j, since 1−a=r²/(1+a)<r and z_j>B_j. The opposite sign loses by 2r z_j>0. Every other hidden branch has its actual hidden coordinate zero, so scores ≤a B_j<B_j. Thus each matching hidden label is the unique true maximum at its own genuine unit query.

A strict maximum persists by continuity at nearby residual points just inside the ball, so every hidden label is active in the previous exact active-secant fixed-probe theorem. Projecting candidates to the residual space after the known anchor:

- x_{j,+}−x_{j,−}=2r e_j, so all m hidden axes are spanned by active differences;
- the difference of the averages of two distinct active branch pairs has nonzero selector component a[(u_j·e_s)−(u_l·e_s)]e_s, so e_s is also in this span.

Therefore the span of active score differences is the entire (m+1)-dimensional residual space.

## 4. Exact lower for arbitrary fixed linear measurements

The earlier active-secant theorem states that any fixed exact any-max plan on all compatible unit queries must span every active score-difference direction (by the fiber convexity and facet adjacency argument). Applied here it requires residual rank m+1. Each linear scalar measurement contributes at most one dimension, even if it is an arbitrary mixed direction rather than one of the named coordinates. Thus the minimum fixed probe count is at least m+1; reading a basis gives equality.

A deterministic policy using at most one probe must either stop before probing or choose a fixed first direction independent of all unknown residual reads. In either case its plan is nonadaptive in this sense. Since m≥2 implies fixed count ≥3, no exact adaptive policy can have worst count one. The policy from section 2 therefore has optimal worst count exactly two.

This is a sharper separation than the earlier three-probe constructions and has no restricted-axis caveat in its fixed-measurement lower bound. Still, all measurements are reliable exact linear projections of the actual residual query and have unit tariff; it is not a lower bound for nonlinear measurements, arbitrary per-query physical fetches, or a production ANN index.

## 5. Native checks

The executable control builds the actual rational direction stocks, rational Pythagorean hidden coefficients, and explicit finite rational deterministic angle nets. It checks the gap and coverage constants exactly, unit norms, active matching-label inequalities at the genuine unit queries, and verifies the two-probe exact policy against all candidate scores on true normalized random residual directions using algebraic radical sign comparisons. The full continuum policy and active-rank proof above do not rely on those sampled queries.

Native replay: 8 genuine unit stocks through m=80, 4,784 rational unit vectors (4,368 deterministic anchor-net candidates), max net N=411, 416 active matching branch labels, 5,172 exact angle separation pairs, 10,344 other-branch active-query comparisons, 480 normalized actual queries (88 competitive branches, 392 center-net only), 16,544 exact assertions. The full physical continuum and arbitrary-fixed-rank lower are analytical, not sampled.
