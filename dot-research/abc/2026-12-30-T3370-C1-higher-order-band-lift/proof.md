# Higher-order guarded parallel bands: sharp true-ball lift dimensions

The two-sided guard line theorem is the first case of a sharp higher-order transfer phenomenon. A family of s thin parallel strip bands can require physical dimension \(\binom{2s+2}{2}-2\), even when any fixed bounded-degree rational map is allowed to depend on the stock, whereas this dimension always suffices by one shared polynomial lift and actual unit balls. This concerns a natural guarded high-incidence family, not every individual band table and not free nonalgebraic placement.

## 1. Moving multiple-line parameter jets

Fix an integer r≥2 and let U be a fixed real space of bivariate polynomials of degree≤d with \(d\ge r\). Suppose
\[
                         m=\dim U<\binom{r+2}{2}.
\]
For a nonvertical line \(\ell=y-\sigma x-t\), consider the restriction operator
\[
  T_r(\sigma,t)q=
        \big(\text{coefficients of }
                 \partial_y^j q(x,\sigma x+t)\big)_{j=0}^{r-1}.
\]
Its entries in coefficient bases are polynomials of degree≤d in \(\sigma,t\), and its kernel is precisely the polynomials divisible by \(\ell^r\).

This restriction is injective on U for some \(\sigma,t\). Suppose otherwise. As in the double-line proof take a maximum-rank nonzero minor on a small open parameter rectangle and solve for a nonzero analytic coefficient vector in its kernel with one free component fixed to one (if the rank is zero just take a constant basis vector). Because the full rank is constant there, this solves all restriction rows. We obtain a nonzero polynomial-valued analytic family in U, divisible by \(\ell^r\) throughout the rectangle. Expand in \(Y=y-\sigma x-t\), and let \(a\ge r\) be the first exponent whose coefficient is not identically zero over that open parameter set. Factor analytically
\[
                      q(\sigma,t;x,y)=\ell^a v(\sigma,t;x,y)
\]
and choose a parameter at which the specialized remainder is nonzero on the line.

All parameter derivatives \(q_{\sigma^i t^j}\) of total order \(i+j=u\le r\) belong to U. Their leading orders in the specialized line factor are
\[
 q_{\sigma^it^j}
   =(-1)^u a(a-1)\cdots(a-u+1)\,x^i\ell^{a-u}v
                         \pmod{\ell^{a-u+1}}.
\]
They are linearly independent: in a proposed dependence start with its highest parameter derivative order u, divide by \(\ell^{a-u}\) and restrict to the line. The leading relation is a univariate polynomial of degree≤u multiplied by the nonzero restriction of v, so the coefficients of all order-u derivatives vanish. Repeat for lower orders. There are \(\sum_{u=0}^r(u+1)=\binom{r+2}{2}\) such independent functions, a contradiction. This proof handles any generic multiplicity \(a\ge r\), not only a=r.

Consequently the maximal minors of \(T_r|U\) are not all zero as polynomials in the dual line chart. With a coefficient-orthonormal frame of U, the maximum absolute minor coefficient has a positive degree-dependent lower bound uniformly over its real frames, by continuity and compactness of the Stiefel manifold, exactly as in the earlier double-line theorem. Here the parameters in this constant are d,r,m, all fixed. Choose one nonzero minor and normalize its coefficient max to one. This gives one common nonzero dual polynomial \(F(\sigma,t)\) of degree at most \(J=md\).

## 2. Quantitative alternating-guard incidence obstruction

Let \(P\) be N distinct rational planar base labels of bit length≤B. Let \(\mathcal L\) be M actual requested lines, each with at least d+1 labels and each nonvertical L having d+1 distinct pinned stock labels. At each such pin p require r+1 actual points \(p+h a_j e_y\), where the \(a_j\) are fixed ordered distinct real numbers in a bounded interval, to have strictly alternating true signs for one normalized \(q_L\in U\). For the concrete construction below \(r=2s\) and \(a_j=j-s,\ j=0,\ldots,r\), so p itself is an included middle child. Assume p lies in the vertical guard interval; the bound also works by a fixed-factor enlargement if its distance to the guard interval is O(h). No off-line sign assumptions are needed for the incidence estimate itself.

