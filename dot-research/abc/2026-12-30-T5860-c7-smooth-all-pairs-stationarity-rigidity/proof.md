# Rigidity of smooth all-pairs stationary middle-root families

## 1. Statement and scope

Represent a cubic and scalar stationary rate by
\[
 z=(A,B,C,D,R),\qquad p_z(x)=Ax^3+Bx^2+Cx+D,\quad
 g_z(x)=p_z'(x)+R.
\]
A chord \(z-z'\) with nonzero cubic coefficient is called central-stationary if its cubic has three distinct real roots and its *middle* root \(\tau\) satisfies \(g_z(\tau)-g_{z'}(\tau)=0\).

Let \(S\subset\mathbb R^5\) be an embedded \(C^2\) manifold of dimension at least two. Suppose every pair \(z,z'\in S\) with \(A(z)\ne A(z')\) has a central-stationary chord. This is an attempted automatic stationarity mechanism for all comparisons, much stronger than requiring only selected actual envelope switches to be stationary.

On any connected component of the regular region \(U=\{z\in S:dA(z)\ne0\}\), there is a fixed real \(\tau\) and two constants \(K_0,K_1\) such that
\[
 p_z(\tau)=K_0,\qquad p_z'(\tau)+R(z)=K_1 .                 \tag{1}
\]
In particular the dimension is at most two on \(U\). In local submersion coordinates there,
\[
 p_z(x)=K_0+A(z)(x-\tau)^3+B_*(z)(x-\tau)^2
                 +V(A(z))(x-\tau),\qquad
 R(z)=K_1-V(A(z)),                                        \tag{2}
\]
where \(V\) is strictly decreasing. The dimension-two bound is attained, for example by \(p_{a,b}=a(x-\tau)^3+b(x-\tau)^2-a(x-\tau)\), \(R=a\).

If \(S\) is connected and real analytic, then either \(A\) is constant on \(S\), or (1) holds on all of \(S\) for a single fixed \(\tau\). In the first case arbitrary finite banks from \(S\) have quadratic-difference envelopes and hence linear strict-run complexity. In the second case their whole-axis strict-run complexity is also linear: on either side of \(\tau\), divide the common-root differences by \(x-\tau\) and use the quadratic envelope bound; the reversal of inequality on the left causes no difficulty. Moreover, in the second case every ordinary stationary switch between distinct polynomials from \(S\) must occur at this one time \(\tau\). Therefore this smooth analytic all-pairs construction cannot furnish even one bounded ordinary common-shift retained-donor marked run requiring two distinct stationary endpoints. The constant-leading case is separate.

This is not a statement for arbitrary finite banks satisfying stationarity on only an actual selected comparison graph. In particular it is compatible with finite stationary examples whose used comparison graph contains \(K_{3,3}\).

## 2. A linear-algebra incidence lemma

For \(\tau\in\mathbb R\) put
\[
 L_\tau=\{z:p_z(\tau)=g_z(\tau)=0\}.
\]
It is a three-dimensional linear subspace. The key lemma is: if a linear space \(T\subset\mathbb R^5\) of dimension at least two contains some direction with nonzero \(A\), and every vector of \(T\) with nonzero \(A\) is a limit of central-stationary vectors, then \(T\subset L_\tau\) for a unique real \(\tau\).

First, every such vector in \(T\) has a finite real common root of its \(p,g\). In a converging sequence whose limiting leading coefficient is nonzero, all cubic roots remain bounded by the elementary root bound in terms of coefficient ratios. The sequence of middle roots has a convergent subsequence, and evaluating the limiting \(p,g\) at that finite real root gives zero. The limiting cubic is real-rooted, allowing multiplicities, because the three ordered roots have bounded real limits. We use this additional real-rooted property below.

