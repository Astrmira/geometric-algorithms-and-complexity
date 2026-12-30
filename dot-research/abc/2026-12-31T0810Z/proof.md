# C7: complete bipartite persistent affine contacts force linear whole-axis envelopes

## Theorem

Let \(p_i(t)\) be real cubics (degree at most three) with pairwise distinct cubic leading coefficients. Split the labels into two disjoint groups \(I,J\), each of cardinality at least three. Suppose there is one fixed real \(\alpha\ne0\) with the following property: for **every cross pair** \(i\in I,j\in J\), some intercept \(\beta_{ij}\) satisfies
\[
 p_i(\alpha s+\beta_{ij})+d_i(s)
       =p_j(\alpha s+\beta_{ij})+d_j(s)
 \quad\hbox{identically on a nonempty open parameter interval.}
\]
Here the offsets are polynomial paths; it is enough that the cross-pair differences satisfy the displayed identities, since these make all differences cubic after subtracting a common function of \(s\). No within-group affine contact is assumed, and no prescribed contact needs to be visible.

Then for every fixed parameter, the strict whole-axis upper-envelope word of the union has \(O(|I|+|J|)\) runs, with an absolute constant independent of coordinates, parameter and label counts. Isolated maximum ties splitting a run are included. The theorem genuinely extends the complete affine-contact-group result: the cross-contact graph can be a true complete bipartite graph with no persistent affine contact within either ruling, and its planar parameter curve can even be elliptic rather than rational.

The conclusion concerns a **complete cross-contact group with a common slope**, not a general sparse graph of persistent affine branches, nor the unrestricted marked-pair problem.

## 1. Normalize to spatial lines and one extra equality

Put \(\tau=\alpha s,\ x=t-\tau\), and subtract a common offset function. Since the complete bipartite comparison graph is connected, cross identities imply
\[
 p_i(t)=A_it^3+B_it^2+C_it+D_i,\quad
 d_i(\tau)=-A_i\tau^3+\widehat B_i\tau^2+\widehat C_i\tau+\widehat D_i .
\]
A polynomial identity on an open interval holds on the entire affine line; the formulas can be used throughout. All \(A_i\) differ. Define
\[
 Y_i=(B_i+\widehat B_i)/3,\quad Z_i=B_i-\widehat B_i,\quad
 W_i=C_i+\widehat C_i,\quad U_i=D_i+\widehat D_i .
\]
For each label use the ordinary spatial straight line
\[
 \ell_i:\quad x\longmapsto (x,A_i x+Y_i,Z_i x+W_i).
\]
As in the complete affine-contact proof, comparing the \(\tau^2,\tau\) coefficients of a persistent pair equality gives
\[
 \beta_{ij}=-\frac{Y_i-Y_j}{A_i-A_j},\qquad
 (A_i-A_j)(W_i-W_j)=(Y_i-Y_j)(Z_i-Z_j).
\]
These are EXACTLY the conditions that \(\ell_i,\ell_j\) intersect in real affine three-space at first coordinate \(x=\beta_{ij}\). Their directions \((1,A_i,Z_i)\) are all distinct and no two lines are parallel, by distinct \(A_i\). Hence any two disjoint lines are skew. The remaining constant equation is
\[
  A_i\beta_{ij}^3+B_i\beta_{ij}^2+C_i\beta_{ij}+U_i
   =A_j\beta_{ij}^3+B_j\beta_{ij}^2+C_j\beta_{ij}+U_j . \tag{1}
\]
Together, these facts imply that at every fixed \(\tau\), the actual scores in time \(x\), which are cubics, agree at every stipulated spatial contact.

We will exploit the actual spatial intersection geometry. No assumption that the lines themselves are physical player trajectories or score maxima is needed; they encode algebraic tie identities.

## 2. General one-parameter fixed-degree envelope lemma

We use the following elementary auxiliary result.

**Lemma.** Suppose the cubic-coefficient vectors of a finite stock of pairwise distinct-leading-coefficient univariate polynomials are supplied by bounded-degree rational functions of a single real parameter, or by bounded-degree rational functions of real data \((a,b)\) on an algebraic curve \(P(a,b)=0\) of fixed degree. Suppose in the curve case that all first coordinates \(a\) of the data are distinct, and in the rational case that the parameter values are distinct. All evaluated denominators must be nonzero. Then their strict whole-axis upper-envelope word is \(O_d(n)\), where \(d\) bounds all displayed polynomial degrees, even if the real coefficients are arbitrary and the stock has no spacing bound.

