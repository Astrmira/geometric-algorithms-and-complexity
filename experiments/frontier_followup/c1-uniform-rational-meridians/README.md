# C1: uniform even for degenerating rational meridians

Fix a degree bound d. Let the N sites be rational Cartesian points of bit budget ≤N^C on **one surface of revolution with rationally parametrized meridian of degree ≤d**. More precisely in some Euclidean frame they are either on the axis or of the form

    (R(u) cos θ, R(u) sin θ, Z(u)),    R(u)>0,

where R,Z are ratios of real polynomials of degrees ≤d, defined at the relevant real parameters. Finitely many such charts are allowed, with a fixed bound on their number. Coefficients and frames may depend on N and on the sample, with **no** height bound, compact-moduli assumption, nonsingularity, aspect-ratio or pole-separation condition. Only existence of the representation is needed. Then, uniformly for every such sample, the all-ball strong-net numbers satisfy

    Σ_{k=1}^N τ_k = O_{d,C,chart count}(N L²/J^(1/64)),
    L=ceil(log₂(2N)), J=log₂(2L).

Thus no full logarithmic lower bound simultaneously on a fixed polynomial band arises in this class. Examples include all spheroids (arbitrary aspect ratios), circular cones, tori of revolution, graphs of fixed-degree polynomials in the radial coordinate with arbitrary coefficients, and rational meridians approaching collisions of real or complex poles. This is not a result for general sample-dependent algebraic meridians, triaxial ellipsoids of uncontrolled shape, arbitrary sheet counts, or unrestricted 3D sites. It complements [fixed meromorphic ends](../c1-cones-meromorphic-revolution/README.md): here the uniformity is in the degree alone via a different argument.

## 1. Rational tests with one shared denominator per axis

We prove a stronger parameter-plane statement. The sample consists of labels (x,y) avoiding the zeros of two shared nonzero real polynomials Q(x), S(y). The tests are

    P(x)/Q(x) + R(y)/S(y) < 0,

with all degrees ≤D fixed and numerator coefficients arbitrary per test. The precision assumption is that on each axis, the coordinates and the **shared denominator coefficients** are individually real algebraic of bounded degree and logarithmic height O(N^A) (some fixed A). Here one may equivalently use the bit length of a bounded-degree integer polynomial for each number. No common field of bounded degree for all labels is needed. This assumption is discharged in §4 for the geometric problem.

For one axis set G=P/Q. Partition the samples by the closest real part a of a complex root of Q (use a=0 for constant Q), and by side σ=±1, writing x=a+σ s, s>0. Resolve ties consistently and handle x=a as a single coordinate separately. This is a fixed bounded partition into intervals. In its cell, for every root λ,

    ½ max(s,|a−λ|) ≤ |x−λ| ≤ 2 max(s,|a−λ|).

Indeed |x−λ|≥|x−Re λ|≥s and |a−λ|≤s+|x−λ|. In particular on every subinterval of this cell with s varying by a factor ≤2 the denominator modulus varies by at most 8^D, independently of all root spacings. We need only the two fixed coordinate lists s and 1/s for each cell, independent of P. Their nonzero differences have log spread O(N^A+1), by the elementary bounded-degree height facts in §4. One can clip the cell to the hull of its sampled coordinates; Q has no zero there.

## 2. No logarithmic derivative zone

Write q(s)=Q(a+σs), p(s)=P(a+σs), T=p'q−p q'. If T≡0 then G is constant on the cell. Otherwise classify both q and T by their monomials. At a positive s call a polynomial dominant if the largest term in modulus is ≥100(D+1) times every other term. With one nonzero term the condition is automatic. In a region where both are dominant write q≈q_j s^j and T≈t_i s^i with the leading indices fixed. Then

    dG/ds = T/q²,     |dG/ds| ≍ |t_i/q_j²| s^(i−2j).

Crucially i−2j≠−1. Otherwise on the **whole complex circle** |z|=s the same monomial bounds hold: each polynomial divided by its leading term differs from 1 by ≤1/50, because deg T≤2D. Thus q has no zero on the circle and

    |(p/q)'(z) − (t_i/q_j²)/z| < ½ |t_i/q_j²|/s.

This contradicts integration around the circle: a single-valued rational derivative has zero integral along that path, whereas the main term has modulus of integral 2π|t_i/q_j²|. The argument needs neither absence of poles **inside** the circle nor lower bounds on residues.

Let e=i−2j+1. In the coordinate X=s for e>0 or X=1/s for e<0, the absolute derivative is comparable to |t_i/q_j²| X^(|e|−1) with fixed sign. Every oriented increment from o>0 of length h in that interval has magnitude

    ≍ |t_i/q_j²| h (o+h)^(|e|−1).

Integrate on the last half for increasing X, the first half for decreasing X (then h≤o). This is a maximum-of-positive-powers estimate with a bounded menu and coefficients fixed at the start.

The other intervals, where dominance fails for either polynomial, are handled directly. For each pair of nonzero monomials of distinct exponents the set where the absolute ratio lies between 1/[100(D+1)] and 100(D+1) has bounded log length. Cutting at all such endpoints gives a bounded number of pieces of fixed dominance status. Every nondominant piece lies in one such ratio interval and can be split into O_D(1) intervals of factor ≤2. Here use X=s. Split also at roots of T for monotonicity. On a subinterval from o to o±h the increment of G is

    [p(o±h)q(o) − p(o)q(o±h)] / [q(o±h)q(o)].

