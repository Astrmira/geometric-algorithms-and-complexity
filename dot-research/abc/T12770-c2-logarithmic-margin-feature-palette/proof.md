# 236. Logarithmic relative-margin envelope for finite-feature stocks

## Scope and significance

This theorem is a different mechanism from the continuum-safe convex piece decompositions of packets 229–235. It uses relative coefficient quantization and one-sided finite trace repair. Its cost is logarithmic rather than a power of the inverse cancellation margin; the price is dependence on the logarithm of the stock's feature dynamic-range logarithm. In particular it applies to all ordinary 3D ball ranges on O(log N)-bit physical coordinate stocks. It is an inverse/necessary-condition theorem, not a resolution of the unrestricted C2 full-log lower-bound question.

## 1. Finite feature model and safe palette

Let P be a finite set of N physical labels. A fixed chart consists of a subset P_l of P and a map assigning to each p in P_l a vector v_l(p) of m_l strictly positive real features, with 1<=m_l<=m for fixed m. Fixed feature rescalings by positive column factors and fixed positive per-label row rescalings are permitted; they simply transform coefficients inversely or multiply all pointwise powers by a positive number. Assume the chosen charts obey

  max_i v_l(p)_i / min_i v_l(p)_i <= D,     D>=1.

This condition need not be imposed on inter-label feature magnitudes. Let a query have an arbitrary real coefficient vector c on a chart (possibly depending on l and on the query). Its true positive trace on that chart is f_c(p)=sum c_i v_i(p)>0. On a positive label define rho_c(p)=f_c(p)/S_c(p), where S_c(p)=sum |c_i|v_i(p)>0. For a closed-query convention, any zero-power labels admitted to the true trace have rho=0 and are not counted as gamma-robust for positive gamma. The all-zero coefficient vector has no positive robust labels.

**Palette lemma.** For every 0<gamma<=1, there is a fixed finite family of approximate positive traces on each chart, of size at most

 M(gamma) <= [C_m gamma^(-1)(1+ln D+ln(1/gamma))]^m,

such that for every c one member of the palette is wholly contained in the true positive trace and contains all labels with rho_c(p)>=gamma.

Proof. For c nonzero, normalize max_i |c_i|=1 without changing its trace or margins. Fix eta<=gamma/4 with eta comparable to gamma (for example choose eta=1/H for a power of two H and gamma/8<eta<=gamma/4). Put t=2^(-E), where E is the least positive integer making t<=eta/(mD). Use the scalar magnitude grid consisting of 1 and (1+i/H)2^(-e) for integers 1<=e<=E and 0<=i<H, with zero also available. Consecutive positive grid points have ratio at most 1+eta. Its cardinality is at most 2+EH, and E=O_m(1+log D+log(1/gamma)).

