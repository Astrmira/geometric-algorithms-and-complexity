# Actual real kernel equal row energy: universal palette, two-tail threshold, and local PSD rank rounding (2026-12-27)

A target-free conditional decoding theorem for the actual cubic native inventory, independent of the noisy-target reconstruction theorem and of the BP center cubic's nonexact extrema. A nonzero equal-row-energy vector is equivalent to existence of a true exact word. More generally the total physical row-energy variation gives a linear count-one defect bound, with no expansion, width, connectivity, target observations, or hidden labels required for rounding. High global rank is allowed in a vector relaxation when local Gram planes are almost rank one. **Mechanically acquiring a low-energy scalar vector or low-local-rank PSD matrix remains a nonconvex source problem; no universal near solver is claimed.**

## 1. Exact equal-energy characterization and local palette

Let A be the true row-by-variable incidence matrix of N physical proper triple rows on N variables, each variable appearing in three rows. Assume N divisible by 3 for the legal weight restriction. Write k_r(x)=sum_{v in r}x_v for a binary word x and B(x)=#{r:k_r(x)≠1}. For any exact x, s=(3x−1)/sqrt(2) satisfies
```
A s=0,   s²=1+s/sqrt(2),   A(s²)=3*1,   ||s||²=N.
```
Conversely suppose a nonzero real a satisfies Aa=0 with A(a²)=c*1. Summing the second equality over rows gives Nc=3||a||²>0. Scale a so that ||a||²=N, c=3. A row triple with sum 0 and squared norm 3 lies on the circle in the 2D zero-sum plane; its unordered values have the representation
```
H(θ)=sqrt(2)cos θ,
M(θ)=sqrt(2)cos(θ−2π/3),
L(θ)=sqrt(2)cos(θ+2π/3),    θ∈[0,π/3],
```
listed in nonincreasing order. To see that this lists every ordered palette up to permutation, an orthogonal parametrization of the full plane circle uses the cosine vector with arbitrary angle mod 2π; cyclic permutations add 2π/3 and swapping two coordinates negates the angle, so reduce it to [0,π/3]. On this interval H decreases from sqrt(2) to 1/sqrt(2), L decreases from −1/sqrt(2) to −sqrt(2), and M stays in [−1/sqrt(2),1/sqrt(2)]. The only repetitions are at the endpoints.

There is also a purely algebraic propagation proof on a connected inventory. Two neighboring rows share at least one variable a_v. Given that value x, zero sum forces the two others to sum to −x and their squared sum to be 3−x². Therefore they are the same unordered two roots of a quadratic in both rows. All connected rows share the identical unordered palette, possibly with a repetition. A value occurring exactly once in this palette exists, since three equal values would give zero sum and zero norm. Its coordinate set is a true satisfying word. This proves the exact implication in a connected stock, even if real equality classes are unusual. The next threshold argument gives it even on disconnected stocks and is robust.

## 2. One global family of two-tail thresholds

For t in the central interval I=[π/12,π/4], set
```
x_v(t)=1 iff a_v>H(t) or a_v<L(t).
```
Use strict comparisons; the finitely many equality breakpoints can be ignored. On any exactly normalized zero-sum row, if θ<t the high value exceeds H(t) and the low value is above L(t), and if θ>t the low value is below L(t) and the high value is below H(t). The middle value is never selected. Exactly one value is selected except when θ=t. The two duplicated endpoint palettes θ=0,π/3 are safe because t lies strictly between them. Thus the actual same global threshold works on every exact row simultaneously for all but finitely many t. No knowledge of the palette, a target, or connectivity is needed. This proves the equivalence of exact-one feasibility and a nonzero equal-row-energy real zero-sum vector.

On I each of these two scalar thresholds is monotone with derivative magnitude at least d0=sqrt(2)sin(π/12). Under uniform t in I, for any two real scalar values u,v the probability that one fixed tail test differs is at most C |u−v| where
```
C=1/(|I| d0)=6/[π sqrt(2)sin(π/12)] < 6.
```
Indeed the interval of threshold values between u and v has preimage length at most |u−v|/d0, including clipping to its attainable range. The strict bound follows from π sqrt(2)sin(π/12)=π(sqrt(3)−1)/2>1, using π>3, sqrt(3)>5/3. For the union of both tests a bound 2C |u−v| follows; when u,v share a sign (including zero) only one tail can change.

