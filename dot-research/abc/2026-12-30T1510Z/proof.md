# C6: exact 3+1 event facets and the slope-transfer rule at a simple kinetic collinearity

This extends the earlier true two-macro lower-hull construction beyond its generic reciprocal 2+2 contacts. A deliberate simple lower-hull collinearity creates a genuine 3+1 facet and modifies the neighboring 2+2 facets by a sharp slope threshold. The additional singleton contact is not merely an arbitrary chosen label. The result gives physical, completely characterized guarded cross-macro facets for this event, but does not yet solve the four-dimensional polynomial-saving problem.

## 1. Setup

Take at least three distinct positive rational macro parameters. Write
\[
F(t)=(2t^3/3,t^4/6),\quad
D=u^2+4uv+v^2,\quad
p=3(u+v)/D,\quad q=6/D.
\]
For a pair of distinct macros u,v the normalized macro power, after choosing its affine terms, is
\[
Q_{u,v}(t)=\frac{(t-u)^2(t-v)^2}{D}
=t^2-pF_1(t)+qF_2(t)-\ell t-c.
\]
It is strictly positive at every other macro, with double zeros at u,v. Its shared positive second derivative there is \(\kappa=2(u-v)^2/D\).

Each macro i has any distinct rational local abscissas b and rational transverse offsets \(B_i(b)=(B_{i,1}(b),B_{i,2}(b))\). With common small rational \(\lambda>0\) use actual three-dimensional sites
\[
X_{ib}=i+\lambda b,\qquad Z_{ib}=F(i)+\lambda bF'(i)+\lambda^2 B_i(b),
\qquad P_{ib}=(X_{ib},\lambda^2 Z_{ib}).
\]
Their scaled paraboloid lift is \((X,Z_1,Z_2,X^2+\lambda^4\|Z\|^2)\). The stereographic image on the unit 3-sphere has the same supported facet inventory by the usual homogeneous sphere-power transformation.

At macro u define
\[
h_u(b;u,v)=b^2-p(u,v)B_{u,1}(b)+q(u,v)B_{u,2}(b),
\]
and at macro v analogously with its own B data (the macro normal coefficients are symmetric). In formal derivatives with respect to u or v, always keep the local B data fixed at the source macro; these are normal-parameter derivatives, not derivatives of the input bank.

Assume:
* In the lower hull at u for this macro pair there is precisely one flat three-label block \(a<b<c\), with its supporting line of slope \(s_u\) strictly below every other label. All other lower-hull edges are strict two-label edges. In particular the middle triple label lies on the lower boundary, not strictly below the secant.
* Its secant residual
\[
R(u,v)=h_u(b;u,v)-\operatorname{lin}_{a,c}(h_u)(b)
\]
satisfies \(R=0\) and \(R_v=\partial_v R\ne0\). This is a simple kinetic event at parameter v.
* The lower hull of the target macro v for u has all its edges strict, and define the transfer threshold
\[
s_*=-s_u\, R_u/R_v .
\]
This threshold is not equal to the slope of any target strict lower edge. Equivalently \(h_v(d;u,v)-s_*d\) has a unique minimizer d=D_* among its labels.

## 2. Exact predicted full cross-macro inventory

For all sufficiently small positive \(\lambda\), every following four-tuple is a strict empty circumsphere contact, hence a genuine tetrahedral facet of the inscribed polytope:

1. The three event labels \(a,b,c\) in u together with the unique target label \(D_*\) in v (a 3+1 facet).
2. Any strict ordinary (nonflat) lower edge at u and any strict lower edge at v (2+2 facets).
3. For every strict target lower edge of slope \(s_v\):
   * if \(R_v(s_v-s_*)>0\), pair it with the long source edge \((a,c)\);
   * if \(R_v(s_v-s_*)<0\), pair it with both short source edges \((a,b)\) and \((b,c)\).
   These are strict 2+2 facets. The unused source alternatives do not give supported four-sets.

Add two guard sites per macro at \(t=i\pm\delta\), with \(P_t=(t,\lambda^2 F(t))\), and put \(\lambda=\delta^4\). For sufficiently small common rational \(\delta>0\), every predicted facet still holds, and **these are all guard-free facets using exactly the two macros u,v**. A guard-free facet cannot use three or more distinct macros under the same guard rule. The classification at u,v has no claim about other distinct macro pairs that fail the stated event hypotheses or facets wholly within one macro.

## 3. Local expansion and the transfer formula

