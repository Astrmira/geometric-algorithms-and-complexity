# Complete canonical classification in the last three dimensions of the octonion-optimal interval: m=14,15,16

This theorem gives the same sharp near-balanced pattern as162 (m6,7,8) for minimal nontrivial quadratic spaces with source dimensions fourteen, fifteen and sixteen. Unlike some lower-dimensional optima, all these spaces must be canonical norm-composition blocks. Their congruence classes and PSD boundary ranks are completely determined.

## 1. Statement and necessary residual reduction

By163a the globally least nontrivial quadratic dimension admitting an entire-space continuous exact ordinary-ball lift into minimal finite ambient dimension is k=10 for each m=9,...,16. In this packet let \(m\in\{14,15,16\}\) and let W⊂Sym_m(R) contain a positive definite form, have k=10 and admit such a continuous exact lift into R^{m+9}.

**Theorem.**
* At m=14 there are exactly two linear-congruence types, the canonical octonion norm-composition block types (6,8) and (7,7), up to exchange of the two inputs. The (6,8) type has one rank-six PSD boundary ray and all other boundary rays rank eight. The (7,7) type has a circle of rank-seven boundary rays and all others rank eight. These two types are distinguished by minimum nonzero PSD ranks six and seven.
* At m=15 there is exactly one congruence type, canonical (7,8). One PSD boundary ray has rank seven, all others rank eight.
* At m=16 there is exactly one congruence type, canonical (8,8). Every nonzero PSD boundary ray has rank eight.
In all cases the PSD cone is Lorentz and its interior forms have full rank m. Every type exists as a true ordinary-ball exact lift by156, using the octonion product or its restrictions. Congruence concerns the quadratic subspace, not equivalence of every particular continuous coordinate map.

For necessity, any chart has positive denominator rank s with t=m−s≥1 and mixed norm multiplication output dimension p≤k−2=8 by156. The global lower bound163a implies p=8; hence s,t≤8. The only possible splits are (6,8),(7,7),(8,6) for m14, (7,8),(8,7) for m15, and (8,8) for m16.

The exact arbitrary-dimensional optimal graph reduction of §2 of165 is applicable since k=p+2. After real affine source changes and a physical translation, its conclusion is the following actual entire homogeneous quadratic subspace equality:
\[
       W=\operatorname{span}\{U=|u|^2,\ E=|v|^2+H(u),\
                      F=B(u,v)+w(u)\text{ (eight components)}\},
                                                               \tag{1}
\]
where the real bilinear map satisfies \(|B(u,v)|^2=|u|^2|v|^2\) with full eight-dimensional output span; the homogeneous-quadratic residual w obeys
\[
                  w(u)\perp B(u,\mathbb R^t),\qquad
                         |w(u)|^2=|u|^2 H(u).
                                                               \tag{2}
\]
This reduction used the full homogeneous coordinate basis, all lower terms, and optimal mixed block counting; it does not assume an octonion model. If t=8 the image B(u,·) for every nonzero u is all of R⁸, so w=0 and W is directly canonical. Remaining cases are s8,t7; s8,t6; and s7,t7.

## 2. Exact completion of the required mixed normed multiplications to size (8,8,8)

We provide the necessary real matrix completion explicitly, rather than assume arbitrary rectangular norm multiplication extends.

### Square-input cases s=8,t=6 or7

Write \(B(u,v)=\sum_{i=1}^t v_i A_i u\) with real 8×8 isometric coefficient matrices. Normalize A₁ to I by an orthogonal output change. For j=1,...,t−1 let \(J_j=A_{j+1}\). Norm composition forces each J_j skew-orthogonal and pairwise anticommuting. If t=7 there are six such matrices. Their product \(J_1J_2\cdots J_6\) is itself skew-orthogonal and anticommutes with each of them: for an n-term product of pairwise anticommuting skew matrices its square is \((-1)^{n(n+1)/2}I\) and it anticommutes with the generators when n is even. At n=6 the square is −I. This gives a seventh matrix, hence a full (8,8,8) norm multiplication completion.

