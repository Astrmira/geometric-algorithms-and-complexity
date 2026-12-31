# Exact canonical-congruence criterion by complementary PSD ranks in Lorentz-optimal quadratic spaces

This theorem upgrades the one-sided matrix-rank obstruction used in164 and167 to a necessary-and-sufficient intrinsic test for **every** space with the Lorentz feature/PSD geometry proved in165. It needs no particular normed multiplication decomposition, no denominator changes, and no classification of higher-dimensional residuals.

## 1. Abstract real quadratic feature criterion

Let W be a real linear space of homogeneous quadratic forms on R^m, with basis
\[
                            U,E,F_1,\ldots,F_p,
\]
where the form evaluations satisfy the actual polynomial identity
\[
                                |F(x)|^2=U(x)E(x)
                                     \quad\text{for all real }x
                                                               \tag{1}
\]
and the actual cone of represented PSD symmetric source matrices is exactly
\[
                   aU+cE+b\cdot F\succeq0
           \quad\Longleftrightarrow\quad
                         a,c\ge0,\quad 4ac\ge|b|^2.             \tag{2}
\]
Assume W contains a positive definite form (automatic in165). All globally dimension-optimal exact continuous W in the power-of-two intervals163a satisfy (1),(2) by165, but the theorem is stated in these abstract intrinsic terms.

**Theorem.** W is real-linearly congruent to a canonical norm-composition block space
\[
    W_B=\operatorname{span}\{|u|^2,|v|^2,\ 
                       B_1(u,v),\ldots,B_p(u,v)\},
     \quad |B(u,v)|^2=|u|^2|v|^2
\]
with two positive source split dimensions summing to m, if and only if there exist two distinct nonzero PSD boundary rays of W whose represented real symmetric matrix ranks sum to m. This is a test intrinsic to the PSD cone **with its represented matrix ranks**; it is not a claim that the abstract convex-cone shape alone decides congruence. Moreover any such complementary-rank pair can be normalized to the two pure squared norms of an exact canonical real bilinear normed multiplication by a real invertible source change.

## 2. Proof: normalize the two rays by a Lorentz isometry, then split source by their kernels

Necessity is immediate in a canonical block model: its two distinct pure squared norms are nonzero PSD forms of complementary ranks. Both are boundary rays in the actual PSD cone, since they are singular (both input dimensions positive) and a PD element exists. A real source congruence preserves matrix ranks, positivity, distinctness and boundary status.

Conversely let the complementary rank rays be given. Identify coefficient space with the usual future Lorentz cone by setting
\[
                 t=a+c,\quad z_0=a-c,\quad z=(z_0,b).
\]
Then \(\Delta=4ac-|b|^2=t^2-|z|^2\); (2) is \(t\ge|z|\). The two standard pure-norm coefficient rays have representatives \(e_+=(1,1,0), e_-=(1,-1,0)\) in the time/space notation. For two distinct nonzero future-null vectors P,Q on the prescribed boundary rays, the Lorentz bilinear inner product \(\mathcal L(P,Q)=t_Pt_Q-z_P\cdot z_Q\) is strictly positive: their time coordinates are positive and their unit space directions differ, so by strict Cauchy–Schwarz their pairing is positive. Scale them positively to \(\mathcal L(P,Q)=2\). Then \(e'_t=(P+Q)/2\) is a future unit timelike vector, \(e'_0=(P-Q)/2\) a unit spacelike vector (Lorentz squared norm −1), perpendicular. The common Lorentz-orthogonal complement is negative definite of dimension p; this follows, for example, from negativity of the perpendicular space of any timelike vector (solve its time coordinate by the orthogonality equation and use its strictly smaller normalized spatial norm). Choose a negative-orthonormal basis of that complement. The resulting invertible real Lorentz isometry M maps the old standard coordinate vectors to this basis, hence the standard null endpoints e_+,e_- to P,Q. It preserves the future cone, since it preserves the Lorentz form and sends the standard positive time vector to a future timelike one (the two connected components of the nonzero timelike cone are thereby fixed, and their closures too).

