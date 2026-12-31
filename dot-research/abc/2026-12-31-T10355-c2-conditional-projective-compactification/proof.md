# Conditional projective reduction of the entire continuous-limit compactification conjecture

This packet reduces the broader conjecture of 145 to the dense projective normalization problem of 137. It is a sharp algebraic implication, not a proof that all arbitrary physical finite lift sequences admit that normalization.

## 1. Conditional statement

Keep the exact dense finite-ball trace assumptions and continuous locally uniform limit X:U→R³ on connected open U (without assuming injectivity). Write actual homogeneous lifts
\[
                        G_n(p)=(1,X_n(p),|X_n(p)|^2),\qquad
                        G(p)=(1,X(p),|X(p)|^2).
\]
Assume additionally there exist invertible homogeneous linear matrices N_n such that, after dividing \(N_nG_n(p)\) by its first coordinate, the resulting feature vectors converge locally uniformly on actual source labels to
\(\phi(p)=(1,x,y,x^2,y^2)\). Require these denominators to be nonzero for all sufficiently large n on each compact source subset. This is the common projective normalization conjecture in the dense regime; it was proved for continuous injective stable exact limits in 142–143, and globally continued under the one-injective-patch hypothesis in 144, but it is **not known** for arbitrary noninjective limits or unstable physical maps. We do not assume it follows trivially from finite trace equivalence.

Then the continuous limiting map belongs to the class conjectured in 145: constant, globally injective axis-Möbius planar chart, or a one-coordinate fractional Möbius/anti-Möbius chart on a line/circle (only original x or y can survive). In particular a nonconstant diagonal rank-one collapse or arbitrary nonfractional one-coordinate reparametrization is impossible **under this common normalization hypothesis**.

## 2. Extracting the limiting physical matrix and its Lorentz pullback

Let \(F_n(p)\) be the dehomogenization of \(N_nG_n(p)\) with leading coordinate one, so \(F_n\to\phi\) locally uniformly on actual labels. Normalize \(M_n=N_n^{-1}\) by any positive scalar so its real Euclidean operator norm equals one. Pass to a convergent matrix subsequence \(M_n\to M\), \(\|M\|=1\). In particular M≠0, though it need not be invertible. Since the original G_n has first coordinate one, for each label we have the **exact** equation
\[
             M_n F_n(p)=d_n(p)G_n(p),\qquad
                   d_n(p)=(M_nF_n(p))_0 .
\]
Use local density, local uniform convergence to continuous limits, and matrix convergence to take this equation at every fixed p∈U, approximating it by actual labels. It yields
\[
             M\phi(p)=d(p)G(p),\qquad d(p)=(M\phi(p))_0 .           \tag{1}
\]
This relation remains valid even at points where d might vanish. If d were identically zero on a nonempty open set, (1) would give \(M\phi=0\) there, and independence of the five coordinate monomials on every open set gives M=0, impossible. Thus d is nonzero as a polynomial and its nonzero set is dense open.

The physical Lorentz form on five coordinates is
\[
                          Q(z)=z_0z_4-z_1^2-z_2^2-z_3^2 .
\]
It is nonsingular with inertia (one positive, four negative), and \(Q(G(p))=0\) identically. Relation (1) implies the exact polynomial identity \(Q(M\phi)=0\) on U, including at any d=0 points.

The space of all homogeneous quadratic identities on φ is precisely the two-dimensional pencil
\[
       Q(Mz)=\lambda (z_0z_3-z_1^2)+\mu (z_0z_4-z_2^2).          \tag{2}
\]
For completeness, substitute φ in all 15 unordered quadratic monomials \(z_i z_j\), i≤j. Their exponent polynomials are the 13 distinct monomials
\[
             1,x,y,x^2,y^2,xy,x^3,xy^2,x^2y,y^3,x^4,x^2y^2,y^4 .
\]
Only the repetitions \(z_0z_3=z_1^2=x^2\) and \(z_0z_4=z_2^2=y^2\) occur. These 13 polynomials are linearly independent on every nonempty open U. Hence the exact kernel has dimension two, the two stated differences form a basis, and no missing mixed xy or higher cross term is available.

If \((\lambda,\mu)\ne(0,0)\), the right side of (2) on coordinates (z₀,z₃,z₄) has a rank-two block of opposite signs (the mixed term connects z₀ to the nonzero linear combination \(\lambda z_3+\mu z_4\)), and one additional radical direction there. Independent diagonal entries at z₁,z₂ are -λ,-μ. Any negative λ or μ would therefore give at least two positive directions in the pulled-back quadratic form. This is impossible because Q on the physical space has positive index one, even when restricted by a singular M. Thus
\[
                                  \lambda,\mu\ge0.                \tag{3}
\]

