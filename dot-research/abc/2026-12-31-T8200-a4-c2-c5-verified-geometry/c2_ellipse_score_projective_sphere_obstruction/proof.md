# C2 constructive barrier: no exact 3D-ball power factorization of the reciprocal-axis ellipse score family

This is a distinct algebraic construction-side result. It rules out a tempting exact coefficient/projective lift of the constant-area planar ellipse tests into ordinary 3D sphere powers. It also rules out sufficiently small entrywise score error on a finite explicit witness. It does NOT exclude ordinary ball realizations of the same finite **sign** incidence patterns, other nonlinear encodings, or the unrestricted C2 short-bit construction goal.

## 1. Projective quadratic invariant of all ordinary 3D ball powers

For actual physical row points p_i∈R³, actual query sphere centers c_j and squared radii r_j², the actual signed sphere-power matrix is
             F_ij=r_j²−||p_i−c_j||²
                 =P_i Q_j ,
where one choice is
             P_i=(p_i1,p_i2,p_i3,||p_i||²,1),
             Q_j=(2c_j1,2c_j2,2c_j3,−1,r_j²−||c_j||²)^T .
The row vectors P_i lie on the nonzero homogeneous quadratic cone
             z_1²+z_2²+z_3²−z_4 z_5=0                       (1)
in five coordinates. This is the genuine sphere lifting constraint; an arbitrary rank-five bilinear matrix need not meet it.

Select any five query columns and view the resulting five-dimensional row vectors of F. If the five query factor columns form an invertible matrix L, these projected rows are P_i L and satisfy the pullback of (1) under L^−1, a nonzero homogeneous quadric. If L is singular, their row vectors all lie in a proper linear subspace, so the square of a nonzero linear equation is a nonzero homogeneous quadric they satisfy. The same conclusion holds after arbitrary nonzero row and column scaling: homogeneous vanishing is unchanged by row scaling, and invertible diagonal column scaling can be absorbed in L. Thus any (scaled or unscaled) true ordinary-ball power matrix, restricted to five query columns, has all its row vectors on SOME common nonzero homogeneous quadric. No assumption on collinear centers, common radius or small bit height enters this invariant.

## 2. Constant-area ideal ellipse coefficient family has no such quadric

For A>0 and B=k/A, k>0 fixed, the exact outside-positive ellipse score for center (x,y) at query (s,t) is
          E=A(s−x)²+B(t−y)²−1
           = A s²+X s+B t²+Y t+C ,
          X=−2Ax, Y=−2By, C=X²/(4A)+Y²/(4B)−1 .
The represented planar ellipses A(s−x)²+B(t−y)²<1 all have the same area π/sqrt(k) and reciprocal squared semiaxis widths. Row coefficient vector is R=(A,X,B,Y,C). Query feature is (s²,s,t²,t,1). A is the aspect parameter; at any fixed A>0, X,Y range independently over the full plane when centers vary.

Suppose a homogeneous degree-two polynomial Q(A,X,B,Y,C) vanishes on all these row vectors. Substitute B=k/A and the displayed C. For fixed A, this is a bivariate polynomial in X,Y of total degree at most four.

Its degree-four term X^4 forces the coefficient of C² to vanish. Its remaining degree-three monomials X³,Y³ then force both CX and CY coefficients to vanish. Write the remaining C-containing part as C(a A+b B). If q_X is the constant coefficient of X² in Q, then for every fixed A used in the family the coefficient of X² after substitution is
             q_X + a/4 + b k/(4A²).
Vanishing at two different positive A forces b=0 and q_X=−a/4. Similarly the Y² coefficient is
             q_Y + a A²/(4k)+ b/4,
forcing a=0 and q_Y=0, hence q_X=0. Thus there are no C-containing terms and no X² or Y² terms. The XY coefficient then vanishes. The linear-in-X coefficient is c_A A+c_B k/A, and analogously linear-in-Y, so each is zero at two distinct A only if all four coefficients vanish. The remaining polynomial is a homogeneous quadratic in A,B:
             c_1 A²+c_2 AB+c_3 B²
              =c_1 A²+c_2 k+c_3 k²/A² .
Three different positive A values imply c_1=c_2=c_3=0, since multiplication by A² makes it a degree-two polynomial in A² with three distinct roots. Therefore Q=0 identically. The projective coefficient family is not contained in any nonzero homogeneous quadric.

