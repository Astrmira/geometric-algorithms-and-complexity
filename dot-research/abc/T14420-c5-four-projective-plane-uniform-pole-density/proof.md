# Sharp ordinary-ball pair-density loss under Möbius pole motion for all four compact projective planes

## Theorem
Let A=R,C,H,O have real dimension a=1,2,4,8, J=Herm_3(A) the compact Euclidean Jordan algebra, and V the real projective rank-one locus. Embed V in the conformal d-sphere, d=1+3a, by the explicit linear Lorentz map F_0 from the published T14415 packet, and apply an arbitrary ambient Möbius transformation. Write F for the resulting real linear homogeneous map, preserving q(M)=Tr(M#) and the standard Lorentz form up to positive scale, with future orientation. Here q(M)=1/2[(Tr M)²−Tr(M²)].

Remove the possible physical point at infinity and let ν be the pushforward of the invariant uniform probability of the compact real projective plane (normalized induced trace-metric volume on primitive idempotents). For generic finite stocks in this physical chart with weak limiting measure ν, the fraction of exact ordinary-ball pair traces has a limit. Its sharp range as the Möbius chart varies is
    a            1          2          4             8
    minimum   sqrt(2/3)    8/9      232/243      58528/59049
    maximum       1          1          1             1
The minimum occurs precisely when the pulled-back pole has two equal positive spectral eigenvalues and one negative equal to minus half either positive; the maximum when the pole is itself rank one. The exact full function is a Dirichlet sign probability stated below. For any area-AC weak limit on an open chart subset, the corresponding sign probability is an upper bound for arbitrary ambient stock sequences, and is attained as a limiting density by generic chart stock sequences with that limiting measure. This is a genuine physical Euclidean sphere theorem, including the nonassociative octonions in R25, not merely an invariant complex secant count.

The real quadratic-ideal normalization theorem ensures this describes every conformal embedding coming from a real projective identification with the compact rank-one real form. It does not classify other real forms of the complex Severi varieties. No conclusion on the unrestricted free H(16,3) original question is made.

## 1. The unique tangent covector for a generic pair
Use the real affine chart
  M(x,y)=[[1,bar(x),bar(y)],[x,|x|²,z],[y,bar(z),|y|²]], z=x bar(y).
An arbitrary real linear covector on J restricts to
  h(x,y)=A|x|²+B|y|²+2<α,x>+2<β,y>+2<γ,x bar(y)>+E.
Consider two chart points with x_1≠x_2. A common tangent covector must give zero value and zero first derivatives at both. The y-derivative is 2(B y+β+bar(γ)x), using the composition-algebra adjoint identities of the earlier real sphere theorem.

If B=0, vanishing at both x forces γ=β=0 (injectivity of multiplication by a nonzero difference). The x-derivative then forces A=α=0 and zero value E=0, so the covector would vanish. If B≠0, complete the y-square with slope m=−bar(γ)/B, intercept b=−β/B:
  h=B|y−m x−b|²+A'|x|²+2<L,x>+E'.
Vanishing y-derivative makes both points lie on the graph y=m x+b. Then the x-derivative of the square vanishes there as well; the two residual x-derivatives force A'=L=0, zero values force E'=0. Thus any nonzero common tangent covector is a nonzero scalar multiple of the unique line-square h_0=|y−m x−b|², with m,b fixed by the pair. The scalar's sign is the only choice.

The covector h_0 is precisely trace inner product with the positive rank-one matrix N having diagonal (|b|²,|m|²,1) and lower 21,31 and upper 23 entries (bar(m)b,−b,−bar(m)). Indeed adjoints give the three cross coefficients, and this matrix is the outer matrix of the octonion/other vector (−bar(b),−bar(m),1), using only two-factor products. It is rank one by the explicit chart equations after permutation of the scalar coordinate 1; this can also be checked by the adjoint polynomial (the needed identities involve only left/right inverse). Normalize N to trace one.

Thus at almost every pair of V, the annihilator of the two homogeneous cone tangents is exactly the line of a rank-one N, and its nonnegative choice is canonical. The exceptional set can be ignored for area-AC measures: the r=0 chart boundary is a sphere of dimension a (s+t=1, st=|z|² and x=y=0), and x_1=x_2 is a lower-dimensional diagonal condition in the 2a-dimensional chart products. This claim is proved here by actual tangent formulas and does not assume an abstract projective-line theorem.

## 2. Exact limiting density equals the pole sign
Let M_inf=F^{-1}(e_last), where e_last represents physical infinity, taken on the future Lorentz-null sheet. A physical homogeneous lift (1,p,||p||²) corresponds under F^{-1} to a positive scalar multiple of its rank-one matrix. Therefore the unique pair tangent covector with nonnegative sign has ordinary quadratic coefficient equal, up to positive scalar, to <N,M_inf>, using the trace pairing.

Use the weak-limit contact and density-point tangency theorem of the published T14320 packet. For arbitrary finite ambient stocks with area-AC weak limiting probability on the support, every limiting exact pair-trace measure is dominated by the product probability and is supported on common nonnegative generalized sphere/plane contacts tangent to S at density points. By §1, at almost every pair its only possible nonzero covector is scalar N, and the scalar is positive, not negative: the line-square is positive off its a-dimensional zero locus in the 2a-dimensional support, so a negative choice contradicts nonnegativity on the area-positive support K. Ordinary witnesses and their normalized limits have leading coefficient ≥0. This gives upper limiting pair density
    Pr(<N,M_inf>≥0).
The zero event is product-area null: in the x_1≠x_2 chart, m,b are rational functions with denominator |x_2−x_1|², and the sign is rational in them. Clearing denominators gives a polynomial not identically zero. As m,b vary, all rank-one normals in the chart with last diagonal nonzero arise (e.g. x_1=0,x_2=1 on the line). This chart spans J, so a nonzero M_inf cannot pair identically to zero. Hence its polynomial zero set is area-null. Thus the bound equals Pr(<N,M_inf>>0).

Conversely, for any generic finite chart stock (all labels in the r=1 parameter chart with distinct x and no third on a pair line), every positive-signed pair has a genuine ordinary sphere: the positive-leading homogeneous covector gives positive multiple of ordinary squared power, vanishes on the two distinct sites so the radius is positive, and is strictly positive at all other stock labels. Inflate radius squared by any small amount below the outsider margin to obtain a strict ball witness. Genericity is an open dense condition away from proper polynomial zero sets, so samples can be chosen rational in the original chart if desired. Continuity of the inverse physical chart to V and weak convergence of empirical product probabilities, together with the area-null exceptional and boundary sets, show the positive pair proportion converges to the sign probability. Hence this is the exact limiting density for generic chart sequences. A finite negative-sign pair is NOT claimed individually impossible; it cannot contribute positive extra density in the AC weak limit.

## 3. Invariant pair normal distribution
The standard compact primitive-idempotent manifold is homogeneous under the automorphism group K of J, which preserves the trace inner product. Indeed a primitive idempotent extends to a Jordan frame and K acts transitively on those frames. These are standard simple Euclidean Jordan facts from Faraut–Korányi, Analysis on Symmetric Cones (Oxford 1994), Theorem III.1.2, Corollary IV.2.7, Ch.V; https://doi.org/10.1093/oso/9780198534778.001.0001. The group is compact since it acts orthogonally.

Normalized trace-metric volume is the unique K-invariant probability on this compact transitive manifold (average any continuous function over Haar K). The pair-normal map of §1 is intrinsic to the cone tangent annihilator, so it is K-equivariant after normalization to trace one. Two independent uniform primitive idempotents therefore give a normal N with exactly the same invariant uniform distribution. This avoids needing a nonexistent higher octonionic Hopf sphere parameterization.

## 4. Direct trace-metric volume and diagonal Dirichlet law (including O)
We now compute that distribution's three diagonal entries, with no use of projective-space volume formulas. In the r=1 chart let D=1+|x|²+|y|² and P=M(x,y)/D, a trace-one primitive idempotent. Its ambient trace-metric squared norm is 1, and ||M||_F²=D² by norm composition. For a variation (ξ,η), differentiating P gives
  ||dP||² = (||dM||²−(dD)²)/D².
The numerator is
  2(1+|y|²)||ξ||²+2(1+|x|²)||η||²
  +4<ξ bar(y),x bar(η)>−8<x,ξ><y,η>.
Here all norms are standard real Euclidean for A; matrix off-diagonal components carry the factor two in the trace metric.

Let T=R_y L_x C (C denotes conjugation), so <ξ bar(y),x bar(η)>=<ξ,T η>. By the norm-composition adjoint identity, T^T T=|x|²|y|² I. Also T y=(x bar(y))y=|y|²x by right inverse. Thus if y≠0, the adjusted cross operator T'=T−2xy^T equals T times the orthogonal reflection I−2P_y; when y=0 the same singular-value identity trivially holds. In all cases (T')^T T'=|x|²|y|²I. The metric matrix in the real 2a chart coordinates is therefore 2/D² times the block matrix
  [[(1+|y|²)I, T'],[(T')^T,(1+|x|²)I]].