The old evaluation pairing with a source point is
\[
       aU+cE+b\cdot F
                = t\,(U+E)/2+z_0\,(U-E)/2+b\cdot F .
\]
Thus in standard coefficient coordinates its dual evaluation vector is
\(g=((U+E)/2,(U-E)/2,F)\). Identity (1) says exactly that this dual vector has zero Lorentz squared norm. Its time coordinate is nonnegative because U,E are PSD pure forms by (2); in any case the following identity preservation requires only Lorentz nullness. Use the coefficient-basis transformation old=M·new so the transformed evaluation vector is \(g'=M^Tg\). A Lorentz isometry satisfies \(M^T I_{1,p+1}M=I_{1,p+1}\), whence also \(M I_{1,p+1}M^T=I_{1,p+1}\), so the transposed map on these dual coordinate vectors preserves the same Lorentz quadratic identity. Reading g' back as \(((U'+E')/2,(U'-E')/2,F')\) gives the exact pointwise polynomial relation \(|F'|^2=U'E'\). In this transformed feature basis U' and E' are precisely the positive-scaled chosen source quadratic matrices corresponding to P,Q, by the coefficient map on e_+,e_−. The entire transformation is an invertible real change of the original W coefficient basis; no source functions are discarded. Thus both U',E' are PSD and have the prescribed complementary ranks.

Because distinct nonzero Lorentz boundary rays have strictly timelike sum, U'+E' is in the PSD cone interior, and hence is positive definite. The last implication also holds abstractly: in a subspace with a PD form, a singular PSD form cannot be relatively interior since subtracting a sufficiently small positive multiple of that PD form is negative on its kernel. Therefore \(\ker U'\cap\ker E'=\{0\}\). Write \(s'=\operatorname{rank}U'\), \(t'=\operatorname{rank}E'\), both positive with s'+t'=m. Their kernel dimensions t' and s' are complementary, so
\[
                  \mathbb R^m=(\ker E')\oplus(\ker U').
\]
The form U' is positive definite on ker E', and has no cross bilinear terms with ker U' because its PSD matrix annihilates that kernel. Similarly E' restricts positive definite to ker U' and vanishes bilinearly across ker E'. Choose source coordinates \(u\in\mathbb R^{s'}\), v∈R^{t'} via this direct sum and whiten the two positive blocks. Then U'=|u|², E'=|v|² exactly.

The identity \(|F'|^2=U'E'\) now forces all p homogeneous quadratic components of F' to vanish whenever u=0 or v=0. (They are real, so a zero sum of their squares means every component zero.) Hence each component has neither a pure-u nor a pure-v quadratic term in the source split: it is purely mixed bilinear, call the resulting real map B(u,v). The identity is exactly \(|B(u,v)|²=|u|²|v|²\). These B components together with the two squared norms are still the full original W basis, because all coefficient and source changes were invertible. This proves the exact normed-composition canonical congruence with the chosen complementary rank pair as pure norms.

The proof does not invert or modify a physical chart, require specific denominator ranks, or assume a complete normed multiplication extension. It is entirely a real source congruence argument. When used in the ordinary-ball optimum setting the resulting canonical W admits true continuous exact lifts by156; the original canonical-membership question is settled by the intrinsic PSD rank pair.

## 3. A useful special case: three-free quaternion-module graphs in R^11

Let \(u\in\mathbb H^2\cong\mathbb R^8,\ v\in\mathbb R^3\) and \(H_0,H_1,H_2,H_3\) be the real orthogonal coefficient maps for componentwise right scalar quaternion multiplication, with H₀=I and H₁,H₂,H₃ the imaginary coefficient maps. They give an orthogonal four-vector frame when applied to any u. Let λ(u)=L·u be any real linear scalar. Consider the quaternion-module graph type obtained in172:
\[
 U=|u|^2,\quad E=|v|^2+\lambda(u)^2,\quad
                F=\sum_{i=0}^2 v_i H_i u+\lambda(u)H_3u .
                                                               \tag{3}
\]
The full feature tuple is independent since the free mixed components span all output directions using H₀. It has k=10 in source dimension eleven. It obeys (1) by the four-vector orthogonal frame. Cone (2) holds directly by completing free and missing squares; alternatively165 applies to any optimal graph chart obtained from172, and (3) itself has a true explicit ordinary-ball lift by the same SOS numerator \((F,v,\sqrt C,Ru)\), \(R^TR=C I+LL^T\), as158. The actual squared physical coefficient of E is positive for each PD source ellipsoid by its free v block, so this is a genuine real ordinary-ball chart at minimal dimension twenty.

If λ=0, W is directly canonical (8,3). For λ≠0, the pure E ray has rank four. At c=1 PSD boundary parameter y=b/2, a=|y|², the four transposed coefficient vectors \(H_i^T y\) are pairwise orthogonal of common norm |y|; let P_y be their four-dimensional span for y≠0. Square completion gives
\[
 Q_y=\sum_{i=0}^2(v_i+(H_i^Ty)\cdot u)^2+
          (\lambda(u)+(H_3^Ty)\cdot u)^2+|y|^2|\pi_{P_y^\perp}u|^2 .
\]
Thus for y≠0 the rank is \(3+(8-4)+\operatorname{rank}((L+H_3^Ty)|_{P_y})=7+\) that scalar row rank. Choose \(y=-H_3 L\ne0\). Then \(H_3^Ty=-L\), so the residual row vanishes completely; this is a rank-seven ray distinct from E. Their ranks sum to eleven, so the canonical iff theorem above makes W congruent to canonical (4,7). This result does not require the same-chirality mixed frame to extend to a full octonion square product; it follows from actual feature norm identity and the complementary PSD rays alone.

The low-rank topology is also exact: when λ≠0 a finite y≠0 has rank seven iff the residual vanishes on P_y, equivalent to
\[
             \langle H_i L,y\rangle=0\ (i=0,1,2),\qquad
                       \langle H_3 L,y\rangle+|y|^2=0 .
\]
The first three independent perpendicular vectors H_i L define a real five-dimensional perpendicular subspace containing \(H_3 L\). Within that subspace the latter equation is the round four-sphere of radius |L|/2 centered at \(-H_3 L/2\), including y=0, which is the rank-four ray E. Every other point on it has rank seven, all remaining nonzero PSD boundary rays rank eight (including pure U). When λ=0 the equation forces y=0, so the deficient locus consists only of the pure E ray rank three. Thus the three-free quaternion-module graphs of172 are always canonical, with the exact lower-rank topology S⁴ (one rank-four point, all others rank seven) or a single rank-three point respectively. This result is scoped to these graph types and does not claim all m11 optimum W are canonical.

## 4. Controls and broader use

The native replay evaluates exact Lorentz coefficient normalization for explicit distinct complementary rank rays in actual norm-product feature spaces, verifies the dual null-identity preservation and pure-block whitening into real canonical bilinear features, and checks the scalar module graph boundary sphere and true ordinary-ball powers in rational examples. The universal theorem uses the exact cone automorphism and real PSD-kernel argument, not sampled congruences.

The criterion is especially useful in the determinant-rigidity setting of165: for power-of-two optimal spaces, canonical membership is entirely a question of the existence of complementary matrix ranks on two different PSD boundary rays, whose lower-rank loci are exactly zeros of the residual hyperbolic factor. This supplies a structural bridge from spectrahedral rank stratification to actual exact ordinary-ball norm-composition congruence without reconstructing the mixed product first.
