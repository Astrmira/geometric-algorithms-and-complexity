# Six-circle-plus-one-outside reference offset classification for seven equations

The prior normalized-transverse-jet theorem gives strong nets in an intermediate seven-equation geometric regime when mixed rows \(Q(y)+\zeta L(y)\), linear in the scaled global normal coordinate, isolate the projected anchor roots. The subsequent arbitrary five-circle-plus-two-outside reference theorem resolves that full fixed-shape family. This note gives the exact **mixed-system classification** for six fixed distinct reference anchors on a proper circle and one outside reference anchor. It proves full all-direction linear cost for the nonzero-elimination and affine-on-circle cases, and identifies explicitly the remaining common-factor rational/exceptional configurations. It does not claim their whole unrestricted extension.

## 1. Shape and row setup

Keep the genuine actual seven-weighted-anchor scaffold and the same physical radial perturbation model as the previous five-circle theorem. There is one fixed affine slab \(H\) whose sphere intersection has radius \(\rho\) bounded below by a fixed positive constant. In its unit \(S^2\) coordinates, six distinct reference nodes \(p_1,\ldots,p_6\) lie on one fixed proper circle \(\mathcal C\), and the seventh \(p_7\) lies on \(S^2\setminus\mathcal C\). All reference points and their fixed real offsets \(\zeta_j\) are independent of \(h=\sqrt\gamma\). The actual real anchor perturbations are rotations in their radial-normal planes, such that their true global heights are \(z_j=s\zeta_j+O(s^2)\), and their normalized tangential projections differ from the reference directions by \(O(s)\), with \(c h^2\le s\le C h\). The proof uses the same physical weighted anchor reconstruction as before. In particular any fixed pure quadratic row or mixed row \(Q(y)+\zeta L(y)\) (where \(\zeta=z/s\), \(L\) affine) vanishing at reference anchor coordinates has actual anchor residual \(O(h)\); the compactified normalized-jet metric-error criterion applies when the reference system isolates its roots.

Let \(L_C(p)=0\) be the proper reference circular plane equation. Use all pure rows \(L_C M_\nu\), where the \(M_\nu\) form three independent spatial affine normals vanishing at \(p_7\). Their common real zero set on \(S^2\) is exactly \(\mathcal C\cup\{p_7\}\). Near \(p_7\) at least two pure-row tangent derivatives are independent because \(L_C(p_7)\ne0\) and the affine normal directions span the ambient coordinates. Near \(\mathcal C\) at least one pure-row transverse derivative is nonzero because the other factor vector has positive norm there. This property is uniform for the fixed reference geometry. A mixed row \( (\zeta-\zeta_7)L_C(p)\) additionally fixes the scaled height at the outside point, and its compactified form excludes \(\lambda=\pm1\) there, while it vanishes identically on the reference circle. All these are permitted degree-two restrictions of the original \(S^3\) after the \(z/s\) scaling.

Let \(X,Y\) be affine coordinates on the reference plane whose values on \(\mathcal C\) are \(\cos\phi,\sin\phi\). Use \(v=X+\mathrm iY=e^{\mathrm i\phi}\), and write the six distinct node values as \(v_j\). Denote the real trigonometric polynomials of degrees at most one and two by \(\mathcal T_1,\mathcal T_2\) respectively. Their dimensions are three and five. Every reference trig polynomial of either degree is the restriction of a corresponding affine or quadratic function in the ambient triple coordinates. A chosen degree-two circular interpolant can also be adjusted to an arbitrary value at \(p_7\) by adding a constant multiple of \(L_C\). Thus all circular mixed rows constructed below extend to genuine global mixed rows vanishing at the outside reference lifted node.

## 2. The space of admissible affine multipliers

