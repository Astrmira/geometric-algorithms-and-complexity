# Bipartite central-stationary compatibility forces a linear envelope on at least one side

## 1. The theorem

Let \(P,Q\) be two finite labelled banks of cubics with scalar stationary rates, using the coefficient-plus-rate representation \(z=(A,B,C,D,R)\), \(p_z(x)=Ax^3+Bx^2+Cx+D\), \(g_z=p_z'+R\). Suppose that for every **cross pair** \(z\in P,w\in Q\) with \(A_z\ne A_w\), their cubic difference has three simple real roots and its middle root is a common root of \(p_z-p_w\) and \(g_z-g_w\). Nothing is assumed about pairs within either bank.

Then at least one bank has whole-axis strict lower-envelope complexity \(O(|P|)\) or \(O(|Q|)\), respectively, with a universal absolute constant. In particular both of two superlinear intrinsic role stocks cannot enjoy complete cross compatibility by stationary middle-root comparisons. If in the bounded-complexity analytic decompositions below both sides have a dimension-at-least-two stratum containing stock labels of multiple leading coefficients, then both entire banks have linear complexity. The latter statement refers to the explicit decompositions used in the proof, not arbitrary reparameterizations.

This is a cross-pair extension of the all-pairs resultant theorem, with an essentially stronger middle-root hypothesis. The single-sided conclusion is best possible in the sense that one side can be an arbitrary cubic envelope stock if the other side contains just one suitable polynomial. It is not a general theorem that all sparse sets of actual stationary comparison edges give a linear envelope.

## 2. Cross degree closures retain all pair resultants

Use the same nominal degree-five stationary Sylvester determinant \(\mathcal R(z,w)\) from the finite all-pairs proof. Equal leading coefficients make this determinant vanish automatically; different leading coefficients in the hypothesis share the stationary middle root. Thus \(\mathcal R(P,Q)=0\).

For each stock separately take its real degree-at-most-five closure, denoted \(Z_P,Z_Q\), as the common zero set of a basis of all such polynomials vanishing on that stock. Their descriptions have at most 252 equations each of degree at most five. For each \(w\in Q\), the polynomial \(\mathcal R(\cdot,w)\) vanishes on \(P\), hence on \(Z_P\). For each fixed \(z\in Z_P\), \(\mathcal R(z,\cdot)\) now vanishes on \(Q\), hence on \(Z_Q\). Therefore
\[
 \mathcal R(Z_P,Z_Q)=0.                                   \tag{1}
\]
The same fixed-parameter-family analytic semialgebraic cell decomposition as in the finite all-pairs theorem gives a uniformly bounded number of connected analytic strata on each side. Every zero- or one-dimensional stratum has a linear envelope for its own stock by the bounded-complexity monotone critical-branch argument. A stratum whose own stock has constant leading coefficient also has a quadratic-difference envelope. Any stratum lying in an affine family whose polynomial differences have a fixed common real root has a linear envelope by dividing out this factor on each half-axis.

We now establish the key local cross-stratum assertion: if two higher-dimensional analytic strata have nonconstant leading coordinate on their own stocks and contain any cross stock pair of unequal leading coefficients, their actual cross-middle hypothesis forces both entire strata into the same common-root/stationary affine space \(L_\tau\).

## 3. Local stationary-root differential

Let \(S,T\) denote the two analytic strata, each of dimension at least two. Choose a cross stock pair of unequal leading coefficients. At this pair their assumed stationary middle root is the *unique* common root of the two comparison polynomials: the derivative signs at the outside roots are opposite to the sign at the simple middle root, so neither outside root can have the same derivative. All three roots are simple and real. On a sufficiently small product neighborhood of the pair, the leading difference remains nonzero, these three root branches remain simple and real, and the stationary function is nonvanishing at the two outside branches. Since (1) holds on the entire product, the middle root must remain the unique stationary common root. It is a real analytic function \(\tau(z,w)\) by the implicit function theorem applied to the simple polynomial-root equation.

The coordinate \(A\) is nonconstant on each connected analytic stratum by the assumption about its stock. Therefore \(dA\ne0\) on an open dense subset of each (otherwise the function would be constant on an open subset and hence throughout the stratum). Shrink to a product of small connected open neighborhoods of regular points of both strata, still in the preceding product. Every tangent space in either neighborhood contains a nonzero-leading direction.

Put \(q=p_z-p_w\), \(c=R_z-R_w\), so \(q(\tau)=0\), \(q'(\tau)+c=0\) and \(q'(\tau)\ne0\). Vary \(z\) while holding \(w\) fixed. For a tangent coefficient-rate vector \(\dot z=(\dot p,\dot R)\), differentiating the two equations and eliminating \(\dot\tau\) yields
\[
 \dot p'(\tau)+\dot R-\frac{q''(\tau)}{q'(\tau)}\dot p(\tau)=0 . \tag{2}
\]
Thus at this time the evaluation map \(\dot z\mapsto(\dot p(\tau),\dot p'(\tau)+\dot R)\) on \(T_zS\) has rank at most one.

Suppose for some \(z\) in the local product the function \(\tau(z,\cdot)\) varies on the connected \(w\) neighborhood. It has a nonzero derivative in a \(w\) direction at some point, and by continuity this variation persists for all \(z\) in a nonempty open patch. For each such fixed \(z\), the set of times obtained from \(w\) contains a real interval. By (2), all two-by-two evaluation minors on \(T_zS\), polynomials in the evaluation time, vanish on this interval and hence identically. The rank-one evaluation classification from the finite all-pairs theorem gives \(T_z S=T_r\) for a unique \(r\), where
\[
 T_r=\{(p,c):p(x)=a(x-r)^3+(c/2)(x-r),\ a,c\in\mathbb R\}.
\]
Only the rank-one algebra was used here: rate-zero Wronskians force this tangent space to be two-dimensional, and its rate-zero cubic has a triple root by absence of a simple-pole term in the derivative of a rational function. There is no assumption that pairs within \(S\) are stationary.

The same integrability calculation applies: \(r=-dB/(3dA)\), and the tangent equations \(dB=-3r dA\), \(dC=3r^2dA+dR/2\), \(dD=-r^3dA-rdR/2\) yield \(dr\wedge dA=dr\wedge dR=0\). The latter forms are independent in \(T_r\), so \(dr=0\). This makes the patch of \(S\) an open subset of a fixed affine two-plane parallel to \(T_r\).

## 4. A rank-one plane cannot be completely middle-stationary to one point

The just obtained plane patch is impossible under the cross-middle hypothesis, as follows. Fix any \(w\) in its \(T\) neighborhood. Subtract a fixed base point of the affine \(T_r\) plane and write the comparison to \(w\) from all its varying points as
\[
 q(x)=a(x-r)^3+(c/2)(x-r)-H(x),\qquad \rho=c-R_H ,
\]
where \(H\) and \(R_H\) are fixed and \((a,c)\) vary over a real open rectangle. The local product has nonzero leading difference and simple central-stationary roots for every such pair. Let \(y=x-r\). If a common stationary root has \(y\ne0\), eliminating \(a,c\) from \(q(x)=q'(x)+\rho=0\) gives the necessary equation
\[
 y\big(H'(x)+R_H\big)-3H(x)=0 .                            \tag{3}
\]
Writing \(H(x)=a_H y^3+b_H y^2+v_H y+d_H\), this polynomial is
\[
                  -b_H y^2+(R_H-2v_H)y-3d_H .
\]
If it is nonzero, there are at most two such real candidate root times, independently of \(a,c\). At each \(y\ne0\), the equation \(q(x)=0\) imposes a nontrivial affine linear constraint on \(a,c\), gives at most one affine line. At \(y=0\), the condition \(q(r)=0\) may hold identically in \(a,c\), but stationarity also demands \(3c/2=H'(r)+R_H\), another affine line. These finitely many lines cannot cover the open rectangle.

If (3) vanishes identically, then \(b_H=d_H=0\) and \(R_H=2v_H\), i.e. the point represented by \(H,R_H\) belongs to \(T_r\). Now every cross difference is itself in \(T_r\):
\[
 q(x)=y(a_* y^2+c_*/2),\qquad q'(x)+\rho=3(a_* y^2+c_*/2).
\]
For nonzero \(a_*\), either the roots are not three distinct real roots, or the common roots are the two *outside* roots, not the middle root \(y=0\). This again contradicts the strict central-stationary condition. Therefore cross-root variation in the \(w\) variable was impossible.

By symmetry, since both strata have dimension at least two and we chose regular leading-coordinate neighborhoods on both, variation in the \(z\) variable is impossible as well. On the connected local product, \(\tau\) is thus one fixed real time. All its cross pairs agree in polynomial value and stationary value at that time. Fixing either point in turn shows that both local neighborhoods lie in a single affine translate of \(L_\tau=\{(p,c):p(\tau)=p'(\tau)+c=0\}\). By the real-analytic identity principle, the linear affine equations giving this containment extend to the entirety of the respective connected analytic strata. This proves the local cross-stratum assertion.

## 5. Completing the finite-bank bound

Call a stratum of either side already controlled if its dimension is zero or one, or its stock has constant leading coefficient, or it is contained in an affine common-root comparison family. Each controlled stratum allows a linear number of time intervals with a uniformly bounded minimum candidate list, faithfully recording minimum ties, by the finite all-pairs proof. Combining the bounded number of those lists yields a linear entire bank when all its strata are controlled.

If each side has an uncontrolled stratum, each such stratum has dimension at least two and contains two distinct leading values on its stock. Choose these two strata and a cross stock pair with different leading coefficients (always possible if each stock has multiple leading values). Section 4 shows that both entire strata lie in a single affine \(L_\tau\), contradicting that they were uncontrolled. Thus at least one side has every stratum controlled and has the asserted universal linear envelope bound.

More specifically, if each side has any dimension-at-least-two stratum carrying multiple stock leading values, each such stratum on one side can be paired with one such stratum of the other and is controlled by Section 4. All remaining strata on either side were already controlled by dimension or constant leading. In this case both sides possess the linear bound. This is an optional strengthening in terms of the explicit bounded-complexity decomposition, not a new hypothesis on the number of distinct leading coefficients of the entire stock.

For a retained-donor stationary marked family, a complete bipartite block of used central comparison edges between such two label stocks therefore contributes only linearly in the total sizes of the stocks. Indeed deleting other labels preserves all these exact ordinary switches. A side whose intrinsic envelope has \(L=O(m)\) runs can acquire at most \(2k\) additional runs when \(k\) competitors are added (the earlier owner-subbank compression theorem: distinct intrusion gaps inside one intrinsic owner run cannot reuse a competitor three times due to cubic alternation). Every actual cross-boundary switch is adjacent to a run of this side, at most two per run. This gives \(O(m+k)\) cross-boundary switches. Consequently an unrestricted superlinear marked-pair family cannot be reduced to a constant number of complete cross-compatibility blocks of total label size \(O(N)\). No such cover is claimed to exist for arbitrary comparison graphs.

## 6. Why one side is optimal and exact controls

Let \(P_0\) be an arbitrary finite cubic bank with any envelope complexity. Add to every polynomial the same sufficiently large positive multiple \(Kx(x-1)(x+1)\); this does not change any pairwise score differences or the envelope word. Choose \(K\) so every polynomial of the augmented bank has three simple distinct real roots near \(-1,0,1\), as is certified by the signs on fixed small disjoint root brackets. Set its scalar rate to the negative derivative at its exact middle root. Let \(Q\) consist of the single zero polynomial of rate zero. Every cross pair is central-stationary, with different leading coefficients, while the intrinsic envelope of \(P\) is the original arbitrary envelope. In particular a one-sided linear conclusion cannot generally be strengthened to both sides being linear, in view of the known superlinear cubic envelope families; here the second side has one label. This example is only about cross compatibility, not a superlinear marked-pair construction.

Run python check.py. It verifies the rank-one plane elimination (3) as an exact symbolic identity and checks actual rational cross grids on the same \(L_\tau\), with all cross distinct leading coefficients and exact central roots. It also checks the one-sided construction concretely from a three-label seven-run strict cubic stock: the common cubic addition preserves all seven exact winner samples, and every cross pair to zero has three disjoint sign-certified simple real roots, with a uniquely defined algebraic middle-root rate making the cross stationary equation exact. This last finite example illustrates the arbitrary-bank argument rather than establishing its asymptotic consequence by extrapolation.