For t=6 there are five such matrices. The following elementary completion to seven uses four-dimensional quaternion geometry. Put
\(K=J_1J_2J_3\). This is a symmetric orthogonal involution (square I), commutes with J₁,J₂,J₃, and anticommutes with J₄,J₅. Its +1 and −1 real eigenspaces both have dimension four because the invertible J₄ exchanges them. Identify the negative eigenspace with the positive via the isometry J₄, so vectors are represented as \(x+J_4 y\) with x,y in the same four-dimensional positive eigenspace. In these orthonormal block coordinates,
\[
       J_i=\operatorname{diag}(P_i,-P_i)\ (i=1,2,3),
                   \qquad J_4=\begin{pmatrix}0&-I\\I&0\end{pmatrix},
\]
where the P_i are four-dimensional skew-orthogonal and anticommute, and \(P_1P_2P_3=I\). In particular \(P_3=-P_1P_2\). By taking a unit vector e in the positive block and its orthogonal quaternion frame \(e,P_1e,P_2e,P_1P_2e\), identify P₁,P₂ with left quaternion multiplication by i,j.

Because J₅ anticommutes with K it is off-diagonal here; anticommutation with J₄ forces its two off-diagonal blocks equal:
\[
                          J_5=\begin{pmatrix}0&A\\A&0\end{pmatrix}.
\]
Its skew and orthogonal properties make A four-dimensional skew-orthogonal, and anticommutation with J₁,J₂ implies A commutes with P₁,P₂. A real-linear endomorphism of the quaternion space commuting with all left quaternion multiplications equals right multiplication by a quaternion, namely its value at 1 (apply it to q·1). Here skewness and orthogonality make that quaternion a unit imaginary q. Choose two further unit imaginary quaternions q',q'' orthogonal to q and to each other. Their right multiplication matrices \(A',A''\) commute with P₁,P₂, are skew-orthogonal, and pairwise anticommute with A and each other (quaternion multiplication identities, even in the right-order convention). Thus the off-diagonal block matrices with equal blocks \(A'\), respectively \(A''\), supply J₆ and J₇ with every required anticommutation. This constructs the claimed real completion; it is not a generic abstract extension assertion.

### Hyperplane-input case s=t=7

Write \(B(u,v)=\sum_{i=1}^7 v_i A_i u\) with A_i real 8×7 isometries. Normalize \(A_1=\binom{I_7}{0}\). For any increased coefficient A_j, j≥2, write \(A_j=\binom{K_j}{w_j^T}\). The norm cross identity with A₁ makes K_j skew, while \(K_j^TK_j+w_jw_j^T=I_7\). Since K_j has odd dimension it has a nonzero kernel. Taking a unit kernel vector shows |w_j|≥1, while the row of an isometry has norm at most one, so |w_j|=1 and \(K_jw_j=0\). Exactly as in161, \(J_{j-1}=\begin{pmatrix}K_j&-w_j\\w_j^T&0\end{pmatrix}\) is a square skew-orthogonal matrix extending that coefficient.

For any two of these square completions J,L, their norm cross identity on the original seven-dimensional input hyperplane V says that \(JL+LJ\) has zero restriction as a bilinear form to V. This symmetric matrix commutes with J, so every real nonzero eigenspace is J-invariant and has even dimension. In coordinates with V first, its only possible shape is \(\begin{pmatrix}0&z\\z^T&h\end{pmatrix}\). If z≠0 it has precisely one positive and one negative eigenvalue (restrict to span(z,last-axis), negative determinant); if z=0 and h≠0 it has precisely one nonzero eigenvalue. Both possibilities contradict the even dimension of each nonzero eigenspace. Hence \(JL+LJ=0\). This is an exact full-space relation, not merely a restriction to V. All six completions therefore anticommute, and their product extends to a seventh as above.

Thus in every nonsquare case still needing proof, there is a full real normed multiplication
\[
         G:\mathbb R^8\times\mathbb R^8\to\mathbb R^8,
                \qquad |G(a,z)|^2=|a|^2|z|^2,
\]
and isometric input embeddings \(a=a(u)\) of R^s into R⁸ and \(z_v=z_v(v)\) of R^t onto a t-dimensional subspace V⊂R⁸ such that \(B(u,v)=G(a,z_v)\). This uses only the explicit Clifford completions above. In what follows G need not be associative or already equal to the standard octonion product.

## 3. Exact residual linearity in the missing one or two dimensions

For a≠0 use the square matrix \(G_a:z\mapsto G(a,z)\). The norm identity gives \(G_a^T G_a=|a|^2 I_8\), and also \(G_a G_a^T=|a|^2 I_8\) since the matrix is square. Therefore the orthogonal complement of \(G_a V\) is precisely \(G_a V^\perp\), with all orthogonality statements scaled by |a|.

If t=7, choose unit n spanning \(V^\perp\). Equation (2) says w(u) is parallel to \(G(a(u),n)\), an isometric linear injection of u into R⁸. The standard polynomial syzygy used in162 applies: writing the components of w in its fixed image frame, \(u_i w_j=u_j w_i\) identically, so distinct coordinate polynomials being coprime makes every w_i a coordinate times the same homogeneous-linear scalar λ. Thus \(w(u)=G(a(u),\lambda(u)n)\). The norm identity in (2) then gives \(H(u)=\lambda(u)^2\).

For t=6,s=8, choose orthonormal n₁,n₂ spanning \(V^\perp\). The real cubics \(p_j(u)=\langle w(u),G(a(u),n_j)\rangle\) satisfy \(p_1^2+p_2^2=|u|^4 H(u)\) by orthogonal expansion in the two perpendicular vectors of common norm |u|. The complex polynomial \(D=|u|^2\) in eight variables is irreducible (rank eight, whereas a product of two linear forms has rank at most two). In the complex UFD, \(D^2\) divides \((p_1+\mathrm i p_2)(p_1-\mathrm i p_2)\). Complex conjugation fixes D and exchanges the factors, so their D-valuations agree and are at least one; the identically zero case is immediate. Consequently p₁,p₂ divisible by D, with real homogeneous-linear quotients \(\ell_j=p_j/D\). Orthogonal expansion gives \(w=G(a,\ell_1 n_1+\ell_2 n_2)\) and \(H=\ell_1^2+\ell_2^2\).

In either case the entire actual W now has the norm-block-with-linear-residual representation
\[
        U=|a|^2,\quad E=|z|^2,\quad F=G(a,z),\qquad
        z=z_v+L(u),\quad L(u)\in V^\perp\text{ real-linear}.    \tag{3}
\]
All features span W by (1), and the source-to-pair (a,z) map is injective and linear.

## 4. Eliminate residual by adjoint shift and, if necessary, an actual swapped ball chart

For any fixed y in the real output R⁸ replace z by
\[
                               z'=z+G_a^T y .
\]
This is a real-linear re-embedding of the same source variables. The full normed multiplication gives exact identities
\[
               E'=E+2y\cdot F+|y|^2U,\qquad F'=F+Uy .
\]
Indeed \(G_aG_a^T=U I_8\), \( |G_a^Ty|^2=U|y|^2\) and the cross term in |z+G_a^Ty|² is \(2y\cdot G(a,z)\). Thus the invertible feature coefficient change (U,E,F)→(U,E',F') preserves the entire W. There is no appeal to associativity in this shift. Absorb the V-component of \(G_a^T y\) by an invertible real-linear source shear of the free v variables; the new residual into \(V^\perp\) has components
\[
                       \ell_j(u)+\langle G(a(u),n_j),y\rangle.  \tag{4}
\]

If t=7, the single missing residual direction can be annihilated identically by choosing y to represent the negative scalar linear functional in the isometric image of u→G(a(u),n). Thus L'=0 and W is directly canonical (8,7) or (7,7), as appropriate. If t=6,s=8, that isometric linear map for n₁ is onto R⁸. Choose y to kill the first residual component everywhere. If the second also vanishes, the space is canonical (8,6). Otherwise the new residual L' has rank one and the linear map x↦z' has rank seven (six free V directions plus one nonzero residual direction). We show this gives a genuine minimal-dimensional exact continuous rank-seven denominator chart and then apply the established s7,t7 argument.

Use the physical chart
\[
              d_*=1+E',\qquad
             X_*=\frac{(E'-1,\ 2z',\ 2a,\ 2F')}{d_*}
                        \quad\text{in ordinary }\mathbb R^{25}.
\]
The norm identity gives \(|X_*|^2=1+4U/d_*\). Every genuine PD source power is \(q=\alpha U+cE'+b\cdot F'+\ell_{\rm lin}+H_0\), with c>0 by v freedom at u=0. To check \(\alpha>0\) independently of any chosen orientation, fix c>0 and complete squares using \(G_a^T b\) projected onto V and its complement:
\[
 \begin{split}
 q_2={}&c\big|z_{v'}+\operatorname{proj}_V(G_a^Tb)/(2c)\big|^2\\
       &+c\big|L'(u)+\operatorname{proj}_{V^\perp}(G_a^Tb)/(2c)\big|^2
                             +(\alpha-|b|^2/(4c))U .
 \end{split}
\]
If the last coefficient is nonpositive, choose nonzero u killing the second square linear map (domain dimension eight, target dimension two), and choose v' to kill the first square. This contradicts positive definiteness. Hence α>|b|²/(4c)≥0. In the physical chart q/d_* has coefficient α/4 on the actual squared norm |X_*|² and all other terms affine in its coordinates: the pair (a,z') is an injective linear source embedding, so spans all original linears, and the other quadratic terms divide to affine-linear coordinates. Normalizing by α/4 produces an ordinary interior sphere with positive radius, since there is an enclosed source point. Every sign is exactly preserved. The chart is continuous and injective because its first coordinate recovers d_* and then both linear blocks recover the source.

The actual affine hull of the image has dimension \(2+m+8-1=m+9=23\). Indeed the homogeneous denominator plus spatial numerator functions span exactly {1,E', all m original linear coordinates, eight F' components}, all independent by the invertible original feature change. Dividing by d_* gives the affine-functional rank m+10, hence affine dimension m+9. Restrict each sphere to this genuine Euclidean affine hull (it has positive restricted radius since each source ellipsoid encloses an actual image point), then transport by affine Euclidean isometry to R²³. This is the minimal finite ball dimension from154. The denominator stays d_* and its homogeneous quadratic rank is exactly seven; adding \(d_*|X_*|²=d_*+4U\) gives full source feature rank m+11, and affine Euclidean compression changes squared norm only by an affine function on the hull. Thus this is a rank-seven-denominator continuous exact chart of the same W. Apply the s7,t7 argument already proved (one residual direction canceled by common frame completion and shift). This makes W canonical (7,7). No circular assumption about W's eventual canonical status was used in the swap.

We've proved the canonical-type classification in §1. The congruence uniqueness within each listed type and distinctness for m14 remain to verify.

## 5. Uniqueness of each canonical type

First, for one full eight-dimensional input and a six- or seven-dimensional other input, the square isometric coefficient system of five or six skew generators in §2 has a unique orthogonal equivalence type. The block normal form there proves this directly: split by \(J_1J_2J_3\), identify the positive block as H by P₁,P₂, fix J₄ as indicated. The remaining J₅ is characterized exactly by one right imaginary unit q, which can be normalized to a chosen one via a unit quaternion right-conjugating change of coordinates on both blocks commuting with P₁,P₂ and preserving J₄. In the six-generator case J₆ has the same off-diagonal form (by anticommutation with the first four); its quaternion coefficient is an imaginary unit perpendicular to q by anticommutation with J₅. A unit quaternion conjugation acts as rotations on the three-dimensional imaginary quaternion space and can send an ordered orthonormal pair to any prescribed one, so both J₅,J₆ normalize simultaneously. These are ordinary isometries, and one may independently change the selected standard basis of the coefficient input. Thus the entire canonical norm-block subspace is congruent to a unique model for each of (8,6),(8,7); exchange of inputs gives the same type. This argument avoids invoking arbitrary rectangular isotopy classifications.

For (7,7), let G be the full eight-dimensional normed multiplication completion proved in §2. Let a,b be chosen unit normals to the two seven-dimensional real input hyperplanes. Define the real orthogonal maps \(R_b:u\mapsto G(u,b)\), \(L_a:v\mapsto G(a,v)\) from the input copies of R⁸ to the output R⁸. On the output space define the new bilinear product
\[
                    x\star y=G(R_b^{-1}x,L_a^{-1}y).
\]
It is norm multiplicative and has two-sided unit \(e=G(a,b)\): since \(R_b^{-1}e=a\) and \(L_a^{-1}e=b\), these are direct identities. Nonzero left/right multiplications are isometric scalings, hence invertible. Thus this is an eight-dimensional real unital normed division algebra. By the classical Hurwitz classification, the real unital normed division algebra of dimension eight is isomorphic to the octonions. We use this standard theorem as an external algebra input (Hurwitz, [Über die Komposition der quadratischen Formen](https://meelker.nl/pst-se/lib/hurwitz-quadratische-formen-1923.pdf), Math. Ann. 88 (1923), 1–25; see also the standard statement in Baez, [The Octonions](https://math.ucr.edu/home/baez/octonions/), Theorem 1). No analogous classification of nonunital rectangular products is assumed.

The unital real algebra isomorphism \(\Phi\) can be taken isometric; in fact any such isomorphism preserves the norm here. Left multiplication by x in either real normed algebra has absolute determinant \(|x|^8\) because it is an isometric scaling. The isomorphism conjugates those left multiplication operators, preserving determinants and hence norms. It sends e to 1 and is orthogonal. Set \(A=\Phi\circ R_b\) on the first input and \(B=\Phi\circ L_a\) on the second. They are orthogonal maps, \(A(a)=B(b)=1\), and
\[
                      \Phi G(u,v)=A(u)\,B(v)
\]
in the octonion product because the definition of \(\star\) exactly cancels \(R_b,L_a\). In particular the two input hyperplanes are simultaneously mapped to the standard orthogonal complement of 1 in \(\mathbb O\), namely the imaginary octonions. This proves uniqueness up to linear congruence of the canonical (7,7) block model using only the classical unital theorem and explicit isotope, without relying on unverified general triality transitivity. For (8,8) apply the same construction with arbitrary unit a,b (no hyperplane constraint); this gives the unique canonical full octonion type.

## 6. Actual PSD ranks distinguish the two m14 types

The general Lorentz cone theorem165 already applies here, but the exact ranks follow from canonical structure. With one full eight-dimensional free block take t=8 (exchange if needed). The source homogeneous form can be completed as
\[
 q=\alpha|u|^2+c|v|^2+b\cdot B(u,v)
    =c|v+B_u^Tb/(2c)|^2+(\alpha-|b|^2/(4c))|u|^2
       \quad(c>0).
\]
At boundary \(\alpha=|b|²/(4c)\), the first square has eight independent free-v coefficient rows and no additional terms, giving rank eight. At c=0 the only nonzero PSD ray is pure |u|², rank s. Interior forms are full rank. This gives exactly the rank-six point in (6,8), rank-seven point in (7,8), and all boundary rank eight in (8,8).

In (7,7), use the full frame G to view both input blocks as real hyperplanes, V one of them, with unit normal n. At c>0 boundary the exact completion
\[
 q=c|z_v+\operatorname{proj}_V(G_a^T y)|^2
                  +c|\operatorname{proj}_{V^\perp}(G_a^T y)|^2,
                           \qquad y=b/(2c)
\]
has rank seven from the independent free-v rows, plus the rank (zero or one) of the residual scalar \(u\mapsto\langle G(a(u),n),y\rangle\). The latter vanishes identically exactly when y is orthogonal to the fixed seven-dimensional image of the linear isometry \(u\mapsto G(a(u),n)\), i.e. a one-dimensional real line of y values. All other nonzero c boundary rays have rank eight. The c=0 unique additional PSD boundary ray pure |u|² has rank seven. Normalizing the boundary coefficients with \(\alpha+c=1\) identifies c>0 chart with y∈R⁸ and its omitted point with |y|→∞. Thus the deficient line plus that omitted point is its one-point compactification, S¹, all rank seven. This yields the claimed circle of rank-seven rays.

The minimum nonzero PSD rank is six for the (6,8) model and seven for (7,7). An invertible real source congruence preserves the PSD cone (in both directions) and every represented matrix rank, so these two m14 canonical subspaces cannot be congruent. Together with §5 this completes the exact type count and the rank-locus statement.

The theorem completes the near-balanced m14..16 end of the octonion-optimal interval only. It does not classify m9..13, where the residual normal spaces may have three or more dimensions and require genuinely different identities (and163b,164 already give noncanonical m9). The result is a bounded-dimensional real geometric theorem based on precise extension and residual elimination, not a claim about arbitrary rectangular composition numbers in general.

## 7. Native controls

The independent native controls evaluate exact signed-coordinate constructions of the five-to-seven skew extension, the hyperplane coefficient extension, residual shifts and their true rank-seven swapped denominator, actual physical sphere powers with rank-23 affine compression, norm-multiplicative unital isotope identities on rational octonion input data, and the exact source PSD boundary ranks in canonical near-balanced dimensions. The algebraic and geometric universality are proved above.