## 3. Lorentz rank and the rank-four branch

A useful elementary restriction fact: if a subspace W of the physical Lorentz space contains a vector with Q>0, then the restriction of Q to W is nondegenerate. Indeed if it had a nonzero radical vector v, then Q(v)=0 and W⊂v⊥. In a real Lorentz form of inertia (1,m), the orthogonal complement of any nonzero null vector has no strictly positive vector: after diagonalizing to \(t^2-|x|^2\), write v=(t_v,x_v) with |x_v|=|t_v|>0. Any w⊥v has \(t_w=t_v^{-1}x_v\cdot x_w\), so \(t_w^2\le |x_w|^2\) by Cauchy–Schwarz. This contradicts the assumed positive vector.

When \((\lambda,\mu)\ne(0,0)\), its pullback in (2) has a positive vector, so W=\(\operatorname{im}M\) contains one; its restriction is nondegenerate by the fact above. Consequently
\[
          \operatorname{rank}M=\operatorname{rank}(M^TQM),
                      \qquad \ker M=\ker(M^TQM).                  \tag{4}
\]
For example the latter equality follows because a vector annihilating every pullback pairing maps to the radical of Q restricted to W.

If both λ and μ are positive, the rank in (2) is four with kernel supported only in (z₃,z₄) and combination \(\lambda z_3+\mu z_4=0\) (the other three coordinates zero). Consider the invertible canonical change
\[
                   C\phi=(1,\sqrt\lambda x,\sqrt\mu y,
                                 \lambda x^2+\mu y^2,S(x,y)),
\]
with last coordinate \(S=\lambda x^2-\mu y^2\) for convenience. Its last basis direction is exactly the pullback radical. By (4), M factors as the first four coordinates \(V(u)=(1,u_1,u_2,|u|^2)\), \(u=(\sqrt\lambda x,\sqrt\mu y)\), followed by an injective homogeneous linear map \(A:\mathbb R^4\to\mathbb R^5\). For every p, \(M\phi(p)=A V(u)\ne0\). Relation (1) therefore implies d(p)≠0 for every p∈U.

If X(p)=X(p'), then G(p)=G(p'), so the two \(A V(u)\) are proportional. Injectivity of A forces the same for their V vectors, whose first coordinates equal one, hence u=u' and p=p'. Thus the limiting chart is globally injective. The exact stable-limit theorem 143 now applies and gives precisely the planar axis-Möbius class. No prior injective patch or metric regularity need be assumed in this branch.

## 4. Rank-three branch: only one original coordinate, and it is fractionally parametrized

Suppose λ>0, μ=0. Then (2) has rank three, with kernel precisely the other original-coordinate directions e₂,e₄ (y and y²). By (4), these are also the kernel of M. Hence \(M\phi(x,y)\) depends only on x, and is an injective homogeneous linear image of the standard one-dimensional parabola lift
\[
                            V_1(s)=(1,s,s^2),\quad s=\sqrt\lambda x.
\]
It is nonzero at every s. Relation (1) again excludes any d=0 on U. Thus X depends only on x and is injective as a function of that coordinate: if two x-values gave the same G, the proportionality of their homogeneous V₁ vectors under an injective linear map, then the leading coordinates one, force equal s. The case μ>0,λ=0 is identical with surviving y. This already excludes diagonal projection rank-one collapses under the normalization hypothesis.

We verify that the physical image lies on a generalized circle and not just on an arbitrary algebraic conic. The image W of M has rank three, so its annihilator in the five-dimensional physical feature space has dimension two; at least one nonzero annihilating functional has zero |X|² coefficient. Its constant and spatial linear part describe a genuine affine plane containing the physical image (nonzero constant alone cannot vanish at actual points). If both annihilator directions have zero quadratic coefficient, the image lies on the intersection of two distinct affine planes, a line: their normals cannot be parallel with inconsistent constants because actual points exist, nor proportional with consistent constants because the two annihilator rows are independent. Otherwise one further annihilating equation has nonzero |X|² coefficient, giving a true ordinary sphere after completing the square (the radius is positive since the image has distinct values). Intersection with the physical plane is therefore a genuine circle, not a single point. This proves the spatial curve type.