The same proof works for a finite grid with three distinct positive A values and at each A, at least five distinct X values and five distinct Y values in a full product. A degree≤4 polynomial in each variable vanishing on that product is identically zero (univariate interpolation in each variable). Hence all the above coefficient comparisons hold already on such a finite family, not merely its continuum limit.

## 3. Exact score factorization obstruction, even with arbitrary new sphere queries

Take such a finite coefficient family, and query cells whose five-dimensional features (s²,s,t²,t,1) span R⁵, e.g. all pairs from three distinct values of s and t each. Choose five linearly independent query feature columns, giving an invertible matrix L_E of their feature vectors. The five-column ellipse score rows are exactly R_i L_E. Applying an invertible transform preserves the property of NOT lying on any common nonzero homogeneous quadric, since the pullback of a nonzero quadric under an invertible transform is nonzero. By §2, these five-column row vectors therefore violate the invariant of §1.

Consequently no actual ordinary 3D row points p_i and actual real query spheres whatsoever (arbitrary centers/radii, not necessarily those suggested by the original planar query cells) can produce the exact ideal ellipse score matrix, even up to independently chosen nonzero multiplicative row and column factors. The same obstruction applies if only these chosen five query columns' exact scores are to be reproduced. Reversing sign conventions for all scores or rows is allowed by the nonzero factor freedom. This is stronger than ruling out one explicit projective change of coordinates: any exact rank-five score factorization would have to satisfy the same homogeneous invariant.

No conclusion follows merely from preserving the signs of E_ij. True sign realization can change numerical score magnitudes drastically or use a different row geometry. In particular this does not challenge the existing exact sign-only geometric ball constructions with higher coordinate precision, nor prove absence of improved-bit sign constructions for C2. It isolates a natural construction method that cannot work without genuinely changing the algebraic score map.

## 4. Small explicit finite witness and quantitative score separation

For k=1 choose A∈{1,2,3}, x,y∈{-2,-1,0,1,2}. These are 75 ordinary true planar ellipses. Multiplying each coefficient row by A gives the integer row
          (A², −2A² x, 1, −2y, A² x²+y²−A).
The independent replay extracts 15 rows for which the 15×15 evaluation matrix of all homogeneous degree-two monomials in the five row coordinates is invertible, with determinant 2935341711360. Fifteen is the minimum number of rows that can have full rank just for this 15-dimensional homogeneous-quadric test; we do not assert minimal number for every possible exact score obstruction. With nine query grid points (s,t)∈{-1,0,1}², the exact selected score matrix has rank five. Restricting to the five query indices 0,1,2,3,6 in lexicographic nested order, the true 15 score rows have the degree-two monomial evaluation determinant
                            H_det=12023159649730560 ≠0.
The maximum absolute value B0 of one entry of this five-column integer score witness is 79.

This finite obstruction has a nonzero robustness radius in the actual entry values. For any perturbation of every entry of the 15×5 selected score matrix by magnitude≤ε≤1, each degree-two monomial evaluation changes by ≤(2B0+1)ε, and its absolute value is ≤(B0+1)². Expanding determinants by permutations and telescoping each 15-factor product shows
  |det H_new−H_det|≤15!·15·(B0+1)^28·(2B0+1) ε .
Therefore for any
       0<ε< |H_det|/[2·15!·15·(B0+1)^28·(2B0+1)] ,
the perturbed score rows still lie on no common nonzero homogeneous quadric. By §1 they cannot be the selected powers of an actual ordinary 3D sphere incidence model, even after arbitrary nonzero row/column multiplicative scalings. This explicit (very conservative, likely extremely small) absolute error radius applies around the integer scaled witness only, not to unconstrained sign-preserving changes or arbitrary relative-score interpretations at zero entries.

## 5. Exact replay

Run node check.js. It constructs 75 actual ideal reciprocal-axis ellipse coefficient rows, computes their exact homogeneous quadratic monomial rank 15, greedily extracts a 15-row witness with exact nonzero determinant using BigInt fraction-free elimination, checks the exact rank-five score factorization using the nine true planar query points and verifies every ideal ellipse score algebraically. It also outputs the finite five-column monomial determinant and the explicit rational robustness radius. This replay asserts no impossibility for sign-only transformations. The proof above is a direct exact linear-algebraic limitation of a natural continuous/finite score lift.
