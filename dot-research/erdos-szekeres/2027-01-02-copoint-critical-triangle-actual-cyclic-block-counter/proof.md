# Actual additive rank stocks refute the critical-triangle cubic upper conjecture

**Theorem.** For every integer t≥1 there is a strict actual additive planar rank stock of N=6t−3 roots with cyclic three-role LCS support clique capacity g=3(t+1) and compatible rainbow triangle count
[
T=5t^3+3t^2.
]
In particular T>binom(g,3) for every t≥13, and T>g³/6 for every t≥23. The asymptotic ratio 6T/g³→10/9. Thus the previous conjectural upper bound on the critical-support triangle census is false even for genuine additive rank geometry, not merely abstract partial permutations or arbitrary common permutations without weak-order consistency.

This does **not** refute the actual feasible-count-body inequality N≤|D⁺| or any original Erdős–Szekeres statement. In fact this stock has an exact positive count-body formula below, with |D⁺|∼4t³ and N only linear. The negative theorem removes a tempting intermediate strengthening of the desired bound.

## 1. Local alternating two-role bank

A local block contains m=2t−1 labels L_1,...,L_t,H_1,...,H_(t−1). Define the ordered lists
O=(L_1,...,L_t,H_(t−1),...,H_1),
R=reverse(O),
M=(L_1,H_1,L_2,H_2,...,L_(t−1),H_(t−1),L_t).

Regarding M as a sequence of ranks in O, low terms increase, high terms decrease, and every high exceeds every low. Let f(q) be the longest increasing subsequence of the M suffix from position q (equivalently its LCS with O). Let h(q) be the longest decreasing subsequence of the M prefix ending at q (LCS with R). At the low event L_i, exactly
f=t−i+1, h=i.
At the high event H_i, exactly f=t−i, h=i.

For f, an increasing subsequence can contain increasing lows and at most one high, which must be last. The available all-low suffix attains the stated maximum; replacing its final low by a high does not improve it. For h, a decreasing subsequence can contain the decreasing highs and at most one low, which must be last. The preceding highs and current low at L_i give i terms; at H_i the i highs themselves attain the maximum. These observations give the upper bounds as well. Thus full f and h both equal t, f+h≤t+1 everywhere, and both the unit drops of suffix f (row endpoints of critical support) and unit rises of prefix h (column endpoints of critical support) occur precisely at the same t low events, with one event per L_i. For L_r end-suffix/start-prefix support, these marginal jumps are sums of support masses across that row or column; since the unweighted support is a partial permutation, each is precisely one critical endpoint.

The third pair of orders O,R is exactly reversed, with LCS length one. All local stage-order comparisons have at least one reversal, hence no pair of labels is unanimously ordered across all three stage permutations.

## 2. Three macro blocks and exact additive realization

Make three copies A,B,C of this local stock. The macro stage orders and internal permutations are

stage σ0: A(O), B(M), C(R);
stage σ1: B(O), C(M), A(R);
stage σ2: C(O), A(M), B(R).

Equivalently each block has a shared middle stage, with its predecessor stage using R and successor stage using O. Macro block order rotates cyclically. This is a common-permutation weak-order-consistent stock: within each block the two outer orders are opposite, and across distinct blocks the cyclic macro rotations give two-versus-one comparisons, never unanimity.

Here is an explicit integer additive planar point realization. Stage 0 is increasing a, stage 1 is decreasing c, stage 2 is decreasing b, where a=b+c. Number positions in O and M from zero, writing r,z for a local label's O and M positions. Put L=m+1 and K=10L². Use macro center coordinates (a,b) equal to (0,0), (2,−1), (4,3) in A,B,C respectively, multiplied by K. Add the following local (a,b) offsets:
A: (Lr,−z);
B: (z,Lr);
C: (−Lr−z,−Lr).
Set c=a−b for every resulting root.

Because each local r,z lies in [0,m−1] and L>m−1, the A internal a,c orders are O and its b-descending order is M; B internal a order is M, c-descending O, b-descending R; C internal a order is R, c-descending M, b-descending O. The macro centers have a order A<B<C, c descending B>C>A, b descending C>A>B, all with minimum adjacent macro gap at least K. Every local coordinate offset a,b,c has magnitude at most L(m−1)+(m−1)<L², so the macro gaps dominate each pair of local offsets. Hence the displayed orders hold strictly for all t, with actual real integer points (a,b) and exact additive c=a−b. There are 3m=N distinct labels. This is not a merely abstract rank stock.

