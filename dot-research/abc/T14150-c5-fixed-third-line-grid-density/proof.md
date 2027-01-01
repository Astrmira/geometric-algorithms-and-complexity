# Fixed third-line obstruction for a quadratic skew-line Delaunay grid

## Exact statements and scope

Up to Euclidean similarity/rigid coordinates, any two skew lines have the form
 A(t)=(t,0,0), B(s)=(s cosθ,s sinθ,1), sinθ>0.
Here closest-point separation normalized to 1 and directions chosen with sinθ>0. Let c=cosθ, d=sinθ (letter d in this packet is sine, ambient dimension is always 3). Samples t_0<...<t_m and s_0<...<s_l lie in fixed compact parameter intervals. Every consecutive-pair cross product has a true ordinary empty circumsphere through four A/B sites; these are the original skew grid spheres. Additional sites may invalidate ANY number of original grid spheres. A grid sphere is retained if all additional sites have nonnegative powers (no extra strict interior point), enriched if at least one added label has zero power.

**Theorem 1 (fixed third-line quasiuniform bound, arbitrary discards).** Take a fixed finite collection of distinct-from-A/B third lines L_j, with fixed compact line segments. Augment by samples on the segments, retaining neither original A/B nor extra coincidences. Suppose A/B grids have O(N) intervals each, adjacent gaps bounded above and below by fixed positive multiples of 1/N; third segments' endpoints are sampled and consecutive gaps O(1/N). Then the number of retained enriched original grid spheres is O(N^{3/2}), with constants depending on fixed geometry, intervals, mesh constants and number of added lines, not number of discarded original spheres. If every added direction is horizontal in these skew-normal coordinates, the bound strengthens to O(N). Counting exact five-label triangular-bipyramid cells is a subset. No generic assumption about all old samples (they lie on lines).

**Theorem 2 (nonatomic dense limit).** More generally if max adjacent A/B gaps→0, their midpoint empirical laws weakly converge to non-atomic probabilities μ,ν on fixed compact intervals, and additional samples are dense in fixed distinct-from-A/B line segments (Hausdorff distance→0), then the fraction of retained enriched original grid spheres among all original grid cells tends to 0. This holds even discarding a quadratic fraction of base spheres; no rate unless mesh hypotheses above. For finite unions of fixed segments, apply each finite polynomial constraint. This is not a universal bound over changing supports/lines, nor a bound on all newly produced non-grid cells, nor a solution of H(16,3).

## 1. Exact grid sphere formula and tangent family

Write t=(t_i+t_{i+1})/2, s=(s_j+s_{j+1})/2, a=t_{i+1}-t_i, b=s_{j+1}-s_j. Squared-power polynomial of the grid sphere is

 Q_grid(p) = ||p||² - 2 C_grid·p + t_i t_{i+1},

 C_grid=( t, (s-ct)/d, (1+t_i t_{i+1}-s_j s_{j+1})/2 ).

The squared norm terms restrict on old line A to (u-t_i)(u-t_{i+1}), on B to (u-s_j)(u-s_{j+1}); hence exactly four contacts, all other old sites strictly exterior. Their affine independence follows from two skew line directions plus a shortest connecting vector, radius strictly positive.

In the limit a,b→0, unique sphere tangent to both old lines at parameters t,s has center

 C(t,s)=( t, (s-ct)/d, (1+t²-s²)/2 ),

 radius² r²(t,s)=||C||²-t²>0. Its power at p=(x,y,z) is

 F(t,s,p)=(1-z)t²+zs² - 2(x-y c/d)t - 2(y/d)s + ||p||²-z.

Exact correction (not merely an estimate):

 Q_grid(p) = F(t,s,p) - [(1-z)a²+z b²]/4,
 C_grid-C=(0,0,(b²-a²)/8).

Thus on fixed bounded p,t,s ranges the powers and centers/radius squares converge uniformly, with error O(max(a,b)^2). For each retained original grid sphere the added sites strictly exterior or on boundary impose actual physical signs, not arbitrary symbolic labels.

## 2. Third-line tangency polynomial and complete degeneracy classification

Let a fixed third line L=p0+u w, ||w||=1, p0=(x0,y0,z0). Define its tangency residual for limiting sphere

 J_L(t,s)=dist(C(t,s),L)^2 - r²(t,s)
         = t² - 2 C(t,s)·p0 + ||p0||² - [w·(C(t,s)-p0)]².

If w_z!=0, the degree-four part is -(w_z²/4)(t²-s²)^2, in particular coefficient s^4 is nonzero; this polynomial is never identically zero, degree exactly 4. If w_z=0, set alpha=w_x-w_y c/d, beta=w_y/d; degree at most2. Identically zero would require t*s coefficient -2 alpha beta=0. If beta=0, then w=(±1,0,0), alpha²=1. The t²,s² coefficients force z0=0 and the s coefficient forces y0=0, so L=A. If alpha=0, then w is parallel to (c,d,0) and beta²=1. The t²,s² coefficients force z0=1; the t coefficient forces x0-y0 c/d=0, exactly L=B. Conversely these two old lines are identically tangent. No other line. This distinguishes true fixed lines from degenerating families approaching old lines.

For a fixed endpoint p of an added line segment, the power F(t,s,p) quadratic cannot be identically zero, as its t² and s² coefficients sum to 1. Thus for distinct third line, J_L and both endpoint powers are nonzero polynomials. The true tangent-family envelope classification for arbitrary fixed supports is recorded separately, not needed for this line proof.

## 3. Exact residual bound at a retained extra contact

