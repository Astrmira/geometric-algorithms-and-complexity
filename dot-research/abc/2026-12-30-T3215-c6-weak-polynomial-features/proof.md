# Weak real rich-line support under two polynomial features: a 2d N incidence bound

**Theorem.** Fix N distinct planar sites P and two arbitrary real polynomial features F(x,y),G(x,y) of total degree at most d, where d≥1. Allow affine score functions on the lift (x,y,F,G), equivalently composed polynomials q=a F+b G+linear+constant. Take every distinct real line L with r_L≥d+1 labels for which some composed polynomial q_L is **nonzero as a polynomial**, is nonnegative on all P, and is zero at every target label on L. Unlike a strict exposed support, additional zero labels off L are allowed. Then

**Σ_L (r_L−2) ≤ 2d N.**

Consequently the number of weak rich lines with ≥r labels and r≥d+1, r>2, is at most 2dN/(r−2), and this family has a strong transversal of that size. For degree d=2, this gives the substantially stronger weak bound Σ(r_L−2)≤4N for r_L≥3 (instead of the earlier Σ(r_L−3)≤32N). The strict variant with arbitrary feature functions has the sharper 2N bound from c6-two-feature-incidence-angle-budget.

The planar source and degree/nonzero assumptions are important here. In higher-dimensional source spaces, vanishing on a line need not give a linear factor; for arbitrary nonpolynomial feature functions there is no bound on the other line components of a zero set. No such unrestricted weak generalization is asserted.

## 1. Each weak score can annihilate at most d incident line vectors

Fix a planar label p. Consider all requested rich lines L through p for which p is not one of the two extreme labels along L. Choose for each L a representation of p as convex combination of **all other labels on that line with strictly positive weights θ_j**. This exists because a nonendpoint lies in the relative interior of the segment spanned by the remaining line labels; for instance give every nonendpoint remaining label a sufficiently small common positive weight, then distribute the remaining weight between the two extremes.

Form the two-coordinate residual

z_L = Σ_{j∈L minus p} θ_j (F_j,G_j) − (F_p,G_p).

Affine source scores vanish under each such dependence. If h_L=(a_L,b_L) is the nonlinear coefficient pair of the appropriate score q_L, then h_L·z_L=0, and for every other incident rich line L' one has

h_L·z_{L'} = Σ_{j∈L' minus p} θ_j' q_L(P_j) − q_L(p) ≥ 0,

because q_L(p)=0 and all stock scores nonnegative.

There is now a uniform bound on how many of these comparisons can be zero. Since q_L has total degree≤d and vanishes at r_L≥d+1 distinct points on L, its restriction to L is identically zero, so q_L factors as ℓ_L·m_L where ℓ_L is the affine equation of L and m_L is a nonzero polynomial of degree≤d−1 (including a possible nonzero constant). If h_L·z_{L'}=0 for L'≠L, the strict positivity of every convex weight implies q_L is zero at **all** other labels of L' (at least r_L'−1≥d distinct sites). Each of these is off L because the two distinct lines meet only at p. Thus m_L vanishes at at least d distinct points of L'. Its degree≤d−1 implies it vanishes identically on L', making ℓ_{L'} a linear factor of m_L. The nonzero polynomial m_L can have at most d−1 distinct real line factors. Therefore h_L annihilates at most d of the incident residual vectors (counting its own).

## 2. A two-dimensional cone lemma with bounded zero multiplicity

Let z_1,...,z_M be any labeled finite list of vectors in R². Suppose for each i there exists h_i with h_i·z_i=0, h_i·z_j≥0 for all j, and at most d indices j whose dot product is zero. Then M≤2d.

If M≤d there is nothing to prove; otherwise every h_i is nonzero. Let C be the positive cone of the z vectors. It lies in a closed half-plane because some h_i supports it. If C has nontrivial lineality, any nonnegative functional on C vanishes on that line. In dimension two, if there is any generating z_j off the lineality, its own functional vanishing there and on the lineality would be identically zero, contradiction. So all vectors would be in the lineality and every functional vanishes on all M>d labels, also a contradiction. Thus C is pointed.

If there are z_0 indices with zero vector, they count among the at most d zeros of every supporting functional. Every remaining nonzero z_j must be on an extreme ray of C: a nonzero vector strictly interior to a two-dimensional pointed cone cannot have its own nonzero nonnegative functional vanish on it. There are at most two extreme rays (one if the cone is a single ray). Each ray contains at most d−z_0 labeled nonzero vectors, because the supporting functional of any one of those is zero on all same-ray vectors, as well as all z_0 zeros. Thus M≤z_0+2(d−z_0)≤2d.

Apply this lemma to the incident line residuals of Section 1. Each source point is interior to at most 2d requested rich lines. Every line of r distinct points contributes exactly r−2 such incidences, proving the theorem by double counting.

## 3. Sharpness of the local cap

For every even d≥2, take 2d distinct real lines through the origin with distinct integer slopes, divided into groups A and B of d lines, with all A slopes less than all B slopes. Let F be the product of the d affine-linear equations y−a x of A, and G the analogous product for B. On the full stock of these 2d lines, F is identically zero on A and strictly positive on B away from the origin, because every factor has the same sign along a B direction and their number d is even. G has the opposite role. Place an equal number of symmetric rational points on both sides of the origin of each line, enough that each line has ≥d+1 distinct labels including the common origin. Then F provides a weak nonzero support for each line in A, G for each in B.

At the origin all 2d lines are interior incidences; their residual vectors are positive multiples of the two coordinate rays, with exactly d labels on each ray. The zero multiplicity reaches d and the local cap 2d is attained. This is a true weak support control, not an assertion of a strict support or global sharp constant 2d for all N.

## 4. Thin-strip limiting extension

The compactness transfer of the older strip-limit-addendum applies without change to this improved theorem, and to arbitrary fixed d. In the finite-dimensional space of degree≤d planar polynomials, normalize the full coefficient vector of each nonzero score. The nonlinear parts of the two common features span an at-most-two-dimensional space of coefficients of degrees≥2 (enlarge if necessary), and their common limit along any sequence can be extracted by compactness of the Grassmannian. For a fixed finite rich-line request family with r_L≥d+1, hit scores q≤0, a miss converging to every hit, and all other fixed stock labels miss q≥0, simultaneous limit scores are nonzero, nonnegative on P, zero at all requested hits, with nonlinear parts in one common two-plane. Therefore the limiting family satisfies Σ(r_L−2)≤2dN (if a line has additional stock labels, the restriction already vanishes identically on that line). 

In contrapositive form, if the fixed family violates this bound, there is a positive uniform thinness threshold below which all such hit/miss configurations are impossible, even with arbitrarily small margins and varying common features. The earlier qualitative compactness proof remains valid; this theorem simply strengthens its mass threshold and degree scope. It does not alone supply a universal quantitative bit bound.

## 5. Independent exact replay

check.py uses exact rational factor-support tests for all distinct rich lines on six planar integer stocks, separately testing the three quadratic pencil-orthogonal types (definite, indefinite, rank-one). For every weak support, it checks the actual full nonnegative score values, builds full-positive affine representations at all interior incidences, computes the two-coordinate polynomial residuals and compares their dots against exact weighted score evaluations. It verifies at most d zeros and at most 2d interior lines per point. In addition the explicit even-degree star control for d=2,4,6,10 attains exactly 4,8,12,20 rich interior incidences at the origin and exactly d zeros in the local score comparison bank.

The incidence and compactness theorems above are fully analytic; the finite controls do not replace them.