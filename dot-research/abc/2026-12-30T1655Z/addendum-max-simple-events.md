# Sharp quadratic number of strict isolated kinetic lower-hull events, with simultaneous true 3+1 facets

This settles the exact maximum number of simple strict lower-triple events in one unrestricted quadratic kinetic bank H_i(v)=b_i²v²+β_i v+γ_i at distinct increasing b_i. The sharp value is (k−1)(k−2), not merely the linear generic-time row-rank bound. It is also physically realized by one guarded four-dimensional inscribed source bank and one target macro per event. This is a family of true facets and an event-count result, **not** a solution of the unrestricted C6 polynomial-saving question.

## 1. A universal upper bound

For any a<b<c in the ordered set of k abscissas define
\[
R_{a,b,c}(v)=H_b(v)-\frac{c-b}{c-a}H_a(v)-\frac{b-a}{c-a}H_c(v).
\]
Its v² coefficient is (b−a)(b−c)<0, so it is strictly concave. A simple strict isolated lower-triple event is a value v at which the three labels a,b,c lie on their common affine lower supporting line, all other labels lie strictly above that line, and R has a simple root. Near this event the signs against all outside labels remain strict (including comparisons against the nearby secants through a,b and b,c, by continuity). On one side R<0, b lies strictly below the a,c chord and both ab,bc are lower edges. On the other side R>0, ac is a strict lower edge and b is not a lower vertex. Thus every such event either creates the longer edge ac by deleting b, or destroys ac by inserting b.

A given long pair ac can be credited with at most one such creation. Indeed, if a simple event deleting b creates ac at v0 and there was any earlier strict exposure of ac, then the middle residual R(v) is strictly positive both at that earlier time and at v0+ε for sufficiently small ε>0. Concavity makes it strictly positive throughout the interval between those witnesses. This contradicts R<0 just before v0. The same argument reversed in time shows at most one event destroying ac by inserting a middle b. In particular this remains valid if other nongeneric events elsewhere have occurred (we count only strict isolated simple events). Only pairs skipping at least one label can be charged. There are \(\binom k2-(k-1)\) such pairs, proving
\[
E_{\rm simple}\le 2\left[\binom{k}{2}-(k-1)\right]=(k-1)(k-2).
\]

## 2. Closed-form attaining family

Take \(b_i=16^i\), i=0,...,k−1 and \(H_b(v)=b^2(v-b)^2\). All coefficients are integers. For any a<c, polynomial division in the horizontal label d yields the exact chord residual
\[
H_d(v)-\operatorname{lin}_{a,c}(H)(d)
=(d-a)(d-c)\big[d^2+(a+c-2v)d+(v-a-c)^2-ac\big].
\]
At d=b the bracket equals
\[
(v-a-b-c)^2-\Delta,\qquad \Delta=(a+c)b+ac>0.
\]
Thus the two root times of the triple residual are
\[
v_\pm=a+b+c\pm\sqrt{\Delta}.
\]
At either time the degree-two bracket as polynomial in d factors as
\[
(d-b)(d-d'_\pm),\qquad d'_\pm=a+b+c\pm2\sqrt\Delta .
\]
We have a≤b/16, b≤c/16 and a≤c/256. Therefore
\[
\frac{\Delta}{c^2}\le\frac1{16}+\frac1{4096}+\frac1{256}=\frac{273}{4096}<\frac19.
\]
Consequently \(d'_->c/3\) and \(d'_+<2c\). Both d' values exceed b and every sampled label strictly below c, and they are smaller than every sampled label strictly above c.

The strict supporting signs now follow directly. For d<a both factors d−b,d−d' are negative and the first product (d−a)(d−c)>0; for d>c all factors are positive. For b<d<c, the products (d−a)(d−c) and (d−b)(d−d') are both negative, so their product is positive. For a<d<b the first product is negative but the second positive, so the residual is negative. None of these residuals can vanish. Hence the triple is a strict lower supporting triple at each of its two roots **if and only if a,b are consecutive sampled labels**. The roots are simple because Δ>0.

These event times are all distinct. For fixed highest label c put \(T=\sqrt{bc}\); then
\[
1\le \sqrt{\Delta}/T<17/16,\qquad
0<(a+b)/T\le17/64.
\]
The positive deviation \(v_+-c\) is in [T,(85/64)T), and the negative deviation magnitude \(c-v_-\) is in [(47/64)T,(17/16)T). For successive possible b values, T changes by factor 4, yielding disjoint same-sign intervals; positive and negative deviations cannot coincide. Different c labels have disjoint macro-time bands (c/2,2c), since \(\sqrt{\Delta}<c/3\), a+b≤17c/256, and successive c values differ by 16. A simultaneous additional flat block is also excluded: a fourth collinear contact of any triple is impossible by the explicit nonvanishing residual signs above, and another disjoint lower flat block would yield another distinct strict event time.

