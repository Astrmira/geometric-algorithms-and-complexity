# C7: complete persistent affine-contact groups have linear whole-axis envelope words

## Theorem and scope

Fix \(N\) real polynomials \(p_i(t)=A_i t^3+B_i t^2+C_i t+D_i\) with pairwise distinct \(A_i\) (a coefficient may be zero). Suppose offsets \(d_i(s)\) have the following particular persistent contact structure: there is a single real \(\alpha\ne0\) such that for every unordered pair \(i,j\), some real \(\beta_{ij}\) satisfies
\[
 p_i(\alpha s+\beta_{ij})+d_i(s)=p_j(\alpha s+\beta_{ij})+d_j(s)
\quad\hbox{identically in }s.
\]
No contact is assumed to be a winning contact. The hypothesis means a *complete* group of pairwise affine tie branches with common time slope; arbitrary sparse graphs of affine contacts are not covered.

For every fixed \(s\), the entire strict upper-envelope word of \(p_i(t)+d_i(s)\), on the whole real time axis, has \(O(N)\) runs, including possible isolated maximum ties that split a strict run. One may take \(240N\). In fact the auxiliary planar stock is either a line plus at most one exception, or a nondegenerate quadratic graph plus at most one exception; in the latter case an exception is possible only for exactly four parabola labels (and therefore total size five). For a pure parabola bank its whole-axis winner sequence is governed by a single even quartic in the scalar label coordinate. If the relevant quartic coefficient is positive, it needs only the nearest or farthest label to a moving scalar center. If it is negative, it needs at most four bracketing labels around two moving scalar targets.

This is a new structural limitation of a plausible source of persistent non-proportional marks on cubic or higher-degree offset paths. It neither bounds the unrestricted cubic-envelope word linearly nor proves the general marked-pair linear conjecture.

## 1. Normalize and obtain rank-one and cubic difference equations

Put \(\tau=\alpha s\) and \(x=t-\tau\). The affine tie condition itself implies each offset difference is a polynomial in \(\tau\) of degree at most three with leading coefficient \(-\Delta A\). Subtract a common function of \(\tau\) and write the individual offsets as \(-A_i\tau^3+\widehat B_i\tau^2+\widehat C_i\tau+\widehat D_i\); this is possible by choosing any reference label. Common functions never affect the winner.

Define
\[
 Y_i=(B_i+\widehat B_i)/3,\quad Z_i=B_i-\widehat B_i,\quad
 W_i=C_i+\widehat C_i,\quad U_i=D_i+\widehat D_i .
\]
In this proof \(\Delta\) denotes the oriented difference of label values between any two labels, in either direction. Comparing coefficients of \(\tau^2,\tau\) after substitution \(t=\tau+\beta\) gives
\[
 \beta=-\Delta Y/\Delta A,\qquad
 \Delta A\,\Delta W=\Delta Y\,\Delta Z. \tag{1}
\]
In particular each pair has a unique real affine tie line.

If all planar points \((A_i,Y_i)\) are collinear, all these lines have the same intercept. This case is treated in section 5. Otherwise take three noncollinear points. The second identity in (1) says that on each pair the secant slope in \(W\) is the product of the secant slopes in \(Y,Z\), all over the \(A\) difference. For three points ordered in \(A\), each long secant slope is a strict weighted average of the two short slopes. The average of the two products equals the product of the averages only if one of the two short slope differences in \(Y\) or in \(Z\) vanishes: their difference is the nonzero product of both weight fractions times those two slope differences. A noncollinear \(Y\)-triple therefore has the same \(Z\)-slope on every pair. It follows that \(Z=zA+z_0\) on this triple for some real \(z,z_0\).

For every other point there is a pair from the noncollinear triple with which it is noncollinear (otherwise it lies on all three different triangle side lines, impossible). Applying the same argument with that pair shows the SAME \(Z=zA+z_0\) at the new point. Then (1) implies \(W=zY+w_0\) throughout the group.