Its block determinant is D^a, from the Schur complement because (1+|x|²)(1+|y|²)−|x|²|y|²=D. Consequently
  det g=2^{2a} D^{-3a},
  volume density=2^a (1+|x|²+|y|²)^{-3a/2}.
These formulas apply directly to octonions; the key product (x bar(y))y is bracketed and justified by the inverse identity, not by reassociation.

Write p=a/2 and U=|x|²,V=|y|². Polar coordinates in the two independent real a-spaces give density proportional to U^{p−1} V^{p−1}(1+U+V)^{-3p}. The three diagonal coordinates of P are (R,S,T)=(1,U,V)/(1+U+V). Change of variables U=S/R,V=T/R on the simplex R+S+T=1 has Jacobian R^{-3}. Hence their density is exactly proportional to R^{p−1}S^{p−1}T^{p−1}, the Dirichlet(p,p,p) distribution. Chart boundary is measure zero by §1. This proves the diagonal law for the uniform pair normal N.

## 5. Pole eigenvalues and exact sign integral
By the Euclidean Jordan spectral theorem and frame transitivity, rotate M_inf to diagonal eigenvalues. The Lorentz-null equation is q=λ1λ2+λ1λ3+λ2λ3=0 and future sheet is positive trace. If one eigenvalue is zero, another is zero and the remaining one is positive: rank-one pole. Then the sign probability is 1 up to a null diagonal boundary. Otherwise, signs mixed with exactly one negative: two negative magnitudes A,B would force positive eigenvalue AB/(A+B)<A+B, giving negative trace. Thus eigenvalues are α,β,−γ with α,β>0, γ=αβ/(α+β).

