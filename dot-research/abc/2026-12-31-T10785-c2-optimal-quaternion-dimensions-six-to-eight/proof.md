# Complete canonical classification of smallest nontrivial continuous quadratic-subspace ordinary-ball lifts in dimensions six, seven and eight

The five-dimensional theorem161 exhibits a genuine noncanonical, rank-three-projective-plane branch at the global minimum k=6. Here we prove a sharp complementary phenomenon: the other source dimensions in the same four-quaternion composition regime, m=6,7,8, have no noncanonical optimum spaces. We identify exactly two linear-congruence classes in dimension six and one in dimensions seven and eight. This is a statement about the subspaces W (and their actual PSD rank geometry), not equivalence of every individual coordinate chart.

## 1. Statements

For m=6,7,8 the smallest nontrivial quadratic dimension k admitting an entire-space continuous exact lift into minimal finite ordinary-ball dimension m+k−1 is six, by156. Let W⊂Sym_m(R) contain a positive definite form, have k=6 and admit such a lift. Then:

* m=6: W is linearly congruent to exactly one of two canonical quaternion norm-block types, with input dimensions (2,4) or (3,3) (interchanging input blocks does not define a new type). These two types are not congruent: their minimum nonzero PSD ranks are two and three respectively. For the first, the boundary PSD ray locus of rank ≤3 is a single ray of rank two. For the second, that locus is a circle (an embedded copy of RP¹), all of rank three. Every other PSD boundary ray has rank four, and PSD interior forms have rank six.
* m=7: W is linearly congruent to the unique canonical (3,4) quaternion norm-block type. The rank≤3 PSD boundary locus is exactly one ray of rank three; all other boundary rays have rank four, and interior PSD forms have rank seven.
* m=8: W is linearly congruent to the unique canonical (4,4) quaternion norm-block type. Every nonzero boundary PSD ray has rank four, and interior PSD forms have rank eight.

Each of these classes has actual continuous exact ordinary-ball lifts via156 and satisfies the sharp global k=6. In all cases the PSD coefficient cone is a six-dimensional Lorentz cone. "Canonical" means exactly \(W_B=\operatorname{span}(|u|^2,|v|^2,B_1,\ldots,B_4)\) for the indicated real normed multiplication, not some approximate or projected feature family.

Thus within the full low-dimensional p=4 regime m=5,6,7,8, the genuine noncanonical branch of161 exists only at m=5. The present theorem also proves full congruence uniqueness of the listed canonical types, not just the tautological existence of a canonical representation.

## 2. General optimal residual reduction and two rectangular algebra facts

As in156, every chart under consideration has denominator rank s with t=m−s≥1, real norm multiplication mixed output dimension p≤k−2=4, and p≥max(s,t). Thus s,t≤4. For m≥6 and any such split, p=4: either max(s,t)=4, or m=6,s=t=3, where p=3 is impossible by the odd skew-isometry obstruction. In particular every permitted split is (2,4),(3,3),(4,2) for m6, (3,4),(4,3) for m7, or (4,4) for m8.

The same exact feature-span, physical translation and source shear argument from §2 of161 applies verbatim for these dimensions: the subspace W vanishing on pure-v quadratic block has dimension k−1=5, with mixed projection rank4 and kernel exactly span |u|². We recall its resulting scope to avoid hiding a dimension assumption: the physical numerator has spatial dimension m+5 rather than ten; its mixed output span S is still four-dimensional, and all the dimension calculations within W₀ are unchanged. Thus in suitable affine source coordinates, with S identified isometrically with R⁴, the entire W equals
\[
       \operatorname{span}\{|u|^2,\ |v|^2+H(u),\
                                      B(u,v)+w(u)\},
       \quad |B(u,v)|^2=|u|^2|v|^2,
\]
with four mixed components, \(B(u,\cdot)^T w(u)=0\) and
\[
                         |w(u)|^2=|u|^2 H(u),                  \tag{1}
\]
where w has homogeneous quadratic vector components and H is homogeneous quadratic. The derivation does not assume that lower-order terms in the original homogeneous physical basis vanish: their effects under source shear and translation were accounted for in161.

Whenever t=p=4, the mixed image of B(u,·) for u≠0 is all S, hence w=0, equivalently the square-output theorem157. The remaining possibilities requiring study are s4,t2; s4,t3; s3,t3.

### Mixed multiplication B has quaternion product form in every allowed split

