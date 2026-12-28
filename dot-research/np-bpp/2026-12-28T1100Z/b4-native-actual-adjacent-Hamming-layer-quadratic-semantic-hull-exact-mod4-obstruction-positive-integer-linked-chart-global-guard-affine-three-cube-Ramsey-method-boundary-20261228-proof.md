# Exact adjacent-weight semantic hull and obstruction to all-phase quadratic guards

A natural sharp negative for the preceding semantic zero-risk equation bank: even an ordinary integer linear count readout in a proper positive ternary chart can have a zero-risk support not characterized by ANY quadratic Boolean equations. We compute the entire hull exactly, then show that a small common linear or quadratic guard bank cannot in general repair this for every phase. This is a limitation of the stated semantic characterization/control scheme, not a general complexity or randomized solver lower bound.

## 1. Full degree-two hull of two adjacent Hamming layers

For n≥1, 0≤k≤n−1, let
```
S_k={u in GF(2)^n : |u|=k or k+1}.
```
The degree-two semantic hull is the common zero set of ALL squarefree Boolean polynomials of degree≤2 vanishing on S_k. For interior 1≤k≤n−2, the vector space of such polynomials is exactly one-dimensional. Its nonzero polynomial as a function of weight w=|u| is
```
p_k(u)=binom(w,2)+k w+binom(k,2)+k² mod2.
```
In ordinary squarefree coordinates binom(w,2) mod2 is sum_{a<b}u_a u_b, w mod2=sum u_i. This p_k vanishes exactly at w congruent k or k+1 modulo four. Consequently the full quadratic hull is EXACTLY those two residue classes of weights in 0...n, not necessarily the original two weights.

Proof of exhaustion. Write arbitrary vanishing polynomial as c+sum_i a_i u_i+sum_{i<j} b_ij u_i u_j. Let i,j,l be any three distinct indices. Choose a subset A of size k−1 excluding i,j,l (possible since 0≤k−1≤n−3). Both A∪{i} and A∪{j} lie in weight k, so subtraction in GF2 gives
```
a_i+a_j+sum_{t in A}(b_it+b_jt)=0.
```
Do the same with A'=A∪{l}, using weight k+1. Subtraction gives b_il=b_jl. For each l this holds for all other indices; symmetry b_il=b_li now implies a common beta for ALL distinct pairs (n≥3 in this interior case). The first comparison then gives a_i=a_j for all i,j, common alpha. Thus p=c+alpha w+beta binom(w,2) on the whole cube. Vanishing at k and k+1 forces alpha=beta k mod2 (because adjacent binomial difference is k), and c=beta(binom(k,2)+k²) mod2. beta=0 forces p=0; beta=1 gives precisely p_k. Conversely that polynomial vanishes on S_k. The function is periodic in weight modulo four (binom(w+4,2) difference 4w+6, even). Its first difference p_k(w+1)+p_k(w)=w+k mod2, so its zero residues are exactly k,k+1 modulo four. This proves both necessity and sufficiency.

Interior S_k itself is quadratically definable iff no other weights of those residues lie in [0,n]. The first possible smaller spurious weight is k−3 (same residue as k+1) and the first larger is k+4. Thus precisely k≤2 and n≤k+3. In particular the interior positive cases are n3,k1; n4,k1 or2; n5,k2. Edge k=0 (weights0/1) is exactly the common zero set of u_i u_j=0 for all distinct pairs; every vanishing degree-two polynomial has zero constant and linear coefficients from weight0 and the unit vectors. Edge k=n−1 is the complement-translated version with every pair (1+u_i)(1+u_j)=0. Here the equation space dimension is binom(n,2), including zero when n=1 (whole one-bit cube). Thus all edges are quadratically definable. These are complete edge/interior distinctions, not an asymptotic inference from a few cases.

## 2. Actual linked positive ternary integer chart with this exact local zero support

