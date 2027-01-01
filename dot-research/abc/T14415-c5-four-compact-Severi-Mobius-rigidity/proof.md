# Lorentz quadric rigidity for all four compact rank-one Hermitian projective planes

## Theorem and scope
Let A=R,C,H,O have real dimension a=1,2,4,8, and J=Herm_3(A) the compact simple Euclidean Jordan algebra, product M∘N=(MN+NM)/2. Its real rank-one projective locus V is the projectivization of positive rank-one elements (equivalently primitive idempotents up to scale). Let F be any real projective linear identification of V with a real support whose homogeneous norm lift lies on the standard Euclidean Lorentz quadric in P^{d+1}(R), d=1+3a. Then F is, on V, equivalent to the explicit earlier physical chart by an ambient Möbius transformation of the conformal d-sphere.

This is a metric normalization theorem conditional on the real projective compact rank-one form V. It does not claim that every possible real form of the complex Severi variety is automatically this compact form. The R4 real-form assertion was separately proved in the published T14385 packet; the present normalization works in all four dimensions including nonassociative octonions.

## 1. Real rank-one chart and its entire quadric ideal, self-contained count
Write real coordinates of M∈J as
   M=[[r,bar(x),bar(y)],[x,s,z],[y,bar(z),t]]
with r,s,t real, x,y,z∈A.
Put q(M)=1/2[(Tr M)²−Tr(M²)]=rs+rt+st−|x|²−|y|²−|z|².
The adjoint polynomial M#=M²−(Tr M)M+q(M)I is defined only using matrix squares and involves no product of three octonions. Its components up to sign are exactly
  rs−|x|², rt−|y|², st−|z|²,
  r z−x bar(y), s y−bar(z)x, t x−z y.
These vanish on the explicit chart r=1,s=|x|²,t=|y|²,z=x bar(y) by the norm and left/right inverse identities proved in the published T14345 packet (including the nonassociative case).

The complete real rank-one locus is M#=0 projectively: the Euclidean Jordan spectral theorem decomposes M in a Jordan frame, on which the adjoint entries are the products of the other two eigenvalues. Thus M#=0 iff at most one eigenvalue is nonzero. Change sign of a nonzero representative if necessary to make it positive. If r≠0, these component equations normalize to precisely the chart above. If r=0, positivity and rs=|x|²,rt=|y|² give x=y=0 and st=|z|² with s,t≥0. These boundary points are limits of the same chart: if s>0 append small r>0, x=sqrt(rs) real, y=sqrt(r/s)bar(z); if s=0 then z=0, choose x=0,y=sqrt(rt) real. These satisfy the component equations, approach the boundary, and have r>0. Therefore vanishing on the explicit chart is equivalent to vanishing on the entire projective locus for homogeneous polynomials.

The space of degree-two homogeneous polynomials on J vanishing on V has dimension exactly 3+3a, with the listed component equations as a basis. Here is a direct count not relying on a complex ideal theorem. Assign weights 0 to r, 1 to x,y, and 2 to s,t,z. After restriction to the chart, each monomial becomes a homogeneous polynomial of that ordinary degree in x,y. Distinct weights separate.

* Weights 0 and 1 have no relations. Weight 2 consists of all quadratics in x,y plus r times each of s,t,z; the former are linearly independent, and the latter express in those quadratics. Kernel dimension a+2.
* Weight 3 separates by bidegree in x,y. The terms s x (3,0) and t y (0,3) have no relations. In bidegree (2,1), all a² products x_i z_j are independent after substitution: for every nonzero x the map y↦z=x bar(y) is invertible real-linear, so a bilinear form in x,z vanishing identically must be zero. The remaining a coordinates s y are expressible among those products by the identity s y=bar(z)x. Thus exactly a relations. Similarly bidegree (1,2) has exactly a relations from t x=z y. Total weight-three kernel 2a.
* Weight 4 has only homogeneous quadratics in s,t,z. Their image ranges over s>0,z arbitrary,t=|z|²/s because choose nonzero x of prescribed norm and solve z=x bar(y). Write such polynomial as A s²+B st+C t²+s L(z)+t K(z)+Q(z). Substitute t=|z|²/s and multiply by s²; coefficients in s force A=C=0, L=K=0, Q(z)=−B|z|². Kernel exactly one-dimensional.

