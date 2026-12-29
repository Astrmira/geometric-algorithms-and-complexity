# C5 — Euler–Rolle monomial sign windows: exact ball traces, all threshold hitting numbers, and local omissions

This result is a closed subsystem for a natural family of real spatial curves. It does not assert an unrestricted H(16,3) resolution. It strengthens the local-exclusion viewpoint by identifying exactly every ball trace, at every threshold, on parameter windows where a single Euler differential expression has strict sign.

## 1. A sign test for all lifted five-point determinants on one window

Let
```
p(t)=(A t^a, B t^b, C t^c),  t>0,
0<a<b<c,   A B C ≠0.
```
Real positive exponents are permitted; the finite controls use integers. Put h(t)=||p(t)||² and D=t d/dt. Define
```
L=D(D−a)(D−b)(D−c),       P(s)=s(s−a)(s−b)(s−c).
```
For any nonempty parameter interval I on which Lh has strict constant sign in its interior, every ordered five-parameter sample in I (allowing endpoints where Lh vanishes) has the same strict sign of its lifted power determinant relative to its four-point orientation determinants. More specifically, after factoring out the common orientation sign of ABC, the lifted determinant sign is sign(Lh).

First, for increasing real exponents e_0<…<e_k and strictly increasing positive t_0<…<t_k, the generalized Vandermonde det(t_i^{e_j}) is positive. Any nonzero linear combination of k+1 distinct monomials has at most k positive distinct zeros: divide by the smallest monomial and use Rolle on its derivative, inducting on the number of terms. Thus the determinant never vanishes on the connected ordered positive parameter region. To fix its sign, evaluate at t_i=R^i for large R>1; the unique maximal permutation exponent sum_i i e_{σ(i)} is achieved by the identity (strict rearrangement), whose determinant coefficient is positive. In particular all sorted physical four-point determinants (1,p(t)) are nonzero with the same sign ABC.

For five parameters in I choose d>c. The unique interpolant of h on their five labels in the basis 1,t^a,t^b,t^c,t^d has coefficients a_0,…,a_3,λ. The difference F=h−(a_0+a_1t^a+a_2t^b+a_3t^c+λt^d) has five distinct zeros. Each operator (D−e) applied to a function with k distinct positive zeros yields at least k−1 distinct intermediate zeros, since
```
(D−e)F = t^{e+1} (d/dt)(t^{-e}F).
```
Four successive applications therefore give a zero of LF strictly between the extreme parameters. But LF=Lh−λ P(d)t^d; here P(d)>0 and Lh is strictly same-signed at the intermediate point. Thus λ has that strict sign. Expanding the lifted determinant's height column into the interpolant cancels all lower monomials and leaves λ times the positive generalized Vandermonde with exponent d. Diagonal coefficient factors ABC are common, so this proves the claim without any approximate interpolation.

### Explicit positive and negative windows

Since h=A² t^{2a}+B²t^{2b}+C²t^{2c},
```
Lh=A²P(2a)t^{2a}+B²P(2b)t^{2b}+C²P(2c)t^{2c}.
```
A sufficient global positive condition is that each exponent 2a,2b,2c either coincides with one of a,b,c (then its contribution is zero) or is larger than c (then positive). Example (a,b,c)=(1,2,4). More generally any sign condition on this explicit three-term expression suffices.

For (a,b,c)=(2,3,5), A=B=C=1, this expression is
```
t⁴(−8+72t²+2800t⁶).
```
It is strictly negative throughout 0<t≤1/4 (72/16+2800/4096<8), and strictly positive for t≥1. Thus genuine negative windows exist, not only formal projected sign models.

Two sign roots can actually occur. For (a,b,c)=(2,5,11), A=C=1, B=10, the expression is
```
56t⁴−40000t^{10}+82280t^{22}.
```
It is positive for 0<t≤1/4, negative for 1/2≤t≤3/4 (divide by t^{10}, bound 56/t⁶≤3584 and 82280 t^{12}≤82280(3/4)^{12}<3000), and positive for t≥1. Thus it has at least two distinct positive roots and, by the monomial zero bound, exactly two. The examples below use one sample in each such sign window.

## 2. Exact complete trace catalogues, not just necessary sign constraints

Let n distinct positive parameters be in one strict-sign window, with ordered ranks 1,...,n. A run is a nonempty maximal contiguous block of selected ranks.