Given n,k choose fixed constants c_i∈{0,1} with sum k, for definiteness first k equal1 and others0. Use n independent free binary atoms u_i, each with actual row (u_i,bar_u_i,F), own positive force motif (P,F,G),(P,G,H),(P,H,F) forcing P=1,F=G=H=0 on Boolean words; take the corresponding necessary pinned phase. Thus u_i free and bar_u_i=1−u_i. Use an independent forced-zero s0 (same three-row motif). For each i make an integer accumulator s_i via two proper positive rows with fresh private force motif:
```
(s_{i−1},u_i,z_i),
(s_i,z_i,F) if c_i=0, or (s_i,z_i,P) if c_i=1.
```
All inputs and new labels distinct in each row; F=0 or P=1 comes from the fresh step force motif. The exact real equations give z_i=1−s_{i−1}−u_i and
```
s_i = s_{i−1}+u_i−c_i.
```
In particular s_n=|u|−k, a genuine integer linear free-bit readout with no large coefficient or nonlinear hidden gate. These equations hold for EVERY binary free input, including negative or larger integer accumulator values. Include final positive row (s_n,bar_s,F) with its own force motif; then bar_s=1−s_n. All real equations exactly solved, every resulting coordinate integer. The chart is uniquely parameterized by the n free bits after force pins. Actual local Boolean solutions necessarily use these pins and linear formulas, and every Boolean word within the chart is an exact logical target.

Rows: n binary atoms of four rows, n step gadgets of five rows, three initial and four terminal force/row equations; M=9n+7. All logical occurrence degrees bounded (≤4 in fixed controls and by the displayed construction), proper rows, connected underlying incidence through the accumulator chain. Apply prior proved 21-times physical occurrence-cloud completion: repeat each logical row thrice, use fresh clones, two shifted cloud partitions per label, each cloud three clone rows with a fresh private common pair. Canonical physical pair (0,1−logical value) preserves all real row equations including unbounded integer values, exact Boolean target existence and all clone values. Physical N=21M proper distinct square-cubic rows/materials, connected. True YES: take actual u_i=c_i so every s_i=0; z_i=1−c_i (Boolean), force labels and complements Boolean. All physical rows then count one, legal W=N/3, D=0. This proves target existence, but NOT that every point safe in the final row satisfies the other physical rows: intermediate accumulators can be non-Boolean at other free points.

For each actual payload copy of terminal row, true nonnegative integer risk is
```
J=s_n(s_n−1)+(1−s_n)(−s_n)=2 (|u|−k)(|u|−k−1).
```
Thus J=0 iff u∈S_k EXACTLY, with no chart/preimage ambiguity; positive at every other integer weight. It has a simple actual quadratic-character bank: ordinary real degree-two polynomial of bits converts to signed sums of LINEAR characters under u_i=(1−chi_i)/2. This is a natural square-cubic integral row-risk example where the full valid quadratic equation bank can nonetheless have false positives. The failure concerns local row safety, not original global target classification. Exact zero indicator can be evaluated if actual u known, but no efficient generic quadratic-character expansion of that indicator is claimed. The preceding semantic hull acquisition theorem requires its own verified zero-support bank/caps; this mathematical characterization is independent of whether that acquisition passes efficiently.

## 3. Even common guard refinements cannot make every phase safe-quadratically definable at very small rank

Assume now 4≤k≤n−2 (middle layers of interest), and take a fixed base u0 of weight k−4, hence unsafe. Its zeros number n−k+4. Choose seven distinct zero coordinates, assign the seven nonzero linear forms l(t) on GF(2)^3 to those coordinates, and keep the other coordinates equal to u0. This is an affine THREE-dimensional cube (linear forms include the three units, hence parameterization injective). At t=0 its weight is k−4, and at every nonzero t exactly four of the seven forms evaluate one: the nonzero linear evaluation has four ones among all eight forms, and the zero form contributes none. Thus all other seven cube points have weight k and are safe. Every scalar polynomial degree≤2 restricted to this affine cube remains degree≤2 in t (Boolean squares reduce). The sum over all eight t of any such polynomial is zero in GF2, as each monomial of degree0/1/2 is repeated 8/4/2 times. Therefore if it vanishes on the seven safe points, it MUST vanish at the unsafe eighth point. This is a direct spurious quadratic-hull witness.

**Global linear controls.** Let any r linear controls (or r-rank affine linear control space) be chosen on u. Each coordinate has a column signature in GF(2)^r, at most 2^r types. If n−k+4≥7·2^r, among the zero coordinates of u0 choose seven with the SAME signature. In the cube above the control variation is 0 or four copies of that signature, always zero over GF2, so all eight points lie in one ACTUAL control phase (that of u0). Seven are safe and one unsafe; no degree≤2 equations on this phase characterize its safe subset. On affine linear fibers, expressing equations in the free fiber basis makes no difference: every degree≤2 polynomial in its linear free coordinates lifts to degree≤2 in u on that fiber. Thus NO rank-r global linear control bank satisfying the stated inequality can make every phase quadratically definable. For middle k about n/2 this gives necessary order log n for this particular universal-all-phase scheme. It does not say every phase fails or an algorithm cannot choose a successful target phase.