For arbitrary actual a in ker A, normalize nonzero norm to ||a||²=N and define η_r=sum_{v in r}a_v², e_r=|η_r−3|. Consider a row with η_r>0 and define its *analysis-only* locally rescaled values y_v=a_v sqrt(3/η_r). These have sum zero and squared norm 3. For almost every t their local rounded row is exact, so the true actual global row can be bad only if at least one of its coordinate threshold decisions differs from this ideal local row. Each a_v and y_v has the same sign, and
```
sum_{v in r}|a_v−y_v|
 <= sqrt(3) ||(a−y)_r||₂
 = sqrt(3)|sqrt(η_r)−sqrt(3)|
 <= |η_r−3|.
```
Therefore Pr_t[row bad]≤min(1,C e_r)≤min(1,6 e_r). For η_r=0 the row is always false but e_r=3, so the same upper bound holds. By linearity of expectation,
```
min_t B(x(t)) <= E_t B(x(t)) <= min(N, 6 sum_r e_r).
```
The scalar proof is entirely deterministic in its final decoder. List the breakpoints of the physical coordinate tests that lie in I, test one interior point in every consecutive interval, and select the actual minimum defect (or minimum legal residual after trim). No independent sampling of rows or graph expansion appears. There are at most 2N breakpoints and actual updates can be counted from the three row incidences per changed coordinate; a simpler full scan is polynomial. For rational input kernel a with exact normalization by a square root, the breakpoint order is algebraic of bounded degree: parameterize z=cos t in [cos(π/4),cos(π/12)], H=sqrt(2)z and L=sqrt(2)(−z/2−sqrt(3) sqrt(1−z²)/2), both strictly monotone on this interval. Solve the one-coordinate equality or compare directly by squared sign-safe algebraic operations. Exact algebraic root isolation/comparison for these bounded-degree inputs and an interior rational sample between distinct z values use polynomial bit complexity. No numerical tolerance decides an actual row truth. For general exact-real input, the theorem uses the corresponding real comparison model.

## 3. Legal weight and actual residual