For a normalized polynomial the magnitude of its r-th normal derivative on each guard interval is at most \(2^{O_{d,r}(B+1)}\), for \(h\le1\). The strict alternation forces at least r distinct zeros of the univariate restriction to that interval by the intermediate-value theorem. Repeated Rolle gives at least one zero of each normal derivative of order j<r in the same interval. Starting with derivative order r−1, integrate its bounded next derivative from one such zero; continue downward. This gives at the actual base p
\[
              |\partial_y^j q_L(p)|
                 \le h^{r-j}2^{O_{d,r}(B+1)},
                             \quad 0\le j<r.             \tag{1}
\]
In particular every lower derivative is \(h2^{O_{d,r}(B+1)}\)-small. This argument requires only actual strict alternating signs, not pre-set zero values or a bound on the map derivatives separately. If \(d<r\), the r strict sign changes are themselves impossible for a nonzero polynomial restriction, so the case \(d\ge r\) suffices.

Interpolate each derivative restriction on its actual rational line using d+1 distinct pins (fewer would suffice for higher derivatives). The x coordinates are distinct on a nonvertical line. Fixed-size rational Vandermonde inverses give coefficient residual ≤\(h2^{O_{d,r}(B+1)}\) in every row of \(T_r(\sigma,t)q_L\). Since \(\|q_L\|_{\rm coeff,\infty}=1\), its coordinates in the orthonormal U-frame have one magnitude at least \(1/\sqrt m\). Replacing that column by the small residual vector in each maximal minor, as in the earlier proof, bounds all minors by \(h2^{O_{d,r,m}(B+1)}\). In particular the common normalized nonzero F satisfies this at every requested line parameter. Its normalizing coefficient lower bound costs only a fixed constant depending on d,r,m.

For any original p, its dual line \(t=y_p-\sigma x_p\) is distinct from the dual line of every other stock point. If p is incident with at least J+1 requested nonvertical lines, this dual line contains J+1 rational B'-bit points with F values small, where \(B'=O(B+1)\) since directed line coefficients come from rational point pairs. There can be at most J such exceptional points p: otherwise choosing J+1 actual distinct dual lines and J+1 marks on each gives a full-column-rank evaluation matrix on degree≤J bivariate monomials. Its kernel would have to contain a polynomial divisible by J+1 line factors. A square rational submatrix inverse forces the normalized F coefficient norm to be less than one when
\[
                         h<2^{-C_{d,r,m}(B+1)}
\]
with a sufficiently large fixed constant, contradiction. Therefore
\[
                        \sum_{L\in\mathcal L}r_L
                                \le (J+1)N+JM .          \tag{2}
\]
As before, vertical queries contribute at most N and can be ignored otherwise. This rules out simultaneously rich line tables with \(r_{\min}\to\infty\) and superlinear total incidence mass for each fixed d,r,m in the stated regime. It is not a claim that all individual normalized polynomials with these approximate contacts have exact factors.

## 3. A legitimate planar band family and the physical-dimensional lower bound

Take any fixed s≥1 and r=2s. Use an actual HS rich-line planar base stock D of main note 75: its requested rich lines have at least \(k/4\) labels and transversal greater than \(|D|/2048\), so their incidence mass divided by \(|D|\) tends to infinity. For each base label p add its r+1 vertical children \(p+h(j-s)e_y,\ j=0,\ldots,r\). Choose h rational small enough to avoid label coincidences and to be much smaller than every nonzero rational off-line signed distance in the \(y-\sigma x-t\) chart. This is possible with \(h=2^{-C k}\) for any sufficiently large fixed C, since the fixed base and its slopes/intercepts have O(k) bits. One can include all nonvertical requested rich lines; vertical lines are unnecessary for the obstruction.

For line L the genuine planar query is the strict union of s parallel thin strips given by
\[
          q_{\rm band}(x,y)=
           \prod_{j=0}^{r-1}\bigl(y-\sigma x-t-h(j-s+1/2)\bigr)<0 .
                                                               \tag{3}
\]
At on-line base children the r+1 values alternate strictly, starting and ending positive since r is even. At an off-line base and all its children the absolute value of \(y-\sigma x-t\) remains much larger than rh, so (3) is positive and they are missed. The query is genuinely the union of s open disjoint narrow parallel strip intervals between successive roots; no formal sign assignments beyond the actual band sets are used. Every such band trace has exactly s selected children per on-line base label. A transversal must therefore meet the original rich-line incidence family after projection of selected children (each chosen base can count at most once). In particular these guarded tables themselves retain the critical hard rich-line hitting property up to fixed factors, although no all-scale statement for this higher-order precursor is needed.