**Positive-window theorem.** The real Euclidean ball traces are exactly subsets whose selected ranks have at most two runs (a union of at most two linear parameter intervals).

**Negative-window theorem.** The real Euclidean ball traces are exactly subsets whose **unselected** ranks have at most two runs (the complements of unions of at most two linear parameter intervals).

Proof. Ball score parameters have four affine coordinates:
```
s_i = u·p(t_i)+v−h(t_i).
```
For any four or fewer sample sites their augmented rows are independent, so arbitrary strict signs can be realized by affine interpolation. For a five-set in increasing order the signed dependence weights alternate in sign because every four-row determinant has the same orientation; divide the weights by their common orientation sign so their signs are +−+−+. Their weighted score sum is the negative of the weighted norm sum, whose strict sign is −sign(Lh) by Section 1. The score-vector image is exactly that four-dimensional affine hyperplane in R^5 (rank four).

If Lh is positive, the unique impossible five-label strict orthant is +−+−+; every other orthant admits a vector with the required negative weighted sum (choose one negative contributing coordinate sufficiently large and tune its magnitude, with all others sufficiently small). If Lh is negative, the only impossible orthant is −+−+− by the same reasoning with positive target sum. For n<5 there is no five-label constraint.

For a proposed full label sign pattern, feasibility of its strict affine-score inequalities is intersection of open affine halfspaces in R^4. Finite Helly's theorem applies: infeasibility gives a subfamily of at most five inequalities with empty intersection. Since all at most four are feasible, and each five has precisely the forbidden pattern just proved, the full pattern is feasible iff it contains no forbidden ordered five-subsequence. A +−+−+ subsequence exists iff there are at least three selected runs; a −+−+− subsequence iff there are at least three unselected runs. This proves the two catalogues.

The affine scores are actual Euclidean ball scores whenever any site is strictly selected: completing the square gives center u/2 and squared radius v+||u||²/4>0 because a selected site's squared distance is smaller than that number. Empty traces always have a physical ball witness away from all sites. Thus no negative squared-radius or abstract cap trace is introduced by the algebra. Conversely any finite closed-ball trace can be made strict.

Both catalogues contain exactly 1+binomial(n+1,2)+binomial(n+1,4) distinct traces, from choosing the two endpoints of one run or the four distinct boundaries of two runs, plus empty (complementing is a bijection).

## 3. Exact threshold hitting numbers and explicit optimal nests

Let τ_r denote the minimum number of input labels intersecting every actual ball trace of size at least r. Take 1≤r≤n (r>n gives zero). For r=1 both catalogues require every label. We provide exact formulas and explicit optimal selections.

### Positive window

Write a_r=floor((r−1)/2) and b_r=ceil((r−1)/2). For r≥2:
```
τ_r = ceil((n−b_r)/(a_r+1)).
```
Indeed m≥1 selected labels determine m+1 omitted runs/gaps (allow empty gaps before, between and after labels). The largest ball trace wholly omitted is the sum of the two largest gaps, treating a missing second gap as zero, because the trace family is two intervals. If that sum is at most r−1, the second largest gap is at most a_r; the total omitted count is at most (r−1)+(m−1)a_r=b_r+m a_r. Therefore n−m≤b_r+m a_r is necessary. It is sufficient: assign one gap capacity b_r, all m others capacity a_r, and fill a total n−m labels without exceeding those caps.

Explicitly, for r=2k choose the ranks k,2k,... strictly below n. For r=2k+1 choose multiples of k+1 not greater than n. These attain the formula by the above gap check. In particular for r=3, τ_3=floor(n/2), so the maximum safe omitted set has size ceil(n/2).

### Negative window

For r<n:
```
τ_r = 1+ceil((n−1)/r).
```
For r=n the value is one. Indeed if m=1 selected label and r<n, its singleton can be the unselected set of an ordinary trace on the other n−1 labels, so m=1 is insufficient. For m≥2 ordered selected labels, let e be the total omitted rank count before the first and after the last selected label, and let g be the largest omitted interior gap between consecutive selected labels.

