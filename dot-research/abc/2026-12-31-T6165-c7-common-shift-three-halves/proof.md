# The three-halves marked-pair lower bound with one common shift and rational data

## 1. Result

The monograph's theorem on many paired widths gives \(M_{\rm pair}(N)\ge(3/2-o(1))N\) for rational cubic scores and real offsets, using potentially different forward displacements of different marked runs. We strengthen this construction: the same asymptotic lower coefficient is achievable with **one common strictly positive rational forward displacement for all selected marks, retained entering and exiting donors, rational cubic scores, and distinct positive rational offsets**. The original demand that the combined closed marked spans are disjoint is kept. In fact the offsets can be taken along one real polynomial curve through zero with rational coefficients.

This does not improve the numerical coefficient \(3/2\) in the unrestricted lower bound and does not establish an upper bound. It shows that variability of the shift and endpoint-donor changes are not necessary for the already super-one linear density.

The proof starts from the geometric shared-period guard construction in the main repository chapter 04-many-pairs-check. Its new ingredients are exact stationarity of every marked endpoint, obtained by tuning the local guard heights rather than solving different shifts, and a rationalization preserving all shared labels by a nonsingular four-by-four system for two symmetric cubic increments. It is important not to simply approximate the tuned heights and claim exact widths.

## 2. The common-shift stationary representation