Round a positive normalized coefficient down to the largest grid value not exceeding it (to zero below t). Round a negative coefficient in magnitude up to the least positive grid value not less than its magnitude, then put the negative sign back. Zero remains zero. Every rounded coefficient c'_i<=c_i. If |c_i|>=t, its error c_i-c'_i is at most eta |c_i|. If |c_i|<t, its error is at most t. At each label p, write v_min=min_i v_i(p), v_max=max_i v_i(p). By normalization S_c(p)>=v_min and v_max<=D v_min. The exact loss therefore obeys

 0<=f_c(p)-f_(c')(p)
   <=eta S_c(p)+m t v_max
   <=2eta S_c(p) <= gamma S_c(p)/2.

It follows that the approximate open positive trace is safe, and every gamma-robust label has f_(c')(p)>=gamma S_c(p)/2>0. All rounded vectors belong to the common signed coefficient grid. Counting gives the palette bound, and proves in particular

 ln M(2^(-j)) <= C_m [1+ln ln(2D)+j]       (j=0,1,...).

No lower bound on the nonzero original query coefficients, no query precision bound, and no assumption about rational features are needed.

## 2. Simultaneous shared multichart net

Allow arbitrarily many fixed charts as above, with total label incidence

 sum_l |P_l| <= Delta N,           Delta>=1.

They may overlap arbitrarily. A query has one coefficient vector in every chart where it is represented, and chart-positive traces are subsets of its actual physical trace. Assume a common bound D on the local feature ratios. Define B=1+ln ln(2D)>0. (It is bounded below by an absolute positive constant for D>=1.)

**Theorem.** For any 0<p<=1 there exists one strong net of size O_m(pN), capped at N, with the following simultaneous property. For every chart, every coefficient vector in that chart, and every 0<gamma<=1, if its gamma-robust positive label count satisfies

 N_(c,l)(gamma) >= C_m p^(-1) [ B+ln(2Delta)+ln(1/gamma) ],     (1)

then the net meets its actual positive trace. Equivalently every missed query in every participating chart obeys the reverse strict inequality at all gamma. The result permits every chart and useful gamma to be chosen after the net is fixed.

Proof. Sample each of the N labels independently with probability p. For j=0,1,... let gamma_j=2^(-j) and let
 h_j=ceil(A_m p^(-1)[B+ln(2Delta)+j+1]),
where A_m is larger than the absolute palette logarithm constant by a sufficiently large fixed factor. For every chart and every palette trace at gamma_j of size at least h_j which the sample misses, add one member of that trace. The number of eligible charts at this j is at most Delta N/h_j, since each must contain at least h_j labels. The probability of missing any eligible trace is at most (1-p)^(h_j)<=exp(-p h_j). There are at most M(gamma_j) traces per chart. Thus the expected number of additions at this j is at most

 (Delta N/h_j) M(gamma_j) exp(-p h_j)
 <= (N/h_j) exp(-2(j+1))
 <= pN exp(-2(j+1)),

by the selected A_m, B bounded below, and h_j>=1/p. Summing over j costs O(pN); only finitely many j with h_j<=N matter at all. The expected initial count is pN, so some outcome has total count O_m(pN). Every threshold-h_j palette trace is hit after repair. If a gamma-robust count is given, choose j=ceil(log_2(1/gamma)), so gamma_j<=gamma and j<=1+log_2(1/gamma). The palette lemma at gamma_j covers those labels inside a true positive trace. Enlarging the constant in (1) absorbs the ceiling and all base changes. If p=1, simply take the full stock. If (1) never fits a chart, that chart imposes no requirement; no forced additive cost for small charts or empty stocks occurs.

This shared construction is essential for many charts: it pays ln Delta rather than separate nets multiplied by Delta. It also controls the whole continuum of relative margins with one label set. In contrast to a union bound over all chart identifiers, the alteration budget uses the count Delta N/h_j of eligible charts at each level and does not introduce an extra ln(N/h_j) term.

## 3. Actual 3D ball specialization with short-bit coordinates

For a physical ball of center c and radius r in a fixed translated and orthogonal coordinate frame, its power is

 g(p)=r²-|c|²+2 sum_i c_i p_i-|p|².

Split a chart stock by each coordinate's sign in {negative,zero,positive}. There are at most 3^3 groups. On every nonempty group the features are 1, the positive values |p_i| for nonzero coordinate positions, and |p|² when nonzero. The remaining identically zero terms can be omitted; if p=0 throughout a group only the constant remains. The sign of p_i is fixed in its group and absorbed in the coefficient. This is a real physical trace, not a replacement inequality. Its margin is exactly

 rho(p)=g(p)/(|r²-|c|²|+2 sum_i |c_i p_i|+|p|²)

on strict inside labels, and zero on closed boundary labels.

If every nonzero coordinate is a rational of numerator and denominator bit length at most C log_2(2N), then absolute values lie between (2N)^(-C) and (2N)^C. The same positive feature ratio D is bounded by (2N)^(C'_C) uniformly in all groups, with a fixed coefficient dictionary size m<=5. Thus B=O_C(1+ln ln(4N)). The center and radius need not have short bit height; the palette quantizes their actual real coefficients conservatively. The same holds for any alternate fixed finite chart list satisfying its own positive feature ratio bounds after its chosen frames/column factors.

For one physical coordinate frame, the groups are disjoint. Use (1) in this constant family with Delta=1. A missed ball's total robust count cannot exceed the sum of the constant number of group bounds. Consequently, with one strong physical-label net of size O_C(pN), every missed ball q simultaneously satisfies

 N_q(gamma) < C_0 p^(-1)[1+ln ln(4N)+ln(1/gamma)]          (2)

for all 0<gamma<=1 (constants depend only on coordinate bit constant and dimension). The same with ln Delta added holds locally at every overlapping chart origin or frame with bounded D and incidence budget, grouping signs as above.

## 4. Severe power cancellation forced in a short-bit full-log hard residual

Let R=N/k tend to infinity along short-bit stocks, with 1+ln ln(4N)=o(ln R). This includes the polynomial thresholds of C1 and the critical k=Theta(log N) C2 regime. Suppose a family of actual k-heavy 3D ball traces requires at least c R ln R labels, c>0 fixed. Such hardness already implies k>=c ln R, since all N labels form a net.

One can choose p=L_R/k, where L_R=(ln R)^b for any fixed 0<b<1 with B=o(L_R) (e.g. in the polynomial-window regimes), and cap p at 1 only for irrelevant small instances. The net of (2) has cost O(R L_R)=o(R ln R). Delete all ball traces it hits. The remaining family needs at least c R ln R-o(R ln R) labels; combining any remaining-family net with the deleted-family net proves this by contradiction. For each remaining missed ball, divide (2) by its actual trace size >=k to obtain, simultaneously,

 N_q(gamma)/|q| < C_0 [B+ln(1/gamma)]/L_R.                 (3)

In particular for any fixed 0<a<b, if B=o(L_R), choose gamma_R=exp(-(ln R)^a). Then all but an o(1) fraction of the labels of **every** missed ball have relative margin <gamma_R. This is stretched-exponentially small in ln R, a much stronger necessary cancellation phenomenon than any fixed inverse polylogarithm threshold. One may use L_R=ln R / w(R) with w(R) tending to infinity sufficiently slowly, B=o(L_R), and then any ln(1/gamma_R)=o(L_R) in the same statement.

For a fixed desired exceptional mass fraction delta>0, use instead p=lambda ln R/k with a sufficiently small fixed lambda>0. Choose lambda so p<=1 and the net cost is at most (c/2)R ln R for large R, using k>=c ln R. The remaining family still needs at least (c/2)R ln R. From (2), at gamma_R=R^(-a), choose a>0 small enough that C_0 a/lambda<delta/2. Since B=o(ln R), for sufficiently large R fewer than a delta fraction of each remaining trace have rho>=R^(-a). Thus a genuine fixed power of R can be forced on arbitrarily large fixed fractions of each trace while retaining a fixed positive full-log hitting lower bound.

These inverse statements permit boundary labels of margin zero and arbitrary actual real witnesses. They do not contradict a merely polynomial nonzero sign gap obtainable from short rational bits. They do not settle whether short-bit full-log hard stocks exist. The older continuum-safe bounded-piece lower of packet 235 is consistent: here a palette member is an entire curved signomial positive range and all shared repair takes place on the finite label stock, not through a small continuum convex decomposition.

## 5. Exact control

The native replay checks one-sided dyadic coefficient grid rounding for actual ordinary integer-coordinate ball powers, including zero-coordinate groups, and verifies the exact rational loss and robust containment inequalities on many genuine physical labels. It also tests arbitrary positive feature matrices (different row scales) with coefficient ties/zero and tiny negative coefficients. The analytic palette and probabilistic alteration proofs establish universality; the finite replay is an independent arithmetic control only.