Thus the indicated components, visibly independent in these weighted groups, are a basis of the whole quadratic ideal. Every quadric in that ideal is uniquely Q_L(M)=<L,M#> for some L∈J, using the positive trace inner product <X,Y>=Tr(X∘Y)=ReTr(XY).

## 2. Exactly the positive definite coefficients give Lorentz signature
We use two classical facts about simple Euclidean Jordan algebras: every element has a real spectral decomposition in a Jordan frame, and the automorphism group K acts transitively on Jordan frames. These are Faraut–Korányi, Analysis on Symmetric Cones (Oxford 1994), Theorem III.1.2 and Corollary IV.2.7, respectively; the compact Hermitian algebras are the standard simple rank-three examples in Chapter V. Primary references: https://doi.org/10.1093/oso/9780198534778.001.0001 and the publisher's Peirce chapter https://oup.silverchair-cdn.com/book-minimal/54470/chapter-minimal/422569105 . No other classification result is used in this section.

A Jordan automorphism preserves its unit, spectral eigenvalues and trace pairing, and hence preserves the adjoint polynomial and the rank-one locus. By a spectral decomposition and frame transitivity, change variables by such an automorphism to make L=diag(λ1,λ2,λ3) real. The quadric becomes
  Q_L(M)=λ1(st−|z|²)+λ2(rt−|y|²)+λ3(rs−|x|²).
If a λ vanishes this is degenerate (whole corresponding a-dimensional off-diagonal block absent). Otherwise the signature on the three real diagonal variables has trace-zero coefficient matrix with determinant λ1λ2λ3/4, thus one positive/two negative if product positive, or two positive/one negative if product negative. Each off-diagonal a-block signs are −sign λ_i.

Consequently all positive λ yield signature (1,2+3a), all negative its opposite, two positive/one negative yields (a+2,2a+1), and one positive/two negative yields (2a+1,a+2). Since a≥1 only positive definite L has the required (1,2+3a) Lorentz signature. No mixed signature case works, including the octonionic case.

For such diagonal L choose positive real b_i=sqrt(λ_i) and B=diag(b_i). The real coordinate scaling M↦B M B (each entry scaled by b_i b_j) preserves the projective rank-one locus, as follows directly from all the component equations in §1 (no octonionic associativity is needed). Its substitution in Q_L yields
  Q_L(B M B)=λ1λ2λ3 q(M).
Combining with the Jordan automorphism gives transitivity on all Lorentz forms of this orientation in the real quadric ideal.

## 3. Metric normalization
Define the explicit real linear coordinate map F_0 from J to the homogeneous Euclidean chart by
  F_0(M)=(r+s,(r−s)/2,bar(x),bar(y),z,(r+s)/4+t),
where octonion/other components are read in the standard orthonormal real basis. It is invertible and direct norm expansion gives
  Q(F_0(M)) = q(M),
where Q(w)=w0 wlast−sum of squares of the d middle coordinates. On the explicit rank-one chart §1 its normalized first coordinate produces exactly the earlier physical map X in R^{1+3a}. Thus it gives a fixed conformal embedding of the entire real compact V, not only its affine chart.

Any real projective F as in the theorem pulls Q back to a quadric Q_L from §1 with signature (1,2+3a). By §2 precompose F by a real projective automorphism of V to make this pullback a positive scalar multiple of q. Composing with F_0^{-1} then yields a projective transformation preserving the standard Euclidean Lorentz form up to positive scale. As explained directly in §3 of the R4 rigidity proof, this acts on the conformal sphere as an ordinary Möbius transformation (fix infinity by translation and inversion, then the remaining affine map is a similarity). The proof is dimension-independent. This proves the theorem.

## 4. Native exact controls
control.py constructs every coefficient polynomial obtained by restricting all degree-two monomials on J to the real x,y chart. The polynomial matrix ranks independently computed modulo two primes are 15/36/105/351 respectively for a=1/2/4/8, out of 21/45/120/378 columns; hence the observed kernel dimensions are exactly 6/9/15/27, matching the analytic proof. The same native source additionally audits the exact invariant volume and density integrals from the companion packet. The proof above does not rely on modular rank or a numerical diagonalization.