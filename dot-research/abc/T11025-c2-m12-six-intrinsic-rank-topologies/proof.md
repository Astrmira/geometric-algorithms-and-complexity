# Complete intrinsic PSD-rank and canonical/noncanonical branch classification in optimal source dimension twelve

The sixteenth-source end of the octonion-optimal interval was classified in166 and m13 in169. Here we complete the intrinsic branch classification in m12, including every globally least-dimensional W and both possible mixed-frame chiralities. The projective incidence now lies in \(RP^3\): its disjoint line fibers give two new noncanonical mechanisms and one subtle canonical mechanism. The exact canonical (6,6) low-rank loci are a two-sphere or a suspension of a torus.

The theorem classifies canonical versus genuinely noncanonical branches and their complete lower-rank PSD boundary topology. It does not claim that all W within each named topological branch are linearly congruent.

## 1. Statement

Let W⊂Sym_12(R) contain a positive definite form, have the globally least nontrivial dimension k=10 (163a), and admit an entire-space continuous exact ordinary-ball lift into its minimal finite target dimension 21. Its actual PSD cone is Lorentz by165 and every nonzero boundary PSD matrix has rank at most eight. Put
\[
        \mathcal D=\{[q]:q\ne0,\ q\succeq0,\ 
                     [q]\text{ on the PSD boundary},\
                                     \operatorname{rank}q\le7\}.
\]
Exactly the following intrinsic rank-topology types occur:
\[
\begin{array}{c|l|l}
 &\text{actual locus }\mathcal D\text{ and ranks}
                       &\text{canonical congruence}\\ \hline
 1&\text{one point rank }4 &(8,4)\\
 2&S^3:\text{ one rank }5,\ \text{all others rank }7 &(5,7)\\
 3&S^2:\text{ all rank }6 &(6,6)\\
 4&\Sigma T^2:\text{ two distinct tips rank }6,\
                       \text{all others rank }7 &(6,6)\\
 5&RP^3/RP^1:\text{ collapsed line point rank }6,\
                       \text{all others rank }7 &\text{none}\\
 6&\text{smoothly embedded }RP^3:\text{ all rank }7&\text{none}
\end{array}
\]
Here \(T^2=S^1\times S^1\), and \(\Sigma T^2\) in row4 is its ordinary two-tip suspension. All other PSD boundary rays have rank eight; interior PSD forms have full rank twelve. The two noncanonical types are not congruent to any canonical norm-composition block space under any positive denominator split. All six rows occur.

The term (8,4) includes both same-chirality quaternion-module and fully completable square-product models; their lower-rank topology is the same as stated. We do not identify their congruence classes with each other. The asserted exact classification concerns the table's intrinsic type and canonical membership, and the indicated possible canonical splits.

## 2. Exhaust the mixed branches and reduce full-frame spaces to a rank-eight graph

By156 and163a any chart has s+t=12, \(p=8\) full mixed output, s,t≤8. The allowed splits are (4,8),(5,7),(6,6),(7,5),(8,4). Apply the full necessary optimal graph reduction of165. The entire actual W is generated in real affine source coordinates by
\[
        U=|u|^2,\ E=|v|^2+H(u),\ F=B(u,v)+w(u),\qquad
         w\perp B(u,\mathbb R^t),\quad |w|^2=|u|^2H(u).
\]
The exact mixed-multiplication completion and quaternionic residual results of170 give these alternatives:
* the same-chirality (8,4) quaternion module (or its transpose canonical block case) is already congruent to a canonical (8,4) W by the proved quadratic syzygy reduction;
* all other mixed branches admit a full real (8,8,8) normed multiplication \(G\) completing B (possibly after exchange of the two inputs). In (4,8) the residual is zero by square output; for its completable mixed branch this is already such a full-frame graph. In every other completable case s≥5 and \(8-t\le4\). The exact norm-quadric divisibility/residual-linearity theorem168 therefore gives the actual W exactly as
\[
       U=|a|^2,\quad E=|z|^2,\quad F=G(a,z),\qquad
                           z=z_v+L(u),\ L(u)\in V^\perp,        \tag{1}
\]
where a=a(u) is a real isometric linear embedding into an s-dimensional A⊂R⁸, z_v a real isometry from the free v variables onto V⊂R⁸ of dimension t, and L real-linear. The source-to-pair (a,z) is injective linear. No classification of arbitrary incomplete mixed multiplications is assumed beyond170 and the earlier explicit Clifford completions.