We also need its parameterization by the surviving coordinate to be exactly fractional, rather than an arbitrary quadratic rational curve parameterization. First take the physical line case. Choose a unit direction e and a fixed origin X₀ on that line, so physical X=X₀+r e for a real parameter r. The homogeneous physical feature lift is the injective linear embedding of \(V_1(r)\) given on arbitrary real coordinates (w₀,w₁,w₂) by
\[
     A_{\rm line}w=
        (w_0,\ w_0X_0+w_1e,\
                  w_0|X_0|^2+2w_1X_0\cdot e+w_2).
\]
Its pullback of physical Q is exactly \(Q_3(w)=w_0w_2-w_1^2\). The line's physical feature span equals W (it contains a nonconstant interval of line points; three distinct line values already give independent \(V_1\) rows). The map obtained above from \(V_1(s)\) to W also has Q₃ pullback exactly Q₃, by the scaling s=\(\sqrt\lambda x\) and identity (2). Thus after \(A_{\rm line}^{-1}\) their relation is a three-by-three invertible Lorentz isometry B:
\[
                           V_1(r)\sim B V_1(s).
\]
Its first coordinate \(\ell(s)=a+bs+cs^2\) never vanishes on the projected interval, and is a null covector evaluated on \(V_1(s)\), so \(4ac=b^2\) (inverse symmetric Q₃ matrix has entries 2 in 02,20 and -1 in 11). The Lorentz pairing of two such null vectors is \((s-s')^2/2\), giving
\[
                        (r-r')^2=(s-s')^2/(\ell(s)\ell(s')).
\]
If c=0 then b=0 and \(\ell\) is nonzero constant, so r is a real similarity of s. If c≠0 then \(\ell(s)=c(s-s_0)^2\), and the exact inversion difference identity
\((1/(s-s_0)-1/(s'-s_0))^2=(s-s')^2/((s-s_0)^2(s'-s_0)^2)\)
gives that r is a one-dimensional similarity after reciprocal inversion. In both cases the result is a real fractional linear function of s. To justify the similarity implication, a distances-up-to-scale map on an interval is uniquely determined by its values on two distinct reference points up to the fixed reflection, since the distances to those two distinct points determine every real coordinate. Thus one does not assume in advance the parameterization is differentiable or rational.

If the image lies on a circle, its injective continuous parameterization by the surviving original coordinate on its open projected interval cannot cover the entire circle. Indeed a continuous injection of an open interval into a circle has relatively open image locally (use a local arc chart and strict monotonicity on a sufficiently small interval). If surjective it would be a homeomorphism, impossible since deleting one interior interval point disconnects the interval while deleting its single image point leaves the circle connected. The source projection of connected open U is an open interval (possibly unbounded), and the induced coordinate map is continuous by local source neighborhoods. Choose a circle point not in the image. An actual 3D inversion centered at that point sends the physical circle into a line and all image points to finite line points. On physical homogeneous lifts this inversion is Lorentz linear up to its positive denominator (translate pole to origin, swap zeroth and last coordinates, then dehomogenize), so the same projective isometry argument gives the real fractional line parameter after this inversion. Inverting back is an ordinary inversion-similarity from the line to the circle. Composing them yields a planar Möbius/anti-Möbius function of the surviving real coordinate, in the sense of 145 (unique up to plane coordinate choices). It is finite over the entire projected source interval. This proves the exact rank-three collapsed form.

## 5. Zero-pencil branch and reduction

If λ=μ=0, the restriction of Q to W=\(\operatorname{im}M\) is identically zero. A totally isotropic real subspace of Lorentz index one has dimension at most one: if v is a nonzero null vector, any w⊥v with Q(w)=0 must be proportional to v by equality in the Cauchy–Schwarz calculation of §3. Therefore rankM≤1, and M nonzero makes rank one exact. On the dense open nonzero-denominator set relation (1) makes G one constant homogeneous feature vector. Continuity extends the same physical X to all U.

Together all branches give exactly the compactification class of 145, under the common projective-normalization hypothesis of §1. The construction in 145 shows all its members attainable by actual finite exact traces; this reduction would establish necessity if one could prove the common normalization for arbitrary exact dense physical lift sequences (or another mechanism yielding the same limiting homogeneous relation). At present there is a real difference: the actual finite trace equalities force orientation constraints and special normalized frames (137–138), but they have not been shown to give such uniformly convergent dehomogeneous φ coordinates in the general metric-degenerate noninjective case. No unconditional exclusion of diagonal rank-one limits or arbitrary nonfractional coordinate warps follows from this packet alone.

## 6. Controls

Native controls check exact independent polynomial coefficient counts (13 monomials, two-dimensional quadratic kernel), actual homogeneous rank-four/rank-three Lorentz maps, rank-three Möbius-square lifts preserving the one-axis pencil with positive scalar, physical line and ordinary circle (via actual inversion) maps, and the exact 1D projective null denominator/distance identities. These are algebraic/actual-geometric controls on the conditional reduction, not a proof of its hypothesis.