To maximize a ball trace wholly omitted, minimize its complement (at most two intervals) covering every selected label. The shortest such cover spans from the first to last selected rank, omitting the largest one interior gap between them. Thus the largest wholly omitted trace has size exactly e+g. The requirement e+g≤r−1 implies that total omission is at most
```
e + (m−1)(r−1−e) ≤ (m−1)(r−1).
```
Consequently n−m≤(m−1)(r−1), yielding m≥1+ceil((n−1)/r). This is attained by selecting ranks 1,1+r,1+2r,... strictly below n, and also n: exterior gaps zero and each interior gap at most r−1. For r=n any single label hits the full-stock trace.

In particular at r=3<n, τ_3=1+ceil((n−1)/3). The safe omitted count is n−1−ceil((n−1)/3).

### Simultaneous dyadic optimum

For dyadic thresholds r=1,2,4,... both catalogues admit a completely nested chain of exact optimum nets. Positive window: for r≥2 select multiples of r/2 strictly below n, all labels for r=1. Negative window: select ranks congruent to 1 modulo r plus n, with the r=n exceptional choice {1}; all labels for r=1. Doubling r makes one selected set a subset of the previous. This statement is only for the constant-sign monomial subsystem, not the unrestricted simultaneous-net problem.

## 4. A broad high-degree local safe-five test

The explicit Lh has at most three nonzero monomial terms, and its highest term C²P(2c)t^{2c} is strictly positive because C≠0 and 2c>c. By the generalized monomial zero bound it has at most two distinct positive roots. Therefore the positive parameter line splits into at most three constant-sign windows; if a sample lies exactly at a root, assign that label to either neighboring window's closure. Section 1 permits such endpoints, since its Rolle point is interior to the sampled interval and not a root.

Both exact catalogues on nine labels have a safe omission of five at threshold three: positive window has τ_3=4, negative has τ_3=1+ceil(8/3)=4. Consequently any 25 sites on one positive-parameter diagonal monomial curve (arbitrary positive exponent ranks a<b<c) have a nine-site constant-sign subsample and hence a safe five. If Lh has at most one distinct positive root, seventeen sites already suffice; if no root, nine suffice. The nine-site one-window bound is sharp for these catalogues, since their eight-site safe omission size is four. The 17 and 25 bounds are sufficient by pigeonhole, not asserted sharp.

This also gives linear omission on the one-curve family for large n: a largest sign window has at least ceil(n/3) sites, and for a window size k≥6 either exact catalogue has a safe threshold-three omission of at least ceil(k/2). Restriction-safe omissions persist when other labels are inserted. Thus for n≥16 this monomial family has τ_3≤n−ceil(n/6), and the one-root/no-root cases yield stronger local fractions. This is a restriction on the specified curve family, not on arbitrary spatial samples.

## 5. Exact full-catalogue controls

The independent Cramer score-vertex checker audit.js enumerates all four-contact physical spheres per integer stock and all 16 strict contact perturbations. Each new nonempty trace is verified with positive radius squared and every actual site's strict score sign. Completeness follows from the usual pointed-polyhedron fact: the weak sign cell of a realizable trace has a vertex because augmented rows span four dimensions; genericity gives exactly four independent tied sites. The checker compares the complete actual trace inventory against the two-run/complement-of-two-run criterion on **all 65,536 masks** of each actual sixteen-site stock.

An independent subset-max dynamic program then uses the actual sphere-generated trace list (not the run formula) to compute, for each of the 65,536 omission masks, its largest contained trace cardinality. It verifies all sixteen threshold hitting numbers, all explicit optimal nets and the dyadic nesting chain. Coordinates are constructed as integers by multiplying the rational parametrization by a common power of the denominator, a Euclidean similarity.

Six stocks are included: the positive (1,2,4) curve at integer parameters; negative small-parameter and positive large-parameter windows of (2,3,5); and positive, negative, positive windows of the same (2,5,11), B=10 two-root curve. Every stock has exactly 2,517 sphere traces. The arrays of sixteen actual optimal hitting numbers match the formulas and give τ_3=8 in the positive and τ_3=6 in the negative windows. Totals across six stocks: 10,920 four-contact spheres, 174,720 raw power comparisons, 241,536 strict witness power checks; all 393,216 possible masks classified, independent subset DP 3,145,728 transitions, 96 exact threshold outputs; 30 reported nested dyadic optimum masks. All pass.

**Scope.** These are exact all-threshold catalogues and a genuine sign-window extension to arbitrary exponent degree. They do not settle the sixteen-site unrestricted C5 problem; the broad 17/25 sufficient bounds leave monomial mixed-window small sizes as additional local questions.