For each \(L\in\mathcal T_1\), look at the six values \(\zeta_j L(v_j)\). Call \(L\) admissible if they can be fitted by a degree-two trigonometric polynomial \(Q_L\). Equivalently there is an ambient quadratic extension, with outside value chosen separately, so \(\zeta L-Q_L\) is an actual mixed reference row. Define
\[
                 \mathcal A=\{L\in\mathcal T_1:
                        (\zeta_j L(v_j))_{j=1}^6
                                      \in \operatorname{ev}(\mathcal T_2)\}.
\]
The space \(\operatorname{ev}(\mathcal T_2)\subset\mathbb R^6\) has dimension five: any five of the six nodes uniquely determine a trig polynomial of degree at most two, by the degree-four root bound after multiplying by \(v^2\). Thus admissibility imposes at most one linear condition on the three-dimensional \(\mathcal T_1\). In particular
\[
                            \dim_\mathbb R\mathcal A\in\{2,3\}.     \tag{1}
\]

If the dimension is three, \(1,X,Y\) are all admissible. The circular offsets are given by a trig polynomial \(P\in\mathcal T_2\) (use \(L=1\)). Products \(PX,PY\) also agree at the six nodes with trig2 polynomials \(Q_X,Q_Y\). The polynomial
\[
                 v^2\big(P(v)v-Q_X(v)-\mathrm i Q_Y(v)\big)
\]
has degree at most five and vanishes at all six distinct nodes, hence vanishes identically. Its leading coefficient is the positive second-frequency coefficient of the real \(P\), so that coefficient and its conjugate must vanish. The offsets are therefore affine on the circle, i.e. \(P\in\mathcal T_1\).

Conversely, affine circular offsets make every affine multiplier admissible. In this affine-on-circle case the tilted approximate plane argument of the previous reference-circle theorem proves the full linear net: all six circular real anchors lie within \(O(s^2)\) of a fixed tilted affine two-plane with two uniformly orthogonalizable affine residuals; the outside actual anchor is separated from the circle and supplies a distance factor vanishing there. The actual quadratic products then have anchor values \(O(s^2)\) and residual \(O(e_i(s^2+h^3))=O(e_i\gamma)\) on the fixed near-circle small-error part. That part has two true thin affine slabs (all test directions), while near-outside and large-error labels have the finite-reference diameter protection. The argument is unchanged when there is just one outside point instead of the earlier two outside secant endpoints.

Henceforth \(\dim\mathcal A=2\), and fix a basis \(L_1,L_2\) and their unique circular interpolants \(Q_1,Q_2\).

## 3. Nonzero eliminant: exactly six simple lifted circular roots

Consider the ordinary complex polynomial
\[
                            D(v)=v^3(Q_1(v)L_2(v)-Q_2(v)L_1(v)).
                                                                         \tag{2}
\]
Its degree is at most six because the product has trig degree at most three. At each of the six actual reference nodes, the interpolation equalities give \(D(v_j)=0\). Therefore either \(D\equiv0\), or
\[
                               D(v)=c\prod_{j=1}^6(v-v_j),
                                    \qquad c\ne0,                  \tag{3}
\]
so every root is simple.

Suppose (3) holds. The two \(L_i\) cannot have a common zero anywhere on the reference circle. If they both vanish at some \(v\), equation (2) says \(D(v)=0\), so it is one of the six nodes. At a node where both vanish, both \(Q_i=\zeta_j L_i\) also vanish. Both products in (2) would then have a double root at that node (the Laurent functions are analytic locally at nonzero \(v_j\)), contradicting the simplicity in (3). Thus the mixed rows exclude the compactified \(\lambda=\pm1\) boundary on the whole circle.

For finite \(\zeta\), the two mixed equations \(\zeta L_i=Q_i\) on the circle force (2) to vanish, hence the projected point is one of the six circular anchors. At that node at least one \(L_i\ne0\), so the lifted root has exactly \(\zeta=\zeta_j\). By (3), after solving one mixed row for the local \(\zeta\) variable, the other has nonzero derivative in the circular tangent coordinate \(v\). The pure row derivatives give a nonzero derivative transverse to the circle in \(S^2\). Thus the full unnormalized system has rank three in the two sphere coordinates and the scaled normal parameter. At the outside root the two independent pure tangent derivatives and the row with \(L_C\) fix \(\zeta=\zeta_7\) transversely. The outside compactified boundary is excluded by \(L_C(p_7)\ne0\).