Set \(K_i=C_i-zY_i/2\). The remaining constant coefficient of the affine tie, using the just-proved \(Z,W\) relations, gives
\[
 \Delta A^2\Delta U
  =\Delta A\,\Delta Y\,\Delta K-\frac12\Delta Y^3. \tag{2}
\]
For clarity, put \(v=\Delta Y/\Delta A\) and \(k=\Delta K/\Delta A\); the constant equality is equivalently \(\Delta U/\Delta A=vk-v^3/2\). This follows directly by expanding \(\Delta A\beta^3+\Delta B\beta^2+\Delta C\beta+\Delta U=0\), using \(\beta=-v,\ \Delta B=(3\Delta Y+z\Delta A)/2,\ \Delta C=\Delta K+z\Delta Y/2\).

## 2. Four noncollinear-in-threes points must lie on a quadratic graph

Consider three points ordered by increasing \(A\). Let \(a,b>0\) be the two gaps in \(A\), \(u,v\) their \(Y\)-secant slopes, and \(k_1,k_2\) their \(K\)-secant slopes. The long \(Y\)-slope is \(t=(au+bv)/(a+b)\). If the triple is noncollinear in \((A,Y)\), then \(u\ne v\). Summing (2) over the two short segments and comparing to the long one yields
\[
 k_1-k_2=\tfrac12(u-v)(u+v+t). \tag{3}
\]
Indeed the covariance of the weighted products on the left is \(ab(u-v)(k_1-k_2)/(a+b)\); the cubic-average discrepancy on the right is \(ab(u-v)^2(u+v+t)/(2(a+b))\).

Now take four points with increasing \(A\), no three collinear in \((A,Y)\). Let \(a,b,c>0\) be the consecutive gaps and \(u,v,w\) their consecutive \(Y\)-slopes. Write
\[
 t_{13}=(au+bv)/(a+b),\quad t_{24}=(bv+cw)/(b+c),\quad
 t_{14}=(au+bv+cw)/(a+b+c).
\]
Use (3) first on triples 123 and 234; these determine the two differences of consecutive \(K\)-slopes. On triple 124 the first \(K\)-slope minus the last (24) slope is the first of these differences plus \(c/(b+c)\) times the second. Subtract the 124 equation (3) from that sum. Direct expansion and cancellation gives
\[
0=\frac{c\,[a(u-w)+b(v-w)]\,[(b+c)(u-v)-(a+b)(v-w)]}
             {2(a+b)(b+c)(a+b+c)}.
\]
All denominators are positive. The first bracket is \((a+b)(t_{13}-w)\ne0\) by noncollinearity of points 134. Thus the two successive second divided differences of \(Y\) in \(A\) are equal:
\[
        \frac{v-u}{a+b}=\frac{w-v}{b+c}.
\]
Exactly this condition says that the four points lie on a single graph of a quadratic \(Y=rA^2+hA+y_0\); since no three are collinear, \(r\ne0\). This proof is sign-independent and does not rely on equal gaps or on the spacing of labels.

## 3. The global planar set: parabola or line, each with at most one exception

If there are four planar labels with no three collinear, choose these as anchors; by section 2 they lie on a nondegenerate quadratic graph. Every other label off that graph must form a collinear triple with two of the anchors in *every* four-set consisting of it and three anchors; otherwise section 2 and the uniqueness of the quadratic through those three anchors put it on the same graph.

Distinct anchor side lines which pass through a label outside the anchors cannot share an anchor, since their unique intersection would then be that anchor. Thus all such side lines are a matching of anchor pairs. A sole pair would not prevent choosing a triple of anchors omitting one endpoint; to obstruct every triple requires the two disjoint pairs of some perfect matching of the four anchors. Hence every label off the quadratic is one of at most three intersections of the opposite-pair side lines of the anchors (parallel lines have no intersection). If there are five general-position labels on the quadratic, the same matching argument permits choosing three of their anchors avoiding every pair through any proposed off-curve label, so there is then no exception at all.