For a finite cubic upper-envelope bank \(P_i\) with scalar rates \(C_i\), say an ordinary simple switch at time \(t\) is stationary if both \(P_i(t)=P_j(t)\) and \(P_i'(t)+C_i=P_j'(t)+C_j\). Suppose selected bounded strict runs all have their two ends stationary, and their closed spans are disjoint. Define for sufficiently small common \(h>0\)
\[
 F_i=P_i-\tfrac h2(P_i'+C_i),\qquad
 \delta_i=hC_i+\tfrac12 h^3 A_i .
\]
Here \(A_i\) is the cubic leading coefficient. The literal cubic identity is
\[
             F_i(x+h)+\delta_i=P_i(x)+\tfrac h2(P_i'(x)+C_i).
\]
Thus the two aligned banks have exactly the same designated switch times, donors and full strict runs for small \(h\). The reason for full-run persistence is the simple endpoint derivative signs, strict outsider margins, and the fixed linear factors at the tied endpoints of the designated comparisons; all quotient margins on the closed run and all untied margins persist. One \(h\) can be chosen below every run width and gap. This makes the actual new run the translate by exactly \(h\) of the old one. If the bank and rates are rational, choose rational \(h\). For distinct rates, both positivity (after a common increase of all rates) and distinctness of offsets hold for all sufficiently small positive \(h\). This applies to the upper envelope directly; negating all scores and offsets gives the equivalent lower-envelope version. If necessary add a common constant to the offsets to make them positive, which does not alter either envelope.

## 3. Starting from a long entire cubic word

Take \(k\) rational cubics \(G_l\) with \(L\) consecutive ordinary strict upper-envelope runs on a compact interval, with unbounded \(L/k\) available from the monograph's known cubic-envelope lower construction. Generic small rational coefficient perturbations preserve strict samples and achieve distinct leading coefficients, simple switches and no triple contacts; retained runs can be chosen after this perturbation. Translate the original time interval and write all its adjacent boundaries
\[
        0<\alpha_0<\alpha_1<\cdots<\alpha_L,
\]
where the two end boundaries lie inside the corresponding outer runs. Write \(l_j\) for the winning label between \(\alpha_{j-1},\alpha_j\). Discard every first and last occurrence of every label from consideration, retaining at least \(L-2k\) runs. If two consecutive original runs \(A,B\) are both retained, an earlier \(B\) and a later \(A\) give a strict alternating pair word \(BABA\). There can be no earlier \(A\) before the earlier \(B\), or fifth alternating occurrence, since cubic differences have at most three real roots. Thus \(A\)'s first occurrence is later than \(B\)'s. The ordered transition \(A\to B\) can appear at most once among these consecutive retained adjacencies, by the same five-alternation obstruction. Choose rational numbers \(b_l\) increasing sufficiently with first occurrence, for example positive gaps greater than two. Generic choices avoid equalities between the distinct finite linear forms \(b_l\) and \((b_A+b_B)/2\) for the distinct unordered pairs of consecutive retained labels.

## 4. The shared-period geometric guard stock

Here we give the geometric details of the existing shared-period mechanism used by the new stationarity construction. Put \(b=1/4\), \(x=t-b\), \(\sigma>0\) small rational, \(\mu=1-\sigma^2\), \(K(t)=2x^3\), and
\[
 H_l(t)=x^3+\mu x^2/2+\sigma^6 G_l(x/\sigma),\qquad
 z_i=\sigma\alpha_i,\quad a_i=b+z_i\quad(0\le i\le L).
\]
The old base boundary times are compressed near \(b\), with simple contacts at \(a_i\) for the inner boundaries and correct strict end labels. At boundary \(i\) use two translated increments
\[
       F_i(t)=(t-a_i)^3-\tau^2(t-a_i),\quad
       F_i(t-w),\qquad \tau=\sigma^8,\quad w=\tau/4 .
\]
Let \(I_i=F_i(t)+F_i(t-w)\). The starting guard score \(U_i\) satisfies
\[
                 U_i(t)-U_i(t-1)=K(t)-I_i(t).
\]
The right side has degree at most two, so this determines the nonconstant coefficients of \(U_i\) uniquely by triangular polynomial coefficient comparison. Choose its constant as follows. Put \(Q_a(t)=((t-a)^4+2(t-a)^3+(t-a)^2)/2\), and set
\[
 U_i^0(t)=Q_b(t)-Q_{a_i}(t)+C_i^{\rm height},\qquad
 C_i^{\rm height}=-(1-\mu)z_i^2/2-z_i^4/2+D_i\sigma^4
\]
with positive bounded height \(D_i\) to be tuned. Set \(U_i(0)=U_i^0(0)\). The triple consists of \(U_i,\ U_i+F_i,\ U_i+I_i\).

The identity \(Q_a(t)-Q_a(t-1)=2(t-a)^3\) is exact. If the increments were the two unperturbed \((t-a_i)^3\), the maximum of the triple relative to the common base \(x^3+\mu x^2/2\) would be
\[
 R_i=z_i x-z_i^2/2+C_i^{\rm height}-\mu x^2/2+
            |x-z_i|^3+(x^4-(x-z_i)^4)/2 .
\]
It satisfies \(R_i(z_i)=D_i\sigma^4,\ R_i'(z_i)=O(\sigma^3)\), \(R_i''=-1+O(\sigma)\) uniformly on a bounded compressed region of \(x/\sigma\) containing the \(\alpha_i\)'s. Subtracting each of the \(\sigma^6G_l(x/\sigma)\) terms leaves these limits and strict concavity unchanged. The minimum over these differences, which is the guard advantage over the base maximum, remains strongly concave in the unperturbed case. The changes in the guard polynomial coefficients and increments caused by the actual \(\tau,w\) are \(O(\sigma^8)\), after triangular solving, uniformly with the height in a fixed compact interval. This leaves the rescaled local limits at \(t=a_i+\sigma^2 y\) intact:
\[
 \sigma^{-4}(\text{guard}-\text{base})\longrightarrow D_i-y^2/2.
\]
The outer relevant guard polynomial is the start on the left and the end on the right, because both increments have the same sign far outside the \(O(\tau)\) internal bands. On each outer branch the rescaled convergence is in first derivative with respect to \(y\), uniformly for bounded \(y\) and the heights in a compact positive interval. The original base label on that side is strictly the one before or after the compressed boundary, since \(\sigma^2\ll\sigma\). Thus the two ordinary guard/base outer contacts are uniquely near \(y=-\sqrt{2D_i}\), \(+\sqrt{2D_i}\), with the correct derivative jumps, and are continuous in the height. In the rest of the compressed region outside the \(O(\sigma^2)\) neighborhoods, the strict quadratic depression prevents interference: this follows from the displayed second derivative and small \(O(\sigma^8)\) perturbation, uniformly when comparing to the actual base maximum. In particular different guard neighborhoods are disjoint. Inside the small guard neighborhood the two exact strict middle-label runs are
\[
 (a_i-\tau,a_i-\tau+w),\qquad(a_i+\tau,a_i+\tau+w).
\]
Indeed these are the two outer bands where \(F_i>0\), \(F_i(t-w)<0\) and both ties have derivative drop in the upper-envelope orientation \(2\tau^2\). All old base labels and all other triples are strictly lower throughout these two small runs including endpoints.

For period \(j=0,\ldots,q-1\) translate each local label score \(P\) to
\[
       P^j(t)=B_j(t)+P(t-j),\qquad
       B_j(t)=\sum_{m<j,\ m\ge0}K(t-m).
\]
Here the end of each triple is exactly the start of its own triple in the next period by the difference identity. Include \(H_l^j\) for \(j=0,\ldots,q\), so the next base group of one period is the first of the next. Successive base group difference \(K(t)+H_l(t-1)-H_l(t)\) has one root near the middle of the unit period: in the unperturbed case its derivative in \(x\) is \(6(x-1/2)^2+3/2-\mu>0\) globally, the root is \(x=1/2\), and the perturbation of the derivative is affine with coefficients \(O(\sigma^3)\). Global strict monotonicity and the root location persist. Therefore at each compressed region near \(t=j+b\) its designated old base group is strictly above the other copies of every old label. All earlier triple increments are positive there and all later triple increments negative, because their local real roots lie near their own compressed boundaries. The shared starts/ends consequently dominate every other period's private labels through successive comparisons. These facts give the exact desired local runs, not just a sample-word construction. The full-axis behavior outside the marked regions is irrelevant.

The label count is
\[
       N_0=(2q+1)(L+1)+(q+1)k .
\]
Indeed every boundary has three scores per period with adjacent end/start sharing. There are \(k(q+1)\) distinct old base labels. There are no unintended identities in the ideal bank: leading coefficients of the starts, middle, ends modulo the period increment two are \(2z_i+w,2z_i+w+1,2z_i+w+2\); old leading coefficients are \(1+\sigma^3\operatorname{lc}(G_l)\). For fixed base data, all \(z_i>0\) are distinct and of order \(\sigma\), whereas the base leading perturbations are of order \(\sigma^3\). For sufficiently small \(\sigma\) these leading coefficients are distinct except the intended shared endpoints.

## 5. Tuning the heights for a single stationary rate assignment

Use the upper-envelope convention. If \(P\to Q\) is a simple actual upper switch, its positive derivative increase is \(Q'-P'>0\); stationarity requires a scalar-rate *decrease* by this amount. Set
\[
            C_{H_l^j}=\sigma^2 b_l-jd_0,\qquad d_0=4\tau^2 .
\]
For each triple, let its start scalar rate be \(c_i-jd_0\), its middle rate \(c_i-jd_0-2\tau^2\), and its end rate \(c_i-(j+1)d_0\). So both internal endpoints of both middle-label runs are automatically stationary, and shared end/start rates agree across periods.

For each boundary \(i\), denote by \(d_-(D_i)>0\) the actual derivative increase when the left old base owner meets the guard start, and by \(d_+(D_i)>0\) that when the guard end meets the right old base owner. Translation and the common prefix polynomial \(B_j\) keep the same derivative differences in all copies. The outer contact analysis gives, uniformly on compact positive height intervals,
\[
        d_-(D)/\sigma^2\longrightarrow \sqrt{2D},\qquad
        d_+(D)/\sigma^2\longrightarrow \sqrt{2D}.
\]
These two functions are continuous in \(D\) for sufficiently small fixed \(\sigma\): the simple roots for the start and end differences persist, by their nonzero derivative and the uniform rescaled limit. At a boundary with both adjacent original runs retained, let \(l,r\) be their left and right labels. As in Section 3, \(b_l>b_r\). The exact needed equality for one consistent scalar rate on the shared triples is
\[
       d_-(D_i)+d_+(D_i)=\sigma^2(b_l-b_r)-d_0 .          \tag{1}
\]
For small fixed \(\sigma\) it has a positive real solution by the intermediate value theorem: bracket \(D_*=(b_l-b_r)^2/8\) by two fixed strictly positive values on either side, use the uniform limit and \(d_0/\sigma^2\to0\). The chosen heights remain bounded and converge to \(D_*\) as \(\sigma\to0\). Set \(c_i=\sigma^2 b_l-d_-(D_i)\); by (1) this also satisfies \(c_i-d_0=\sigma^2 b_r+d_+(D_i)\). For a one-sided retained boundary, choose any fixed positive \(D_i\), and set \(c_i\) using just its retained-side equation. For a boundary with neither side retained, choose both freely. Thus every marked old base run left after inserting the triples has both ends stationary, as do the two middle-label runs of every triple.

The ideal initial guard rates divided by \(\sigma^2\) tend to \((b_l+b_r)/2\) in the two-sided case. All such forms are distinct from one another and from the \(b_l\)'s by the first-occurrence choice in Section 3. Select the other positive heights and free rates so that their distinct limiting values \(b_l-\sqrt{2D_i}\) or \(b_r+\sqrt{2D_i}\) (or freely chosen values) avoid that finite list and one another. Within each chain, successive rates decrease strictly by \(2\tau^2>0\), with exactly shared labels at the boundaries. For fixed finite \(q\) and sufficiently small \(\sigma\), every different label therefore has a distinct scalar rate. All these choices can be made generically with positive or negative rates; a common constant increase makes the rates positive without altering any equation. At this stage the tuned heights need not be rational. Simply converting this real bank gives the desired density with common shift, but rationalization is needed for the stronger statement.

## 6. Exact rational perturbation preserving every shared label and marked endpoint

Keep the old base polynomial scores and their scalar rates fixed; they are rational. (A common scalar-rate increase can be postponed.) The ideal guard chains just constructed are finite. Their small strict inequality margins, simple contacts, and order of all selected runs are open conditions. We will choose rational guard coefficients and rates arbitrarily close to them with the required stationary equalities still exact. **The perturbed chains need not retain exact period translation; only the score/rate identifier of each shared end/start must remain exact.** This is crucial to obtaining a nonsingular linear system.

For one boundary chain, suppose its current start polynomial and rate \(U,C_U\) have already been chosen rational near the corresponding ideal ones. Choose rational centers \(a,b\) close to the two ideal increment centers in this period, with \(a\ne b\). Use two new increments
\[
 Q_1(x)=\eta_1(x-a)^3-\zeta_1(x-a),\qquad
 Q_2(x)=\eta_2(x-b)^3-\zeta_2(x-b).
\]
Seek positive rational \(\eta_1,\eta_2,\zeta_1,\zeta_2\), near their ideal values \(1,1,\tau^2,\tau^2\). The two new scores are \(V=U+Q_1\), \(W=U+Q_1+Q_2\), with rates \(C_V=C_U-2\zeta_1\), \(C_W=C_U-2(\zeta_1+\zeta_2)\). Each increment has outer roots at its center \(\pm\sqrt{\zeta_i/\eta_i}\) and derivative \(2\zeta_i>0\) there. Thus the two outer bands still supply middle-label strict stationary runs under a sufficiently small perturbation: the two left outer roots stay in their original strict order, as do the two right outer roots; between each such pair of roots \(Q_1>0,Q_2<0\). The other labels' strict inequalities persist.

Choose rational times \(r,s\) near respectively the ideal exit contact of this period's guard and the ideal next period's entry contact of its shared end/start. If the corresponding base run is retained, prescribe \(W(r)\) (or \(W(s)\)) and \(W'(r)+C_W\) (or \(W'(s)+C_W\)) to agree exactly with that unchanged rational old base label's score and stationary value. If not retained, choose arbitrary rational targets close to the corresponding ideal values; no stationarity constraint with that unmarked base run is needed. For the last period use the same two contacts from the continued ideal template (the unused next entry may be treated as dummy targets). For the fixed preceding \(U,C_U\), these are four linear equations in the four unknown increments' coefficients. Their literal matrix is
\[
 \begin{pmatrix}
 (r-a)^3&(r-b)^3&-(r-a)&-(r-b)\\
 3(r-a)^2&3(r-b)^2&-3&-3\\
 (s-a)^3&(s-b)^3&-(s-a)&-(s-b)\\
 3(s-a)^2&3(s-b)^2&-3&-3
 \end{pmatrix}.
\]
Its determinant, by direct polynomial expansion, is
\[
       9(a-b)^2(r-s)^2(r+s-2a)(r+s-2b).
\]
The ideal centers are in one compressed guard window; \(r\) is near its right outer contact and \(s\) is near the next period's left outer contact. Thus \(r+s-2a\) and \(r+s-2b\) both tend to one as \(\sigma\to0\); the other two differences are nonzero as well. The matrix is nonsingular in the ideal and nearby rational data. Exact rational solution of this matrix gives coefficients arbitrarily near the ideal solution by continuity. Their strict positivity persists.

Choose the first start polynomial and rate rational arbitrarily close to its ideal value. If its first entry is required stationary, choose a nearby rational entry time, approximate its nonconstant polynomial coefficients rationally and determine its constant and rate exactly by equality to the unchanged base value and stationary value at that time. This gives the needed two constraints and preserves closeness. Each subsequent step uses the preceding rational \(W,C_W\) as the exact next \(U,C_U\). It inherits any required next entry tie and stationarity from the preceding solve. For a fixed finite \(q\) the recursively defined solution depends continuously on all selected approximations, since all finitely many ideal matrices are nonsingular. Thus choose rational approximations sufficiently close to give any required final closeness of all the scores and rates. There is no claim of a uniform bit bound as \(q\to\infty\).

Do this for every boundary chain. All old base run ends previously marked stationary remain exactly stationary at the chosen rationalized contacts. Their whole open intervals and ordinary donor signs persist: away from a small neighborhood of either endpoint the old strict inequalities have compact positive margins; near each simple exact tie the correct derivative sign and outsider margins persist. The two internal middle-label runs of each triple remain actual strict stationary runs by the factored cubic argument. Every intended end/start sharing is **exactly** one rational polynomial and one rational rate. Distinctness of rates and polynomials is an open condition in the finite ideal bank outside the intentionally identified labels, hence also persists.

The proof uses rational coefficients and rates but does not need the internal square-root contact times to be rational. Their algebraic identities guarantee exact stationarity. Finally apply Section 2, choosing a common rational small \(h>0\), to this rational midpoint bank. For a whole interval of such small \(h\) all equal widths, retained donors and disjoint combined spans are exact, and \(\delta_i(h)=hC_i+h^3A_i/2\) is the promised common polynomial parameterization. Shift all scalar rates by a common constant if necessary to make actual offsets positive. Distinct rates guarantee distinct actual offsets for sufficiently small \(h\).

## 7. Count

For every chosen period there are \(2(L+1)\) exact internal middle-label marks and at least \(L-2k\) old base marks. The internal two marks in each guard are separated by their fixed positive gap, different guard neighborhoods have disjoint closures, old selected runs are between them, and different periods' entire selected regions are separated. Thus all selected spans have positive gaps in the finite midpoint stock. Rationalization and then the sufficiently small common shift preserve this property.

We have proved for every integer \(q\ge1\), with a suitable sufficiently small rational \(\sigma\) and rationalized guards,
\[
 N_0=(2L+2+k)q+L+1+k,\qquad
 M\ge(3L+2-2k)q .
\]
Fix a long base word, then take \(q\) arbitrarily large; \(\sigma\) and the rational approximation precision may depend on that finite \(q\). As \(L/k\to\infty\), the ratio tends to \(3/2\). To cover arbitrary sufficiently large label counts, choose for a fixed base word the largest \(q\) fitting \(N_0\le N\), and pad with finitely many strictly dominated translates of a previous polynomial. Give them distinct scalar rates and sufficiently low constants that neither actual bank has an additional winner in any marked interval (one may make them dominated globally by the copied label). A common sufficiently small shift again works. This proves the asymptotic lower bound with all strengthened constraints.

## 8. Replay status

The analytic proof is independent of finite controls. The accompanying replay constructs a small explicit four-label base word with 12 actual runs and four retained occurrences, including a pair of adjacent retained runs with their two-sided height constraint. It computes a high-precision real midpoint reference, rationalizes the shared guard chains through the stated four-by-four matrices, and verifies every actual marked interval and all intended shares and rates with exact rational arithmetic. For internal algebraic outer roots it uses exact rational enclosing intervals and the factorization: for \(Q_i=\eta_i(x-a_i)[(x-a_i)^2-s_i]\),
\[
 Q_i' -2\zeta_i=3\eta_i[(x-a_i)^2-s_i],\quad
 Q_i\pm\tfrac h2(Q_i'-2\zeta_i)
   =\eta_i[(x-a_i)^2-s_i](x-a_i\pm3h/2),
\]
so both aligned outer root times are exactly retained and their ordered sign comparisons are certified without floating tolerance. All outsider comparisons over the full mark intervals are exact Bernstein checks. The numerical stage only finds a reference; the final physical certificate is exact.
