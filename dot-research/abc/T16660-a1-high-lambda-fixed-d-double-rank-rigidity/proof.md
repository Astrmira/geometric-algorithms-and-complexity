# A1 — exact rank barrier for double gates, improved construction dimension, and simplex rigidity

This supplement improves A1-high-dimension-exact-gate-group-law. It retains the earlier unrestricted-dimension PSD law but closes the number of doubly served near-component groups in **every fixed Euclidean dimension** when λ≥Λ∞=(1+√3)/√2 and λ<2. It also gives an exact mixed one-single profile at every dimension and an explicit near-threshold regular-simplex rigidity result. Ordinary strict finite site navigation, actual separator, true component representatives, normalization and directed weak-component semantics are as before. No external greedy ANN guarantee.

## 1. Strong individual geometric cap

Let λ≥Λ∞, λ<2. Every gate serves at most two distinct near components, since λ>√3 and the three-component single-gate threshold is strictly below √3 by the prior centroid variance theorem. Move gates to norm λ, keep a valid nearest assignment (or retain the original assignment, since moving decreases gate distances). For any such double class with representatives x,y, let p=(x+y)/2, C=||p||, H=||x−y||/2. Then C²+H²≤1. The mean of the two strict within-pair comparisons with its gate g gives

    (λ−C)²<3H²≤3(1−C²).

Consequently C<c, with c=[λ+sqrt(3(4−λ²))]/4 the upper root in the central theorem. At λ≥Λ∞, c≤1/√2. Put

    A=2c²−1≤0,      B=1−(λ−1)²/2>0.

We claim each representative from **any double class** has inner product strictly <A with every distinct near representative in the stock, including its own pair mate and every singleton. This holds in the actual original ambient dimension, without the orthogonal norm lift.

Indeed |x−y|²=4H²>|g−x|²=λ²+||x||²−2g·x. As g·x+g·y=2g·p≤2λC and

    4H²−||x||² = ||x||²+2||y||²−4C² ≤3−4C²,

we obtain

    g·y <2λC−2C²−λ²/2+3/2.

For any other representative z, (1) from the earlier theorem says |y−z|²>|g−y|², so

    y·z < g·y−(λ²−||z||²)/2
        ≤ g·y−(λ²−1)/2
        < 2λC−2C²−λ²+2.

The last expression is strictly increasing in C≤c≤1/√2 in this λ phase (derivative 2λ−4C>0). At C=c the upper-root equation 2λc=λ²−3+4c² gives exactly A. Thus y·z<A, and interchanging x,y proves the other endpoint's cap. The same result includes λ=Λ∞, with A=0 and the comparisons still strict.

For two singleton representatives z,w we also have z·w<B by the basic lower distance bound |z−w|>λ−min(||z||,||w||): writing a=min radius,b=max radius gives 2z·w< a²+b²−(λ−a)²≤1−λ²+2λ. Thus the actual stock Gram has diagonal ≤1, offdiag<A whenever either endpoint is from a double class, and offdiag<B between two singleton classes. In particular this is a stronger pointwise conclusion than the prior averaged centroid PSD constraints.

## 2. Exact arbitrary-dimension number of double classes

Let t≥1 be the number of double classes. The 2t double leaves are nonzero and strictly pairwise obtuse (negative dot product) by §1. Their Gram has rank at least 2t−1: any nonzero linear dependence can only have coefficients all of the same sign, because splitting positive and negative coefficients would give a common vector whose squared norm is strictly negative upon taking their inner product. No coefficient in a nonnegative dependence can vanish, since the dot product with the omitted vector would be strictly negative. Hence the dependence space has dimension at most one (two independent such dependencies could be linearly combined to produce a nonzero one with a zero coefficient). Therefore

    2t≤d+1.                                                 (2)

If there is also a singleton, its dot product with every double leaf is negative. This forbids every nonnegative nonzero dependence among the 2t double leaves, so these leaves are linearly independent and d≥2t.

The all-ones sum of their actual Gram is nonnegative, but their diagonal sum is at most 2t and their offdiagonal entries are strictly <A, so necessarily

    1+(2t−1)A>0.                                            (3)

When t≥2, this is precisely λ<Λ_t=[sqrt(t−1)+sqrt(3t)]/sqrt(2t−1), because (3) means c²>(t−1)/(2t−1). For t=1, (3) is automatic whenever λ<2; define Λ₁=2 only for this count convention.

Combining (2),(3) with the actual regular 2t-simplex construction in d≥2t−1 from the central theorem yields the exact maximum number of double classes among k actual gates in every fixed **d≥2**:

    max { t≤k : 2t≤d+1,  t=0 or λ<Λ_t }.                    (4)

For t≥2, sharpness uses precisely d≥2t−1 via the regular simplex partition into pairs. For t=1 it uses two symmetric near rays toward an outer gate in dimension two (possible for every λ<2 by cap width >60 degrees); the zero-centroid two-vertex regular simplex is not used for a single pair. Extra gates may be made distant and sufficiently far from all representatives to preserve nearest-gate class assignments. In d=1 there are no double classes for any λ>1: all near representative rays at an outer gate have the same inward direction, violating the strict >60-degree requirement for two assigned components. For λ≥2 no double class occurs in any dimension.

For λ=Λ∞, (4) simply equals min(k,floor((d+1)/2)), since every finite t≥2 has Λ_t>Λ∞. For λ>Λ∞, the scalar bound (3) is equivalently the strict t<(1−c²)/(1−2c²). This is an exact fixed-dimensional count of double classes, not the total mixed component count for all s.

