# Möbius rigidity of the critical real two-dimensional R4 ball-trace support

## Theorem
Let S⊂R⁴ be a connected embedded real-analytic two-manifold. Assume its homogeneous norm-lift complex projective Zariski closure is smooth, irreducible, nondegenerate and has complex dimension two. If some sequence of distinct ambient stocks has positive limiting normalized exact ordinary-ball pair-trace density with an area-absolutely-continuous weak limit on S, then the embedded image of S in the conformal compactification is a relatively open subset of a Möbius image of the standard real Veronese surface in the conformal four-sphere. In particular the earlier projective Severi classification strengthens, under THESE hypotheses, to real metric-conformal rigidity.

Here "standard" means the full real projective rank-one locus [u u^T], u∈R³\{0}, mapped by the linear coordinate map F_0 in §3. Its ordinary chart u_1=1 gives the explicit physical R4 support in the published T14345 packet. The full real locus includes additional chart boundary points in the conformal compactification. There is no claim all real-analytic transcendental or singular-lift supports satisfy this theorem.

## 1. A real projective Veronese, not just a complex one
By the conditional density–secant bridge the published T14320 packet, the smooth complex closure has proper secant variety. Since (k,d)=(2,4), equality holds in the Hartshorne–Zak inequality; Zak's classification makes this complex surface projectively equivalent to the quadratic Veronese P²_C (the other Severi cases have different dimensions).

Let F be a complex projective linear equivalence from that Veronese to the closure X. Complex conjugation of the ambient real structure preserves X, since it is the complex Zariski closure of a real locus. By pulling back to the parameter P² it gives an algebraic antiholomorphic involution σ. Any algebraic automorphism of complex P² is linear projective: its action on Pic(P²)=Z preserves the positive generator O(1), and hence comes from its action on the three-dimensional space of global sections. Composing σ with ordinary conjugation, there is consequently an invertible A∈GL(3,C) with σ([u])=[A bar(u)]. Involution gives A bar(A)=λ I. Multiplying by A^{-1},A and alternatively conjugating shows λ is real. Determinants give λ³=|det A|²>0, so λ>0; rescale A to λ=1. The antilinear involution u↦A bar(u) has a real fixed-space basis: every complex vector decomposes as (u+σ_lin u)/2 plus i(u−σ_lin u)/(2i), both real-fixed terms. In that basis σ is exactly usual conjugation.

Precompose F by the induced symmetric-square basis change. It now intertwines conjugation on the Veronese set. Thus the complex projective operator F^{-1}bar(F) fixes every Veronese point. A projective linear transformation fixing every point of an irreducible nondegenerate variety is scalar: its fixed points are the union of finitely many projective eigenspaces; irreducibility forces the entire variety into one eigenspace, and nondegeneracy makes it the full space. Hence bar(F)=μF with |μ|=1, so F can be scaled to a real invertible matrix. The real closure is therefore exactly a real projective linear image of the real rank-one symmetric locus; no indefinite real form of P² has been silently assumed away.

## 2. Lorentz quadrics in the Veronese ideal have one definite orbit
Use Sym_3(R) with its six usual coordinates M_{ii},M_{ij}. The vector space of homogeneous quadrics vanishing on every rank-one uu^T has dimension 21−15=6, because restriction to uu^T maps all quadrics onto all homogeneous degree-four polynomials in three variables (every degree-four monomial is a product of two degree-two monomials). The six entries of adj(M) vanish there and are linearly independent: diagonal matrices isolate the three diagonal cofactor coefficients, then matrices with just one off-diagonal entry and the opposite diagonal isolate each off-diagonal coefficient. Therefore every such quadric has unique expression
  Q_L(M)=Tr(L adj(M)), L real symmetric.

The physical homogeneous norm-lift coordinates w=(w_0,w_1,...,w_4,w_5) lie on the Lorentz quadric
  Q(w)=w_0 w_5−sum_{i=1}^4 w_i².
Its signature is (1 positive,5 negative). Pulling back by the real F from §1 gives some Q_L with the same signature.

Orthogonally diagonalize L, changing M by an orthogonal congruence, so L=diag(λ1,λ2,λ3). The form is
  λ1(M22 M33−M23²)+λ2(M11 M33−M13²)+λ3(M11 M22−M12²).
Zero λ_i makes the corresponding off-diagonal variable a kernel direction, so all λ_i are nonzero. On the three off-diagonal coordinates its signs are the negatives of λ_i. The diagonal block has trace zero and determinant λ1 λ2 λ3/4, so its signs, using nondegeneracy, are (1 positive,2 negative) if the product is positive, otherwise (2 positive,1 negative). If signs of λ_i are mixed, the total signature is (3,3); all negative gives (5,1); exactly all positive gives (1,5). Thus L must be positive definite.

Let B=L^{1/2}, real invertible. The congruence M↦B M B^T preserves the real Veronese locus; its adjugate satisfies
  adj(B M B^T)=det(B)² B^{-T} adj(M) B^{-1}
(first for invertible M by inverse formula, then for all M polynomially). Consequently
  Q_L(B M B^T)=det(L) Tr(adj(M)).
All Lorentz quadrics of the required orientation in this ideal are therefore equivalent through automorphisms of the real Veronese.

## 3. From projective to Möbius equivalence
Define explicitly the fixed real linear isomorphism F_0:Sym_3(R)→R^6 by
  F_0(M)=(M11+M22, (M11−M22)/2, M12, M13, M23,
                        (M11+M22)/4+M33).
By expansion,
  Q(F_0(M))=M11 M22+M11 M33+M22 M33−M12²−M13²−M23²
            =Tr(adj(M)).
For M=uu^T with u=(1,x,y), normalizing the first coordinate gives the earlier physical chart of §2 of the four-algebra sphere theorem.

The real linear map G=F∘(M↦BMB^T)∘F_0^{-1} therefore preserves Q up to the positive scalar det(L), and maps the standard projective real Veronese to the real closure of S. The projective null quadric Q=0 is exactly the conformal compactification of R⁴: finite p↦[1,p,||p||²], and the sole point with w_0=0 is infinity [0,0,0,0,0,1]. Projective transformations preserving Q up to positive scale act as Möbius transformations. This last statement can be seen directly: if such a map fixes infinity, preservation of its polar hyperplane w_0=0 and of its direction makes the finite-coordinate map affine (first output coordinate a constant multiple of w_0, and middle coordinates independent of input w_5). Preservation of Q then forces the affine map to be a Euclidean similarity. Otherwise compose with a translation and inversion of the image of infinity so it returns to infinity; both translation and inversion have explicit linear homogeneous representatives preserving Q (inversion swaps w_0 and w_5). The original map is a composition of these with a similarity.

Hence G transforms the entire real Veronese in the conformal sphere to the real locus of X. Since the lift of S is a two-dimensional analytic embedded manifold lying in this smooth real two-manifold, it is relatively open there (locally inverse function theorem, or invariance of domain). This proves the claimed Möbius rigidity.

## Scope
This is a classification up to a conformal change of the physical chart, not an assertion that every such Möbius image preserves each ordinary ball rather than turning some into complementary balls. A separate theorem addresses the actual pair-density effect of the location of infinity. No conclusion for unrestricted H(16,3) follows.