Suppose one shared rational map into physical \(\mathbb R^D\), with fixed per-coordinate numerator and denominator degree bound e, realizes all of these actual band traces by true balls. Choose common denominator B_0 (product of the D denominators), with coordinates \(Y_\ell/B_0\), all numerator degrees≤De. The true ball power times the positive B_0² on actual labels lies in the common polynomial space
\[
 U=\operatorname{span}\{B_0^2,Y_1B_0,\ldots,Y_DB_0,
                                             \sum_{\ell=1}^D Y_\ell^2\}.
\]
This space has dimension at most D+2 and degree at most 2De. Each strict query is nonzero and may be normalized by its positive coefficient max. Thus if
\[
                         D< D_*:=\binom{r+2}{2}-2,       \tag{4}
\]
its dimension is too small by §1. Apply §2 with fixed \(d=\max(r,2De)\); sufficiently large k gives d+1 true pins per rich line. Choose the guard exponent sufficiently large in terms of the fixed dimensions/degrees. The actual band tests then contradict (2). This is independent of the rational coefficients, denominator conditioning, preservation of x,y, or whether the shared map was chosen specifically for the table.

Consequently there are finite-table families requiring at least D_* physical dimensions for uniformly bounded-degree rational transfers. If desired one can take \(h=2^{-k^2}\) in the guarded family, so the same family excludes every fixed degree bound for sufficiently large k, rather than choosing a separate guard multiplier. In that variant the base bit length still O(k), while the guard bit exponent is Θ(k²); no log-bit assertion in the guard stock's own cardinality is made for this variant.

## 4. A matching one-map physical lift in dimension D_*

The lower dimension is sharp. Consider any finite planar stock and finite family of strict s-parallel-band polynomial tests
\[
                 q(x,y)=\prod_{\ell=1}^{r}
                         (a x+b y+c-\theta_\ell),\qquad
                 r=2s,\ a^2+b^2>0,
\]
with no zero scores on that stock. The roots \(\theta_\ell\) are real and ordered for union-of-bands semantics; the construction only needs the even leading power and strict scores.

Let \(R=x^2+y^2\). On the unit circle the average of the homogeneous top-degree part of q equals
\[
                   \kappa=\frac{\binom{2s}{s}}{4^s}
                                        (a^2+b^2)^s>0 .
\]
Decompose the top homogeneous degree-r space into \(\mathbb R R^s\) and the span of the r nonconstant harmonic restrictions
\[
 g_{j,c}=R^{s-j}\Re(x+iy)^{2j},\qquad
 g_{j,s}=R^{s-j}\Im(x+iy)^{2j},
                              \quad 1\le j\le s.
\]
These are polynomial functions with rational coefficients. Independence follows from their distinct cosine and sine frequencies on the unit circle. Rotating input acts orthogonally on each c,s coefficient pair. In particular the g-basis coefficient vector of the normalized leading power \(q_r/\kappa\) has a fixed Euclidean norm, independent of the line direction and its nonzero norm. It is not zero: the directional even power is zero in its perpendicular direction while R^s is one there.

Choose a rational basis of the homogeneous degree-s polynomials \(b_1,\ldots,b_{s+1}\) such that
\[
                               \sum_i b_i^2=R^s.          \tag{5}
\]
One explicit choice is the homogeneous harmonic basis with frequencies \(s,s-2,\ldots\): for each positive frequency k use \(R^{(s-k)/2}\Re(x+iy)^k\) and its imaginary partner, whose sum of squares is R^s; if zero frequency occurs use the single \(R^{s/2}\), whose square is R^s. Multiply each such group by a nonzero rational weight and choose the group weights with sum of squares one. Rational unit vectors with every coordinate nonzero exist (e.g. a rational stereographic parameter at sufficiently small nonzero equal coordinates). This produces (5) and retains a basis because no group is scaled by zero.

Take rational polynomial bases \(f_i\) of every other homogeneous degree between 1 and r−1. The \(b_i,f_i,g_i\) together with \(1,R^s\) give a basis for all degree≤r polynomials. There are exactly \(D_*=\binom{r+2}{2}-2\) displayed nonconstant physical features. For each band score write its normalized coefficient expansion
\[
               q/\kappa=R^s+\alpha\cdot b+
                                   \beta\cdot f+\zeta\cdot g+c_0.
\]
As just proved \(\|\zeta\|^2/4=R_0^2>0\) is the same fixed constant for all line directions and offsets, depending only on r.