Write the actual power equation as
\[
X^2+\lambda^4\|Z\|^2-p_\lambda Z_1+q_\lambda Z_2-\ell_\lambda X-c_\lambda=0.
\]
Its restriction to a macroscopic coordinate t (no local offset) is the quartic \(Q_\lambda(t)=t^2-p_\lambda F_1(t)+q_\lambda F_2(t)-\ell_\lambda t-c_\lambda\). At a local label b in macro i the exact substituted power is
\[
Q_\lambda(i)+\lambda b Q_\lambda'(i)+\lambda^2 h_{i,\lambda}(b)+\lambda^4\|Z_{ib}\|^2,
\qquad
h_{i,\lambda}(b)=b^2-p_\lambda B_{i,1}(b)+q_\lambda B_{i,2}(b).
\]

For the proposed 3+1 facet, solve the four contact equations on u's triple and v's singleton. Perform constant linear row operations except for the indicated scale divisions: retain one value equation at u; subtract the two endpoint labels a,c and divide by \(\lambda(c-a)\); subtract the interpolation of the two endpoint equations from the equation at b and divide by \(\lambda^2\); retain the value equation at v. The resulting system has a coefficient matrix analytic in \(\lambda\) near zero. The limiting conditions are the two macro values zero, the source tangent condition, and the source secant-residual condition \(R=0\).

The limiting matrix is invertible. To see this, differences of two coefficient solutions correspond to a polynomial Q of degree at most four with no \(t^2\) coefficient. The macro value equations impose Q(u)=Q(v)=0, reducing to a two-dimensional linear space. A basis of this space is \(\partial_u Q_{u,v}\), \(\partial_v Q_{u,v}\): both have no \(t^2\) term and vanish at u,v, and their derivatives at u,v respectively are \((-\kappa,0),(0,-\kappa)\), proving independence. These derivative identities follow by differentiating the double-root equations of \(Q_{u,v}\). The homogeneous tangent condition Q'(u)=0 therefore leaves only a scalar multiple of \(\partial_v Q_{u,v}\). The remaining homogeneous local secant equation is precisely that scalar times \(R_v\), nonzero unless the scalar is zero. This proves invertibility, so the actual coefficients for small lambda are analytic and converge to the original macroscopic power. It also proves the actual four contacts are affinely independent in ordinary three-dimensional site coordinates: the original unscaled contact coefficient matrix has rows proportional by a nonsingular fixed column scaling at each lambda to the affine-site rows.

Write \(Q_\lambda=Q_{u,v}+\lambda L+O(\lambda^2)\). Differentiate the same four scaled equations at lambda zero. They give
\[
 L(u)=L(v)=0,\qquad L'(u)=-s_u,\qquad
 \text{linearized source secant residual of }L=0.
\]
In the tangent equation the first correction is the source chord slope \(s_u\), because \(h_u\) is the flat supporting line on the three contact labels. The norm correction after secant scaling is \(O(\lambda^2)\) and has no linear term. Express L in the basis above and solve using \(R_v\ne0\):
\[
 L=\frac{s_u}{\kappa}\partial_u Q_{u,v}
 -\frac{s_u R_u}{\kappa R_v}\partial_v Q_{u,v}.
\]
In particular
\[
 L'(v)=s_u R_u/R_v=-s_*.
\]

At any other source label, subtract the actual zero contact interpolation through a,c and divide by \(\lambda^2\). The limiting residual is its strictly positive original h_u secant residual. At target label z distinct from the contacted singleton d, subtract the value at d and divide by \(\lambda^2\). The limit is
\[
[h_v(z)-s_*z]-[h_v(d)-s_*d].
\]
For d=D_* this is strictly positive by uniqueness. If a different singleton is chosen, the comparison against D_* is strictly negative, so it cannot be a full supported lower face. Third macros retain positive power by the macroscopic quartic. This establishes the unique strict 3+1 facet and the target singleton transfer.

## 4. The 2+2 threshold rule