The number of supported triples with consecutive a,b is \(\sum_{j=2}^{k-1}(j-1)=(k-1)(k-2)/2\). Both root times are genuine simple events, so the upper bound is attained exactly for every k≥2. In particular the k-label generic-time secant-rank cap \(2(k-2)\) cannot be replaced by any linear bound valid at all distinct target times. At these specially coupled algebraic times, the bank's coefficients are still integer/rational.

## 3. Physical simultaneous realization of every event

Use the actual guarded sphere-power transfer construction of proof.md (§§1–5), which is algebraic and also applies to real rather than rational local coefficients. Normalizing the abscissa stock by 16^{k−1} preserves the closed-form analysis via a common positive scale. Translate all event times by 2 (and adjust β,γ by \(H_b(v-2)\)), so the source macro coordinate u=1 is smaller than all positive target coordinates. For each event time v_j above add one distinct target macro.

At the single common source, write
\[
B_1(b)=(4u b^2-\beta_b)/3,\quad
B_2(b)=(\gamma_b-u^2b^2+3uB_1(b))/6.
\]
Then the known exact identity \(D(u,v)h_u(b;u,v)=H_b(v)\) supplies every source flat event simultaneously. Its simple residual derivative remains nonzero after dividing by positive D, and all non-event lower edges at that pair are strict. At target v_j compute the previously proved transfer slope \(s_*=-s_u R_u/R_v\), and use a strictly convex three-label target bank with local heights \(h_v(z)=(z-2)^2+s_*z\), z=1,2,3. Choose its B data to realize those heights, e.g. \(B_1(z)=z^3\), \(B_2(z)=(h_v(z)-z^2+pB_1(z))/q\). The singleton 2 uniquely minimizes \(h_v(z)-s_*z\); no target strict edge has slope \(s_*\).

For each fixed k there are finitely many distinct source-target macro pairs and finitely many guards. The analytic 3+1 theorem gives a positive uniform common micro scale small enough that all these strict tetrahedral source-target supports are valid, including the two guards per macro at \(i\pm\delta\), with \(\lambda=\delta^4\). Their lifts correspond by inverse stereographic mapping to true facets of a four-dimensional inscribed polytope. Each prescribed facet is a strict support with affinely independent contacts, so its validity is open under perturbation of the actual three-dimensional Delaunay sites. Having fixed one sufficiently small δ and λ, one can approximate the algebraic real data by rational site coordinates preserving every one of these facets. This does not assert that the exact irrational-event equalities would hold for such rational approximants as λ tends to zero with the approximants fixed. The order of choices is fixed finite bank, small scale, then rational approximation; guard signs and all strict support inequalities survive by continuity.

The separate literal-rational control goes further than this existence argument: at k=5,6,7 it builds rational target macro parameters by exact dyadic brackets for the square-root event times, then computes rational target singleton data and directly verifies every proposed 3+1 support by integer affine cofactors against every actual site (including guards and all other target macros). This is a fixed-scale physical positive family, not an exact-rational-time replacement of every algebraic event equation and not a contradiction of the generic-time rank theorem.

## 4. Replay evidence and limits

The first replay checks the original integer attaining banks at k=5..12 and a separate rational generic perturbation of each bank. It evaluates all triple roots against every outsider with exact rational signs in the quadratic field, isolates disjoint event root brackets, verifies 432 strict events and 10,288 nonzero outsider signs in each bank collection, and in the perturbed banks checks 50,616 pairwise quadratic resultants for distinct roots. It also independently checks 276 strict all-pair exposure witnesses; the analytic upper bound is not inferred solely from these data.

The physical replay independently reports 3 actual rational guarded banks, 334 actual sites, 62 strict simultaneous 3+1 facets (12,20,30), 7,734 exact integer support comparisons, disjoint 420-bit root brackets and common guard δ=2^{-20} (hence λ=2^{-80}). All comparisons use literal rational site lifts and no floating-point hull test. The replay certifies the predicted facets, not the entire unspecified target-target or within-macro inventory.

**Limitation:** every event triple in the explicit saturating family contains an originally adjacent pair a,b; taking an alternating-label class eliminates all of its event triples. Quadratically many actual 3+1 facets alone therefore do not imply a small independent set or polynomial-saving facet transversal for arbitrary inscribed 4-polytopes. Nor is the upper event count a global bound over many independent source banks.