In fact TWO different off-curve labels are impossible. They must correspond to different perfect matchings of the same four anchors. Relabel the anchors \(A,B,C,D\) so the two off-curve labels are \(X=AB\cap CD\), \(Y=AC\cap BD\). Use an invertible affine change preserving the property of lying on a quadratic graph to normalize the original parabola to \(y=x^2\) and the \(x\)-coordinates of \(A,D\) to 0 and 1. Write \(b,c\) for the distinct \(x\)-coordinates of \(B,C\), neither 0 nor 1. The four points \(A,D,X,Y\) have no three collinear: the lines \(AX,AY\) are the two distinct triangle sides \(AB,AC\), and \(DX,DY\) are the distinct sides \(DC,DB\), while neither off-curve label lies on \(AD\). Their \(x\)-coordinates are distinct by the original distinct-\(A_i\) hypothesis, which is preserved by normalization. The finite chord intersections are
\[
 x_X=\frac{c}{c+1-b},\quad y_X=b x_X,\qquad
 x_Y=\frac{b}{b+1-c},\quad y_Y=c x_Y .
\]
Every quadratic graph through the anchors at 0 and 1 is \(y=x^2+R x(x-1)\). To contain \(X\) it requires \(R=(b-x_X)/(x_X-1)=c-b\), and to contain \(Y\) it requires \(R=(c-x_Y)/(x_Y-1)=b-c\). These are distinct because \(b\ne c\), contradicting section 2 applied to \(A,D,X,Y\). Thus there is at most one off-parabola label. Combined with the previous five-anchor argument this exception requires exactly four parabola labels. This exceptional five-point case is genuinely possible, as the replay exhibits.


If there do not exist four labels with no three collinear, either all labels are collinear or choose a noncollinear triangle. Every additional label must lie on one of its three side lines. If there are two additional labels on two different side lines, then these two and the other two triangle vertices opposite the common vertex of those side lines give a four-set with no collinear triple. Indeed each selected extra label is strictly different from the three original vertices, and the four possible collinear triples would each require one of those extras to lie on a second distinct side line or at a triangle vertex. This contradicts the hypothesis. So every additional point lies on just one triangle side, and all but the opposite triangle vertex are collinear. This also covers the case of only three labels.

We have shown, without a generic-position assumption on the original group, that its labels split into one of the two types asserted.

## 4. Explicit parity quartic in the scalar label coordinate

Restrict now to the parabola labels (at least four of them). Write \(Y=rA^2+hA+y_0\) with \(r\ne0\). Every triple is noncollinear, and its secant slopes in \(Y\) are \(r(A_i+A_j)+h\). Equation (3) then gives
\[
 K(A)=r^2A^3+\tfrac32 rh A^2+LA+k_0
\]
on every label, for some constants \(L,k_0\). To verify this, the displayed cubic has exactly the consecutive secant-slope differences required by (3). Subtracting it leaves a function with equal consecutive secant slopes for every triple, hence an affine function of \(A\). Substitution in (2) similarly gives, up to a common constant,
\[
 U(A)=\tfrac12r^3A^4+r^2hA^3+rL A^2+(Lh-h^3/2)A .
\]
Indeed its pairwise divided difference is precisely \(vk-v^3/2\) for the preceding \(Y,K\); this is an elementary cubic expansion, verified also by the replay.

The actual score at fixed \(\tau,x\) is
\[
 A[(\tau+x)^3-\tau^3]+ B(\tau+x)^2+\widehat B\tau^2
       + C(\tau+x)+\widehat C\tau+U .
\]
Insert \(B=(3Y+Z)/2,\widehat B=(3Y-Z)/2,\ C=K+zY/2,\widehat C=W-C\), and remove additive quantities independent of \(A\). The resulting quartic is even about the moving label center \(a_*(x)=-(h+x)/(2r)\):
\[
 q(A;x,\tau)=\frac{r^3}{2}(A-a_*)^4
       +\frac r4[-3h^2+4L+12\tau^2+12\tau x+4\tau z+3x^2+2xz](A-a_*)^2
       +q_0(x,\tau). \tag{4}
\]
All original scores in the subgroup equal this expression up to the SAME common additive function; the old constants \(D_i\) individually need not fit any polynomial, because only \(U_i\) matters for the new bank. Formula (4) also follows from the fact that any symmetric pair around \(a_*\) has its affine tie exactly at this \(x\), but the expansion gives the signs and coefficients explicitly.

For \(r>0\), (4) is a strictly convex quadratic in the squared distance \(v=(A-a_*)^2\). Its largest value over the stock is attained only at a smallest or largest squared distance. The nearest label to the center changes only at the \(n-1\) adjacent-label midpoints and the farthest only at the midpoint of the two extreme labels (where \(n\) is the parabolic subgroup size). Thus the line is partitioned into at most \(n+1\) open intervals on each of which just two fixed labels are possible strict winners. Their nonzero cubic difference has at most three zeros, giving at most \(4(n+1)\) strict runs, including tangency splits.