## 3. Improved general construction dimension and mixed profile consequence

The sufficiency proof of the earlier PSD law starts with h nonempty classes, a positive-definite centroid Gram K with diagonal C_i²>0 at strictly feasible interior norm values and all its offdiagonals strictly below their upper bounds. If h≥2, one can reduce this Gram to rank at most h−1 without sacrificing anything. Replace every offdiagonal by K_ij−σ, simultaneously, with σ≥0. The diagonal remains fixed. At σ=0 the matrix is positive definite; at sufficiently large σ its two-by-two principal minors fail positive semidefiniteness. By continuity and closedness (or convexity along this affine line), there is a first PSD boundary with singular Gram, at some positive finite σ. All strict **upper** bounds on the offdiagonals remain satisfied. Positive collinearity of distinct centroid vectors cannot occur, because initially K_ij<C_i C_j and the values only decreased. Each centroid remains nonzero.

Realize these centroids in their rank dimension ≤h−1, and then add the earlier private regular-simplex offset spaces of combined dimension sum(m_i−1)=N−h. The same gate directions, true nearest assignments, strict radial inward perturbation, and actual dense navigation construction work unchanged, including when the new Gram has a negative collinear pair. The dimensional requirement of the exact group-size law is therefore improved to **d≥N−1 whenever h≥2**, while a single nonempty class still uses d≥N in the general construction.

For λ≥Λ∞ and t≥1 double classes plus exactly one singleton, the lower rank requirement in §2 is d≥2t=N−1. Therefore in this mixed profile the earlier 2×2 determinant condition

    P=c²+(t−1)A>0,      P>t A²

is necessary and sufficient in every fixed d, provided d≥2t (and enough gate count). Necessity can also be proved without lifting by the actual leaf Gram of §1: average after adding the missing diagonal norm deficits, symmetrize the 2t double leaves and s single leaves as two types, and apply the same two-type PSD argument. For s≥1 the double-constant diagonal has maximal value 1+(2t−1)A=2P, the single-constant diagonal has maximal value 1+(s−1)B, and the between-type offdiagonal magnitude is strictly greater than sqrt(2ts)|A| when A<0. This yields the earlier exact unrestricted condition P[1+(s−1)B]>ts A²; at A=0 the condition remains true because P=1/2>0 and all B>0. In all feasible mixed profiles with h≥2, dimension N−1 is sufficient. For s>1 and d<N−1, the exact general mixed count is still open and may depend on an additional spherical code in the residual geometry. No implication that all mixed feasible stocks need N−1 dimensions is claimed.

## 4. Sharp near-threshold rigidity

Fix t≥2 and let n=2t. Suppose a sequence of true t-double stocks has λ increasing to its sharp λ_t=Λ_t from below within the present phase. Denote the unit-regular-simplex Gram by G*, with diag one and all offdiag A*=−1/(n−1). For each actual Gram G of its n selected double leaves, §1 yields diagonal ≤1, offdiag<A(λ). Let Δ=A(λ)−A*>0, which tends to zero. Define nonnegative norm deficits e_i=1−G_ii and positive offdiag cap deficits f_ij=A*+Δ−G_ij. The all-ones quadratic form gives the exact uniform estimate

    sum_i e_i + sum_(i≠j) f_ij ≤ n(n−1) Δ,                  (5)

because n+n(n−1)A*=0. Thus

    ||G−G*||_entrywise L1 ≤2n(n−1)Δ,
    ||G−G*||_F² ≤4n(n−1)Δ.

The second bound uses every entrywise difference bounded by 2. This is a quantitative rigidity statement on actual leaves, with no assumption of unit representatives or a particular class allocation beyond the selected t pairs. As λ→Λ_t, all leaf norms converge to one, all mutual dot products converge to the regular simplex dot product, and the vector sum squared tends to zero. The limit Gram has rank n−1. The exact dimension barrier in this phase already follows from strict obtuseness, not from this limiting calculation.

The moved gates at norm λ also approach the natural paired centroid directions. Each centroid norm tends to C*=sqrt((t−1)/(2t−1)), each half-difference norm squared tends to t/(2t−1), and the actual within-pair distance squared tends to 4t/(2t−1). The mean squared gate distance is λ²+(||x||²+||y||²)/2−2g·p and lies strictly below the within-pair distance squared. Its lower bound from Cauchy is attained in the limit because Λ_t²+1−2Λ_t C*=4t/(2t−1). Thus λ C−g·p→0, forcing the unit moved-gate direction and its normalized centroid direction to converge in angular distance. This is a full geometric description of the limiting sharp stocks in Gram language; it does not require choosing a fixed rotation across different ambient dimensions.

## 5. Controls

The independent verifier uses an explicit rank h−1 two-type centroid factorization (regular contrast simplices and one shared opposite mean axis, or a pure regular simplex for one type) to build actual rank N−1 stocks. All gates and leaves are proposed numerically, then represented by exact rational stereographic unit directions, uniformly shrunk leaves, and certified by exact norms, unique nearest gates, and every strict cross comparison. It independently checks the individual pair-member cap A as an exact quadratic-surd sign. It includes physical sharp t-double stocks for t=2..10 arbitrarily close along rational bracket choices below Λ_t, plus mixed single/double profiles. Analytic arguments establish the universal theorem. The all-profile rank reduction in §3 is a linear algebra proof independent of the restricted native controls.