**Global quadratic guards.** Similarly let any r actual degree≤2 Boolean control functions P=(P_1,...,P_r) be chosen. Translate by the SAME fixed u0. Their joint polynomial has exact form
```
P(u0+v)=P(u0)+sum_j l_j v_j+sum_{j<h} b_jh v_j v_h
```
with l_j,b_jh∈GF(2)^r. Among zero coordinates of u0 give vertices color l_j, and complete-graph edges color b_jh; at most Q=2^r colors of each kind. Choose seven coordinates that have the same vertex color l and whose pair edges all have the same color b. An explicit elementary sufficient bound is
```
n−k+4 >= Q * (1+Q+...+Q^(6Q)).
```
Proof: vertex pigeonhole leaves at least 1+Q+...+Q^(6Q) vertices of one color. In any Q-edge-colored complete graph on that many, successively choose a vertex and retain a largest single outgoing-color bucket of the remaining vertices, whose size is at least (current−1)/Q. This gives an ordered sequence of 6Q+1 vertices in which each of the first 6Q has one color on all edges to later chosen vertices. At least six of those first vertices share that color. Together with the final vertex they form the requisite monochromatic K7. This elementary bound includes Q=1 (need seven); for Q≥2 the displayed size is at most Q^(6Q+2), so for middle k and sufficiently large n it certainly holds if r≤(1/2)log2 log2 n, since (6·2^r+2)r=o(log n) in that range.

On these seven coordinates the control increment for toggle pattern of weight w is w l+binom(w,2)b. In the affine three-cube w=0 or4; 4 and binom(4,2)=6 are even. Hence EVERY guard evaluated at the eight points is the identical value P(u0). Again the same actual nonlinear control phase contains seven safe points and the unsafe eighth; no global degree≤2 equation family on u can separate it from the safe support in that phase. This rules out a small COMMON globally evaluated quadratic guard bank making all phases quadratically definable at middle k, with explicit conservative logarithmic-logarithmic rank threshold. It is not a theorem about arbitrary new nonlinear parameterizations within a guard phase, adaptive guard trees, one chosen phase, only the true target profile, sufficient one-way semantic conditions, paid-row methods or arbitrary solvers. In particular the strict actual source above is true YES and may be solved simply; this obstruction is about the exact all-zero-risk-support characterization scheme.

## 4. Fixed complete finite controls

Replay for ALL n=3...8 and 0≤k<n (33 fixed cases). In each exhaust every binary free input; construct all actual logical accumulator/force/binary-atom rows, canonical 21-times physical rows, exact integer values. Verify all real physical rows, proper distinct degree-three connectedness, actual terminal risk J formula, and true Boolean baseline u=c. Compute FULL augmented monomial-profile rank and annihilator equations of the true zero-risk support by exact GF2 elimination, enumerate all hull points, compare the exact formula in §1 including edge k=0,n−1. Total 5,456,304 actual physical row checks. All formula comparisons pass; 17 of the 33 cases have strict spurious points. E.g. n6,k2 N1281 row-safe35 profiles, quadratic equation rank1, hull36 with spurious weight6; n6,k3 same with spurious weight0; n8,k3 N1659 row-safe126, hull136, extra weights0,7,8. Edge cases rank binom(n,2) and exact hull. Replay also records actual whole-target Boolean counts, not conflated with terminal safety.

A separate fixed affine three-cube control (n8,k4, base allzero, seven nonzero forms on t) checks all8 actual weight values, common linear guard w mod2, common quadratic guard w+binom(w,2) mod2 (weights0/4 both zero), and XOR of every degree≤2 monomial on the cube. Seven nonzero t safe, t0 unsafe. The arbitrary-control obstruction in §3 is analytical; the fixed test illustrates the exact construction and does not replace the pigeonhole/Ramsey proof. No raw high-girth lift, no new stock tuning, no universal efficient indicator expansion asserted.