## 3. Exact global LCS tables and support endpoints

For role r, let L_r(i,j) be the LCS of σ_r's suffix starting at i with σ_(r+1)'s prefix through j, using zero-based positions and cyclic stage indices. The macro end order is (E,U,V), while its start order is (U,V,E). Any common subsequence is either contained in E or contained in U,V: mixing E with either kept block reverses their macro order. If the suffix and prefix both include any E labels, they both include all of U,V, whose common subsequences concatenate and have total capacity 2t, whereas E's two local stage orders are O,R (opposite) with LCS ≤1. If either side excludes E, its contribution is zero. Consequently for every suffix/prefix threshold, the full LCS table is exactly the sum of the two local LCS tables of U and V, with the natural clippings of each threshold to the corresponding block. This equality includes empty/boundary thresholds.

Möbius mixed differentiation is linear. The two kept blocks' extended local supports therefore appear independently in their own row/column block pairs, with t atoms per block and **no support atom in E or across blocks**. In stage σ_r, the role r support has row endpoints only in its middle block U and final block V; the previous role's support has column endpoints only in its first block E and middle block U. In their shared middle block, BOTH endpoint sets are exactly the t low events of M, by §1. Other nonshared endpoint pairings within the kept blocks need not be literally shifted diagonals; no such stronger assertion is used.

## 4. Maximum joint count g

At a common threshold vector x=(x0,x1,x2), the active role r atom satisfies u_r≥x_r, v_r≤x_(r+1). For every stage, we may move its threshold into that stage's middle block without decreasing any role count. If it is below that block, every outgoing own-row atom has row at or above the middle block, so raising to the first middle position loses none of them and only gains incoming previous-column eligibility. If it is above the middle block, every incoming column atom is at or below the middle block, so lowering to its last position loses none of them and only gains outgoing row eligibility. Do this independently for all three stage thresholds.