For a square output multiplication with one four-dimensional input, use that input's isometry for each unit coefficient of the other input. After normalizing its first coefficient to I₄, the other coefficient matrices are skew-orthogonal and pairwise anticommuting by the real norm identities. One or two such matrices identify with right quaternion multiplication by orthogonal imaginary units (or left, with the opposite order convention), using a unit real basis vector e and its images under the matrices and products. For three such matrices in R⁴, the third is, up to sign, the product of the first two; here is an elementary check. Fix anticommuting J,K represented as left multiplication by i,j. A real-linear endomorphism anticommuting with both and orthogonal/skew can be written \(J K T\) with T commuting with J,K, hence commuting with all left quaternion multiplications. Any such T equals right multiplication by \(T(1)\), since T(q)=q T(1) for all real quaternions q. The product JK is skew-orthogonal and commutes with T. The skew-symmetry of JKT then forces T=T^T (multiply by invertible JK); for right multiplication this means its coefficient is real, and orthogonality forces it to be ±1. Thus the third matrix is ±JK. Choosing signs of input basis vectors puts all allowed square-input products in quaternion multiplication form (including lower-dimensional restrictions). This also shows uniqueness of such normed multiplications up to isometric changes of the inputs/output for these sizes.

For (3,3,4), write three isometric coefficient matrices A_1,A_2,A_3:R³→R⁴. Normalize \(A_1=\binom{I_3}{0}\). By §3 of161 both A₂ and A₃ extend to full skew-orthogonal 4×4 matrices J,K respectively with \(A_2=J A_1,\ A_3=K A_1\). Their cross identity imposes that the symmetric matrix \(H_* = JK+KJ\) has zero restriction as a bilinear form to the three-dimensional space V=im A₁. We show \(H_*=0\) on all of R⁴. It commutes with J because J²=-I, so every nonzero real eigenspace of the symmetric matrix H_* is J-invariant and has even real dimension. In an orthonormal basis with first three coordinates V its zero restriction gives block shape
\[
                         H_*=\begin{pmatrix}0&z\\ z^T&h\end{pmatrix}.
\]
If z≠0 this matrix has exactly one positive and one negative eigenvalue: on span(z, e₄) its determinant is \(-|z|^2<0\), and it vanishes on the other two-dimensional subspace of V. Their one-dimensional eigenspaces contradict the even-multiplicity property. If z=0 and h≠0 its single nonzero eigenvalue also has odd multiplicity. Thus H_*=0, so J,K anticommute fully, not merely after restriction to V. Identify these with left quaternion multiplications by i,j, so B is a restriction of quaternion multiplication, with both input subspaces of real dimension three. Equivalently choose the handedness/argument order so \(B(u,v)=a(u) z_v\) for real isometric linear embeddings \(a:\mathbb R^s\to\mathbb H\), \(z_v:\mathbb R^t\to V\subset\mathbb H\). Here the u coefficient space is span(1,i,j), and v embeds to its arbitrary three-dimensional hyperplane.

This proves the asserted mixed product normal form in every allowed split without assuming that arbitrary rectangular norm composition always extends.

### The residual w is a product with linear missing-quaternion coefficient in all nonsquare cases

Use the mixed product just obtained, so w(u) is perpendicular to a(u)V. For nonzero u, the complement is \(a(u)V^\perp\), by the orthogonal scaling property of quaternion multiplication.

If t=3 (s=3 or4), choose a unit n spanning V^\perp. The vector w(u) is parallel to a(u)n. The map u→a(u)n is isometric linear, hence w lies in its fixed linear image (by polynomial equality on u≠0). In orthonormal image coordinates the homogeneous quadratic components p_i obey \(u_j p_i-u_i p_j=0\) for all i,j. Since s≥2, coprimality of distinct coordinate linear polynomials gives each p_i divisible by u_i: for j≠i use \(u_i\mid u_j p_i\). Their homogeneous-linear quotients all coincide by the same identities. Hence \(w(u)=a(u)\lambda(u)n\) with real homogeneous-linear λ. This applies to any such embedding, including a proper u hyperplane. Identity (1) then gives H=λ².

If t=2,s=4, use \(V=\operatorname{span}(1,i)\) and complement span(j,k) after quaternion identification of the square-input multiplication. The real cubics \(p_1=\langle w,a j\rangle,\ p_2=\langle w,a k\rangle\) obey
\[
                 p_1^2+p_2^2=|u|^4 H(u)
\]
by their orthogonal expansion. The homogeneous quadratic \(D=|u|^2\) has rank4 and is irreducible in the complex polynomial ring (any product of two linear forms has quadratic rank≤2). Conjugation exchanges \(p_1+\mathrm i p_2,p_1-\mathrm i p_2\) and fixes D; their product divisible by D² forces each to be divisible by D, as in161. The identically zero case is immediate. Thus p_i/D are real linear, and \(w(u)=a(u)L(u)\) for real linear \(L:\mathbb R^s\to V^\perp\), here with two components. Identity (1) yields H=|L|².

