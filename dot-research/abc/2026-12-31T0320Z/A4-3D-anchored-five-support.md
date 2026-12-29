# A4: common-exterior five-point obstruction and a new finite-support LP bound in R3

## 1. Geometric lemma

Let P be any five distinct points in \(\mathbb R^3\), and let o be any fixed point (not necessarily distinct from P). It is impossible that **every pair** A⊂P, |A|=2, admits an open halfspace \(H_A\) containing exactly the other three points of P and excluding o. Equivalently, for some pair A, the convex hulls
\[
                \operatorname{conv}(\{o\}\cup A),\qquad
                \operatorname{conv}(P\setminus A)
\]
intersect. This is an anchored three-versus-three separation obstruction, stronger than merely the usual unanchored five-point Radon obstruction. Strictness means that an open row containing all points of one side is disjoint from the closed convex hull of points it excludes; no generic-position assumption is needed.

### Step 1: Radon reduction to one strict interior point

Apply Radon's theorem to five points in R3, allowing a zero coefficient in the affine dependence. If both sign sides of the partition have at least two points, one side has exactly two and the other at most three. Choose that two-set A; the Radon intersection is already in conv(A) and conv(P\A), proving the assertion.

If one sign side is a singleton p and the other side has at most three points, choose a spare point of P not involved in the representation, augment p to a pair A, and use the same intersection. The only case left is a singleton p in the strict positive convex combination of the remaining four points v_1,...,v_4. They must be affinely independent, because otherwise Carathéodory in their at-most-two-dimensional affine hull would represent p by at most three, reverting to the preceding case. Thus p is strictly inside an actual tetrahedron.

Let \(\beta_i>0\) be its barycentric coefficients relative to v_i, summing to one. Write the fixed point o in the same affine coordinates \(\alpha_i\), summing to one, possibly negative. Put \(r_i=\alpha_i/\beta_i\) and order them, relabeling indices, so \(r_1\le r_2\le r_3\le r_4\). Because their β-weighted average is one, r_4>0.

### Step 2: when r_3≥0

Take the pair \(A=\{v_1,v_2\}\). Put \(t=r_3\ge0\). The barycentric equations yield
\[
 o+\sum_{i=1}^2(t\beta_i-\alpha_i)v_i
 = t p+\sum_{i=3}^4(\alpha_i-t\beta_i)v_i .
\]
All coefficients on both sides are nonnegative by the chosen ordering. The total coefficient sums agree, because \(\sum\alpha_i=\sum\beta_i=1\); the left has the positive coefficient one at o, hence the common sum is positive. Normalization gives a literal convex-hull intersection between \(\{o\}\cup A\) and \(P\setminus A\). This includes r_3=0 and tied ratios, without any strict-order requirement.

### Step 3: when r_3<0

Now r_1,r_2,r_3 are all negative and r_4 positive. Take the middle negative index h=2, so \(\alpha_h<0\). Eliminate v_h from the two barycentric equations:
\[
 \beta_h o-\alpha_h p
 -\sum_{i\ne h}(\beta_h\alpha_i-\alpha_h\beta_i)v_i=0.
\]
This is an affine dependence, because its coefficient sum is
\(\beta_h-\alpha_h-\beta_h(1-\alpha_h)+\alpha_h(1-\beta_h)=0\).
Both o and p have strictly positive coefficients. The coefficient at each remaining v_i has sign opposite to \(r_i-r_h\). Thus at most one of the remaining vertices (v_1) joins the positive side; the negative side contains v_4, and possibly v_3. Tied ratios produce zero coefficients, not an extra point on either side.

Choose A to contain p and that additional positive-side vertex if it exists; otherwise add the omitted v_h (coefficient zero in the displayed affine relation). Then the positive side lies in \(\{o\}\cup A\), the negative side in \(P\setminus A\), and each normalized side is a nonempty convex combination because o and v_4 have strictly opposite nonzero coefficients. Their intersection proves the lemma. This includes equal negative ratios and boundary positions of o.

The proof needs no relation of the five points to an actual source; the common excluded point itself enforces the obstruction.

## 2. Consequence: quantitative LP floor from positive support cardinality

Let a finite open-halfspace hitting family in R³ all exclude one point o. Let a fractional solution with positive support of size n have total weight W≥1, set \(\delta=W-1\), and suppose no two actual candidates hit every row. This covers true 3D single-source strict Euclidean A4 after inversion, as all inverted rows have equation \(\tilde u\cdot t>1/2\) and exclude the origin.

Every pair of support labels is jointly missed by some actual row, or those two candidates would hit all rows. Each row omits fractional weight at most δ. Sort positive support weights \(x_1\ge\cdots\ge x_n>0\). The pair of heaviest labels gives
\[
                          x_1+x_2\le\delta. \tag{1}
\]
If n=2 this implies W≤δ, impossible. If n=3 or4, the same bound and monotonic weights give W≤2δ, so W≥2 (for n=3, W≤3δ/2 gives stronger W≥3). For n=1 the hypothesis of no two-candidate cover is already impossible.

For n≥5, apply the anchored five-point lemma to the five heaviest support positions and common excluded point o. It supplies a pair A among them which cannot be jointly missed by a row that contains all the other three of those five. Yet some actual row misses this pair A. That row therefore omits at least three of the five, so
\[
                          x_3+x_4+x_5\le\delta. \tag{2}
\]
We have \(x_5\le\delta/3\), and each later weight is at most x_5. Using (1) and (2),
\[
 1+\delta=W\le 2\delta+(n-5)\delta/3=\frac{n+1}{3}\delta
 \quad\Longrightarrow\quad
 \boxed{W\ge1+\frac3{n-2}.}
\]

For the true 3D A4 model at integer K=3 this gives:
- positive LP support at most five ⇒ W≥2 and ratio≤3/2;
- support six ⇒ W≥7/4 and ratio≤12/7;
- support seven ⇒ W≥8/5 and ratio≤15/8;
- support eight ⇒ W≥3/2 and ratio≤2.
For larger supports the estimate decays toward one and should be combined with established global bounds; it is not a general sharp K3 result. The support n is number of strictly positive candidates of the specific fractional solution, not total sites or target rows. It holds for arbitrary weights and actual row ties interpreted strictly, and in residual one-source halfspace models with a common excluded point.

## 3. Exact independent certificates

A4-3D-anchored-five-support-replay.js constructs an explicit rational convex-hull intersection certificate for the offending pair in each test. It uses exact RREF to find a minimal affine dependence, and exact barycentric coordinates of o and the interior point in the tetrahedral branch. It computes the two convex-combination coefficient lists independently and checks nonnegativity, equal positive coefficient sums, actual side membership, and all three exact coordinate equalities. It exercises arbitrary integer o (including heavily exterior points), a designed tetrahedron/interior family with zero third ratio and equal negative median ratios, coplanar and collinear degeneracies.

553 banks: 379 small Radon cases, 174 strict tetrahedron/interior cases; of the latter 142 nonnegative-third-ratio (4 zero third), 32 three-negative cases (3 median ties). All 553 give explicit valid convex intersection certificates, 1,659 three-coordinate exact equalities. A further 5,879 integer-weight profile controls satisfying (1)–(2) independently verify the final arithmetic inequality. The proof of the geometric lemma and fractional bound is analytic, not a numerical inference.