When all thresholds lie in their middle blocks, in a given role r its first kept block U supplies its local suffix marginal f at x_r (the column threshold in the next stage's middle block already includes all U labels), and its second kept block V supplies its local prefix marginal h at x_(r+1) (the row threshold in the current middle block includes all V labels). Thus the sum of all three role counts is the sum across the three shared blocks of f+h. By §1 it is at most 3(t+1), attained at any three low-event thresholds. Therefore g=3(t+1).

## 5. Exact compatible critical-triangle census

For each role, designate its t atoms from the first kept block U as type 0 (row middle, column first), and its t atoms from the second kept block V as type 1 (row last, column middle). Across a shared stage, a previous-role column must be ≤ the next-role row. This is automatic if the incoming type is 0 (column first) or outgoing type is 1 (row last). The only nonautomatic case is a cyclic type transition 1→0, where both shared endpoints are low events in the same middle block. Their exact event sets coincide; the number of compatible ordered pairs of t events is t(t+1)/2 (closed weak endpoint inequalities).

There are eight cyclic binary type assignments for the three chosen atoms. The two constant assignments have no nonautomatic transition and each supply t³ triangles. Every one of the other six assignments has exactly one cyclic 1→0 transition, and hence supplies t·t(t+1)/2 triangles (the third atom is free). This is a disjoint and exhaustive count of triples, independent of nonshared within-block endpoint pairings. Therefore T=2t³+3t²(t+1)=5t³+3t².

Comparing against binom(3t+3,3) gives difference (t³−12t²−11t−2)/2, positive exactly for integer t≥13. Comparing against (3t+3)³/6 gives difference (t³−21t²−27t−9)/2, positive exactly for t≥23. The limiting ratio is 10/9. These are actual finite integer-coordinate counterexamples, not just asymptotic predictions.

For comparison, the simpler abstract shifted-diagonal supports S_r={(i+t,i):0≤i<2t} in length 3t stages obtain the same g,T by telescoping clipped interval counts and inclusion-exclusion of the three mutually exclusive cyclic violations i_r>i_(r+1)+t. The genuine construction above is stronger and does not rely on identifying its entire support matrices with those abstract shifted diagonals.

## 6. Exact actual positive count body

The nondecreasing clamping of §4 shows it suffices to study thresholds inside the three middle blocks. At a high event H_i, replacing the threshold by the preceding low L_i raises f by one and keeps h unchanged, so all counts are dominated by low-event thresholds. Write h_r∈{1,...,t} for the low index at stage r, so f_r=t+1−h_r. The role counts are exactly

s_r=t+1−h_r+h_(r+1).

Their downward positive integer union D⁺ has the exact inequalities

x_r≤2t for each r;
x_r+x_s≤3t+1 for all distinct r,s;
x0+x1+x2≤3t+3,
with x_r≥1.

Necessity follows by summing the corresponding s_r (the h differences telescope and each h is between 1 and t). For sufficiency put d_r=x_r−(t+1). We need h_(r+1)≥h_r+d_r in [1,t]. The proposed inequalities give each d_r≤t−1, each consecutive two-edge sum d_r+d_(r+1)≤t−1, and the whole directed 3-cycle sum≤0. Set h_j=1+max(0,d_(j−1),d_(j−2)+d_(j−1)), interpreting indices cyclically. This is the maximum weight of a directed simple path ending at j, plus 1. Nonpositive whole-cycle weight means a repeated full cycle cannot improve the maximum, so appending any directed edge preserves the asserted difference inequality; the two-path and one-path bounds give 1≤h_j≤t. This proves existence of the exact low-event count dominating x.

The number of all positive triples of sum at most 3t+3 is binom(3t+3,3). From this subtract the three disjoint sets with any coordinate ≥2t+1, each of size binom(t+3,3) after shifting that coordinate down by 2t. Within the remaining triples a pair-sum violation requires the pair sum exactly 3t+2 and the third coordinate exactly 1; its two coordinates range between t+2 and 2t inclusive, giving t−1 choices. The three such violations are disjoint. Thus

|D⁺|=binom(3t+3,3)−3binom(t+3,3)−3(t−1).

In particular the actual count body has leading 4t³, while the support-triangle census has leading 5t³. Their difference is macroscopically large. This precisely explains why a support-triangle count cannot replace the true count body in the intended sharp cubic argument. The actual count-body upper simplex bound remains valid, and this stock has N=6t−3, not a counterexample to the original N≤|D⁺| conjecture.

## 7. Replay and finite certificates

Run node check.js, compare structural JSON with control.json. The check generates the exact integer coordinates and all strict actual rank orders, independently recomputes ordinary full dynamic-programming LCS for every suffix/prefix rectangle, extracts mixed differences, checks all extracted supports and the exact shared low endpoint matches, scans all N³ threshold triples for g, examines all (2t)³ triangle candidates with their eight type counts, and independently fills the low-threshold downward body using 3D anchored-box differences and checks the exact inequality characterization. Full 75-root t=13 and 135-root t=23 coordinates are explicitly retained in the output; the exact generator covers arbitrary t. Tested t=1,2,3,4,5,8,12,13,20,22,23,24,30,40,50.

Examples:
t=13, N=75, g=42, T=11492>11480, |D⁺|=9764.
t=23, N=135, g=72, T=62422>72³/6=62208, |D⁺|=51774.
t=50, N=297, g=153, T=632500>585276, |D⁺|=514851.

This packet supersedes (by exact falsification, not silent wording changes) the earlier conjectural upper proposal T≤binom(g,3) for common weak-order or actual additive stocks. The corner surjection, rank truncation and nested-family upper theorems remain true in their stated scopes. The cyclic weighted lower and actual positive count-body lower conjectures are logically distinct and are not refuted.


**General-position supplement (root).** The displayed integer points are strict in the three required projection orders, but can have collinear triples. If ordinary planar general position is required, choose a sufficiently small rational perturbation of the (a,b) coordinates preserving every strict projection inequality and avoiding all finitely many collinearity loci. Define c=a−b afterward and multiply by a common denominator. All rank calculations, g,T and D⁺ are unchanged.
