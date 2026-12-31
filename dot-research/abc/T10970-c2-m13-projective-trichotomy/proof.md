# Complete intrinsic classification of globally optimal dimension-thirteen continuous exact ordinary-ball lift spaces

Theorem167 established genuine noncanonical globally optimal W in source dimensions m9..13. Here we close the intrinsic PSD-topological and canonical/noncanonical classification at m13, including **every** such optimum and every denominator split. It gives precisely the three-branch projective-plane structure familiar from m5 (161), with all its rank values shifted by four.

This theorem does not assert that all members of the noncanonical branch are mutually congruent, and it does not classify the entire interval m9..12.

## 1. Statement

By163a the globally least nontrivial quadratic dimension for an entire-space continuous exact ordinary-ball lift into minimal finite target dimension on R¹³ is k=10. Let W⊂Sym_13(R) contain a positive definite form, have k=10, and admit such a lift into ordinary R²².

**Theorem.** W admits such a chart with denominator quadratic rank eight (kernel five). It can be represented by a full real (8,8,8) normed multiplication frame and three linear missing-output residual directions. Its actual PSD coefficient cone is the ten-dimensional Lorentz cone. Its nonzero rank≤7 PSD boundary ray locus is precisely one of:
1. a single ray of rank five (canonical norm block with split (8,5));
2. a two-sphere with one rank-six ray and all other rays rank seven (canonical norm block with split (6,7));
3. a smoothly embedded RP² in the finite boundary-parameter chart, entirely of rank seven (noncanonical under every denominator split).

All other PSD boundary rays have rank eight; interior PSD forms have full rank thirteen. Hence canonical block congruence is equivalent to minimum nonzero PSD rank≤6. The three topological branches are intrinsic and mutually distinguishable by minimum rank. The projective quadratic linear-map rank test in §6 decides the noncanonical branch exactly.

These conclusions mean classification of the canonical versus genuinely noncanonical type and the full represented PSD boundary rank topology. We identify the indicated canonical block types; we make no additional claim here about congruence moduli among members of the same branch.

## 2. Recover an exact norm-square mixed-frame representation in all original denominator splits

The necessary chart theory156 gives positive denominator rank s, kernel dimension t=13−s≥1, and mixed output p≤k−2=8. Global lower bound163a forces p=8. Since p≥s,t, the only allowed splits are (5,8),(6,7),(7,6),(8,5). The optimal graph theorem165 gives the entire W in affine source coordinates as
\[
                 U=|u|^2,\quad E=|v|^2+H(u),\quad
                           F=B(u,v)+w(u)
\]
with eight components, real norm multiplication B of output span dimension eight, and
\[
                          w\perp B(u,\mathbb R^t),
                         \qquad |w|^2=|u|^2 H(u).
                                                               \tag{1}
\]
All lower homogeneous terms and source shear/translation effects were handled in that theorem. We now need full square norm composition completion of the actual mixed map in these four splits, not merely existence of some octonion restriction.

* s=5,t=8: square-output norm multiplication has no residual by (1). Exchange arguments for the coefficient matrices: five square isometric coefficients normalize first to I, leaving four pairwise skew-orthogonal anticommuting J matrices. These can be completed to seven, as follows. Use the symmetric involution \(K=J_1J_2J_3\) and J₄ exchange of its four-dimensional eigenspaces exactly as in166. In block coordinates J₁,J₂ restrict to left quaternion i,j on the positive block and diagonally with opposite signs on the negative; J₄ is \(\begin{pmatrix}0&-I\\I&0\end{pmatrix}\). Choose the standard three right imaginary quaternion multiplication matrices \(A_i\) on the positive block. Each is skew-orthogonal, commutes with the left quaternion matrices, and pairwise anticommutes. The three equal off-diagonal block matrices \(\begin{pmatrix}0&A_i\\A_i&0\end{pmatrix}\) thus anticommute with each of the first four and with each other. This completes the coefficient frame. Exchange the multiplication input roles back if needed.
* s=6,t=7 or s=7,t=6: arrange the seven-dimensional input as the space on which the six isometric coefficient matrices act (exchange arguments if required). The hyperplane-to-R⁸ odd skew extension of166 completes each coefficient relative to the first to a square skew-orthogonal matrix. The symmetric commuting-anticommutator argument of166 shows any pair anticommutes fully, because its restriction to the input hyperplane is zero and its nonzero eigenspaces would have even dimensions. Hence there are five anticommuting square skew matrices. The explicit five-to-seven completion of166 applies, obtaining a full frame. Exchange arguments back when needed.
* s=8,t=5: five square coefficients normalize to I and four skew anticommuting matrices; complete these four to seven by the first construction just given.