We have proved that for every allowed split the actual W is exactly
\[
             U=|a|^2,\qquad E=|z|^2,\qquad F=a z,\qquad
           z=z_v+L(u),\qquad L(u)\in V^\perp,                  \tag{2}
\]
where v→z_v is an isometry onto V and u→a is an isometry into H; L=0 if t=4. The six displayed independent quadratic features generate W. This is a genuine pullback of quaternion product coordinates along a real linear injection into H×H.

## 3. Eliminate residual when t=3; shift to t=3 or eliminate in t=2,s=4

For any fixed y∈H the exact block shift \(z'=z+\bar a y\) preserves W:
\[
         E'=E+2y\cdot F+|y|^2 U,\qquad F'=F+U y .
\]
Decompose its V part into the free v coordinate by an invertible real-linear source shear, leaving the residual
\[
               L'(u)=L(u)+\operatorname{proj}_{V^\perp}(\bar a(u)y).
                                                               \tag{3}
\]
This is exactly the identity of161, not an approximation.

When t=3, let V^\perp=span(n), unit n. The new residual scalar is \(\lambda(u)+\langle a(u)n,y\rangle\), using the real quaternion adjoint identity. The map \(u\mapsto a(u)n\) is a real-linear isometric injection, so choosing y as the negative representing coefficient vector of λ in its image cancels the scalar for every u. Thus L'=0. This proves canonical reduction for s3,t3 and s4,t3 outright. Cases with t=4 were already canonical.

It remains only s4,t2 (m6). In this case a maps onto H, and V^\perp has orthonormal basis n₁,n₂. The residual components after shift are the two scalar real-linear forms
\[
            \lambda_j(u)+\langle a(u)n_j,y\rangle,\quad j=1,2 .
\]
Since u→a(u)n₁ is an isometry **onto** H, one can choose y canceling the first component identically. If the second vanishes too, we are canonical (4,2). Otherwise L' has rank one, so the full linear map z' has rank \(t+1=3\), with independent V coordinates from v and the remaining residual direction from u. We next swap the denominator to E'=|z'|² in a true physical chart.

## 4. Exact swapped denominator and dimensional compression in the rank-three case

We detail this for s4,t2 rather than assume the rank-four argument of161 has unchanged dimensions. After the shift preserving W, write any homogeneous source form as \(q_2=\alpha U+c E'+b\cdot F'\). For positive definiteness c>0 by restriction to u=0. Completing squares yields
\[
 q_2=c|z_{v'}+\operatorname{proj}_V(\bar a b)/(2c)|^2
    +c|L'(u)+\operatorname{proj}_{V^\perp}(\bar a b)/(2c)|^2
                     +(\alpha-|b|^2/(4c))U .
\]
If Δ:=α−|b|²/(4c)≤0, choose nonzero u in the kernel of the second square linear map (domain dimension4, codomain dimension2), and choose v' to cancel the first square. This contradicts positive definiteness. Hence every source ellipsoid has α>0 as well as c>0. Indeed the full PSD cone is exactly α,c≥0,4αc≥|b|²; the nonpositive Δ witness gives necessity for c>0, sufficiency follows from the squares, and c=0 forces b=0 by varying free v because a ranges over H and aV products span H, leaving α≥0.

The explicit ordinary physical chart
\[
        X_*=\frac{(E'-1,\ 2z',\ 2a,\ 2F')}{1+E'}
\]
in real R¹³ is the same norm construction as161. Norm multiplication gives \(|X_*|²=1+4U/(1+E')\); the positive coefficient of squared physical norm in \(q/(1+E')\) is α/4, and all other source terms are affine in X_* coordinates (the original source linears are spanned by the injective pair (a,z')). Thus every genuine source ellipsoid is represented by a true ordinary ball with positive radius and identical signs. The denominator is everywhere positive and its quadratic part has rank three. The affine span of this actual physical image has dimension exactly \(2+m+4-1=m+5=11\) here, since the homogeneous denominator and spatial numerator functions span {1,E', all m linear coordinates, four F' components}, independently. Restrict to that affine hull and identify it by affine Euclidean isometry with ordinary R¹¹; true ball radii on the hull are positive because each ellipsoid contains an actual point. The denominator remains unchanged, and adding \(d_*|X_*|²=d_*+4U\) to the homogeneous rows gives full source feature rank \(m+7\); affine Euclidean isometry changes squared norm only by an affine function on the hull. Thus this is a genuine exact minimal-dimensional rank-three-denominator chart. Applying the already-proved s3,t3 argument above eliminates its single residual direction and proves canonical (3,3) congruence. This uses only the denominator normal form, not a circular assumption about the sought classification.

We have proved that every m6,7,8 global optimum W is canonical, with possible splits exactly as stated in §1.

## 5. Full uniqueness of canonical models, and the actual PSD stratification

For every canonical case with one full four-dimensional block, quaternion normalization from §2 already gives the standard quaternion product with the other block a real subspace of dimension two, three, or four. These subspaces can be chosen in the standard basis by the above normalization of the coefficient matrices. Interchanging the input roles preserves norm-block congruence by simply swapping the two pure norms and transposing the bilinear dependence (and one may conjugate quaternion multiplication to reverse its order). For (3,3), §2 gives quaternion product of two real hyperplanes A,V⊂H. Any pair is equivalent to prescribed standard hyperplanes: choose unit quaternions p,r which move the unit normals of A and V by left and right multiplication respectively, possible by quaternion division. The source isometries a→p a, z→z r and output isometry F→p F r preserve product, norms and feature span. Thus all canonical same-split models in these dimensions are linearly congruent. The following PSD rank computation separates the two different m6 models.

For the canonical models \(U=|a|^2,E=|z|^2,F=a z\) with a∈A,z∈V, source block dimensions s,t, consider \(q=\alpha U+cE+b\cdot F\). Take t=4 whenever one input is full H. For c>0, the exact square completion is
\[
           q=c|z+\bar a b/(2c)|^2+(\alpha-|b|^2/(4c))|a|^2 .
\]
Thus PSD iff Δ≥0, with strict positivity if Δ>0; at Δ=0 its rank is exactly four, from the independent free z equations. At c=0 positive semidefiniteness forces b=0 because the actual product output span is H (as in the dimension proof) and v is free, leaving pure U of rank s. The condition c<0 is impossible. In all cases the PSD coefficient cone is Lorentz, its nonzero boundary for c>0 parameterized by y=b/(2c)∈H with α=c|y|², while c=0 ray U is the unique additional boundary point. This yields:
* (2,4): one rank-two ray U, all other boundary ranks four.
* (3,4): one rank-three ray U, all other boundary ranks four.
* (4,4): every boundary rank four.

For (3,3), use a∈A, z∈V both hyperplanes; let n be a unit normal of V. The corresponding completion is
\[
 q=c\big|z+\operatorname{proj}_V(\bar a b)/(2c)\big|^2
    +c\big|\operatorname{proj}_{V^\perp}(\bar a b)/(2c)\big|^2
                               +\Delta |a|^2 .
\]
If Δ<0 choose a nonzero a in A killing the single complement linear form (possible in dimension3) and z canceling the first square, so PSD again exactly the same Lorentz cone. At c>0,Δ=0 the actual rank is three plus the rank (zero or one) of \(a\mapsto\langle a n,y\rangle\) where y=b/(2c). This is because the first square supplies three independent equations with free z coefficients; the last residual linear form has no z. It is zero exactly for y perpendicular to the hyperplane A n, a one-dimensional linear subspace of H. Thus deficient rank-three locus in the y chart is precisely a real line. The additional boundary ray c=0 is the rank-three pure U ray. Their union is homeomorphic to a circle: the whole boundary ray cone compactification is the one-point compactification of the y-coordinate R⁴ because write ray representative \((\alpha,c,b)=(|y|^2,1,2y)\) and normalize by \(\alpha+c=1\). As |y|→∞ this converges to the unique c=0 ray; restricting this normalization to the deficient line gives its ordinary one-point compactification, S¹. Other finite y yield rank4. Interior positive forms are full rank by Δ>0 and c>0. This proves the exact stratification and distinguishes min PSD rank3 from that of (2,4), equal to2, under congruence.

This also gives the natural complete spectrum of minimum-rank loci in the p=4 regime. In m5 (161) the lower-rank boundary locus can be point(rank1), sphere with a rank2 point, or genuinely noncanonical RP². In m6 it is point(rank2) or circle(rank3), both canonical. In m7 it is point(rank3), and m8 every boundary rank4. The subspace classification is exact only in these source dimensions and at the globally least nontrivial k; it does not follow merely from the Lorentz coefficient cone shape for arbitrary larger spaces.

## 6. Controls

Independent native controls evaluate rectangular (3,3,4) extension including the actual cross block identities, arbitrary rational quaternion hyperplane embeddings, elimination shifts of residuals, and the rank-three swapped-denominator chart with actual positive sphere powers compressed to affine dimension eleven. They also verify PSD rank loci in the canonical models with actual source quadratic coefficient matrices. The analytic proofs above supply the universality, exactness and congruence.
