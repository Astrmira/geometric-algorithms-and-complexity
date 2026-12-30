# Paid crossing-row factorization: local Gaussian radius search plus integer weight DP, sharp legal defect bound C E + 2P

2026-12-28. Graph, C3 exact energy-to-defect rounding and Gaussian support LP; C7/C4 actual paid factor/row selector and resource DP. Extends exact product box theorem to a paid RELAXATION obtained by deleting actual crossing rows. Measured local width on a true weight profile and measured physical paid row/radius mass only. No generic favorable separator.

## 1. Actual retained-row factorization and local integer weights

Let original A be N by N proper cubic positive incidence, divisible N by3 (otherwise exact YES impossible). Partition the actual physical material IDs into disjoint nonempty blocks B_j of sizes n_j. Pay every original row whose actual material scope meets more than one block, optionally pay further rows. Denote paid row count by P, retained actual rows by F. Each retained row lies wholly in one actual block; no repeated virtual row or logical label is counted as physical. For each block and integer b in [0,n_j], form rational feasible box
  Q_{j,b} = {x in [0,1]^{n_j}: all retained rows of block have sum1, sum_i x_i=b}.
Test exact LP feasibility (empty state omitted), obtain one rational feasible fallback point in every nonempty cell. The original true binary target, if any, determines integer weights b_j within these ranges with sum b_j=N/3 and a binary point in each cell. Thus dropping rows and local resource splitting does not exclude any true target. Local rows are actual retained equations, no need the full original real chart factorizes.

In a cell with n=n_j,b=b_j, center h=x-(b/n)1. Local variance energy satisfies exactly
  E_j(x)=sum_i x_i(1-x_i)=R_{j,b}²-||h||²,
  R_{j,b}²=b-b²/n.
This follows from prescribed sum, and every binary cell point attains full radius. If radius0, the cell fixed allzero/allone, energy0. For any nonempty cell E_j<=R_{j,b}². If a cell has measured small Gaussian support width w_{j,b} of this centered box, and contains a genuine binary point, C3 low-radius support theorem applies. For fixed rational gamma in (0,1/2], choose L>=c_gamma ln(2N) with w_{j,b}<=(gamma/4)R_{j,b} sqrt(L). Use exact rational Gaussian sampling and support LPs, O(log N) amplification as needed; with high probability finds a feasible local point with E_j<gamma R_{j,b}². This step needs the width and true point premise for success only, no such premise for its exact feasible output. If measured cap absent or local success fails, keep the arbitrary feasible fallback. Store the best exact rational actual energy and its local witness among all sampled/fallback points. Every stored point satisfies its retained local equations and exact local sum. No local physical rounding yet.

For all possible b cells there are sum_j(n_j+1)<=2N integer labels, so search each with its measured cap or paid fallback and then perform exact additive min-energy resource DP:
  minimize sum_j stored E_j(b_j) subject to sum_j b_j=N/3.
Cumulative integer weight states 0..N/3, ordinary convolution over block weights, O(N²) arithmetic apart from local LP sampling. Store backpointers. If no feasible total profile exists, exact NO (every exact target provides a feasible profile, all local feasibility tests exhaustive). If exists, concatenate its local real vectors into actual x in [0,1]^N, exact global sum N/3 and every retained row count1. Original paid rows may violate real count1. Verify exactly assembled retained rows and global mass. This use of exact integer local weights is essential.

Completeness on measured favorable true profile: if a true target's b_j cells each labeled good with adequate width certificate or bad paid-radius fallback, then simultaneously successful good optimizations (use union bound/amplification) yield DP output with
  E(x)<=gamma sum_good R_{j,b_j}² + sum_bad R_{j,b_j}².
No guarantee on other weight states needed; table optimization can only improve their actual attained energy. Cauchy sum R² = N/3-sum b_j²/n_j <=2N/9 whenever total weight=N/3. Thus weaker bound gamma*2N/9+(1-gamma)B_rad where B_rad=sum_bad R² on that comparator. This is a measured paid radius mass, not all material count: near-empty/full bad weight cells can have much smaller radius than size. If each chosen good cap w/R=O(sqrt(log N)) with fixed gamma, all local Gaussian sampling polynomial; if O(log N), QP. Additional verified shared actual bit branches may be enumerated, but correct-target profile premise unchanged. No need any width property in bad cells or NO.

## 2. New exact rounding identity for paid rows: no additive balance cost

