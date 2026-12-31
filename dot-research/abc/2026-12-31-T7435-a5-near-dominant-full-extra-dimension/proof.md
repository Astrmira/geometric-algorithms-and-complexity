# A5: a near-dominant part forces all its K−1 additional dimensions over a wide regime

## Statement

Consider c ≥ 2 dominant parts of size M and one smaller part of size 2 ≤ K < M in the equal-radius, full multipartite, all-true-unit-vector model. At the known maximum angular margin set

    L=2M−1,   a=(M−1)/L,   b=M/L,   d₀=1+c(M−1).

Comparisons within each part require dot product ≤ a; across any two parts they require dot product ≥ b. The dominant span has the rigid dimension d₀ described in the preceding A5 packet. Put h=M−K and

    X = h(√((c+1)M−1)−√M)/(√(M−1+M/K)+√M).

Take the least 0 ≤ m ≤ K−1 such that m+2 > X, assigning m=K−1 if none exists. Then the dimension of **every** realization is at least d₀+K−m−1. In particular if X<2, its exact minimum dimension is d₀+K−1. A convenient sufficient condition for this equality is

    h(√(c+1)−1) ≤ 4.

Thus if K=M−1, all K−1 extra dimensions are necessary for every c from 2 through 24. If h=2 this holds through c=8; for h=3 through c=4; for h=4 through c=3; for h=5 at c=2. For fixed gap h and constant c we obtain d₀+K−1−O(h√c) ≤ d_min ≤ d₀+K−1, even when the displayed closed regime no longer applies. These are actual minimal dimension statements when the upper and lower bounds coincide, not just projectability tests. This does not determine the general intermediate cases or the free original A5 question. For K=2 the previous complete classification is stronger.

## Proof

Represent each dominant vector as √b e+v_gj, where the M contrast vectors in block g are √b times the standard centered simplex e_j−1/M in a zero-sum (M−1)-space. The blocks are mutually orthogonal and orthogonal to the unit e. A smaller-part vertex decomposes as

    y_i = (√b+s_i)e + Σ_g w_gi + z_i

with z_i in the orthogonal complement of the entire dominant core. Averaging its cross comparisons in one core block gives s_i ≥ 0; equality is allowed in this extra-dimension model. The within-group inequalities imply that the smaller part's centroid has squared norm ≤ A_K=a+b/K (diagonal 1 and off-diagonals at most a). Hence its e-component yields

    S = Σ_i s_i ≤ K s₀,    s₀ = √A_K−√b.

For each core block the score columns v_gj·w_gi have zero row sum, each coordinate at least −√b s_i, and tight-frame product identity Σ_j (v_gj·w_gi)(v_gj·w_gk)=b⟨w_gi,w_gk⟩. Multiplying the two nonnegative shifted score vectors and summing yields ⟨w_gi,w_gk⟩ ≥ −M s_i s_k. Therefore, for i≠j,

    ⟨z_i,z_j⟩ ≤ −(b−a)−√b(s_i+s_j)+(cM−1)s_i s_j.

Let σ be the positive root of (cM−1)σ²−2√b σ−(b−a)=0. If s_i+s_j<2σ, then the last display is strictly negative, using s_i s_j ≤ (s_i+s_j)²/4 and the sign of the upward quadratic below its sole nonnegative root. One calculates

    σ = (b−a)/(√(b+(cM−1)(b−a))−√b),     X = K s₀/σ.

The closed form in the statement follows by rationalizing s₀ and substituting a,b. It is strictly less than h(√(c+1)−1)/2: the first radical in the numerator is < √((c+1)M) and √(M−1+M/K) > √M. Hence the non-strict sufficient condition above still gives the required strict inequality X<2.

After removing the m largest s_i, the sum of any two remaining is at most 2S/(m+2). Indeed all m removed values are at least the larger retained value and hence at least their average. When m+2 > X the remaining K−m vectors z_i thus have pairwise strictly negative inner products. Any q real vectors with pairwise strictly negative inner products are affinely independent: a nontrivial affine dependence gives disjoint positive combinations equal to one common vector; its squared norm as their cross product is then strictly negative. Thus the complement has dimension at least q−1. The case of ≤1 remaining vector needs only the vacuous dimension bound. This proves the lower result.

For matching upper bounds place a regular centered K-simplex z_i of squared norm a and off-diagonal −a/(K−1) in K−1 independent new coordinates, and use y_i=√b e+z_i. Each has norm one, across the core all dots are b, and within the smaller part b−a/(K−1) ≤ a because K≤M. The small and dominant vertices are all distinct. Thus the universal upper bound is d₀+K−1.

## Checks

A comparison X<j for integer j>0 is obtained without numerical radicals. Set V=K(M−1)+M and D=K[h²((c+1)M−1)−(h+j)²M]−j²V. Then X<j iff D≤0 or D² < 4j²(h+j)² M K V. This follows from squaring two known nonnegative sides and then comparing the remaining positive radical. The verifier uses BigInt; separate floating root formulas check the generated banks without replacing the integer decision.

Seven actual upper-construction stocks are verified through integer-scaled dot products at every pair, and modular elimination on their actual per-vertex coordinate arrays certifies dimension d₀+K−1. The 13,940 integer parameter banks include 979 matches of the full extra dimension and 5,610 positive non-full lower bounds; these counts describe this finite bank only. The sorted-mass and product inequalities are tested on exhaustive small integer lists. No numerical optimization or symmetry assumption about the arbitrary smaller group enters the necessary proof.