We now prove that every full-frame graph (1) has a representation at denominator rank eight with a full product, without needing to classify the mixed multiplication of an arbitrary subsequently chosen chart.

For fixed y in the output space, set \(z'=z+G_a^T y\), using the real linear adjoint of the square matrix \(G_a:z\mapsto G(a,z)\). Since \(G_a^T G_a=G_aG_a^T=U I_8\),
\[
                E'=|z'|^2=E+2y\cdot F+|y|^2U,\qquad
                         F'=G(a,z')=F+Uy.                     \tag{2}
\]
The change of the ten homogeneous features (U,E,F components) is invertible, so W is unchanged. Absorb the V-part of the added z into the free v variables by an invertible linear source shear. The complement map becomes \(L'(u)=L(u)+\operatorname{proj}_{V^\perp}(G_{a(u)}^T y)\).

If t=8 the z-map is already onto R⁸; if s=8 we already have the desired denominator rank for this graph. In every other case we can make the z'-map onto by choosing y. For fixed nonzero y the square map \(C_y:a\mapsto G_a^T y\) is a real isometry times |y|, since \(|G_a^T y|=|a||y|\) for all a. Projection of \(C_y(A)\) onto \(V^\perp\) is surjective iff \(C_y(A^\perp)\cap V^\perp=\{0\}\). The bad set of nonzero y for this intersection is contained in the image
\[
        y=G(a_0,z_0),\qquad a_0\in A^\perp,\ |a_0|=1,\quad
                                                  z_0\in V^\perp,
\]
because if a nonzero a₀ of that unit sphere has \(G_{a_0}^T y\in V^\perp\), its square matrix is orthogonal so y=G(a₀,z₀). The parameter dimension is \((7-s)+(8-t)=15-m=3<8\). A bilinear continuous map on this product has image of measure zero: cover the sphere by finitely many smooth coordinate charts and the Euclidean factor by countably many bounded sets on which the map is Lipschitz; a Lipschitz image of a lower-dimensional bounded coordinate set has zero eight-dimensional outer volume. Thus choose nonzero y outside the bad set. Scale this y by a sufficiently large real scalar: a full-rank minor of the projection term has nonzero leading coefficient in the scaling parameter, so it remains full rank after adding fixed L for sufficiently large scalar. Together with the free V coordinates this makes the map \(x\mapsto z'(x)\) onto R⁸.

We can regraph this same W directly in the new denominator direction. More generally, if a shifted z' has rank s', let A'=im(z') and K=ker(z'), of dimension t'=m−s'. The map a restricted to K is injective since the pair (a,z') is injective. Put \(V'=a(K)\) (dimension t'). The map \(x\mapsto (z'(x),\operatorname{proj}_{V'}a(x))\) is linear and injective onto \(A'\times V'\) (dimensions sum to m): if both entries vanish, x∈K and its a lies in V', hence x=0. Use isometric coordinates on these two factors as new variables. Then \(a\) is the new free V'-block plus a residual L' depending only on the new denominator variable and lying in \(V'^\perp\): varying free v' at fixed z' varies x in K, so the complement component of a is unchanged. Swapping the two input slots of G if necessary gives exactly a representation of type (1), now with denominator input z' of rank s' and free t'-block. This is an actual full square-product **regraph**, not an assumption that the mixed extraction of an arbitrary other chart extends.