If a retained grid sphere touches a sampled third-line point p0+u_i w whose parameter is not a segment endpoint sample, let u-<u_i<u+ be its two neighbors and η the max line sample gap. Its line-restricted power is quadratic with leading coefficient1. Complete square around u*=w·(C_grid-p0) to obtain
 Q_grid(p0+u w)=(u-u*)²+J_grid, where J_grid=dist(C_grid,L)^2-r_grid².

At u_i the power equals0 and at both neighbors is >=0 (retention). Subtract the zero value:
 0 <= (u_+-u_i)[2(u_i-u*)+(u_+-u_i)],
 0 <= (u_--u_i)[2(u_i-u*)+(u_--u_i)].

Therefore -(u_+-u_i) <= 2(u_i-u*) <= u_i-u_-, so |u_i-u*|<=η/2 and -η²/4<=J_grid<=0. On bounded t,s, C_grid differs from tangent center by O(a²+b²); distance squared to fixed line and radius squared differ by the same order. It follows at any such interior contact that

 |J_L(t,s)| <= C0 (a²+b²+η²).

At an endpoint contact p_e (assumed an actual fixed endpoint label in the quantitative statement), F(t,s,p_e)=O(a²+b²) directly from exact correction. Thus under mesh O(1/N), every enriched retained grid midpoint lies in one of finitely many polynomial sublevel sets |Q(t,s)|<=C0/N², with Q either nonzero quadratic (endpoint or horizontal-line tangency) or nonzero quartic.

## 4. Elementary separated-grid sublevel count

For any fixed nonzero real polynomial Q(t,s) of total degree <=D on compact parameter intervals, and grids of O(N) labels each with spacing >=c0/N, the number of pairs satisfying |Q|<=ε (0<ε<1 sufficiently small) is

 O_Q,c0(N² ε^{1/D}+N).

Proof: if Q independent of s, factor its nonconstant t-polynomial over C, leading coefficient nonzero. Each small-value t lies within (ε/|leading|)^{1/deg} of one complex root, hence a real interval of that length around its real part; number of separated t values O(N ε^{1/D}+1). Multiply by O(N). A nonzero constant contributes none for small ε. Otherwise write Q(t,s) with degree r>=1 in s and leading coefficient a(t) polynomial degree h<=D-r. If h=0, leading coefficient fixed nonzero, factor in s for each t; each small s is near some root within O(ε^{1/r}), giving O(N² ε^{1/D}+N). If h>0, choose threshold θ=ε^{h/(h+r)}. The number of t with |a(t)|<=θ is O(N θ^{1/h}+1). For the other t, factor in s; small |Q| forces distance to a complex root <=(ε/θ)^{1/r}, giving O(N(ε/θ)^{1/r}+1) s values per t. Both exponents equal 1/(h+r)>=1/D; multiply and add to obtain bound. Constants depend on fixed polynomials, not N. No transversality required.

Midpoint spacing inherits lower bound of original gaps. Use ε=C0/N² in this lemma. D=4 yields O(N^{3/2}); D=2 yields O(N). Add over fixed finite lines and their endpoint/tangency polynomials. This proves Theorem 1 without requiring any bound on excluded cells.

## 5. Nonatomic density and compactness

Under Theorem 2, let μ_n,ν_n be midpoint empirical laws. They converge weakly to μ,ν; product laws weakly converge to μ×ν on compact rectangle. Fix an enriched retained grid-cell subsequence and one contact on a particular added segment. Extract convergent midpoint parameters (t,s) and extra contact p in that segment (finite union allows a fixed component subsequence). Exact sphere powers converge uniformly on compact support to F(t,s,·). Since extra samples dense and every original sphere retained along sequence, F(t,s,q)>=0 for EVERY q in that segment and F(t,s,p)=0. If p interior to segment, the quadratic line-restricted power has local minimum zero, hence J_L(t,s)=0. If endpoint, corresponding endpoint power vanishes. This gives limiting parameters in the compact union of finitely many nonzero polynomial zero sets.

A nonzero bivariate polynomial zero set is μ×ν-null for any product of non-atomic laws: treating as polynomial in s, outside finitely many t at common leading/coefficient zeros it has finitely many roots in s; apply Fubini and nonatomicity twice. Thus every target midpoint pair is eventually in an arbitrary ε-neighborhood of this closed zero union (otherwise compact convergent subsequence outside contradicts). Its density among all grid cells is bounded in limsup by μ×ν measure of closed ε-neighborhood by weak convergence/Portmanteau; decreases to zero as ε→0. This proves Theorem 2. No assumptions on how many excluded original cells or sphere centers survive.

## 6. Exact controls

verify.py has two independent exact parts with Python Fraction: (i) symbolically expands J_L for 567 rational line base/direction/angle tests, checks identically zero iff old line and degree-four coefficient when vertical, every endpoint nonzero; (ii) 24 fixed-line dense grid settings across rational skew angles 0/1,3/5, -5/13 cos and matching sine, both horizontal and nonhorizontal distinct third directions. The added line is tangent to limiting central sphere, sampled so a central original grid circle has a true retained extra contact (and no interior third labels). Actual adjacent grid powers evaluate against every extra label, tests exact residual identity, neighbor mesh inequality, and endpoint powers. Native PASS 7,416 actual grid cells, 4,137 excluded, 29 retained enriched, 31 interior and 1 endpoint contacts (some multiple contacts on same cell), 180,936 exact power values. These controls deliberately include true enrichments and arbitrary exclusions, not merely zero-event examples. They verify finite formulas/geometry, not the asymptotic theorem by experiment.

Raw replay is split into ordered chunks in manifest; reassemble exactly, run python verify.py and compare first JSON output line, then inspect PASS. Scope is fixed actual skew grid and fixed line supports; stronger fixed compact semialgebraic/analytic support envelope obstruction has its own proof packet.