For a proposed 2+2 contact solve the usual four equations, using each within-macro endpoint subtraction divided by \(\lambda\) times the abscissa difference. The limiting matrix is invertible: the homogeneous difference polynomial would have double roots u,v, so would be a multiple of the quartic \((t-u)^2(t-v)^2\), whose \(t^2\) coefficient D>0 forces that multiple to vanish. The first correction L now has both slopes:
\[
 L(u)=L(v)=0,\qquad L'(u)=-s_u,\quad L'(v)=-s_v,
 \qquad L=(s_u\partial_u Q_{u,v}+s_v\partial_v Q_{u,v})/\kappa
\]
when the source pair is one of ab, bc, ac (all share the same event slope). The normalized residual at b relative to ac is initially zero. Its first correction has sign
\[
\operatorname{sign}\bigl(s_u R_u+s_v R_v\bigr)
=\operatorname{sign}\bigl(R_v(s_v-s_*)\bigr).
\]
This follows by differentiating the h residual using the correction coefficients supplied by L. The actual secant residual divided by \(\lambda^2\) is thus \(\lambda(s_u R_u+s_v R_v)/\kappa+O(\lambda^2)\). If the source pair is ab, the omitted c's residual has the opposite sign, since it is the negative multiple \(-(c-a)/(b-a)\) of the residual of b relative to ac; for bc the omitted a's residual is the negative multiple \(-(c-a)/(c-b)\). These are exact interpolation identities at every lambda. All other source comparisons and all target noncontact comparisons have positive constant limiting normalized secant residuals; the other macros have positive limiting macroscopic powers. The sign hypothesis \(s_v\ne s_*\) yields the stated strict 2+2 alternatives. In particular there can be no facet containing that triple AND both vertices of a target edge. For ordinary strict source edges both limiting secant residuals are already positive, yielding their usual full pair products without needing the first correction.

This rule also explains why the extra facet links to a target vertex between the two slope regimes: the singleton minimizes \(h_v(z)-s_*z\), exactly the strict supporting-line choice at that threshold. In the general local graph the 2+2 source pairs span both alternatives around the flat block, but each particular target edge gets only the appropriate alternative.

## 5. Guard-free completeness for this event

For the finite predicted facets the contact coefficients converge with O(lambda) error. At a guard distance \(\delta\) from u or v the unperturbed macro power has positive order \(\delta^2\); other guards have constant positive limiting gaps. With \(\lambda=\delta^4\), these strict comparisons survive the O(lambda) correction. So all predicted contacts remain actual guarded tetrahedral facets.

Conversely, as in the earlier guarded-full classification, suppose any forbidden extra guard-free facet occurs along a sequence of positive delta tending to zero. Fix its main-vertex labels by subsequence, normalize its affine form in the scaled lifted coordinates to coefficient norm one and orient it nonnegative on all sites; take a convergent subsequence. Its polynomial limit on the macro curve is nonzero because \(1,t,t^2,F_1,F_2\) are linearly independent. At each contacted macro its value is \(O(\lambda)\) from a contact equality. The two guard inequalities at \(i\pm\delta\) then force its limiting value and first derivative to vanish there, by Taylor and \(\lambda/\delta\to0\). A nonzero quartic cannot have three distinct double zeros. If there are exactly two contacted macros u,v, their limit polynomial is a nonzero multiple of \((t-u)^2(t-v)^2\); nonnegativity at a third macro forces the multiple positive. Its t² coefficient is positive, so the normalized actual form can be taken in sphere-power coordinates for all sufficiently far terms.

For any two contacted labels at one endpoint macro, subtracting their secant interpolation and scaling by \(\lambda^2\) forces their h secant to be nonnegative at all labels, with equality at every additional contact in that macro. The source event assumption permits at most three contacts there (the one specified flat triple) and the target strict assumption permits at most two. A facet has at least four affinely independent vertices. Thus the only possible patterns are 2+2, 3+1, or 3+2; possible source pairs are ordinary strict edges or one of the three pairs in the event. The preceding unique contact coefficient solutions and their strict residual signs settle every 2+2 and 3+1 candidate. A 3+2 pattern is impossible because it would include one of the 2+2 patterns with a nonzero first-order residual sign at the third source label. This excludes all extras for sufficiently small delta by the subsequence contradiction.

No assumption that all facets of the polytope are simplicial was needed in this classification; the selected cross facets turn out to be simplicial by their strict support and affine independence.

## 6. Explicit rational event banks and full exact controls

The replay builds 21 rational guarded polytopes with three macros, source and target banks of 5–7 labels, deliberately setting one source flat triple of consecutive labels and other edge slopes strictly increasing. Source slopes have both signs; the transfer ratio \(t=R_u/R_v\) ranges over \(-2,-1/2,0,1/2,5/4,2,3\), allowing both signs of the event derivative and arbitrary position of the unique target minimizer.