Let \(E_x:T\to\mathbb R^2\) evaluate \(p(x),g(x)\). If some two-by-two minor of \(E_x\) is nonzero as a polynomial in \(x\), then the rank is two for all but finitely many real \(x\). On the rank-two set, the incidence \(\{(z,x):E_xz=0\}\) is locally a smooth family of \((\dim T-2)\)-dimensional kernels with one real parameter, so its projection to \(T\) has measure zero. Concretely, on intervals where a given nonzero minor stays nonzero one may solve two coordinates as smooth functions of the other coordinates and \(x\); countably many bounded coordinate charts give Lipschitz images of dimension \(\dim T-1\), hence zero \(\dim T\)-dimensional measure. At the finitely many exceptional real \(x\), each rank-one kernel also has measure zero. If there is no rank-zero \(x\), their union cannot contain the open subset \(\{z\in T:A(z)\ne0\}\). Thus in this case some \(E_\tau\) has rank zero, as required.

It remains to exclude the possibility that every \(E_x\) has rank at most one. In that case for any \(p,q\) and their rates \(c_p,c_q\) from \(T\),
\[
 p(x)(q'(x)+c_q)-q(x)(p'(x)+c_p)\equiv0 .                  \tag{3}
\]
If all rates are zero, (3) is the vanishing Wronskian of all the polynomials, implying they are all proportional: on an open interval where \(q\ne0\), \((p/q)'=0\), hence the polynomial identity extends globally. This contradicts \(\dim T\ge2\). Otherwise the rate-zero subspace has dimension at most one by the same Wronskian argument, so \(T\) has dimension exactly two. Let \(q\) span the rate-zero subspace and take \(p\) of nonzero rate \(c\). Equation (3) gives
\[
 (p/q)'=-c/q .                                             \tag{4}
\]
If \(q\) has degree less than three, the nonzero-leading direction requires \(p\) to have degree three, and \(q p'-p q'\) has degree \(\deg q+2\) with nonzero leading coefficient, whereas (4)'s numerator equation is \(q p'-p q'=-c q\). This is impossible. Thus \(q\) is cubic.

A derivative of a rational function has zero coefficient of \((x-r)^{-1}\) in its Laurent expansion at every complex finite pole \(r\). If \(q\) had a simple complex root, the right side of (4) would have a nonzero simple-pole coefficient. A cubic cannot have a double root without also having a simple root unless it is a triple root. Thus \(q=a(x-r)^3\) for some nonzero real \(a\) and real \(r\). Integrating (4) gives
\[
 p=kq+(c/2)(x-r).
\]
Consequently \(T\) contains the vectors with polynomials
\(\alpha(x-r)^3+(c/2)(x-r)\) and rate \(c\), for arbitrary real \(\alpha,c\). Taking \(\alpha,c>0\) yields a nonzero-leading cubic with only one real root and two nonreal roots, contradicting the limiting real-rooted property. Equivalently, when \(\alpha c<0\), the stationary roots of this polynomial are its two outside roots, not its middle one. This excludes the rank-one evaluation case.

Finally \(L_\tau\cap L_\sigma\) for distinct \(\tau,\sigma\) has dimension exactly one. A polynomial in it vanishes at \(\tau,\sigma\) and has equal derivatives at these two points. Write it as \((x-\tau)(x-\sigma)(a x+b)\); equality of the derivatives gives \(2b=-a(\tau+\sigma)\), and its rate is fixed by either derivative. A polynomial of degree at most two in this intersection is zero, since \(a=0\) forces \(b=0\) and then the rate is zero. Thus the common \(\tau\) for \(T\) is unique when \(\dim T\ge2\).

## 3. The common stationary time on tangent spaces

Fix \(z\in U\), and let \(T=T_zS\). Every direction \(v\in T\) is the derivative of a \(C^1\) curve on \(S\). For \(A(v)\ne0\), the normalized small positive chords along the curve have nonzero leading coefficients and are central-stationary by hypothesis; division by the positive chord parameter does not change the roots or stationarity equality. They converge to \(v\). Thus the preceding lemma applies: \(T_zS\subset L_{\tau(z)}\), with unique \(\tau(z)\).

The function \(\tau(z)\) is \(C^1\) locally on \(U\). To see continuity first, choose a local continuous tangent basis with one vector of nonzero leading coefficient in a neighborhood of the point; this is possible since \(dA\ne0\). The selected cubic's root bound ensures \(\tau\) remains locally bounded. Every limit along a convergent sequence belongs to the common kernels of the limiting tangent basis, so uniqueness proves continuity. Since \(S\) is \(C^2\), its tangent basis can be chosen \(C^1\). At the common root there must be some tangent polynomial \(q\) with \(q'(\tau)\ne0\) or \(q''(\tau)\ne0\): if all tangent polynomials and their first and second derivatives vanished at \(\tau\), with their rates also zero, all would be multiples of \((x-\tau)^3\), contradicting dimension at least two. In the first case \(q(\tau)=0\) is a simple scalar root equation; in the second \(q'(\tau)+c=0\) is a simple one. Apply the implicit function theorem to a corresponding local \(C^1\) tangent vector field and the continuous \(\tau\); it yields a \(C^1\) branch near the point.

In particular \(\dim S\le3\) on \(U\). In coordinates on \(S\) the vanishing of the two evaluation maps on every tangent vector reads
\[
 dD+\tau\,dC+\tau^2\,dB+\tau^3\,dA=0,\qquad
 dR+dC+2\tau\,dB+3\tau^2\,dA=0.                          \tag{5}
\]
Taking exterior derivatives (these are \(C^1\) one-forms on a \(C^2\) manifold) gives
\[
 d\tau\wedge dR=0,\qquad d\tau\wedge(2\,dB+6\tau\,dA)=0. \tag{6}
\]

If \(\dim S=3\), the tangent space is all of \(L_\tau\). In its free coordinates \(dA,dB,dC\) the forms \(dR=-3\tau^2dA-2\tau dB-dC\) and \(2dB+6\tau dA\) are independent. Equations (6) force \(d\tau=0\).

Suppose instead \(\dim S=2\), and aim to rule out \(d\tau\ne0\). On a neighborhood where this derivative is nonzero, each level leaf of \(\tau\) is a \(C^1\) curve. Along a level leaf the equations (6) and then (5) imply
\[
 dR=0,\quad dB=-3\tau dA,\quad dC=3\tau^2 dA,\quad
 dD=-\tau^3 dA .
\]
On its nonzero tangent line \(dA\) cannot vanish, since all five coordinate derivatives would then vanish. Thus using \(A\) as a local coordinate, each such level leaf is an open interval of an affine line with polynomial direction \((x-\tau)^3\) and zero rate direction. This conclusion uses actual integrability of the one-form constraints, not just unrelated tangent kernels.

Choose two distinct nearby level values \(\tau,\sigma\), with an open \(A\)-interval on each leaf. The pair differences between their points are
\[
 q(x)=Q_0(x)+a(x-\tau)^3-b(x-\sigma)^3,\qquad
 c=c_0
\]
for \((a,b)\) in an open rectangle, where the polynomial \(Q_0\) and rate difference \(c_0\) are fixed. The leading coefficient is nonzero except on a line in the parameter rectangle. For a common stationary root \(x\), the two requirements \(q(x)=q'(x)+c_0=0\) are affine linear equations on \(a,b\), with coefficient matrix
\[
 \begin{pmatrix}
 (x-\tau)^3&-(x-\sigma)^3\\
 3(x-\tau)^2&-3(x-\sigma)^2
 \end{pmatrix}.
\]
Its determinant equals \(3(\tau-\sigma)(x-\tau)^2(x-\sigma)^2\). For \(x\notin\{\tau,\sigma\}\) there is at most one solution pair \((a,b)\), which is a rational function of the single parameter \(x\). Its image has planar measure zero (on countably many compact intervals off the two poles); for \(x=\tau,\sigma\) the coefficient matrix has rank one and gives at most one affine line of solutions at each such time. These sets cannot cover the open rectangle minus its leading-zero line. This contradicts the all-pairs central-stationary assumption. Hence \(d\tau=0\) in dimension two also.

We have proved that \(\tau\) is locally constant throughout \(U\), hence constant on each connected component. Integrating (5) with this fixed \(\tau\) gives the two constants in (1).

## 4. Classification of the remaining possibilities and envelope consequence

For two points of a component of \(U\), their difference at the common \(\tau\) has the form
\[
 q(x)=(x-\tau)\big(\Delta A (x-\tau)^2
                       +\Delta B_* (x-\tau)+\Delta V\big),
 \qquad \Delta R=-\Delta V .
\]
When \(\Delta A\ne0\), its assumed simple stationary middle root must be \(\tau\): if instead the stationary common root \(\tau\) were one of the two outside roots, its derivative would have sign opposite to the derivative at the middle root. They cannot both equal \(-\Delta R\). Thus \(\tau\) is the middle root, which is equivalent to
\[
 \Delta A\cdot \Delta V<0.                                \tag{7}
\]
Indeed the other two roots lie on opposite sides of \(\tau\) exactly when the constant and quadratic coefficients of the remaining factor have opposite signs; this gives strict discriminant, distinct roots, and a simple root at \(\tau\).

Because \(A\) is a local submersion on \(U\), choose local product coordinates with \(A\) as one coordinate. If \(V\) differed between two points on a fixed local \(A=a\) level, choose the smaller value point, and move the larger value point to a slightly greater \(A\) in its coordinate neighborhood; by continuity its \(V\) remains larger. This contradicts (7). Thus locally \(V\) depends only on \(A\), and (7) makes it strictly decreasing. The only remaining free coefficient in (1) is \(B_*\), so the manifold dimension is at most two. The asserted example in the statement has \(\Delta V=-\Delta A\) and verifies the all-pairs condition directly for every nonzero \(\Delta A\).

If \(S\) is connected real analytic and \(A\) is nonconstant, \(U\ne\varnothing\). On some open patch of \(U\), (1) holds with fixed real \(\tau,K_0,K_1\). The two left sides, as functions of the parameter on \(S\), are real analytic and constant on an open patch; by the identity principle on a connected real analytic manifold they are constant on all of \(S\). This is the extra step permitting a global conclusion despite possible singularities of the \(A\) coordinate; in the merely \(C^2\) theorem the conclusion was local to regular components.

In the resulting finite bank, any two distinct polynomials differ by a factor \(x-\tau\). Subtract one fixed polynomial and divide by this factor on either open half-axis; the comparisons become those of quadratics, with reversed sense on the left. The strict runs on each half-axis have at most the order-two envelope count \(2N-1\) (an arbitrarily small generic constant perturbation deals with isolated ties; retain one strict sample per run and independently separate same-label consecutive samples with probability at least \(1/2\) to see that the uncompressed strict-run count cannot exceed the DS2 maximum). Therefore the whole-axis count is at most \(4N-2\), since the point \(\tau\) cannot create an open strict interval. If \(A\) is constant, all comparisons are already quadratic, so the bound is \(2N-1\).

Finally, for two polynomials with different \(A\), (7) gives the strict middle root at \(\tau\), and the opposite derivative signs at the two outside roots imply stationarity there is impossible. When their \(A\)'s are equal, their difference is \(q=(x-\tau)(b(x-\tau)+v)\) and their stationary difference is \(q'+\Delta R=2b(x-\tau)\). If \(b\ne0\) a common root can only be \(\tau\); if \(b=0\), a nonzero difference is linear with unique root \(\tau\). Identical polynomials do not produce an ordinary simple switch. Consequently every ordinary stationary switch formed from this nonconstant-leading analytic family is at one common time. The stationary model of a bounded common-positive-shift retained-donor mark demands two distinct actual stationary endpoint times and is impossible inside that family. This precise obstruction does not exclude varying shifts, different endpoint donors, or stationary comparisons chosen only among a sparse set of pairs of a more general coefficient bank.

## 5. Independent exact controls

Run python check.py. It uses exact rational arithmetic and symbolic factor/determinant identities to verify the intersection dimension of the linear spaces \(L_\tau\), the rank-one evaluation normal form and its opposite-root behavior, the two distinct constant-\(\tau\) leaf incidence determinant and the tangent-constraint triple-root line. It also checks several nontrivial finite rational grids sampled from genuinely curved strictly decreasing \(V(A)\) families in (2), including multiple labels with identical leading coefficient, and validates all full pair differences, their exact factorization, the unique possible ordinary stationary roots, and the strict middle-root property for every pair with distinct leading coefficients. These are independent algebraic controls for the classified family and the proof's structural identities; the theorem itself uses the analytic incidence and integrability arguments above, not extrapolation from finite stocks.