We therefore have in every split an actual real norm-square multiplication \(G:\mathbb R^8\times\mathbb R^8\to\mathbb R^8\), and linear isometric embeddings \(a=a(u)\) into a source subspace A of dimension s and \(z_v=z_v(v)\) onto V of dimension t, for which \(B(u,v)=G(a,z_v)\). No nonassociative algebra property is presumed beyond this real bilinear square norm identity.

In all cases s≥5 and the complement \(V^\perp\) has dimension r=8−t≤3. Apply the exact polynomial residual-linearity theorem168 to (1), with the full product just completed. It forces
\[
                          w(u)=G(a(u),L(u)),\quad H=|L(u)|^2
\]
for a real-linear map \(L(u)\in V^\perp\). Thus the entire W becomes
\[
                       U=|a|^2,\quad E=|z|^2,\quad F=G(a,z),
                         \qquad z=z_v+L(u).                    \tag{3}
\]
All eight mixed features and the two norms remain independent as before. The original source-to-pair (a,z) is injective linear; u recovered from a, v from z−L(u). This is exact real polynomial identification of W, not an assumed octonion residual representation.

## 3. Every such W admits denominator rank eight

For any fixed y in the real output space use the full square norm frame adjoint shift
\[
                       z'=z+G_a^T y .
\]
Here \(G_a\) is the square real matrix z→G(a,z), with \(G_a^T G_a=G_a G_a^T=U I_8\). Thus
\[
                     E'=E+2y\cdot F+|y|^2 U,\qquad
                       F'=F+U y .
\]
These are invertible feature-coefficient changes preserving the entire W. Absorb the V-projection of the shift into free linear v by an invertible source shear. Then \(z'=z_{v'}+L'(u)\), where
\(L'(u)=L(u)+\operatorname{proj}_{V^\perp}(G_{a(u)}^Ty)\).

We choose y making the real linear map x→z'(x) onto R⁸. It suffices to get rank \(8-t=s-5\) on the residual complement V^\perp, since the free v'-block covers V. If t=8 this is automatic. If s=6,t=7, the complement is a real line; for any nonzero u, choose y so \(G_{a(u)}^Ty\) equals a nonzero vector of this line, possible because a(u)≠0 and \(G_a^T\) is invertible. Hence the added linear map has rank one. If s=7,t=6, A is a hyperplane in R⁸; choose a unit normal a₀ to it. For fixed y≠0 the real linear map \(a\mapsto G_a^T y\) is an isometry scaled by |y| because \(|G_a^Ty|=|a||y|\) for all a, by the square norm identity. It maps A to a hyperplane with normal \(G_{a_0}^T y\). Choose nonzero y so this normal belongs to V, possible because \(G_{a_0}^T\) invertible. Then that hyperplane contains V^\perp, and its projection onto V^\perp is surjective. Scaling the chosen y by a sufficiently large scalar keeps the indicated residual rank after adding fixed L: a nonzero full-rank minor of the added linear map becomes a polynomial in the scaling parameter with nonzero leading coefficient. If s=8 already no change of denominator rank is needed. Thus in all originally smaller splits we obtain a real representation (3) with E' of actual rank eight.

To obtain a genuine continuous exact rank-eight denominator chart, use the explicit square norm block coordinate map
\[
      d_*=1+E',\qquad
            X_*=\frac{(E'-1,\ 2z',\ 2a,\ 2F')}{d_*}
                                      \in\mathbb R^{25}.        \tag{4}
\]
The actual Euclidean norm is \(|X_*|^2=1+4U/d_*\). For every source ellipsoid \(q=\alpha U+cE'+b\cdot F'+\ell_{\rm lin}+H_0\), positive definiteness requires c>0 by restricting to u=0, and α>0 as well: completing squares over \(z_{v'}\) and the residual complement gives
\[
 q_2=c|z_{v'}+\operatorname{proj}_{V}(G_a^T b)/(2c)|^2
      +c|L'(u)+\operatorname{proj}_{V^\perp}(G_a^Tb)/(2c)|^2
                              +(\alpha-|b|^2/(4c))U.
\]
If the last coefficient is nonpositive, choose nonzero u in the kernel of the second square's linear map (domain s, target 8−t=s−5, smaller), then v' canceling the first square. This contradicts positive definiteness. Thus α>|b|²/(4c)≥0. Dividing source power by d_* in (4) now yields the actual ordinary-sphere power with squared-norm coefficient α/4>0, since all other original terms divide to affine-linear physical coordinates (the injective pair (a,z') spans all original linears). Normalizing gives a true positive-radius sphere because a source genuine ellipsoid encloses an actual point, and every sign agrees exactly. This is a continuous injective chart (recover d_* from the first coordinate, then the pair of linear input blocks). No approximate physical representation or unoriented hyperplane trace is used.

The actual affine hull of this physical image has dimension \(2+m+8-1=m+9=22\): the homogeneous denominator plus spatial numerator polynomials in (4) span {1,E',all m original linear functions,eight F' components}, an independent family of dimension m+10. Dividing by everywhere-positive d_* preserves these relations, so its affine-coordinate function span gives exactly dimension m+9. Restrict each physical ball to this Euclidean affine hull, whose restricted radius is positive since the source ellipsoid has an actual point there, and transport by affine isometry to R²². Adding \(d_*|X_*|²=d_*+4U\) to the homogeneous feature rows gives full source-feature rank m+11; Euclidean affine compression changes squared norm by an affine expression on the hull and retains d_*. Thus this is a genuine full-basis exact continuous chart of minimal finite target dimension, with denominator quadratic part of rank eight. This proves the first assertion.

## 4. Exact rank-formula reduction in the normalized rank-eight split

Starting with the rank-eight chart just established, use §2 for the s8,t5 case and168 again. Its actual W can be written in form (3) with \(a(u)=u\) after an orthogonal identification of its full input embedding, and L: R⁸→V^\perp real-linear, r=3 missing directions. Choose an orthonormal basis \(n_1,n_2,n_3\) of V^\perp and let \(A_j u=G(u,n_j)\). These are real square orthogonal coefficient operators; any nonzero linear combination \(A(\alpha)=\sum_j\alpha_j A_j\) is norm scaling by |\alpha| and invertible because G has multiplicative norm. The coefficients \(L_j\) of L in this basis are real row vectors (identified with column vectors using the source inner product).

As universally guaranteed by165, the PSD coefficient cone is exactly \(\alpha,c\ge0,\ 4\alpha c\ge|b|²\), where \(q_2=\alpha U+cE+b\cdot F\). One may also see this directly in (3) by the square completion of §3: the residual map has codomain dimension three, strictly less than the u dimension eight, so the negative Δ witness always has nonzero u. Interior matrices are positive definite. The c=0 nonzero endpoint ray U has rank eight.

At c>0 boundary normalize to c=1 and write \(y=b/2,\alpha=|y|²\). The exact completed form consists of five independent free-v squares plus three residual u-only row squares. Its rank is precisely
\[
       \operatorname{rank}Q_y=5+\operatorname{rank}T(y)
                       =8-\dim\ker(T(y)^T),\qquad
          T(y)_{j,\cdot}=(L_j+A_j^T y)^T\in\mathbb R^{3\times8}.
                                                               \tag{5}
\]
The projection to V in the five squares supplies a free rank-five v block; the remaining independent-rank contribution is exactly the actual residual row rank. This includes y=0, the ray E. Thus rank≤7 occurs precisely when T has nonzero left kernel.

## 5. Projective trichotomy and canonical congruence

For nonzero \(\eta\in\mathbb R^3\), the equation \(T(y)^T\eta=L^T\eta+A(\eta)^T y=0\) has a unique solution because \(A(\eta)\) has orthogonal scaling norm |\eta|:
\[
                    Y([\eta])=-\frac{A(\eta)L^T\eta}{|\eta|^2},
                           \qquad [\eta]\in RP^2.
\]
Here \(A(\eta)A(\eta)^T=A(\eta)^TA(\eta)=|\eta|² I\). In particular
\[
                            Y^{-1}(y)=\mathbb P(\ker T(y)^T).
                                                               \tag{6}
\]
This is the same real-projective incidence mechanism as159, but no individual A_j is required skew. Every nonempty fiber is a projective linear subspace of the real projective plane. Thus exactly the same trichotomy follows intrinsically from projective-line intersections:
* If Y is constant its sole fiber is all RP², giving one rank-five ray by (5).
* If Y is nonconstant but noninjective, (6) gives exactly one projective-line fiber and all others singletons: two different lines in RP² always intersect, and if two distinct lines had the same fiber then they span all RP², contradicting nonconstancy. The image is homeomorphic to the quotient \(RP^2/RP^1\cong S^2\), by compact-to-Hausdorff quotient and the standard disk-with-boundary-collapse model. Formula (5) gives rank six at the line fiber and rank seven at every other image point.
* If Y is injective, its image is an embedded RP² wholly of rank seven, by (5),(6). Smooth immersion is verified in §6.

These are the entire rank≤7 locus, because this holds exactly on the image of Y by (5),(6), with c=0 endpoint rank eight excluded. Compactness of the projective domain makes the locus stay in the finite y-coordinate chart, and normalized PSD-ray coordinates give the same topology.

To prove the asserted canonical classifications, let \(Q_{y_0}\) be a lowest-rank ray in one of the two noninjective cases, and shift \(z\mapsto z+G_u^T y_0\) as in §3. This preserves W exactly, replaces the residual row linear maps by \(L_j+A_j^T y_0\), and their span rank is \(\operatorname{rank}Q_{y_0}-5\). If the ray has rank five then all residuals vanish, so W is canonical (8,5). If it has rank six then residual rank is one, so the shifted z map has rank six (five free V coordinates plus the one residual outside V). Swap to denominator \(1+|z'|²\) using precisely (4) and its true positive ordinary-sphere/affine-compression argument (the positivity proof only used residual codomain dimension less than s, still true). This gives a genuine rank-six chart of the same W into minimal R²². Its kernel dimension is seven. Apply §2–3's mixed completion and residual-linearity for the (6,7) split: only one normal linear map remains. If it is nonzero, it is a scalar linear functional times a fixed unit normal n to V, and the shift y↦\(G_{a(u)}^T y\) alters that scalar by \(\langle G(a(u),n),y\rangle\). The map u→G(a(u),n) is an isometric linear injection, so choose y that cancels the scalar functional. This preserves W and makes it canonical (6,7). If residual is zero already it is already canonical (6,7). Thus both noninjective branches are truly canonical at the indicated splits. This argument does not require (nor assume) that every chart of a canonical space has that split.

If Y is injective, every nonzero PSD ray has rank at least seven by (5), with rank seven attained. Every canonical norm-block space on R¹³ contains a nonzero pure squared-norm PSD form of rank at most six because one of its two positive input dimensions is ≤floor(13/2)=6. Source linear congruence preserves ranks and positive semidefiniteness. Therefore the injective branch is genuinely noncanonical at every positive split. Conversely both other branches have lower-ranked pure forms and are canonical by the explicit reductions. This proves all intrinsic statements of the theorem.

The earlier exact existence theorem167 already supplies noncanonical globally-optimal W in this source dimension, so the third branch is genuinely attained. The two canonical types exist by restriction of ordinary octonion multiplication as in156. In the pure canonical (8,5) model a rank-five PSD pure-block norm exists, putting it in the first branch. In canonical (6,7) the min PSD rank is six: completing squares in the seven-dimensional free block gives rank at least seven for each c>0 boundary form (the rank may have an additional residual), and c=0 pure other block rank six. Thus it lies in the second branch. All three branches occur; no empty classifier type was introduced.

## 6. Exact finite algebraic test and smoothness of the embedded plane

Write
\[
           Y([\eta])=\mathcal A(\eta\eta^T/|\eta|^2),\qquad
        \mathcal A(H)=-\sum_{i,j=1}^3 H_{ij}A_i L_j
                         \quad(H\in\operatorname{Sym}_3).
\]
Let \(\mathcal A_0\) be the restriction to the five-dimensional trace-zero symmetric matrices. Then
\[
                      Y\text{ injective}\quad
                     \Longleftrightarrow\quad
                       \operatorname{rank}\mathcal A_0\ge4.    \tag{7}
\]
Notice the threshold **at least** four; the output dimension is now eight, so rank five is also possible.

Indeed distinct unit projective directions with equal Y yield a nonzero rank-two trace-zero difference of rank-one projectors in \(\ker\mathcal A_0\). Conversely every nonzero singular trace-free symmetric 3×3 real matrix has rank exactly two and two opposite nonzero eigenvalues, so after scalar division equals such a difference. A kernel of dimension≥2 necessarily contains a nonzero singular matrix: restrict the odd cubic determinant to a two-dimensional kernel subspace and use continuity on its unit circle, as in159. Thus rank≤3 implies noninjectivity. Conversely if Y is noninjective then the colliding directions span a full projective line fiber by (6). Differences of unit rank-one projectors on their vector plane span its two-dimensional trace-free symmetric matrix space, so the kernel contains a subspace of dimension two, giving rank≤3. This proves (7). The constant branch is characterized by \(\mathcal A_0=0\).

In the injective case, the derivative along a nonzero tangent h⊥η at a unit projective representative η is \(\mathcal A_0(\eta h^T+h\eta^T)\), nonzero because this matrix is nonzero singular trace-free rank two, and there are no such kernel elements. Thus Y is a smooth immersion, and compact injectivity makes it a smooth embedding. This completes the embedded-projective-plane assertion without any general assumption about embeddings of real projective spaces in Euclidean space.

The trace-free test and exact topology are intrinsic branch tests in a recovered rank-eight chart. Their classification does not require all noncanonical W to be mutually congruent. It follows from actual physical ball lift geometry, square-frame completion, the new real sum-of-four-squares divisibility lemma168, and the exact PSD boundary matrix pencil.

## 7. Controls

Native controls separately evaluate the remaining square-frame completions, linear three-normal residual recovery, rank-eight shift and true physical ordinary-ball chart compression in original splits s6,t7 and s7,t6, and the rank-eight three-row projective classifier on representative actual source quadratic matrices in all three branches. They replay the rank threshold, actual projective fibers and source residual shear identity. They are rational exact checks; the universal congruence and topology arguments are proved above.