For a consecutive equally spaced triple, \(\Delta b^2=-1\). Choose \(X=\Delta B_{u,1}\) and define \(\Delta B_{u,2}\) by the event equation \(-1-pX+q\Delta B_{u,2}=0\), i.e. \(\Delta B_{u,2}=(1+pX)/q\). Since \(D_u=2u+4v\) and \(D_v=4u+2v\), a direct derivative calculation gives
\[
 R_u=-(3X+D_u)/D,\qquad R_v=-(3X+D_v)/D.
\]
Hence \(X=(tD_v-D_u)/(3(1-t))\) realizes every rational t different from one with \(R_v\ne0\) for \(u\ne v\). Arbitrary source heights at the event satisfying the strict flat triple are obtained by choosing B_1 with that secant residual and solving B_2=(h-b²+pB_1)/q. At the target choose \(h_v(z)=(z-D_*)^2+s_*z\), with B constructed analogously; then \(D_*\) is the unique minimizer and all target edge slopes differ from s_*.

For each instance the actual scaled lifted coordinates, including guards, are rational. Clearing their denominators reduces every facet test to integer affine cofactors. The replay enumerates every four-set of main labels using exactly the indicated two macros, tests its literal 4D supporting hyperplane against every vertex (including guards and the third macro), rejects extra/nonsimplicial/vertical support, and matches the exact predicted 2+2/3+1 inventory. All 21 banks pass with micro exponent at most 16 in \(\lambda=2^{-16}\), 489 strict actual cross facets and 222,705 literal support comparisons.

## 7. The ordered-model independence exponent still has a universal lower bound of order \(N^{4/5}\)

This is an additional combinatorial restriction on a natural model incorporating all these simple events. For each ordered macro pair allow the source graph to be an ordered lower-hull path in which isolated flat three-label blocks contribute both short edges AND the long edge. More generally require only that the sum of index spans of all allowed source edges is at most \(2k_i\) for a group of size \(k_i\). For the 3+1 facets additionally allow a collection of ordered triples in each directed pair whose endpoint index intervals have disjoint open interiors, and with at most one target singleton per such triple. These constraints hold at a simple-flat event (or at several disjoint flat blocks with the same transfer hypotheses), since each block spans exactly the sum of its two short edge lengths. Extra local forbidden four-sets may contain a cyclic neighbor pair as before. The abstract bounds refer only to these cross constraints, plus such local four-sets; arbitrary additional facets are not covered.

For N total main labels set \(L=\lceil(36N)^{1/5}\rceil\). If groups of size \(<2L\) contain at least N/2 labels, simply select one label from every such group, giving at least \(N/(4L)\) and avoiding all specified 2+2 and 3+1 facets. Otherwise discard the small groups and retain large groups of total mass \(N'\ge N/2\), with number \(m'\le N'/(2L)\). Within each large group choose one uniformly random label from alternating L-long windows as in the earlier ordered-path bound. Initial sample has size at least \(N'/(4L)\ge N/(8L)\), no cyclic neighbor pair, and same-group sampled indices differ by at least L+1.

For each directed pair from group i, at most \(2k_i/L\) edges can have span long enough to have both endpoints selected. Each has probability at most \(L^{-2}\). Independent choices across macros then give expected number of wholly selected reciprocal 2+2 facets at most \(4\sum_{i<j}k_i k_j/L^6\le2N^2/L^6\).

For a selected flat triple its endpoint span is at least \(2(L+1)\); disjoint interior intervals bound eligible triples in one directed pair by \(k_i/(2L)\). A given such triple has probability at most \(L^{-3}\) and its specified target singleton, in another large group, probability at most \(L^{-1}\). Summing the resulting \(k_i/(2L^5)\) over all directed pairs gives expected bad 3+1 count at most \(N'm'/(2L^5)\le N^2/(4L^6)\).

Remove one label per wholly sampled forbidden facet. Local forbidden sets were already absent, and removals cannot introduce any constraints. The resulting independent set has some realization of size at least
\[
N/(8L)-(9/4)N^2/L^6\ge N/(16L)=\Omega(N^{4/5})
\]
by \(L^5\ge36N\).

This demonstrates that introducing these genuine simple 3+1 events does not destroy the earlier ordered-model exponent obstruction. It does **not** rule out attaining a polynomial saving (even the original ordered model allows such savings abstractly); nor does it establish that a local bank has sufficiently many transferred events to obtain one. In particular one-sided reciprocal independence proofs cannot simply ignore the new singletons, since the forbidden-side macro in a 3+1 facet may carry only the singleton. The slope-transfer mechanism must be considered explicitly for such future geometric constructions.