For \(r<0\), the quadratic in squared distance is strictly concave. Let \(B_2(x,\tau)\) be the coefficient of \((A-a_*)^2\) in (4). Its preferred squared distance is
\[
             v_0(x)=-B_2(x,\tau)/r^3 .
\]
For each fixed \(\tau\) this is a quadratic in \(x\) whose leading coefficient is \(-3/(4r^2)<0\). Where \(v_0\le0\), the best available label is a nearest one to \(a_*\). Where \(v_0>0\), on each side of \(a_*\) the score increases up to and decreases after its preferred location \(a_*\pm\sqrt{v_0}\), as a function of distance from \(a_*\). Thus only the at most two labels bracketing that location in that half-axis can win; if one bracket is absent, take the available one. In total at most four candidates suffice.

Partition the whole \(x\)-axis by roots of \(v_0=0\) (at most two), crossings \(a_*=A_i\) (at most \(n\)), and crossings of the two target curves through any label. The latter crossings for each label together solve \(v_0=(A_i-a_*)^2\), a quadratic with strictly negative leading coefficient, hence at most two total roots, not four. There are thus at most \(3n+2\) partition points. All half-axis memberships and bracket choices are constant on each open partition interval. At most four candidates there give at most \(3\binom42=18\) pairwise zeros and hence at most 19 strict runs. There are at most \(19(3n+3)=57n+57\) strict runs in total. Counting open intervals suffices because any nonempty strict winning run contains an open subinterval away from a finite partition.

This establishes linear whole-axis complexity for the parabola bank, including switches NOT belonging to the affine tie branches.

## 5. Collinear subbank and the finitely many exceptional labels

On a collinear subbank the intercept \(\beta=-\Delta Y/\Delta A\) is the same for all pairs. At fixed \(\tau\), every score difference has the common factor \(x-\beta\). Subtract the score of one reference label and divide by this factor, obtaining pairwise distinct quadratic polynomials (distinct \(A_i\) give distinct quadratic leading coefficients). On the right side of the factor's zero their upper envelope is required, and on the left their lower envelope is required.

For completeness, even with isolated ties their strict-run count is linear. The strict winner sequence with consecutive identical labels merged has no alternating subsequence ABAB, since four such strict samples would force three distinct zeros of a nonzero quadratic difference. An order-two Davenport-Schinzel word with \(n\) labels therefore has length at most \(2n-1\) (the elementary order-two bound). Any omitted isolated tie-split with the same strict owner on both sides is a double zero of that owner's difference with another tying label. The corresponding nonzero quadratic difference is globally nonnegative with that single zero (negate everything for a lower envelope). This other label can be tied for a maximum at only that time anywhere on this half-axis, since the globally dominating polynomial otherwise exceeds it. Assign one such label to each split, giving at most \(n\) extra splits. The combined bound on the strict quadratic envelope is at most \(3n-1\) on each side, and thus at most \(6n\) on the complete collinear cubic subbank. A one-label subbank is trivial.

Finally restore the at most one off-parabola or off-line label. On each strict winning interval of the restricted bank, only its actual owner and the added label can be strict winners of the enlarged bank. Their score difference is a nonzero cubic or of smaller degree. Hence the interval divides into at most four strict pieces. Finitely many tie boundaries do not add isolated strict intervals. Summing gives at most \(4(57n+57)=228(n+1)\) runs in the worst parabolic case (and \(24n\) in the collinear case). With an added label \(N=n+1\), and with none we use the original bound rather than multiply. In all cases \(240N\) is a safe uniform bound.

This argument counts true whole-axis winners; it does not assume weak-tie words are in general position. The only essential distinctness is the initial cubic-leading coefficients, which prevents an identically zero pair-difference. For an arbitrary sparse affine-tie graph none of the four-point clique deductions need hold, so no unrestricted claim is made.

## 6. Consequence for polynomial offset paths (separate generic-path extension)