Any rounded word need not have W=N/3 selected variables. Let W=|x|. By true degree regularity sum_r k_r=3W, so
```
|3W−N| = |sum_r(k_r−1)| <= 2B(x).
```
If W>N/3 delete any W−N/3 selected variables; if W<N/3 add any N/3−W absent ones. The resulting legal word x' changes at most 2B/3 coordinates, each touching exactly three physical rows. Thus B(x')≤3B(x) (the adding-only case has the sharper bound 2B). Actual GF2 residual D(x')=#{r:k_r(x') is even}≤B(x'), since every exact-count row is odd. On legal weight the row counts obey n_0=n_2+2n_3, and D=n_0+n_2. This explicitly verifies the physical parity residual, not just a relaxed objective. Consequently the preceding scalar decoder yields legal D≤18 sum e_r, with all row and weight checks exact.

## 4. Rank-independent vector law with measured local noncollinearity

Suppose instead a true PSD rational matrix M on variables is given with A M=0, trace M=N. This is a mechanically checkable certificate; write it as a Gram matrix M_{uv}=<v_u,v_v> of real vectors in any dimension d. The equality implies sum_{v in r}v_v=0: its squared norm is (A M A^T)_{rr}=0. Let η_r=sum_{v in r}||v_v||². The three row vectors span a plane of dimension at most 2. Let λ_{1r}≥λ_{2r}≥0 be its two nonzero-or-zero Gram eigenvalues, so η=λ1+λ2. These are measured local quantities, and no assumption of small global rank is made.

Choose a single standard Gaussian g in their ambient space, and set the actual scalar
```
a_v = sgn(<g,v_v>) ||v_v||,
```
with a_v=0 when v_v=0. Use the same two-tail threshold t for all physical variables, independently of g. This scalar need not be in ker A. For a row with λ1>0 choose an arbitrary unit principal direction u_r (only for its analysis), c_v=<u_r,v_v>, and w_v=v_v−c_v u_r. Then sum c_v=0, sum c_v²=λ1, sum ||w_v||²=λ2. The ideal row values
```
b_v = sgn(<g,u_r>) c_v sqrt(3/λ1)
```
sum to zero and have squared norm 3. As in §2, their true single-row threshold count is one for almost every t.

For v_v≠0 and c_v≠0, the probability that sgn(<g,v_v>) differs from sgn(<g,u_r>)sgn(c_v) is their smaller angle divided by π, by rotational invariance of a two-dimensional standard Gaussian. The angle is arcsin(||w_v||/||v_v||), so this probability is at most ||w_v||/(2||v_v||), since the convex arcsin lies below its chord on [0,1]. Even if c_v=0 the following inequality holds directly:
```
E_g |a_v − sgn(<g,u_r>)c_v|
 <= (||v_v||−|c_v|)+2|c_v| Pr[sign mismatch]
 <= 2||w_v||.
```
The deterministic normalization error to b_v is |c_v| |sqrt(3/λ1)−1|. Summing and Cauchy gives
```
sum_{v in r} E_g |a_v−b_v|
 <= 2sqrt(3 λ2) + sqrt(3)|sqrt(3)−sqrt(λ1)|
 <= 2sqrt(3 λ2)+|η−3|+λ2.
```
The threshold lemma now uses both tails (sign mismatches possible), hence conditional on g each row's failure probability is at most 2C sum|a_v−b_v|. Rows with λ1=0 are all zero and the bound with |η−3|=3 is trivial. Summing over true rows and Jensen,
```
E B/N <= min(1, 12[2sqrt(3 mean_r λ2)+mean_r|η−3|+mean_r λ2]).
```
One can condition on each sampled g and perform the deterministic actual threshold scan rather than sample t; it only improves the expectation. The legal trim of §3 multiplies the physical upper bound by at most 3. Independent trials and actual verification turn a supplied small expectation bound into a constant-probability (then amplified) near certificate by Markov. This is a genuine true finite variable law: local principal directions are not separately sampled, sign choices are shared through one actual Gaussian, and every output coordinate is consistent across its incidences.

If every η=3 and every local λ2=0, there is a deterministic exact decoder even for very high rank. For any g nonorthogonal to every nonzero v_v the local sign pattern is exactly a common orientation of its collinear row, so the proof gives exactness for every central t off the finite breakpoints. Given rational M, choose integer h(t)=(1,t,...,t^{N−1}); for every nonzero row M_v, (M h(t))_v is a nonzero polynomial of degree at most N−1, thus at most N−1 real roots. Testing the first N(N−1)+1 positive integers finds h with all needed signs nonzero. Here g=Σ_j h_j v_j, so signs are obtained from rational M h, norms are sqrt(M_vv), and the actual threshold scan is exact. A zero diagonal of PSD M forces the entire corresponding row zero and is skipped. The tested integers and their powers have polynomial bit length.

For the approximate randomized case one can implement finite precision without ideal real sampling. Rational PSD M admits exact LDL^T elimination with nonnegative diagonal pivots, omitting zero Schur rows; the vector entries are rational coefficients times square roots with polynomial bit lengths. Approximate each nonzero normalized vector to arbitrarily inverse-polynomial Euclidean error. The dot product of a standard Gaussian with a fixed unit vector is standard normal, so a perturbation ≤δ changes its sign with probability at most δ times sqrt(2/π). A coupling to a rational grid Gaussian approximation is sufficient. For completeness, choose a polynomial truncation T by Chebyshev so all d true coordinates lie within [−T,T] except prescribed small probability, then a sufficiently fine rational mesh h so the rounding vector error ≤h sqrt(d). Approximate the cell masses by midpoint Gaussian density using its bounded derivative (total absolute quadrature error O(T h)); compute rational approximations to the finitely many bounded-exponential weights, normalize, and sample the resulting finite law to a desired small total variation error by rational/power-of-two probabilities. For inverse-polynomial error the grid size, elementary exponential approximation precision, vector approximation precision, and random bits are polynomial. Union-bound the normalized dot products plus Gaussian norm truncation to make all true signs agree except any prescribed inverse-polynomial failure probability ε; on failure charge at most N actual bad rows. This gives the displayed expectation bound plus εN with true finite samples. Exact word verification and repeated trials are unaffected by approximating the ideal continuous law. The exact λ2=0 case uses the deterministic procedure above, not floating point.

No method here guarantees a small initial local λ2. For instance requiring A M=0 and equal row energy is convex but a higher-dimensional row plane generally yields a substantial second eigenvalue. Minimizing the sum of those second eigenvalues is nonconvex; its measured small value is the sufficient condition, not a guarantee.

## 5. Actual connected NO near-control with vanishing scalar energy defect

This example gives a nontrivial actual floor of defects, not a fixed-gap NO or a claim about worst-case acquisition.

Take t≥100 disjoint Latin modules, each with variables A_i,B_j,C_k for i,j,k mod 3 and nine proper distinct rows (A_i,B_j,C_{i+j mod3}). Every variable occurs three times. Set scalar values A_i=+sqrt(3/2), B_j=−sqrt(3/2), C_k=0. Each true row sums to zero and has squared norm 3. Connect these modules in a chain by swapping one C-slot between consecutive modules, using distinct C variables/rows for each incident connection. Add three Fano-plane leaf modules (seven variables and the seven lines on them), each initially all zero, and attach each to a distinct Latin module by swapping one additional C-slot there with one actual Fano incidence slot. The physical rows remain proper and distinct: swapped variables come from distinct disjoint base modules, each Latin row modified at most once and its fixed A,B pair identifies it, and each changed Fano row retains its two original variables. Each actual variable degree remains three. In a Latin module its A/B incidence skeleton is the subdivision of K3,3 and hence connected, and each C variable retains at least one internal edge (choose distinct C variables for the at most three swaps in a module). A Fano module remains connected after deleting one incidence: for a removed v–r, choose w≠v in r and z outside r on another line r' containing v; the unique line r'' through w,z gives the alternate path v–r'–z–r''–w–r. Every swap inserts links between the connected module interiors. Hence the full physical inventory is connected.

The total N=9t+21 is divisible by 3. The stock is genuinely NO: each Fano leaf has exactly one modified row slot. If all seven of its physical rows were exact, summing their counts would give 3W_f+z_out−z_removed=7. The external and removed bits are binary, so the only possible W_f is 2 and the change must be +1. Two selected Fano variables originally share a unique line, so that original row has count2. Increasing a single slot (not decreasing one) cannot repair it. Thus each Fano leaf has at least one bad row, independent of external values. This excludes exactness, while no fixed positive fraction gap is claimed.

The switched slots exchange only scalar zero values, so the displayed a remains a true kernel vector. Scale it by sqrt(N/(9t)) to norm squared N. Then all 9t Latin rows have energy 3N/(9t), all 21 Fano rows have energy zero, and the total actual energy deviation is exactly
```
9t*(3N/(9t)−3)+21*3 =126.
```
Its normalized deviation tends to zero. For t≥100, the nonzero absolute Latin scalar lies between 1 and sqrt(2)cos(π/12): its square is (3/2)(1+21/(9t))≤(3/2)(1+21/900)<1+sqrt(3)/2. At the left endpoint π/12 the low threshold equals −1 and the high threshold equals sqrt(1+sqrt(3)/2). There is therefore a nonempty interval immediately to its right in which exactly the negative Latin values are selected. All Latin rows are physically exact there (their swapped C slot is zero); all 21 Fano rows remain allzero for every t in I. Thus the true threshold family attains B=21, its exact minimum, with W=3t. Adding seven absent variables to legalize weight changes at most 21 physical rows and yields B≤42, D≤42. This proves a connected actual NO near family with explicit finite energy and physical defect bounds, not via a hidden assignment or a promise solver.

## 6. Scope

The scalar condition is equivalent to exact feasibility: it gives a different target-free geometric objective over the true real kernel, not a polynomial algorithm for minimizing it. The PSD condition is sufficient and robust even if global rank grows, but requiring locally small second eigenvalues is a measured property, not an implication of generic PSD feasibility. All near guarantees above are upper bounds from a supplied actual low-error certificate. They cannot by themselves prove a universal quasi-polynomial or randomized fixed-gap solver.

## 7. Deterministic indexing for the finite construction and root controls

For arbitrary fixed t≥100 index Latin modules ℓ=0,...,t−1. A row (i,j) in module ℓ uses A_{ℓ,i},B_{ℓ,j},C_{ℓ,(i+j) mod 3}. For each consecutive pair ℓ,ℓ+1 exchange only the C-slot of row (0,1) in module ℓ with the C-slot of row (0,0) in module ℓ+1. For each of three Fano modules labeled by distinct nonzero vectors 1,...,7 in GF(2)^3 (lines are the seven unordered triples of distinct values with XOR zero), exchange the variable-1 slot of its line {1,2,3} with the C-slot of row (0,2) in Latin module ℓ=0,1,2 respectively. These named slots and C variables are all different within each module. All other IDs/incidences remain unchanged. This recipe makes every count and connectivity claim in §5 directly reproducible.

Root independently checked the unique-exact N9 control of the companion BP note (all 512 words); target threshold scan B=0,W=3, whereas the normalized spurious cubic maximum has mean energy error approximately 2.41006 and threshold minimum B=3,W=2. For actual normalized perturbations a+εh with ε=.001,.01,.1,.3 and the PSD vector pair embedding (a,εh), root checked the small-error controls and found threshold B=0 in the tested cases (PSD ε=.3 mean energy deviation .14035, average λ2 .05263). These are finite numerical diagnostics, not an asymptotic bound or a tuned search; the proofs above use only exact actual row constraints.