Here the rational representation may depend on a fixed external parameter \(\tau\), but if its degrees remain bounded the constant is uniform in \(\tau\).

**Proof.** The rational case is the special case of a fixed smooth parameter; we give full details for the curve case. Factor \(P\) into irreducibles over \(\mathbb R\), discarding factors with no selected labels. Assign a label belonging to multiple factors to any one. A factor depending only on \(a\) contributes at most its degree many labels because the first coordinates differ; these individual labels are a bounded collection of singleton stocks.

For any remaining irreducible factor \(P_0(a,b)\) with positive \(b\)-degree, use a common polynomial denominator \(D(a,b)\) for the four coefficient functions, so \(q(a,b;x)=F(a,b,x)/D(a,b)\) is polynomial of degree at most three in \(x\). If \(P_0\) divides the denominator, it contains no allowed labels. Otherwise exclude finitely many first-coordinate values from the zeros of the leading \(b\)-coefficient of \(P_0\), the resultant of \(P_0,P_{0,b}\) in \(b\), and the resultant of \(P_0,D\). These are nonzero polynomials: \(P_0\) is primitive and irreducible in \(\mathbb R(a)[b]\), hence squarefree in characteristic zero, and its denominator has no common factor. Their degrees, and the total number of excluded real coordinates, are bounded in \(d\). Each cut coordinate contains at most one label, treat them as singletons.

On every open interval of first coordinates between cuts, the real simple roots are finitely many ordered real analytic branches \(b=b(a)\) with nonzero denominator and \(P_{0,b}\ne0\). Both the number of intervals and the branches per interval are bounded in \(d\). Partition the labels accordingly; on each branch the labels have strictly ordered scalar parameters \(a_1<\cdots<a_m\). A branch with one label is trivial.

For a branch with at least two labels, the continuous score \(q(a,b(a);x)\) is differentiable in \(a\), and its derivative vanishes only when
\[
 H(a,b(a),x)=0,\quad
 H=(F_aD-FD_a)P_{0,b}-(F_bD-FD_b)P_{0,a}.
\]
The resultant \(S(a,x)=\operatorname{Res}_b(P_0,H)\) is nonzero: if \(P_0\) divided \(H\) over \(\mathbb R(a,x)\) (irreducibility persists on adjoining the independent transcendental \(x\)), then the derivative of every score coefficient would vanish on the entire branch. Its cubic leading coefficients at the two labels would be identical, a contradiction. Thus \(S\) is a fixed-degree polynomial; its real roots in \(a\) at each time \(x\) contain every possible critical point's projection. Extraneous roots are harmless. For a rational one-variable parameter use the ordinary derivative numerator directly as \(S\), and split at its denominator poles in the same way.

At any strict winner among interior labels \(a_i\), its score is strictly larger than those at both neighbors \(a_{i-1},a_{i+1}\). By the mean value theorem and continuity of the derivative there is an intervening critical point strictly between those two neighbors. Consequently a candidate set consists of the two endpoint labels and the labels bracketing every real root of \(S(\cdot,x)\) (include both adjacent labels if a root equals a label). The number of such candidates is bounded by a constant in \(d\), except possibly at the finitely many \(x\) for which \(S(\cdot,x)\) is identically zero.

To see that this candidate set stays constant on only \(O_d(m)\) open time intervals, factor \(S\) over \(\mathbb R(x)[a]\) and take its squarefree part, clearing denominators. Exclude zeros of all denominators and \(x\)-content, its leading \(a\)-coefficient, and its nonzero discriminant. Their degrees are bounded in \(d\) (equivalently this operation is the fixed-degree subresultant squarefree computation). Then distinct real roots move continuously in order on each remaining interval. For each fixed label \(a_i\), its substitution in the squarefree polynomial is either a nonzero polynomial in \(x\) of bounded degree, giving only a bounded number of additional crossing cuts, or is identically zero, in which case \(a-a_i\) is a persistent factor and hence a permanently fixed root. Distinct other roots cannot cross that root except at a removed discriminant event. Thus the bracketing candidate identities change at only \(O_d(m)\) time cuts in total. Degree drops, disappearing real roots, and roots crossing poles are included by the discriminant/leading cuts or by the fixed parameter branch endpoint convention; roots outside the stock can harmlessly nominate an endpoint.

