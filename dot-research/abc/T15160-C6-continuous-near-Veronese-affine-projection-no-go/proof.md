# C6: Absolute continuous projection obstruction for additive HJ(4,n), n≥3

## Scope, external question, and statements

This strengthens the five-grid-line projection obstruction proved separately. It removes every generic-first-order assumption once two translated coordinate grids are present. It concerns a specific, natural dimension-reduction route from the five-dimensional quadratic Veronese construction of Dobbins–Lee (*Polytopes with large transversal ratio*, arXiv:2603.16298v1, Section 2.2, https://arxiv.org/html/2603.16298v1). Their unrestricted four-dimensional Conjecture 1.4 and the stronger polynomial-independent-number problem remain OPEN. Arbitrary unrelated four-dimensional stocks and nonlinear embeddings are untouched.

Let ν(x,y)=(x²,xy,y²,x,y) and G={−3,−1,1,3}². Mark the two inner rows y=±1, two inner columns x=±1, and the diagonal y=x. An exact exposure means an affine score is zero on the four selected labels and strictly positive on all others (no requirement of affine independence in the theorem, so a tetrahedral facet is a stronger target).

**Local theorem.** Let X_p(t)∈R⁵ be arbitrary functions for p∈G with X_p(t)→ν(p) as t→0⁺. No differentiability, first-order expansion, or uniform separation margin is assumed. Suppose a sequence t_k→0⁺ admits affine maps R⁵→R⁴ preserving exact exposures for all five marks. Choose any unit kernel vectors of the linear parts of the maps and any convergent subsequence with limit (α,β,γ,δ,ε) in the stated feature order. Its projective class must be one of exactly two necessary exceptional classes:
(0,2,0,1,−1) or (0,2,0,−1,1).
This is a necessary limit condition, not a sufficiency assertion about either exceptional class.

**Translated-grid theorem.** Let a finite planar stock contain one affine nondegenerate copy of G and a nonzero translate of that copy, with both sets of five corresponding marks. Let its arbitrary R⁵ perturbation tend pointwise to its quadratic Veronese image. Then all sufficiently small positive t admit NO affine map R⁵→R⁴ exposing all ten marks exactly, even varying the projection arbitrarily with t. The two grids may overlap in labels; if the marked exact exposures are well-defined, only the displayed subsets and their strict outsider signs are needed.

**Corollary.** In any additive planar drawing p_σ=Σ_i σ_i v_i of HJ(4,n), n≥3, having two independent directions and at least one other nonzero v_i, the five-dimensional Veronese image cannot be continuously perturbed near itself and then affinely reduced to dimension four while retaining exact exposure of every combinatorial line, for all sufficiently small parameters. The obstruction applies in particular to the square-root shear, but also to all specially tuned perturbation jets that were not covered by the earlier generic first-order argument. If a drawing already has coincident labels or extra collinearities, these cannot help the strict marks; in typical generic additive drawings all labels and desired lines have their intended incidences.

## 1. The weak sign inequalities and forced lines

For completeness repeat the exact algebra in concise form. Any nonzero kernel direction K=(α,β,γ,δ,ε) annihilates every pulled-back allowed affine score, interpreted as a quadratic q on the plane by restricting it to ν. The linear annihilator is
Φ(Ax²+Bxy+Cy²+Dx+Ey+F)=αA+βB+γC+δD+εE.

A nonzero quadratic vanishing on four points of an affine line factors as the line equation L times an affine linear L′ because its restriction to the line is degree≤2. For weak outsider signs on an inner row y=j, the coefficient of y in L′ must be strictly positive: opposite weak signs at the same x on y=j±2 imply nonnegative coefficient, and zero would force L′ identically zero. Normalize to
L′=u x+y−j+v, |v|+3|u|≤2.
The annihilator equation then gives
γ−2εj+(β−δj)u+εv=0,
and thus
|γ−2εj|≤2 max(|β−δj|/3,|ε|).                   (R_j)
Similarly for columns:
|α−2δj|≤2 max(|β−εj|/3,|δ|).                  (C_j)

For diagonal y=x, the same opposite-sign argument on exchanged off-diagonal pairs shows the y−x coefficient of L′ is positive. On normalizing it to one, adjacent off-diagonal points with x+y=±4 force
L′=y−x+u(x+y)+v, |v|+4|u|≤2.
Hence
|α−2β+γ|≤max(|γ−α|/2,2|ε−δ|).                 (D)

A row j is *forced* if γ=0, ε≠0, |β−δj|<3|ε|: the annihilator equation uniquely forces u=0,v=2j because the v coefficient per budget strictly dominates. The support quadratic is a positive multiple of y²−1. A forced column is defined by α=0, δ≠0, |β−εj|<3|δ| and has positive multiple of x²−1 as its only possible weak support. These weak sign inequalities are necessary; no margin is assumed.

## 2. Kernel dichotomy

Assume weak support quadratics exist for all five marks, and neither row pair nor column pair consists of two forced lines. If γ≠0 choose the row sign j maximizing |γ−2εj|, whose value is |γ|+2|ε|>2|ε|, forcing the first branch of (R_j). If γ=0, ε≠0 choose an unforced row, so its first maximum branch is at least the second. If both zero the following bound automatic. Always
|γ|+2|ε|≤(2/3)(|β|+|δ|).
Likewise (using at least one unforced column if necessary)
|α|+2|δ|≤(2/3)(|β|+|ε|).
Put a0=|α|+|γ|, b0=|β|, s=|δ|+|ε|. Summing gives a0+(4/3)s≤(4/3)b0, with b0>0 and s≤b0.

By (D),
2b0−a0 ≤ max(a0/2,2s).
If 0<s<b0 then the left side is at least (2/3)b0+(4/3)s, strictly exceeding both maximum terms. If s=0, equality requires α=γ=2β/3 (both individual bounds and the triangle inequality are equalities). The actual right side of (D) is then zero, impossible. If s=b0 then α=γ=0, and individual bounds give |δ|=|ε|=b0/2. Equation (D) forces their signs opposite. This is exactly the two displayed necessary exceptional rays. They do allow weak support polynomials (e.g. y²−1,x²−1, and (y−x)(y−x−2) for the first ray); they do not give strict exposure of all five.

Consequently every nonexceptional weak-admissible kernel has both inner rows forced or both inner columns forced (possibly both). We now exclude each such case even under arbitrary continuous perturbation.

## 3. Strict overlap of opposite forced row quadrilaterals

Suppose both rows forced. Multiply K by a nonzero scalar so ε=1, γ=0. Write a=α,b=β,d=δ; then
|b+d|<3 and |b−d|<3, equivalently |b|+|d|<3.
The two column inequalities and the diagonal inequality become
|a−2d j|≤2 max(|b−j|/3,|d|), j=±1,           (C)
|a−2b|≤max(|a|/2,2|1−d|).                     (D0)

**Interval inequality.** They imply the strict bounds
max(−4,2|b+d|−6) < a < min(4,6−2|b−d|).       (I)

Here is an explicit proof to avoid relying on a numerical cone classification. It suffices to show the upper bound; the transformation (a,b,d)→(−a,−b,d) preserves (C),(D0) (equivalently central grid reflection and global kernel sign), interchanges the two absolute means, and turns the upper bound into the lower bound.

If a≤0 the upper bound follows from |b−d|<3. Suppose a>0. Choose j=−sgn d in (C) when d≠0, and j=−1 when d=0. Since a+2|d|>2|d|, the first branch must attain the bound. Thus
a+2|d|≤(2/3)|b+sgn d| for d≠0
(with b+1 in place of b+sgn d if d=0).
In particular a<8/3<4 and |d|<1, by |b|+|d|<3. It remains to prove a<6−2w where w=|b−d|. Suppose contrariwise a≥6−2w. Then w>5/3.

If b≤0, equation (D0) when b<0 yields a+2|b|≤2(1−d), since the left side exceeds a/2 and |d|<1. If d≥0 this gives w=|b|+d<1; if d<0 this gives |b|−|d|<1 while |d|−|b|<1 since |d|<1. Thus w<1. When b=0, also w=|d|<1. Contradiction. Therefore b>0. If d≥b, w=d−b<1, again contradiction. Thus w=b−d>0.

If d≥0, the chosen column bound is a≤(2/3)(b+1)−2d. Combining it with a≥6−2b+2d implies b≥2+(3/2)d. Hence b≥2.
If d<0, the chosen column bound is a≤(2/3)|b−1|+2d. If b≤1, positivity a>0 gives |d|<(1−b)/3 and w=b+|d|<1, contradiction. Hence b>1. Combining with a≥6−2b+2d gives b≥5/2.
In both cases a<8/3≤4b/3, so 2b−a>a/2. The diagonal inequality (D0) must use its other branch, giving
a≥2b−2+2d.
When d≥0, combine this with the column upper bound above to obtain b+3d≤2. Together with b≥2+(3/2)d it forces d=0,b=2,a=2. But the other column j=+1 at these values requires 2≤2/3, impossible. When d<0, the column bound a≤(2/3)(b−1)+2d combined with a≥2b−2+2d implies b≤1, contradiction. This proves (I), including all sign and equality cases.

Now consider the convex hull of four lifted row+ points and of four lifted row− points after projecting to the quotient R⁵/span(K). A convex combination on row+ with mean m and second moment u has raw coordinates (u,m,1,m,1). Row− with mean m′ and second moment u′ has raw coordinates (u′,−m′,1,m′,−1). Equality in the quotient occurs exactly when their difference is 2K (forced by the final coordinate), that is
m=b+d, m′=b−d, u−u′=2a.
Both means lie strictly in (−3,3). The feasible (mean,second moment) convex polygon is the convex hull of (x,x²) for x=−3,−1,1,3. At a fixed interior mean m the second moment interval is [ell(m),9], ell(m)=max(1,4|m|−3). Its open interval gives points in the relative interior of this polygon. Inequality (I) is precisely
ell(m)−9 < 2a < 9−ell(m′).
Thus there are u∈(ell(m),9), u′∈(ell(m′),9) with the required difference. The two projected quadrilaterals intersect in their relative interiors.

Moreover both are nondegenerate two-dimensional polygons in the three-dimensional affine hyperplane y²=1 of the quotient. Their tangent spaces collectively span all three directions: before projection the independent vectors for their combined tangents are e_(x²), e_(xy)+e_x, −e_(xy)+e_x. The quotient kernel has last coordinate ε=1, so its intersection with their three-dimensional span is zero. Thus the relative-interior intersection is transverse, in the precise sense that the two tangent subspaces sum to the full three-dimensional hyperplane tangent space. The identical result for two forced columns follows by exchanging x and y.

## 4. Why transverse overlap excludes all sufficiently small perturbations

Suppose a sequence t_k→0 has the five exact exposures with affine map linear parts A_k:R⁵→R⁴. Choose unit vectors K_k in their kernels and pass to any convergent subsequence K_k→K. The rank may be less than four, but each allowed score annihilates K_k. Replacing A_k by the orthogonal quotient projection onto K_k^⊥ keeps every exact exposure, since its score linear part belongs to K_k^⊥. Identify K_k^⊥ with K^⊥ by the restriction of orthogonal projection onto K^⊥; this identification is an isomorphism for all sufficiently large k because K_k→K. The resulting four-dimensional point coordinates Y_p(k) converge to the projected unperturbed coordinates in K^⊥.

Normalize each of the five pulled-back affine supports on R⁵ to six-coefficient norm one, with positive outsider orientation, and pass to one common subsequence. The nonzero limits annihilate K and give weak supports on ν(G), by convergence of actual points and coefficients. The corresponding support normals in K^⊥ converge as well, since the identifications converge to the identity on K^⊥. Section 2 now gives either an exceptional ray or a pair of forced rows/columns.

Suppose the rows are both forced. In K^⊥ the limiting two supports are positive multiples of y²−1: the y² coordinate vector w is in K^⊥ because γ=0. In particular the two perturbed support normals, expressed in fixed K^⊥ coordinates, have strictly positive dot product with w for large k. Each row's convex contact set is on the lower boundary of the full projected stock in direction w. Project these two convex contact sets along w into the three-dimensional space orthogonal to w inside K^⊥. Their projections converge to the two quadrilaterals studied in Section 3, up to the common affine identification of the old hyperplane y²=1 with that three-space.

Their intersection persists under small perturbation. Indeed if C,D are the old two quadrilaterals in R³, their relative-interior intersection and the sum of their tangent subspaces imply 0 is an interior point of C−D in R³: small relative neighborhoods at the common point have differences containing a full ball, by surjectivity of the sum map. The difference of the two perturbed convex hulls is the convex hull of their finite pairwise point differences, all converging to the old differences. Its support function uniformly converges on the unit sphere, and the old support function is bounded below by the radius of a ball centered at 0. Hence 0 remains interior, so the two projected perturbed contact sets intersect.

But two disjoint exact exposed sets with support normals having positive w component cannot have projections overlapping along w. If points of their convex hulls have the same projection, they differ by a scalar multiple of w. Each support is nonnegative on the entire stock convex hull and vanishes on its own contact hull. The positive w scalar product makes either unequal height violate one of the two supports. Equal height would mean a common point of the two hulls, impossible because each support is strictly positive on every label of the other hull. Contradiction.

The same argument excludes both forced columns. Thus only the two exceptional rays remain, proving the local theorem. This argument uses only convergence and strict *actual* exposures, never strict limit margins, first-order jets, or actual nondegenerate tetrahedra.

## 5. Two translated grids cannot share an exceptional limit kernel

Use a fixed affine coordinate transformation of the plane so the first 4×4 grid is G. Such a transformation induces an invertible affine map on Veronese space, so it also transforms the arbitrary continuous perturbation and the projections without changing the problem.

If a sequence preserved all ten exact marks, choose normalized converging kernel directions as in Section 4. Applying the local theorem to the first grid yields α=γ=0 and δ,ε both nonzero. The second grid in the same plane coordinates is G+(h,k), (h,k)≠(0,0). Its centered coordinates are x′=x−h,y′=y−k. The induced invertible affine feature map takes the same limiting annihilator to one with coefficients
α′=Φ((x−h)²)=α−2hδ,
γ′=Φ((y−k)²)=γ−2kε,
since constants are always annihilated. Its other coefficients need not be written. This transformation is exact: if the original linear kernel direction is K and the coordinate transformation on five-dimensional features has linear part M, the new direction is MK (up to nonzero scaling), acting on quadratic scores by substitution.

Applying the local theorem to this translated grid now requires α′=γ′=0. Since α=γ=0, δ,ε≠0, this implies h=k=0, contradiction. Therefore no sequence exists, equivalently some positive neighborhood of the original stock admits no such projection. For an additive HJ drawing choose any two independent coordinate directions and fix all remaining coordinates, then vary one other nonzero summand to obtain the required two translated grids. This proves the corollary.

## 6. Controls

The standalone checker enumerates all 17⁵ integer coefficient tuples in [−8,8]. On the weak necessary inequalities it checks the exact kernel dichotomy and, for each both-forced pair, the scaled strict moment-interval inequalities. It also checks translations for all special integer ray representatives and verifies the simple nonzero tangent minor. The proof above is analytic and unrestricted in coefficients, parameters, perturbation rates, and maps. The finite grid controls neither assume nor prove sufficiency of the exceptional rays in a single-grid perturbation. No claim is made against arbitrary four-dimensional HJ realizations, nonlinear maps, or the original C6 transversal problem itself.
