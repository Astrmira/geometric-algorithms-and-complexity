# Robust genuinely noncanonical globally optimal octonion residual spaces in source dimension nine

Use the independent power-of-two dimension-bound proof (packet163a) in addition to156 and158–159. The present result needs no projective-space nonembedding theorem.

## 1. Octonion full-frame canonical/noncanonical test through PSD matrix ranks

Take m=9,k=10 and split s=8,t=1. By the independent spectrum theorem163a and156 this prescribed-split optimum is also the **global** nontrivial optimum, not just a large feasible quadratic dimension.

Use the full Clifford residual construction of158 with real u∈R⁸, scalar v, and seven skew-orthogonal pairwise anticommuting real matrices \(J_1,\ldots,J_7\) on R⁸. For existence, identify R⁸ with real octonions, and take left multiplication by any orthonormal imaginary octonion basis. For a purely imaginary octonion q, left multiplication squares to \(-|q|^2 I\) by alternativity (\(q(q x)=(q^2)x\)); norm multiplicativity gives orthogonality for unit q, then skew symmetry from its inverse, and polarization yields the cross anticommutation identities. In particular the displayed family is genuinely available in dimension eight with signed-permutation coefficient matrices in a standard octonion basis. Nothing here assumes associativity of octonion multiplication.

For arbitrary real coefficient vectors \(L_1,\ldots,L_7\in\mathbb R^8\) form
\[
 U=|u|^2,\qquad E=v^2+\sum_{j=1}^7(L_j\cdot u)^2,\qquad
 F=uv+\sum_{j=1}^7(L_j\cdot u)J_j u,\qquad
 W_L=\operatorname{span}\{U,E,F_1,\ldots,F_8\}.
\]
Dim W_L=10 and U+E is positive definite. By158 the orthogonal frame norm identity \(|F|^2=U E\) gives an explicit entire-space continuous exact ordinary-ball chart in minimal physical dimension 18, via numerator \((F,v,\sqrt C,Ru)\) and denominator \(1+U\), with \(R^T R=C I+\sum L_jL_j^T\) and C>0. Every genuine source W-ellipsoid power has coefficient c>0 on E by restricting to u=0, so its physical squared-norm coefficient after division by the denominator is c>0; the radius is positive because a genuine source ellipsoid contains an actual point. This is the same ordinary-ball proof of158; no complex or octonion-valued distance is substituted for real Euclidean norm.

By the full-frame PSD theorem (158–159), the PSD coefficient cone of \(q_2=aU+cE+b\cdot F\) is exactly \(a,c\ge0,\ 4ac\ge|b|^2\). Its c=0 nonzero ray U has rank eight, its interior forms rank nine, and every other boundary ray has unique c=1 representative
\[
                            Q_y=|y|^2U+E+2y\cdot F,\qquad y\in\mathbb R^8.
\]
Its actual represented quadratic matrix rank is
\[
             \operatorname{rank}Q_y=1+\operatorname{rank}T_L(y),\qquad
       T_L(y)_{j,\cdot}=(L_j+J_j^T y)^T\in\mathbb R^{7\times8}. \tag{2}
\]
This is because completion of squares makes the first linear form \(v+y\cdot u\) independent of the seven residual rows in u (the full orthogonal frame completeness). Thus the spectrahedral rank geometry reduces to a single affine matrix pencil.

## 2. Open dense genuine noncanonical optimal spaces, by determinantal codimension

Identify the parameter tuple L with a real 7×8 matrix, so its Euclidean parameter space has dimension 56. Let
\[
        \mathcal B=\{L:\exists y\in\mathbb R^8,\ 
                                  \operatorname{rank}T_L(y)\le4\}.
\]
We show \(\mathcal B\) is closed and has Lebesgue measure zero. Hence its complement is open dense; for every L outside it every nonzero PSD form in W_L has rank **at least six** by (2) and the separately known c=0 and interior ranks. An arbitrary canonical norm-composition block space in source dimension nine necessarily contains a nonzero pure-norm PSD form of rank at most four (one of the two positive input dimensions is ≤floor(9/2)=4). Therefore all these W_L are genuinely noncanonical under arbitrary real source congruences and **all** denominator splits. This holds on an open dense set of residual parameters, not just an exceptional isolated example. Since k=10 is globally minimal by (163a), these are genuinely globally optimal continuous exact spaces.

For the measure-zero claim, all rank≤4 real 7×8 matrices admit a finite set of polynomial parametrizations in at most 44 real variables: for each rank r≤4 choose r independent columns, take their 7r entries as variables, and express each remaining column via r coefficients, giving r(15−r)≤44 variables (r=0 immediate). This gives surjective parametrization of the chosen rank stratum while allowing redundant parameters; no regularity across strata is needed. Since \(T_L(y)=L+\mathcal J(y)\) with fixed linear map \(\mathcal J:\mathbb R^8\to\mathbb R^{7\times8}\), the bad set is contained in the images \(L=T-\mathcal J(y)\) of those finite polynomial parametrizations with eight additional real variables, at most 52<56. A smooth polynomial image of a lower-dimensional coordinate space has Lebesgue measure zero: restrict to countably many bounded cubes on each of which the map is Lipschitz and cover by small equal cubes to see vanishing outer volume. This avoids an unproved projection-dimension argument; it proves measure zero explicitly.