For the assembled x let s_r=sum_{i in actual row r} x_i. Retained s_r=1; paid e_r=s_r-1 in [-1,2]. Because original degree3 and exact sum x=N/3, sum_all s_r=N hence sum_paid e_r=0. In particular
  sum_paid e_r² <= sum_paid (e_r+2)=2P,
using (e+1)(2-e)>=0 on [-1,2]. This means count-three excess must balance count-zero shortfall; a loose independent bound 4P is not needed.

Use actual cooccurrence quadratic U(x)=sum_r q_r with q_r=sum_{i<i' in row r} x_i x_{i'}. Summation identity
  U = 1/2 (sum_r s_r² -3 sum_i x_i²)
    = (3/2) E(x) + (1/2) sum_paid e_r².
Indeed sum s²=N+2 sum_paid e+sum_paid e²=N+sum_paid e², and 3E=N-3 sum x_i². Also
  U_paid=sum_paid q_r <= (1/3) sum_paid s_r²
    = (P+sum_paid e_r²)/3 <= P,
because q_r=(s_r²-sum x_i²)/2<=s_r²/3 by three-term Cauchy.

As in C3, pair pipage preserving exact total mass never increases U: for any two fractional coordinates transfer t from one to other within unit interval; quadratic coefficient is negative actual cooccurrence multiplicity, all other terms affine. Pick endpoint of nonincrease; fractional count reduces, and integral sum prohibits a single fractional remainder. Final legal binary y has exact W=N/3. Its physical row count histogram n_j gives n0=n2+2n3 and U(y)=n2+3n3; both parity defect n0+n2 and all-bad n0+n2+n3 <=2U(y). Therefore directly
  D(y) <= 3 E(x)+sum_paid e_r² <= 3 E(x)+2P.
No additive balancing or arbitrary trim term; retained rows need not stay exact after pipage, their contribution already counted by U.

Stronger C3 disjoint-row weighted preround: color the simple intersection graph of RETAINED actual rows with b_col<=7 colors (max degree6), or b_col<=6 when original incidence girth>6 (no K7 component, constructive Brooks, as audited C3). Choose retained color class with maximum total q_r, so >=U_retained/b_col. Since chosen rows disjoint and each has real sum1, independently select one actual member with probabilities its x coordinates, set corresponding row bits onehot. All other coordinates untouched. Every realization preserves total physical mass exactly. Same-block cooccurrence pair products become zero; all cross-block or untouched products have unchanged expected values by marginals and independent blocks, including paid-row pairs. Thus deterministic conditional expectation attains
  U_after <= U-U_retained/b_col
           = (1-1/b_col)U+U_paid/b_col.
Then ordinary pair pipage brings to legal binary word without increasing U. Consequently
  D <= 3(1-1/b_col)E(x)
       +(1-1/b_col)sum_paid e_r²+2U_paid/b_col
     <= C E(x)+2P,
  C=3(1-1/b_col)=18/7 unconditional, 5/2 when actual girth>6.
The sharp paid coefficient 2 survives the improvement because the exact zero-sum residual bound and U_paid<=P both hold. This proves the bound for parity and all-bad row counts. Exact rational arithmetic, conditional expectation and LP sampling as prior C3; no unverified rounding. If P=0 recover original feasible-box guarantee.

## 3. Fixed-gap measured consequence and limitations

On original promise YES versus every legal binary word D>=delta N, if
  C[gamma sum_good R_{j,b_j}²+sum_bad R_{j,b_j}²] + 2P < delta N
for a true target's weight profile with measured good local width caps, the local support sampling and resource DP above produce global actual exact-weight x with requisite energy, then legal y verified D<delta N. Sufficient coarser budget C[gamma*2N/9+(1-gamma)B_rad]+2P<delta N. The algorithm uses explicit measured paid row partition and local LP cell caps; physical outcome always checked. On promised NO a legal below-gap witness impossible, independent of width/sample assumptions. Under conditional class guaranteeing favorable true profile on YES, this yields one-sided randomized promise decision with amplified success; outside, failure to find witness UNKNOWN (unless exact LP profile infeasibility). A near legal output on unpromised input is not an exact solution. The local factorization is of retained affine boxes, not original true full chart; paid cross edges account for that difference explicitly. No generic small row cut, favorable weight profile or Gaussian width theorem. This is an exact algebraic composition of prior local width and actual paid selector with new sharp residual-aware energy rounding. No raw tests or general NP inclusion.