This regraph corresponds to a true ordinary-ball minimal lift whenever needed. The explicit swapped chart into R²⁵ is
\[
            d_*=1+E',\qquad
              X_*=(E'-1,\ 2z',\ 2a,\ 2F')/d_* .
\]
Norm composition gives \(|X_*|²=1+4U/d_*\). For any source ellipsoid \(q=\alpha U+cE'+b\cdot F'+\ell_{\rm lin}+H_0\), positive definiteness implies c>0 by the free v' block at u=0. Completing squares over V and V^\perp gives
\[
 q_2=c|z_{v'}+\operatorname{proj}_V(G_a^Tb)/(2c)|^2
    +c|L'(u)+\operatorname{proj}_{V^\perp}(G_a^Tb)/(2c)|^2
                    +(\alpha-|b|^2/(4c))U.
\]
The second square has codomain dimension \(8-t<s\) because m=12>8. A nonzero kernel u and then canceling free v' contradict PD if \(\alpha-|b|²/(4c)\le0\). Hence α>0. Dividing q by d_* gives a true ordinary-sphere power with positive squared-norm coefficient α/4; all other terms divide to affine physical coordinates because the linear pair (a,z') is injective. Radius is positive as a genuine source ellipsoid encloses a point. Affine image dimension is exactly \(2+m+8-1=21\) because the homogeneous denominator plus spatial numerator functions span independently {1,E',all m linears,eight F' coordinates}. Restriction of spheres to that real Euclidean affine hull and affine isometry to R²¹ preserves every exact sign and positive radius. Adding the squared-norm coordinate \(d_*|X_*|²=d_*+4U\) gives full homogeneous source-feature rank m+11, and affine Euclidean compression changes squared norm only by an affine expression on the hull, leaving d_* unchanged. Thus the shifted denominator rank s' is genuine for this minimal exact chart. This also validates all rank-swaps below without a new lift premise.

In particular we now work with every full-frame W in a graph with s=8,t=4 and full u=a∈R⁸, and complement four-dimensional. The already-canonical same-chirality branch is handled at the end.

## 3. Projective three-space incidence controls the lower-rank locus

Choose orthonormal \(n_1,\ldots,n_4\) spanning \(V^\perp\) in the rank-eight graph, and set \(A_j u=G(u,n_j)\) (real square coefficient isometries). Write the residual \(L(u)=\sum_j(L_j\cdot u)n_j\). For c>0 boundary PSD rays normalize c=1 and parametrize by y=b/2, a=|y|². The Lorentz PSD cone is guaranteed by165 (or the square completion above). Completion of all squares in the full norm frame shows the actual source rank is
\[
             Q_y=|y|^2 U+E+2y\cdot F,\qquad
                         \operatorname{rank}Q_y=4+\operatorname{rank}T(y),
             \quad T(y)_{j,\cdot}=(L_j+A_j^T y)^T\in\mathbb R^{4\times8}.
                                                               \tag{3}
\]
Indeed the first four squares have independent free-v coefficients; the four complement residual rows are u-only, contributing exactly their own rank. The additional c=0 boundary ray is U of rank eight. Interior rank is twelve. Thus rank≤7 occurs precisely when T has nonzero left kernel.

With \(A(\alpha)=\sum_{j=1}^4\alpha_j A_j\), a nonzero \(\alpha\in\mathbb R^4\) gives an invertible norm scaling. Accordingly define the projective quadratic map
\[
              Y([\alpha])=-\frac{A(\alpha)L^T\alpha}{|\alpha|^2},
                   \quad [\alpha]\in RP^3 .
\]
Its exact fibers are \(Y^{-1}(y)=\mathbb P(\ker T(y)^T)\), with empty fiber when the kernel is zero, by solving \(L^T\alpha+A(\alpha)^Ty=0\). Every nonempty fiber is a projective linear subspace. Therefore the actual lower-rank ray locus is the compact real image of Y in the finite boundary y-chart (normalizing c=1 is a homeomorphism onto the chart); a projective fiber of dimension h gives rank \(7-h\). This compact image is also disjoint from the extra c=0 pure U ray of rank eight.

If Y is constant its unique ray has rank four. If a nonconstant Y has a projective-plane fiber, there can be no other nonsingleton fiber: every projective line in RP³ meets every projective plane, while different-value fibers must be disjoint, and different projective planes cannot lie in a single proper fiber. Consequently image is homeomorphic to \(RP^3/RP^2\cong S^3\) by compact quotient and the top-cell disk-boundary collapse, with the plane point rank five and all other image rays rank seven.

If there are no fibers of dimension≥2 and exactly one line fiber, compactness again identifies the image with the quotient \(RP^3/RP^1\) by that line; the collapsed point is rank six and all others rank seven. Here all projective lines are geometrically equivalent under source linear coordinate changes. If Y is injective, all rays in this embedded projective image have rank seven. It is smooth: writing \(Y([\alpha])=\mathcal A(\alpha\alpha^T/|\alpha|^2)\) for the real linear map \(\mathcal A(H)=-\sum_{i,j}H_{ij} A_i L_j\), injectivity rules out a nonzero trace-zero rank-two element in its kernel, because such a matrix is a scalar multiple of the difference of two distinct orthogonal rank-one projectors by spectral decomposition. The derivative at a unit α along a nonzero h⊥α is \(\mathcal A(\alpha h^T+h\alpha^T)\), a rank-two traceless input and hence nonzero. Thus the compact injective smooth map is an embedding, not just a continuous quotient.

The remaining possibility is that the maximum positive fiber dimension is one and there are at least two distinct projective line fibers. We next show it forces W canonical (6,6) and compute that locus's topology independently.

## 4. Canonical membership of the projective branches

Let the minimal-rank ray for a noninjective branch be \(Q_{y_0}\), and shift by (2) at y₀. This replaces L rows with \(L_j+A_j^T y_0\), and their rank equals \(\operatorname{rank}Q_{y_0}-4\) by (3).

If rank Q_{y₀}=4 then they all vanish, W is directly canonical (8,4). If rank Q_{y₀}=5 then residual rank is one, so z' has rank five (four free V coordinates plus one complement) and we may swap/regroup by §2 to a full-frame graph of split (5,7). There is only one missing normal; the shift (2) cancels its scalar real-linear residual because u→G(a(u),n) is a linear isometric injection and its pairing with y ranges over all real-linear u functionals. Hence W is canonical (5,7).

Suppose instead there are at least two distinct rank-six PSD rays (two line fibers). Shift to one rank-six ray, residual now rank two and z' actual rank six. Swap/regroup by §2 to split (6,6), with the first rank-six ray the new pure U. The second distinct rank-six PSD ray is not pure U in these coordinates; thus its coefficient c is positive in the new Lorentz cone (c=0 has only the pure U ray). Normalize it to c=1 and parameter y. Its actual rank formula is now six plus the rank of the two residual u-only rows, by the same free-v square completion. Since this ray has rank six, both residual rows vanish at that y. Apply the adjoint shift (2) to cancel the entire residual. This is exact canonical (6,6) congruence. In particular no speculative classification of families of disjoint projective lines in RP³ is needed here: the existence of two rank-six rays itself forces the full canonical geometry.

Conversely if there is exactly one rank-six ray and no lower rank (sole line fiber), W cannot be any canonical block space on R¹². For any split with one dimension≤5 the corresponding pure PSD rank≤5 would contradict the minimum rank six. The only remaining possible split (6,6) has two distinct pure rank-six PSD rays, contradicting uniqueness. (Distinctness of pure ray forms follows because their variables are disjoint nontrivial input blocks.) If Y is injective its minimum PSD rank is seven, whereas every canonical positive split on m12 has one input dimension at most six. This proves genuine noncanonicity of the last two types under every real source congruence. Conversely the previous reductions classify both lower-rank branches and the multiple-line case as canonical.

It remains to analyze the actual rank topology for the canonical (6,6) type, and to include the already canonical (8,4) same-chirality case. We now do both directly.

## 5. Exact lower-rank locus for canonical (6,6): S² or suspension of a torus

Let \(A,V\subset\mathbb R^8\) be both six-dimensional input subspaces of a full square normed product G. The canonical (6,6) W is \(U=|a|^2,E=|z|^2,F=G(a,z)\), \(a\in A,z\in V\). Let \(U_0=A^\perp\) be the two-dimensional complement in the first ambient input, and choose orthonormal \(n_1,n_2\) spanning \(V^\perp\) in the other input. Put \(C_i a=G(a,n_i)\), square orthogonal maps; then \(J=C_2^T C_1\) is skew-orthogonal by the norm cross identities. At a c>0 PSD boundary ray with parameter y=b/(2c), set \(q_1=C_1^T y\in\mathbb R^8\), a real orthogonal change of y-coordinate. Then \(C_2^T y=C_2^T C_1 q_1=J q_1\). Completing squares in the free V variable shows its rank is
\[
          6+\operatorname{rank}(\operatorname{proj}_{A} q_1,\
                                              \operatorname{proj}_{A}J q_1),
                                                               \tag{7}
\]
where the two-vector rank is the rank of their span (the two residual row functionals restricted to A). The free six squares contribute independently. At q₁=0 the rank is six, and the unique c=0 omitted ray pure U also has rank six. All PSD interior forms have rank twelve.

For q₁≠0, the pair q₁,Jq₁ spans a real two-dimensional J-invariant plane (a complex line in \((\mathbb R^8,J)\)). Residual rank<2 in (7) iff this plane has a nonzero intersection with \(U_0\), and residual rank=0 iff the plane is contained in \(U_0\).

First suppose \(U_0\) is J-invariant. Then two complex lines intersect nontrivially only if equal. So deficient q₁ are exactly the plane \(U_0\) itself, including zero, with residual rank zero; every other q₁ has residual rank two. The c=0 ray is their common point at infinity: normalize a+c=1, and boundary coordinates \((|y|²,1,2y)\) approach the single c=0 ray as |y|→∞. The deficient plane plus that point is its one-point compactification S², all of rank six. No rank-seven boundary ray exists in this case.

If \(U_0\) is not invariant, then \(U_0\cap J U_0=0\). Indeed any nonzero v in this intersection has Jv in it too because J²=−I, forcing a two-dimensional invariant intersection equal to \(U_0\). Now any complex line meeting \(U_0\) nontrivially has exactly one real intersection line \(\ell\subset U_0\), and equals \(\ell\oplus J\ell\). Conversely for every real line \(\ell\subset U_0\) that complex line is well-defined, and distinct \(\ell\) give distinct complex lines because otherwise the common plane would contain all of \(U_0\) and make it invariant. Thus the nonzero q₁ of residual rank one are precisely the nonzero vectors in the disjoint-outside-zero union of these complex lines, over base \(\mathbb P(U_0)=RP^1\). Their unit direction locus is the actual sphere bundle of the rank-two real vector bundle \(\gamma\oplus\gamma\) over this RP¹ (each fiber ℓ⊕Jℓ, two tautological copies), mapped bijectively and continuously to the unit directions q₁. Compact-to-Hausdorff yields homeomorphism. This sphere bundle is a torus: parameterize a unit base generator by angle θ mod π and a unit vector in the corresponding 2-frame by angle φ mod 2π; the generator sign change shifts φ by π. The quotient of \((\theta,\phi)\) by \((\theta+\pi,\phi+\pi)\) and \((\theta,\phi+2\pi)\) is a two-torus (use coordinates \(2\theta,\phi-\theta\) mod \(2\pi\)).

Therefore all nonzero deficient q₁ consist of \((0,\infty)\times T^2\) by actual norm direction and radius, each of residual rank one, so actual rank seven. At q₁=0 all directions collapse to the pure E rank-six ray; at |q₁|→∞ all directions collapse to the other pure U rank-six ray. These compactifications are exactly the two distinct cone tips, as follows from the normalized Lorentz coefficient chart a+c=1; thus the full deficient locus is the ordinary (unreduced) suspension \(\Sigma T^2\). Formally map \(T^2\times[0,1]\) to the normalized ray by q₁ of radius \(r=t/(1-t)\) along the direction for 0<t<1, with endpoints the two pure rays. It is continuous at endpoints uniformly in direction, identifies exactly each end torus to its endpoint, and is otherwise bijective; compact quotient to Hausdorff proves the topological assertion. There are exactly two rank-six tips and all intermediate points rank seven.

Both cases exist in actual full multiplication block spaces: fix any orthonormal pair \(n_1,n_2\) and corresponding J; choose \(U_0\) a J-invariant two-plane for the first, or a totally real two-plane with \(U_0\perp J U_0\) for the second (one direction from two distinct invariant J-planes). Let A be its orthogonal complement and \(V=\operatorname{span}(n_1,n_2)^\perp\). Norm multiplication on A×V is actual, full output span eight by163a (otherwise any lower output would contradict the m12 global composition bound), so canonical W has k10 and exact continuous ordinary-ball lift by156. This proves realizability of rows3 and4 and the full topology of the multiple-line-fiber branch from §4.

## 6. Both remaining canonical cases and explicit noncanonical attainability

For any canonical (8,4) model (including the non-completable same-chirality quaternion module), write \(F=\sum_{i=1}^4 v_i A_i u\), with square isometric coefficient frame on R⁸. At c>0 boundary, completion gives four free v squares and source u residual
\[
                      |y|^2 U-|B_u^T y|^2.
\]
For y≠0 the four vectors \(A_i^T y\) are orthogonal of common norm |y|, so this residual is |y|² times squared norm of projection onto their four-dimensional complement. Thus actual rank eight for y≠0; y=0 pure E has rank four. c=0 pure U also rank eight. This proves row1's locus independently of possible chirality. The canonical (5,7) rank topology is already given from the plane-fiber classification for the full-frame graph obtained by rank8 regraph. It can also be seen directly: t=7 free squares and a single residual complement scalar, which vanishes on a three-dimensional real y-space because the first input dimension is five. Finite deficient y all rank seven, compactified by pure U ray of rank five, giving S³ with one rank-five endpoint. Both canonical block types exist using square-product restrictions.

For the **sole-line noncanonical** row5 use the explicit two-normal model167 at s8,t4, completed to a full frame by taking the other two missing residual coefficients zero. Choose four missing square skew matrices \(J_1,\ldots,J_4\) from a full Clifford frame (the free four coefficients include I and the other three). Put \(L_1=\mu J_1w,\ L_2=-\mu J_2w,\ L_3=L_4=0\) for unit w, μ>0. At y=0, T has rank two, giving a line fiber. For any nonzero y, the last two residual rows \(J_3^Ty,J_4^Ty\) are independent. If T still had rank≤2, its first two rows would belong to the span of those last two and hence annihilate \(J_1^Ty,J_2^Ty\) respectively. As in164/167 this would force
\(\langle J_j L_j,y\rangle+|y|²=0\) for j=1,2, whose sum is \(2|y|²=0\), contradiction. Thus T at every y≠0 has rank≥3, and the unique rank-two matrix parameter is y=0. This realizes precisely one line fiber and row5 by §3–4, with the exact ordinary-ball continuous chart already verified in167.

For the **embedded projective-three-space** noncanonical row6, allow arbitrary L∈R^{4×8} in the full frame. The bad set of L such that rank \(T_L(y)\le2\) for some y is closed and measure zero. For the measure claim, rank≤2 real 4×8 matrices are polynomial parametrized by at most \(2(4+8-2)=20\) variables (choose independent columns and their coefficients, also handle lower ranks as in163b). Adding the eight y-coordinates gives at most 28<32 variables for L=T−linear(y), hence measure zero by the bounded-Lipschitz-box argument. For closedness, for any defective T choose unit nonzero left kernel α; the exact projective formula gives \(|y|≤\|L\|\), since \(A(\alpha)\) is orthogonal. Thus for bounded convergent L parameters a subsequence of y converges and vanishing minors pass to the limit. This proves the bad set is closed and its complement open dense, hence nonempty. For L outside it, a collision of two projective directions of Y would give kernel dimension≥2 and rank≤2, impossible. Thus Y is injective, and its image gives precisely row6. These W are genuine actual continuous exact charts: use (1) with any real L into the four missing directions of a full frame, norm \(|F|²=UE\), and spatial numerator \((F,v,\sqrt C,Ru)\) over \(1+U\), where \(R^T R=C I+L^T L\) in real coordinate notation. The positivity argument of158/167 is unchanged (E coefficient positive by free v), and minimal physical dimension is 21. Their global k10 optimum is known from163a. Thus no noncanonical type is established merely by numerical examples.

This completes all six intrinsic topology types and their attainability. The proof does not assert congruence equivalence of all W within the same canonical or noncanonical row; in particular the two canonical (8,4) mixed chiralities and possible (6,6) continuous moduli need separate invariant analysis. It also does not classify lower source dimensions m9..11, whose wider missing-frame residuals require further tools.

## 7. Controls

Native exact rational controls evaluate the full-frame rank-eight shift and true regraph/physical signs, the four-row projective incidence with explicit constant, plane-fiber, sole-line, generic-injective and canonical double-line examples, and canonical (6,6) rank loci in an invariant and noninvariant complement two-plane. They verify actual symmetric source matrices, free input ranks and exact coefficient identities. The bundle quotient and complete topology arguments come from the above proof, not sampled geometry.