The reference compactified system therefore has exactly the seven lifted roots, all transverse. The metric-error criterion from the earlier normalized-transverse-jet theorem applies, giving a full simultaneous \(O(R)\) strong net for this actual perturbation family throughout \(c h^2\le s\le C h\).

## 4. The identically zero eliminant: exact algebraic classification

Now suppose \(D\equiv0\). Write
\[
              \ell_i(v)=v L_i(v),\qquad q_i(v)=v^2 Q_i(v).
\]
Then \(\ell_i\) are ordinary complex polynomials of degree at most two and \(q_i\) have degree at most four. They satisfy
\[
                               q_1\ell_2=q_2\ell_1 .              \tag{4}
\]
The two \(\ell_i\) are independent. At least one has degree exactly two, since a nonconstant real trig1 polynomial has conjugate nonzero highest and lowest frequencies. If one \(L_i\) is constant its \(\ell_i\) has degree one and root zero, which cannot be a common root with a nonconstant \(L\), whose lowest frequency coefficient is nonzero. A common nonzero root off the unit circle must occur with its reciprocal conjugate: \(\ell(v)=vL(v)\) is self-inversive for real circular \(L\). Two independent polynomials of degree at most two cannot have two common roots. Consequently their gcd has either degree zero or degree one at a **unit-circle point \(v_0\)**.

### 4.1 Coprime multipliers

If the gcd is constant, (4) implies \(q_i=\ell_i q\) for a common polynomial \(q\) (by Euclidean divisibility). Since at least one \(\ell_i\) has degree two, \(\deg q\le2\). The common ratio is
\[
                           Q_i/L_i=q(v)/v .
\]
On the unit circle, away from its possible isolated denominator zeros, this ratio is real since both real trig functions are real there. It therefore extends to a real degree-one trigonometric polynomial. At every node at least one \(L_i\ne0\), so all six offsets equal its affine circular values. This degenerate elimination case is already covered by the tilted-plane proof. For a dimension-two admissible space it in fact cannot occur without contradicting the resulting dimension-three affine-offset property; the deduction itself remains valid.

### 4.2 One common unit-circle factor

Write
\[
                  \ell_i(v)=(v-v_0)m_i(v),\qquad \deg m_i\le1 .
\]
The multipliers \(m_i\) are coprime. Equation (4) gives \(q_i=m_i q\), \(\deg q\le3\), and the common circular ratio is
\[
                      \frac{Q_i(v)}{L_i(v)}
                                    = \frac{q(v)}{v(v-v_0)}.       \tag{5}
\]
There are exactly two alternatives.

* **Genuine simple pole:** \(q(v_0)\ne0\). A nonzero pole at \(v_0\) is possible. In this case \(v_0\) is not among the six reference nodes: at such a node both \(L_i\) vanish, so both \(Q_i\) would also vanish, contradicting \(q(v_0)\ne0\) and the coprime \(m_i\)'s. At every node the offsets agree with the real rational function (5). This gives a specific rational lifted graph over the circle, with one potentially infinite scaled-height direction in its compactification. For example \(\zeta(v)=\sin\phi/(1-\cos\phi)\) on nodes not equal to \(\phi=0\) has the two real affine multipliers \(1-\cos\phi,\sin\phi\) and degree-one interpolants \(\sin\phi,1+\cos\phi\). Here (5) has a genuine simple pole at \(v_0=1\).

* **Cancellation:** \(q(v_0)=0\). Cancel the common factor in (5) to obtain a real degree-one trigonometric polynomial on the circle. At every node other than \(v_0\), at least one multiplier is nonzero, so its offsets agree with this affine function. If \(v_0\) is not a node, all offsets are affine and covered. If \(v_0\) is a node, both multipliers and their interpolants vanish at that node. Its actual offset may either agree with the affine function (already covered), or be one unconstrained exceptional offset, while the other five nodes follow a single affine function. This is an exact one-node exception; it is not equivalent to the earlier five-circle-plus-two-**outside** reference theorem, because the exceptional sixth node is physically on the same projected circle.