On each remaining open time interval the constant-size candidate stock has at most three zeros per polynomial difference. Its actual strict word therefore has bounded length even if some zeros are tangencies. Summing over intervals gives \(O_d(m)\). Summing over the bounded number of parameter subsets and restoring the bounded singleton stocks is legitimate: whenever finitely many subbanks have strict-envelope word lengths \(L_1,\ldots,L_c\), overlay their finite run endpoints. On each common open cell, only their \(c\) actual strict owners can win, and at most \(3\binom c2\) pair roots divide that cell. There are \(O(\sum L_i)\) cells. Any nonempty true strict run of the full bank intersects an open cell, since the exceptional endpoints are finite. Hence the union word is \(O_c(\sum L_i)\). This proves the lemma. \(\square\)

The proof uses only fixed-degree elimination and univariate root continuity, not a generic placement of the data or a numerical slope sample.

## 3. The skew-triple case: interpolation on a rational one-parameter family

Suppose one group has three pairwise skew lines. Every line of the other group intersects all three. Two different such transversals cannot intersect: if they did, their common plane would contain every anchor line on which their two contact points differ, hence at least two of the three skew anchors (their contacts can coincide on at most one anchor, at the unique transversal intersection). Two transversals cannot be parallel either, because their common plane would then contain all three anchors. Thus the other group consists of pairwise skew lines. Since it contains at least three, exchanging the two groups shows that BOTH groups consist of pairwise skew lines.

Fix three skew anchors \(\ell_1,\ell_2,\ell_3\) of the opposite group. A transversal is determined by its point \(p(u)=P_1+u v_1\) on the first anchor. Indeed the plane through \(p(u)\) and \(\ell_2\) has nonzero normal \((p(u)-P_2)\times v_2\) (the first two anchors are skew). The intersection with \(\ell_3\) is unique for an actual transversal: \(\ell_3\) cannot lie in this plane, which contains the skew second anchor. Its coordinates \(q(u)\) are ratios of polynomials of degree at most one in \(u\), from the linear plane equation. The line through \(p(u),q(u)\) is the unique transversal, and for actual labels their first-coordinate difference is nonzero, because a label line is a graph over \(x\). Thus its coefficients \(A(u),Y(u),Z(u),W(u)\) are bounded-degree rational functions of \(u\). These parameter values are all distinct because two different transversals are skew and cannot share the same first-anchor point.

The three anchor intersections have distinct first coordinates \(x_j(u)\) for an actual label, since the anchors are pairwise skew, and are bounded-degree rational functions of \(u\) (e.g. solve equality of the second coordinates). At fixed \(\tau\), subtract the known cubic leading term \(A(u)x^3\) from the sought label score. The residual has degree at most TWO in \(x\), and by the cross-contact identities its three values at \(x_j(u)\) are exactly the known opposite-anchor scores minus \(A(u)x_j(u)^3\). Lagrange interpolation therefore determines every residual coefficient as a rational function of \(u\) of absolutely bounded degree. Its denominators are nonzero at actual labels, since all three inputs are distinct and finite. This uses only three anchors because the leading coefficient is already known. The lemma of section 2 proves the entire score word of the first group linear. It applies symmetrically to the other group. Their union is therefore linear.

## 4. A planar cross-contact group: three fixed opposite anchors force an algebraic parameter curve