For closedness, suppose \(L_n\to L\) with rank \(T_{L_n}(y_n)\le4\). Choose a unit real left-kernel vector \(\alpha_n\in\mathbb R^7\) for each. By the incidence identity from159,
\[
               y_n=-J(\alpha_n)L_n^T\alpha_n,\qquad
                  J(\alpha)=\sum_j\alpha_j J_j,
\]
since \(J(\alpha_n)^2=-I\). Consequently \(|y_n|\le\|L_n\|\) (operator norm), so a subsequence converges. Vanishing of all 5×5 minors passes to the limit and gives rank \(T_L(y)\le4\). This proves closedness and open denseness of the complement. It also ensures the generic rank lower bound is stable against small changes in the residual coefficients despite the unbounded parameter domain of y. Since rational matrices are dense, this gives rational choices of L with the rank distinction, though the arbitrary real positive square-root R used in the physical chart need not itself be rational.

## 3. A nonempty open set with the exact minimum PSD rank six

The preceding theorem supplies a dense open lower bound on the minimum represented rank. We also prove there is a nonempty open set on which it is **exactly six**, by constructing a rank-five incidence transverse to the rank-five real matrix stratum.

Let \(K=J_1^T J_2\), a skew-orthogonal matrix (by anticommutation). Choose a real three-dimensional subspace A⊂R⁸ with \(A\perp K A\): select one unit vector from each of three of the four orthogonal complex planes of K. Then \(J_1 A\) and \(J_2 A\) are perpendicular because
\(\langle J_1 v,J_2 w\rangle=\langle v,Kw\rangle=0\) for v,w∈A.

Take a parameter matrix L₀ with first two rows zero and last five rows an independent basis of A^\perp. At y=0, T_{L₀}(0)=L₀ has rank exactly five; its right kernel is A and left kernel the first two row directions. In orthogonal coordinates with first five columns spanning A^\perp and last three A (and after putting the last five rows first), the top-left 5×5 block of T is invertible near (L₀,0). Rank exactly five of a 7×8 matrix in this neighborhood is equivalent to the vanishing of its bottom 2×3 Schur complement. This gives six smooth scalar equations in (L,y) with first derivative in y at (L₀,0) precisely the two bottom rows projected to A (the cross blocks of T₀ vanish). Up to transpose this derivative map is
\[
                  y\longmapsto
             (\operatorname{proj}_{A} J_1^T y,
              \operatorname{proj}_{A} J_2^T y)\in A\oplus A .
\]
Its Euclidean adjoint is \((v_1,v_2)\mapsto J_1 v_1+J_2 v_2\). The two images are perpendicular and the J_j are isometries, so this adjoint is injective. Therefore the derivative is surjective onto the six-dimensional equation space. Select six independent y-directions (fix the two others at zero). By the ordinary real implicit function theorem, for every L sufficiently near L₀ there exists a y(L) near zero satisfying these six equations. The top-left block stays invertible, so this is an actual rank-five T matrix, not an approximate rank bound. Thus there is an open neighborhood of L₀ all of whose members realize a true rank-five incidence.

Intersect this neighborhood with the open dense complement of \(\mathcal B\) from §2. The intersection is nonempty open, and for every L in it rank T_L(y) is never below five and actually equals five at some y. Equation (2) gives minimum nonzero PSD rank exactly six. The c=0 boundary ray and interior forms have higher ranks, as verified above. This is a robust open set of globally optimal true ordinary-ball exact subspaces whose rank-six invariant cannot occur for any canonical split.

We intentionally do not assert that rank six occurs for every L or on the entire generic complement, which would need a separate universal collision argument. The projective incidence formula of159 here maps RP⁶→R⁸ with fibers projective linear spaces. Known nonembedding results for RP⁶ in R⁸ would force a nontrivial fiber and hence a rank≤5 incidence; the expert table maintained by Donald M. Davis attributes that particular nonembedding to Mark Mahowald, "On the embeddability of the real projective spaces", Proc. AMS 13 (1962), 763–764. We have not used that external fact in any theorem of this packet; its original proof was not accessible in our current source check. The unconditional open-set result above uses only elementary matrix geometry and the implicit function theorem.

## 4. Scope and controls

The octonion conclusions are for the explicit full-frame residual family of globally optimal W in m9, not a claimed classification of all optimum W in m9..16. They supply a striking contrast to the fully canonical m6..8 optimum of162: already in the next source dimension, genuinely noncanonical globally optimal spaces are abundant (open dense in the residual family), and their intrinsic PSD rank lower bound exceeds any canonical split's min rank by at least two.

The native controls evaluate genuine signed-permutation octonion Clifford matrices and norm identities, the rank-five real transverse incidence with its full six-normal derivative rank, and actual positive ordinary sphere powers of the exact R18 physical construction on rational stocks. The lower-rank avoidance theorem uses the dimension and closedness proof, not empirical sampling.
