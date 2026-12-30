# Higher-dimensional boundaries of natural finite-field three-block AMO ansätze

Pure finite-field and Boolean polynomial algebra. Complement to B4's sharp GF(8) rank-four construction and prior GF(4) rank-two trace gate. B4 confirms the below specific ansatz limitations are distinct from the earlier standard product-only compression and general Gauss count lower. No new finite search or arbitrary higher-dimensional optimum claim.

Let K=GF(2^d), d>=2, and S={ (A,B,C)∈K³ : at most one block is nonzero }. It affine-spans the entire 3d-dimensional binary domain. Its exact size is 3·2^d−2 with 2-adic valuation one. Recall the earlier general quadratic Gauss divisibility bound gives minimum nonlinear rank at least ceil(3d/2)−1: with r quadratic equations, the solution count equals 2^(−r) times a sum of scalar quadratic Gauss sums, each divisible by 2^ceil(3d/2). As no nonzero affine-linear equation vanishes on the full affine hull, independent equation count equals nonlinear coefficient rank. The following limitations concern particular ways of trying to meet that lower bound; they do not prove the general minimum for higher d.

## 1. Symmetric initial field-product sum forces extra equations

Suppose a valid exact quadratic defining bank contains the d coordinate equations of

F(A,B,C)=AB+AC+BC=0

as part of its linear equation span (not merely a related expression). These d coordinate polynomials are independent, since setting C=0 and one of A,B=1 makes the field output range over K. Extend them to a basis of the bank with r' extra scalar quadratic equations; the total rank is d+r'. The base field equation rejects configurations with exactly two active blocks, but has many unsafe allnonzero solutions.

Fix any t∈K minus {0,1}, available since d>=2. For arbitrary A∈K take

(A,B,C)=(A,tA,(t/(1+t))A).

This is a d-dimensional binary LINEAR subspace of the input domain. Direct multiplication shows AB+AC+BC=0 throughout, because t+t/(1+t)+t²/(1+t)=t+t=0 in characteristic two. At every A≠0 all three blocks are nonzero, hence unsafe; A=0 is safe. The extra r' quadratic equations restricted to this linear subspace are degree<=2 and must have unique common zero A=0. The Boolean indicator of their common zero set is the product of their zero-indicators, of degree at most 2r' after squarefree reduction. But the unique-zero indicator on d independent bits has exact degree d, being the product of d complementary coordinate literals. Consequently 2r'>=d and

total rank >= d+ceil(d/2).

This is one greater than the general Gauss lower ceil(3d/2)−1 for this three-block set. It rules out attaining that lower bound by insisting on this particular symmetric d-output base followed by ANY quadratic corrections, not merely field-product corrections. It does not exclude changing the base Frobenius exponents, as B4's GF8 rank-four construction does, nor prove a complete minimum rank for this symmetric-base class.

## 2. Fixed earlier GF4 trace-gate formula cannot extend unchanged

The earlier exact d=2 trace gate uses a trace-one constant γ and the K-valued quadratic

Q=γ A² B²+AC+BC².

For any d>2, no choice γ∈K* makes this equation alone enforce AMO. For A,B nonzero put t=BC/A. Then

Q=(A²/B)(γ B³+t+t²).

The characteristic-two linear map t→t+t² has image equal to the absolute-trace-zero subspace: its kernel has size two, its image has codimension one, and trace of t+t² is zero. Thus if Tr(γ B³)=0 for some B≠0, take any nonzero A and a solution t. Its right side γ B³ is nonzero, so t cannot be zero and the resulting C is nonzero. This gives a false allnonzero zero of Q.

Such a B exists for every γ≠0 when d>2. The multiplicative cube subgroup H={B³:B∈K*} has odd order (2^d−1)/gcd(3,2^d−1)>1. Sum of elements of H is zero: multiply the sum by any h∈H different from one, permuting all terms. Hence the sum of elements of its scaled coset γH is also zero. If every γ B³ had trace one, their traces summed once per distinct coset element would equal one (odd size), contradicting the trace of zero. Thus the unchanged GF4 gate fails. For d=2 the cube subgroup is {1}, so choosing Tr(γ)=1 is exactly why the earlier gate works. This is a limitation of the actual fixed-exponent formula only.

## 3. Exact failure of compressing the fixed GF8 twist via a linear BC² phase in higher d

B4's sharp GF8 construction uses the base K-valued quadratic

Q=(AB)²+(A+B)C

and one extra linear functional of the quadratic field value BC², namely its absolute trace. Keep precisely these exponents while varying field degree d. The base equation rejects exactly-two active blocks, and for A=B≠0 gives Q=A⁴≠0. Its unsafe zeros thus correspond to A,B nonzero with t=A/B≠1, and

C=t² B³/(t+1),
BC² = t⁴ B⁷/(t+1)².

Write x=t+1, so x∈K minus {0,1}. Then

BC²=(x+x^(−1))² B⁷.                                  (1)

Indeed t²/(t+1)=x+x^(−1). We compute the full image of (1) over the unsafe zeros for d>=2, d≠3.

First, the set of attainably nonzero y=x+x^(−1), x not 0 or 1, is exactly

Y={y∈K* : Tr(1/y)=0}.

For given nonzero y, multiply the defining relation by x to obtain x²+yx+1=0. Substitution x=y s gives s²+s=1/y². By the trace-zero criterion of §2 and trace invariance under squaring, this has a solution iff Tr(1/y)=0. A solution x cannot be zero (constant term one) or one (then y would be zero). Conversely every x not 0,1 gives y nonzero and this condition. This proves necessity and sufficiency, not only one implication.

Let H=(K*)^7, the subgroup of seventh powers. Its cardinality is odd and greater than one for every d>=2 except d=3 (for d=3, K* has order seven and H={1}). Every coset of a nontrivial odd subgroup H sums to zero by the argument above. Every such coset must therefore contain a nonzero trace-zero element: if every element had trace one, odd cardinality would contradict trace of its zero sum. Inversion and squaring permute the multiplicative cosets of H (the group has odd order). Since inverses of all nonzero trace-zero elements give Y, and squares of Y therefore meet every H-coset, multiplying Y² by all of H gives the entire K*. By (1), every nonzero field value actually occurs as BC² on some unsafe triple satisfying Q.

Thus if the extra correction equations are precisely L(BC²)=0 for some binary linear map L, exact AMO requires ker L={0}; any nonzero kernel element is realized by an unsafe Q-zero triple and passes all corrections. The necessary extra rank is d, attained by imposing the full field value BC²=0. This is an exact sharp boundary for compressing the FIXED GF8 twist using this particular linear correction argument. The d=3 exception is real: H trivial, the inverse trace pairing of B4 proves a single trace bit sufficient and Q has unsafe zeros so at least one bit needed. The d=2 fixed twist also requires d extra bits in this correction class, even though the different GF4 gate in §2 achieves rank two overall.

Nothing here excludes other arbitrary cross-bilinear corrections to Q, changing the base twist in a degree-dependent way, or other field representations. B4's ongoing degree-dependent Frobenius exponent approach is separate; the proof above only rules out copying the exact GF8 exponents and BC² linear correction unchanged as a successful small correction rule in all higher degrees.

## 4. Scope

The general minimum nonlinear rank for arbitrary three independent d-dimensional blocks remains unknown here beyond the previously closed small degrees/other specifically verified cases. These are precise bounds against natural algebraic construction families, not a finite-stock search or any solver/runtime lower bound. The general safe-set Gauss lower is credited to prior B4 work; the unsafe linear-subspace argument, fixed GF4 gate extension obstruction, and full BC² coset-image obstruction are the distinct additions.