Consider a stock of label lines all lying in some plane, each with prescribed persistent affine ties to three distinct label anchors in the same plane. No assumption is made on the number of contacts amongst labels inside the stock. A plane containing two different \(A_i\) must be expressible as
\(Z\hbox{-coordinate}=z\,Y\hbox{-coordinate}+z_0 x+w_0\): if the coefficient of the third spatial coordinate in its plane equation were zero, the second coordinate would have a fixed affine slope in \(x\), or else \(x\) itself would be constant, both impossible. Thus for every label in the plane, \(Z_i=zA_i+z_0,\ W_i=zY_i+w_0\). Put \(K_i=C_i-zY_i/2\). The residual equation (1) on cross pairs becomes the cubic difference relation of the previous complete-group proof:
\[
 (a-A_j)^2(u-U_j)-(a-A_j)(y-Y_j)(k-K_j)
                 +\tfrac12(y-Y_j)^3=0, \tag{2}
\]
where candidate label coordinates are \(a=A,\ y=Y,\ k=K,\ u=U\), and the three anchors are fixed \(j=1,2,3\). Here \(a-A_j\ne0\) by distinct leading coefficients.

For \(t_j=(y-Y_j)/(a-A_j)\), these are the three linear equations in \(k,u\)
\[
 u-t_j k=R_j,\quad R_j=U_j-t_j K_j-\frac{(y-Y_j)^3}{2(a-A_j)^2}.
\]
If all three \(t_j\) agree, they agree with the fixed slope of the first two anchor planar points; these labels therefore all have a tie to anchor 1 at the SAME first coordinate \(-t_1\). At every \(\tau\) all their scores share that fixed common value at that coordinate. Subtract the first such score and divide the common linear factor; on either side a quadratic upper or lower envelope remains. Its strict word is linear by the elementary weak-tie quadratic argument of the complete-contact proof.

Otherwise choose a pair of distinct \(t_j\) (partition into at most three choices), and solve \(k,u\) rationally in \(a,y\) by their two equations. Their coefficients are rational functions of absolutely bounded degree with nonzero denominators at actual labels. The third equation imposes the determinant zero
\[
 \det_{j=1,2,3}
 \begin{pmatrix}
 (a-A_j)^2 & (a-A_j)(y-Y_j) &
 (a-A_j)^2 U_j-(a-A_j)(y-Y_j)K_j-(y-Y_j)^3/2
 \end{pmatrix}=0. \tag{3}
\]
(The notation means one row per anchor.) This is a polynomial \(P(a,y)\) of total degree at most seven. It is NOT identically zero, for any three anchor data with distinct \(A_j\), even if all their planar points are collinear. Indeed before multiplying the rows by \((a-A_j)^2\), the highest \(y^4\) coefficient of \(\det(1,t_j,R_j)\) is
\[
 -\tfrac12 \det_{j=1,2,3}(1,(a-A_j)^{-1},(a-A_j)^{-2}),
\]
a nonzero Vandermonde for every real \(a\) distinct from the three anchors. Clearing row denominators preserves nonvanishing as a polynomial. Thus all candidate labels lie on a fixed-degree algebraic curve in \((a,y)\). Their full fixed-\(\tau\) score coefficients are bounded-degree rational functions of \(a,y\), since \(B=(3Y+Z)/2,\ C=K+zY/2,\widehat B=3Y-B,\widehat C=W-C\) and only \(U=D+\widehat D\) enters. Distinct \(a=A_i\) permits application of section 2. Each of the at most three branches of the pair-choice partition, plus the common-root subgroup, has linear word. Their union is linear.

This argument treats actual rank-one degeneracy and does not replace the planar two-dimensional parameter family by a guessed rational curve. In particular the replay exhibits a genuine elliptic plane curve of possible candidates to three collinear coefficient anchors.

## 5. Remaining spatial cases: bounded pencil decompositions

Assume that neither group contains three mutually skew lines.

If a group contains two skew anchors, every line of the opposite group intersects both. Such a transversal is determined by its two contact endpoints. Two different transversals intersect if and only if they share an endpoint: if they intersected with no shared endpoint, their plane would contain the two anchors, each by two distinct points, contrary to skewness. Since lines in this encoding cannot be parallel, pairwise disjoint transversals are pairwise skew. Regard the finite transversals as edges of a bipartite graph of actual contact points on the two anchors. The absence of three mutually skew transversals says that no matching of size three exists. A maximal matching of size at most two has at most four endpoints, covering every edge (otherwise it was not maximal). Hence the transversals split into at most four pencils, each sharing a contact point on one anchor. Every label of a pencil has its persistent tie to that anchor at the same first coordinate, so the common-root factor and quadratic argument of section 4 applies, giving a linear word. If BOTH groups contain skew pairs, this proves the two required whole-word bounds.