The exact density is
  Pr_{(S,T,R)~Dir(p,p,p)}(α S+β T>γ R).           (1)
This is strictly less than one off the rank-one pole, because the Dirichlet density is positive in the simplex interior and the negative region has nonempty interior.

Write r=α/β≥1 by symmetry, q1=(α+γ)/γ=2+r, q2=(β+γ)/γ=2+1/r, Q=q1q2=5+2(r+r^{-1})≥9. Negative sign is q1 S+q2 T<1. Scale U=q1 S, V=q2 T. With (U,V,W)~Dir(p,p,1) (that is, density proportional to U^{p−1}V^{p−1} on U,V≥0,U+V≤1), the negative probability equals
  C_p Q^{-p} E[(1−U/q1−V/q2)^{p−1}],              (2)
where C_p>0 is a fixed normalizing constant independent of r. This follows directly from the Jacobian 1/Q and the two powers S^{p−1},T^{p−1}. It is valid also p=1/2 because the residual is ≥1/2 on the scaled triangle, so there is no singularity there. Formula (1) or (2) is the exact full uniform density law.

## 6. Sharp minimization of positive density for these four p
The case p=1/2 was proved independently in the published T14390 packet: pair azimuths and concavity show negative probability is maximized precisely at r=1, giving sqrt(2/3) positive probability. That proof is an elementary spherical integration and applies verbatim here.

For p=1, equation (2) is proportional to 1/Q, immediately maximized precisely at Q=9 or r=1.

For p=2, let h=1/Q∈(0,1/9]. Since in Dir(p,p,1), E U=E V=p/(2p+1), and 1/q1+1/q2=(1+3h)/2, the expectation in (2) becomes 4/5−3h/5. Thus the negative probability is proportional to h²(4/5−3h/5), strictly increasing in h over this interval.

For p=4, set A=1/q1,B=1/q2; S=A+B=(1+3h)/2, P=AB=h. For W=A U+B V with (U,V,1−U−V)~Dir(4,4,1), elementary beta moments give
  E W=4S/9,
  E W²=(20S²−8P)/90,
  E W³=(120S³−120PS)/990.
For clarity these follow from the standard simplex monomial integral E U^i V^j=(4)_i(4)_j/(9)_{i+j} (or repeated one-variable beta integration), using the binomial expansion of W^k. The expectation I=E(1−W)^3 therefore simplifies to
  I(h)=16/33−443h/330+14h²/11−9h³/22,
  d[h^4 I(h)]/dh = −h³(h−1)(189h²−315h+128)/66.
This derivative is strictly positive for 0<h≤1/9: the first sign factor is positive, and the last quadratic is ≥128−315/9>0. Thus the negative probability in (2) is again maximized uniquely at h=1/9.

At the balanced pole r=1, γ=α/2, the positive sign becomes R<2/3. Since R~Beta(p,2p), its probability is the beta integral up to 2/3. The four exact values are
  p=1/2: sqrt(2/3)
  p=1:   8/9
  p=2:   232/243
  p=4:   58528/59049.
For the integer p these values follow by expanding (1−R)^{2p−1} and integrating powers exactly. This computes the sharp minima, not an estimate.

Every pole ratio is physically realizable: F_0 sends diagonal diag(α,β,−αβ/(α+β)) to finite point ((α−β)/(2(α+β)),0,...,0), so ordinary Euclidean inversion about that point sends it to infinity in a genuine Möbius chart of the same compact surface. Balanced ratio is inversion about the origin; the rank-one case is a pole at an actual point of V. Formula (2) is continuous in r and tends to zero negative probability as Q→∞ (residual bounded between 1/2 and1), so all values in the stated sharp intervals occur. No assumption on arbitrary nonuniform AC probabilities is needed for the upper/lower sign formula; only the uniform sharp minima rely on the invariant measure.

## 7. Native exact mathematical controls
The companion control.py from the published T14415 packet is included by reference. It recomputes the direct derivative Gram of M/D, independent block form and integer Bareiss determinant for 54 exact cases per algebra (216 total), including zero components and general octonionic values: 23166 exact metric checks. It independently verifies the p=4 moment polynomial and derivative coefficients and the exact beta integrals 8/9,232/243,58528/59049. The earlier four-algebra physical sphere packet covers literal rational ordinary distances for all division algebras; the earlier R4 pole packet covers actual finite positive and negative coefficient sign controls under conformal inversions. Neither the asymptotic sign formula nor the minima are inferred from numerical sampling.