These are all algebraic possibilities of the two-dimensional admissible multiplier problem. A simple real circular common factor at a pole does not by itself produce finite lifted isolation, so the previous transverse metric-error criterion cannot simply be cited for the genuine pole or one-node exception. They require a separate curve or crossing analysis. The classification is a genuine reduction of the six-circle-plus-one-outside reference family, not a claim that these two remaining cases are impossible.

## 5. Scope and next target

For fixed separated reference directions, the preceding results close the entire affine-offset class and every nonzero eliminant configuration throughout the original intermediate normalization \(h^2\lesssim s\lesssim h\). The identically-zero eliminant is explicitly either the single rational simple-pole graph or a single affine-node exception, after excluding the already closed all-affine values. As in the previous circle theorem, when \(s^2\lesssim\gamma/[1+\ln(2+B)]\) the adjusted circular-plane residual and outside-factor lemma give an alternative local one-thin-slab proof for all offsets anyway. Consequently the genuine pole/exception tasks are relevant particularly at the ultra-slow upper end \(s/h\to0\) where that one-slab bound may not suffice.

This classification assumes six distinct fixed circular references and one distinct fixed outside reference. It gives no unconditional claim for arbitrary seven-anchor collapse geometry or seven references all on one circle. The reference angles, root separations, affine interpolation conditioning and fixed offsets all affect constants; those that approach other degeneracies need separate uniform control.

## 6. Exact independent classification and physical controls

Use six fixed rational circle parameters \(-2,-1,-1/3,1/2,3/2,3\), and one north-pole outside reference. The standalone rational replay constructs the five-dimensional trig2 evaluation matrix on these six nodes, its exact signed-minor null vector with all six entries nonzero, and then the actual admissible affine multiplier space by its one linear constraint. It tests four distinct fixed offset tables:

* the offsets \(0,1,-1,2,0,3\), which give dimension two and a nonzero degree-six eliminant;
* the real simple-pole offsets \(\zeta=1/t\), giving dimension two and an identically zero eliminant whose actual reference multipliers have the one common unit-circle root \(v_0=1\) but not a cancelled numerator there;
* affine offsets with one of the six node values changed by one, giving dimension two and an identically zero eliminant with the common factor at precisely that exceptional actual circle node, cancelled in the interpolants;
* pure affine offsets, giving dimension three.

All interpolation equalities are checked exactly. In the nonzero case it independently expands the six-factor complex polynomial (3) and verifies its 14 real/imaginary coefficient equalities. It checks that the two affine multipliers never both vanish at a reference node. The actual local unnormalized lifted Jacobians at the seven reference roots of this nonzero case are computed; each has rank three, with one absolute \(3\times3\) minor at least one. For the pole and exception controls the corresponding gcd location and cancelled/noncancelled evaluations are checked explicitly rather than inferred from numerical fitting.

Two real physical \(S^3\) banks realize only the isolated-root offset table, at \(h=2^{-20},2^{-40}\), \(s=h^{3/2}\), with actual seven weighted anchors and two genuine near perturbations each. Their maximum-volume weighted evaluation bases are independently selected (72 exact volume comparisons) and have the intended seven actual anchors; 126 Cramer bounds and 18 full weighted reconstructions pass. The actual mean weights are below 1.018, and their maximum-volume affine simplex minimum altitude squared divided by \(s^2\) exceeds 8.54, so the examples are in the genuine intermediate altitude range for these small margins. Across both actual stocks the replay checks 108 actual normalized-row residual inequalities, 108 compactified reference-row inequalities and 18 actual distances to the fixed finite reference roots, with 44 actual separated affine tests and 396 true physical margins. No physical all-direction claim is made for the pole or one-node exception controls in this package.