If only one group, say \(J\), contains skew pairs, all lines in \(I\) intersect pairwise. As transversals of two skew \(J\)-anchors, their endpoint graph then has no matching of size two. A set of pairwise intersecting edges in a bipartite graph is a star (pick two distinct edges sharing one endpoint; any further edge must meet both, so must share the same endpoint). Thus all \(I\)-lines pass through a common point \(p\) on one of those skew anchors, and lie in the plane spanned by \(p\) and the other anchor. Their common-root stock already has a linear word. Every \(J\)-line outside this plane meets the plane in at most one point, which must be \(p\) because it intersects all the distinct \(I\)-lines. Such \(J\)-labels share a persistent tie at \(p\) with any fixed \(I\)-label, and hence form a common-root stock. The remaining \(J\)-lines are in the pencil plane and have every cross tie to the at least three \(I\)-lines there; the planar theorem of section 4 bounds their word. Overlay the two \(J\)-subbanks and the \(I\)-bank.

Finally if neither group contains a skew pair, the whole union consists of pairwise intersecting lines, because all cross intersections exist and parallelism is excluded. Such a spatial line family is either coplanar or concurrent: two different intersecting lines determine a plane and a point; any line outside that plane meeting both must meet them at their common point, forcing every line in the plane that meets this outside line to pass through that point too, and any further outside line likewise passes through it. If concurrent, every cross tie occurs at the common first coordinate and the complete bipartite equality graph is connected, so all scores share a common value there; the common-root argument proves linearity. If coplanar apply section 4 to each side using three anchors on the other side. This completes all cases, including lines meeting at common points and repeated tie times.

## 6. Limitations and relation to the marked-pair question

The theorem gives a uniformly linear word on any dense complete bipartite group of the common-slope affine-contact graph. The original fixed polynomial path can have several slope groups, sparse affine-contact edges, proportional nonaffine displacement branches, or isolated exceptional equal-width events. None of those are ruled out in general. In particular the theorem does not show that an arbitrary sparse graph can be partitioned into a bounded number of the above groups, or that a general cubic bank has a linear whole-axis word. It supplies a new geometric obstruction and describes completely the one natural complete bipartite case.

## 7. Independent literal rational controls

`replay.py` constructs five actual rational coefficient banks for all geometric cases above, verifies all 79 stipulated persistent cross-pair identities as exact polynomial coefficient equalities, and factors/isolate the actual real roots of every pair difference at 16 parameter settings. The stock includes: a 5-by-5 genuine regulus with no within-ruling affine tie and 10 skew pairs per ruling, from spatial coordinates (x,y,z)=(u+v,uv,u−v), whose fixed-u and fixed-v label lines have (A,Y,Z,W)=(u,−u²,−1,2u) and (v,−v²,1,−2v) respectively; the constant score data C=u³+u or v³−v, U=−A⁴/2 verify every cross tie. Direct spatial plane intersections and three-anchor quadratic residual interpolation independently recover all label coefficients (160 checks of each kind). The planar bank uses anchors A=−5,0,5,Y=Z=W=U=0,K=−A²/2, for which the exact eliminated determinant is −125 y²(y²−a³+25a); the off-line candidates satisfy y²=a³−25a, K=a²−25/2,U=ay/2. Eight explicit rational points of this genuine nonsingular elliptic curve (with positive y, four each in the two real branches) are included. The replay directly eliminates the branch derivative, verifies 27 resultant/product identities, 1,568 score formula values, 392 candidate probes and 88 true interior branch maxima with an exact projected root strictly between their neighbors. This elliptic example makes the curve argument essential rather than assuming a rational one-parameter parametrization. Additional literal banks cover the mixed pencil/plane case, a true double-pencil case with skew pairs on both sides but no skew triple, and an all-concurrent noncoplanar case.

All actual words are verified by 508 exact disjoint real root isolations of distinct irreducible comparison factors, 4,267 rational strict winner signs, and exact factor identity at every winner change or maximum tie. There are 44 actual visible affine switches and two genuine same-owner tangency splits. Native replay exited zero. `results-summary.json` records all counts and word lengths; full words are printed by the native replay. No floating root approximation, hull package, or sampled substitute for exact comparison is used.