By §1 the denominator is comparable in modulus to |q(o)|² throughout. The sup norm of the numerator along the subinterval is comparable to the maximum of its positive-order Taylor terms in absolute value at length h, by ordinary degree-D interpolation. Since the true increment is monotone from zero, its endpoint absolute value equals its sup. This proves the same required maximum-of-powers estimate. Importantly the subdivisions are query-specific but neither sample coordinate list depends on these subdivisions. Interval endpoints can be arbitrary real clip parameters.

## 3. Integrated transfer

Take the constant number of Cartesian products of the axis lists above. Constant-axis cases are intervals after bounded splitting on the other axis. On all other pieces the two univariate terms are monotone. Proceed as in [128](../../../notes/128_separated_polynomial_scales.md): reflect axes, remove constant rectangles, and use the increasing boundary graph on partial slices. Along every subarc the two absolute increments coincide, so the maximum-of-powers bounds give positive powers with exponents in a finite menu, boundedly many switches per fixed start, and the included corner rectangle by halving the width. The estimates hold in both orientations and on inverse arcs. All membership, clipping, inverse and order-change tests are of bounded semialgebraic complexity even for varying coefficients and shifts; in particular the horizontal suffix and true shared-prefix exclusivity arguments of [127](../../../notes/127_axis_ellipse_scales.md) apply as detailed in [principal §4](../c1-principal-curvature-missing-scale/README.md). Clip to sampled hulls inside each monotone interval as needed, keeping endpoint slices separately. The two sample lists per axis have polynomial log spread, so the integrated estimate follows. Small lists may be padded outside their bounded sampled rectangles with dummy labels at separated coordinates of polynomial bit length, keeping all piece tests clipped to those rectangles. A heavy original range contains a piece with at least a fixed fraction of its hits.

## 4. Why a low-height presentation exists

For completeness we explain the fixed-dimensional sampling step, a use of [cylindrical algebraic decomposition](https://link.springer.com/book/10.1007/978-3-7091-9459-1). Take a fixed number of real global parameters Θ and a fixed number of real local variables z. Suppose for each of N labels we have a Boolean sign condition Φ_i(Θ,z) on bounded-degree integer polynomials of coefficient bit length ≤B, and some Θ satisfies every ∃z Φ_i. Then we can choose one Θ and witnesses z_i with all entries individually algebraic of bounded degree and coefficient bit length O(B+1), constants depending only on dimensions and degree.

Indeed use **one common z block** after Θ in a sign-invariant cylindrical decomposition for the union of all input polynomials. The existential conditions are separately constant on each Θ-cell, by cylindricity; no common z witness is required. Here are details of the size control. Project one variable at a time, retaining all coefficients and all minors of Sylvester matrices for each pair and for each polynomial with its derivative, including all degree truncations to handle specialization. Zero and constant polynomials are detected by coefficients. With a fixed number of projections, degrees stay bounded and bit lengths O(B+1), as each individual projection uses only bounded-size determinants of bounded-degree polynomials in fixed dimension. Over a connected sign-invariant base cell the nonzero specialized polynomials have fixed degrees and the degrees of their pairwise gcds and gcds with their derivatives are fixed by the ranks. Thus each has a fixed number of distinct complex roots. By local root continuity in disjoint disks no root can split, so multiplicities and real-root status are locally constant. A shared root cannot separate locally since that would reduce the pairwise gcd degree and distinct roots stay apart. Hence the sorted real root sections and intervening sectors provide the next stack with invariant signs, ignoring identically vanishing polynomials. This gives the needed cylindrical decomposition by induction.

Choose a sample point recursively, using root values, midpoints of adjacent roots or shifts by one in unbounded sectors (zero for the full line). At each step values have bounded algebraic degree and bit length O(B+1). To see this, a fixed number of already selected values generate a bounded-degree field. Multiplying by the product of leading integer coefficients of their defining polynomials makes them algebraic integers, and all conjugates have magnitude ≤2^O(B+1) by the root bound. Thus polynomial evaluation, clearing those boundedly many denominators, gives algebraic integers of the same conjugate bound. Taking a norm of the resulting nonzero univariate polynomial (product over embeddings, with the indeterminate fixed) gives a nonzero integer polynomial of bounded degree and that bit bound for each new root. The same reasoning applies to ordinary arithmetic, with division by a nonzero quantity via polynomial reversal for reciprocals. For a complex root one uses its conjugate too to take real parts. Nonzero numbers have absolute value ≥2^(−O(B+1)) by removing any zero factors and reversing. These facts prove the axis spread assertion in §1 as well. After choosing a feasible global cell sample, choose a possibly different lifting cell above that **same** sample for each label. The number of global and local variables never grows with N.

Finally take Θ to include the frame, meridian coefficients, and any fixed number of chart choices as a finite disjunction. Impose orthogonality of the frame. For positive-radius points use local parameters u and v with (cos θ,sin θ)=((1−v²)/(1+v²),2v/(1+v²)) or its negative. Membership in the surface is a bounded-degree sign condition after clearing denominators, explicitly requiring them nonzero. Axial membership is the alternative of lying on the axis line. We may enlarge to that whole line since the sample labels are unchanged. Hence the lemma applies with B=O_d(N^C+1). Write R=A/B₁, Z=E/D₁ in the chosen chart. Dividing the ball power by R gives

    (a+cZ+e(R²+Z²))/R + b₁ cos θ+b₂ sin θ.

The first term has common denominator A B₁ D₁², the second 1+v². Both are nonzero on their assigned labels; all coefficients of the shared denominators have the required height. Apply §§1–3 on each chart and angle choice, and use intervals on the axis. This finishes the proof.