Fix an arbitrary original bank \(p_i\) (cubic leading coefficients need not be distinct), and arbitrary real polynomial paths \(d_i(s)\) of degree at most \(D\ge1\), whose degree-\(D\) coefficients \(a_i\) are pairwise distinct. Thus every offset difference has degree exactly \(D\). Let \(b\) be the number of distinct original cubic leading coefficients. If either \(3\nmid D\), or the planar points \((A_i,a_i)\) have no three collinear, then outside finitely many parameter values the maximum number of disjoint original equal-width marked pairs satisfies \(m(s)\le N-1+(N-b)\), generalizing the previous quadratic-path result. In particular when all original \(A_i\) differ, the bound is \(N-1\).

We give the new algebraic step; the local two-token argument is precisely the earlier affine-line/bi-directional theorem and the reduction for same-leading groups precisely the earlier quadratic-path theorem. A pair of anchored comparison profiles \(F,G\) in a common nonconstant displacement branch satisfies \(F(h(s))=P(s), G(h(s))=Q(s)\), with \(\deg P=\deg Q=D\). At least one profile is a cubic whenever at least one donor comparison crosses original leading groups. If \(F,G\) are not affinely dependent, the field \(\mathbb C(F(h),G(h))=\mathbb C(h)\): its index divides their degrees, so is one unless both are cubic and the index is three; in that case the other profile is a rational function of the first of degree one, necessarily affine because it is polynomial. Thus on the nonconstant shared component \(h\) is a rational function of \(s\); it has no finite pole since a cubic polynomial of it is the polynomial \(P\) or \(Q\), so \(h(s)\) is a polynomial. Both \(\deg P,\deg Q\) equal \(D\), hence both profiles must be cubic and \(D=3\deg h\). If \(3\nmid D\) impossible. If \(3\mid D\), the leading coefficient identity says the three donor/owner labels lie on a line of slope \(-(\operatorname{lc}h)^3\) in the plane \((A_i,a_i)\). (The same statement holds for two comparisons defining an actual triple tie, with the common time instead of displacement.) The two donors in a persistent mark cannot be the same label: their common comparison would have to take identical values at \(h+a\) and \(h+b\) along a nonconstant branch, impossible for a nonconstant polynomial and \(a\ne b\). Thus under the no-three-collinear hypothesis, the nonproportional cross-leading case is impossible.

To make the finite exceptional set precise, remove fixed strict convex-combination redundant labels in the entire path; this preserves every strict new run and does not change the old run bank. At most \(D\binom N2\) parameters have equal offsets, at most \(2D\binom N2\) have pair multiple roots, and at most \((D-1)\binom N2\) have zero derivatives of offset differences. After the above impossibility, any remaining cross-leading persistent triple tie would require affinely dependent comparisons; its constant relation forces a fixed convex combination of the three complete scores (the same reduction used for quadratic paths). Other cross-leading triple tie intersections are finite, at most \(E^2\binom N3\), \(E=\max(3,D)\), by Bézout, since the two equations have total degree at most \(E\) and no common nonconstant component. If a constant profile occurs, its equality with a degree-\(D\) offset polynomial is already finite; the same upper count handles those vertical sections. For each original strict finite run and ordered pair of tying new donors, nonpersistent isolated intersections of the two exact equal-width equations off the shared components cost at most \(E^2\), by factoring and applying Bézout to the distinct component pairs. With \(\mathcal L\) original finite runs, the total excluded parameters are at most
\[
 (4D-1)\binom N2+E^2\binom N3+E^2\mathcal L(N-1)^2.
\]
One may harmlessly increase this bound to \(4D\binom N2+\cdots\).

At any other parameter every cross-leading marked pair is locally persistent on a proportional anchored profile, both endpoints are simple unique two-label switches, and the common displacement derivative is nonzero. Consequently all such marks together consume at most \(N-1\) first/last tokens by the earlier bi-directional local proof, regardless of left/right local translation. Every remaining mark lies in one original-leading-coefficient subgroup and its new interval is a maximal strict run in the restricted quadratic bank. The earlier quadratic weak-tie encoding gives at most \(n_g-1\) disjoint finite marked intervals per such group, summing to at most \(N-b\). This uses no regularity assumption on the original bank itself. The conclusion remains about fixed polynomial paths outside finitely many parameters, not arbitrary offsets.

For \(D=3\) the potential nonproportional persistent cross-leading branches must be affine in \(s\); thus the full-group theorem of sections 1–5 describes one important dense extreme of the new obstruction when the planar leading vectors are collinear. It does not cover arbitrary sparse collinear-contact graphs.