For one sufficiently small common positive \(\epsilon\), define the shared degree≤r physical map
\[
                       \Phi_\epsilon=
                   (\epsilon^2 b,\ \epsilon^3 f,\ \epsilon^4 g)
                                \in\mathbb R^{D_*}.       \tag{6}
\]
Its squared Euclidean norm is
\[
 \|\Phi_\epsilon\|^2
        =\epsilon^4 R^s+\epsilon^6\|f\|^2+\epsilon^8\|g\|^2.
\]
First take physical center \(C^0=(-\epsilon^2\alpha/2,-\epsilon\beta/2,-\zeta/2)\) and radius square \(R_q^2=\|C^0\|^2-\epsilon^4 c_0\). This is positive for sufficiently small \(\epsilon\) as the top center norm is the positive constant R0². Direct expansion gives
\[
    \|\Phi_\epsilon-C^0\|^2-R_q^2
         =\epsilon^4 q/\kappa+\epsilon^6\|f\|^2+
                                               \epsilon^8\|g\|^2.       \tag{7}
\]
Thus all actual score signs of the finite strict table are preserved by sufficiently small common \(\epsilon\).

## 5. One fixed radius, and rational physical coordinates

One can use the same radius \(R_0\) for every query. Keep the first two center blocks \(C_b,C_f\) from C⁰. Multiply its top center block by
\[
      \lambda_\epsilon=
       \sqrt{1+\frac{\epsilon^4 c_0-\|C_b\|^2-\|C_f\|^2}{R_0^2}} .
\]
It is positive for sufficiently small common \(\epsilon\), with \(\lambda_\epsilon-1=O(\epsilon^2)\) on the finite family. Let C denote the adjusted center. By construction \(\|C\|^2-R_0^2=\epsilon^4 c_0\). The actual fixed radius power is the right side of (7) plus
\[
                           \epsilon^4(\lambda_\epsilon-1)
                                                   \zeta\cdot g.
\]
This extra term is \(O(\epsilon^6)\) on the finite stock. Thus the strict signs again hold for sufficiently small common scale. Scaling all physical positions and centers by the same positive \(1/R_0\) gives actual unit balls. This is one fixed radius, not a radius limit argument leaving undecided near contacts.

For rational input points and strip coefficients/offsets of bit length≤B, with fixed r, each target \(q/\kappa\) at a label is a nonzero rational of polynomially bounded bit size O_r(B+1), hence magnitude at least \(2^{-O_r(B+1)}\). All coefficients and basis evaluations have magnitude at most \(2^{O_r(B+1)}\) (the fixed basis changes are rational matrices of fixed size). Choose dyadic \(\epsilon=2^{-C_r(B+1)}\) with sufficiently large constant. The margin in (7) and the fixed-radius version is then at least \(2^{-O_r(B+1)}\). The radical center factor and common unit-radius scaling can be approximated with dyadic error \(2^{-C'_r(B+1)}\), preserving signs by elementary squared-distance perturbation bounds after reserving half the margin. The source physical map can therefore be a rational polynomial of degree≤r (all basis coefficients are already rational and its global scaling may be rationally approximated); physical stock and unit-ball center coordinates have O_r(B+1)-bit rational data. These constants can depend on fixed r, and a single common \(\epsilon\) and scaling serve the entire finite table, not separate maps per strip. No one unscaled map preserving all finite tables simultaneously is asserted.

Thus the sharp dimension \(D_*\) in (4) is attained by true balls, indeed unit balls, for every finite strict band table after a common degree-r polynomial lift. For r=2,4,6 the dimensions are 4,13,26. This is a worst-case dimensional assertion within the bounded-degree rational transfer paradigm for the guarded high-incidence families, not a claim that arbitrary free geometric placements of the same abstract incidences in lower dimensions are impossible.

## Exact controls

The replay examines moving multiple-line factor jets for r=2,4,6 and multiplicities a=r,r+2 at very small rational parameters, with 98 exact independent-jet rank checks (6,15,28 independent functions per respective order). It constructs the harmonic rational SOS bases and verifies 9 basis-group square-sum checks, three full polynomial-basis rank/dimension checks, and 45 exact rotational top-center norm comparisons. For genuine r+1 guard children at distances \(2^{-8},2^{-16},2^{-30}\), with five distinct actual band line directions including both signs of slope, it verifies 1,800 exact physical variable-radius power identities and signs in dimensions 4,13,26, 1,800 common-radius signs after exact dyadic bracketing of the top-center factor, and 1,800 actual rationally rescaled unit-radius signs by the exact uniform Euclidean scaling identity. There are 495 true strict on-line alternating-guard checks, 45 center-factor and 45 common-unit-scale integer square-root brackets. The fixed squared common radii in the displayed harmonic normalization are \(1/4,17/36,131/200\) for r=2,4,6 respectively. All scores and guard signs in these tests are exact rational checks; neither the moving-jet independence theorem nor the uniform degree-dependent incidence constants rely on numerical fitting.
