# Local seven-row polar contradiction and sharp legal parity gap on the actual cyclic Fano carrier

Companion to graph-audit-native-actual-odd-chart-quadratic-polar-punctured-selforthogonal-affine-saturation-nonzero-support-Gauss-count-connected-cyclic-Fano-strict-first-pass-proof-20261228.md. The earlier note only proved exact NO by full parity chart. Here there is a LOCAL physical contradiction in each disjoint owner bank, and an exact stronger legal parity-gap bound from a constant-size port response table. No highgirth or arbitrary-instance claim; this is the same lowgirth analytic connected native family, no rerandomization.

## 1. Local seven-row proof valid with arbitrary other copies

One Fano copy has 7 materials indexed by nonzero p in F2³, 7 line rows. Choose fixed actual line l0 and p0∈l0. Of the seven owner rows in the full cyclic stock, six are original unchanged; seventh is l0 with material p0 replaced by foreign incoming p0 of next copy. Owner row banks are disjoint (each actual row assigned exactly once), although neighboring material labels shared. We need no constraint on other copies and no actual value assumption on incoming material.

The original left Fano code has a weight4 codeword including l0: rows have left normal h_l and choose s with h_l0·s=1; λ_l=h_l·s. It satisfies XOR of four row incidence vectors0, as line normals through any point form a line (sum0). Thus original l0 row vector equals XOR of three intact original row vectors. In any actual Boolean word odd on the SIX unchanged rows, those three parity equalities imply old l0 odd, because RHS XOR of three ones equals1. If the seventh actual modified row is also odd, subtract old l0 from modified l0 parity: all other two material bits cancel, forcing foreign p0 bit equal own p0 bit. This derives equality directly inside owner, no assumption on exterior rows.

Now all seven original Fano row parities odd, hence the copy material word has form 1+p·t, t∈F2³, by the exact additive kernel proof in mother. And modified row has equal input bit to its original row. Consequently actual all-three row count is either 7 (t=0) or 1 (t≠0, line t^⊥), never0. Equivalently parity of the seven q_r is constant1 on the actual LOCAL odd chart. Therefore it is impossible for all seven actual owner rows to be exact-one: arbitrary binary material choice in whole stock has at least one bad row in each disjoint owner. Let m number copies; Q whole number bad rows ≥m, with ZERO dependency on any global affine chart or clean neighboring owners.

For legal W≤N/3, write n_j count rows of integer selected count j. Cubic sum gives n_0≥ n_2+2n_3. Parity error D=n_0+n_2, bad row Q=n_0+n_2+n_3≤(3/2)D, since n_3≤n_0/2. Thus D≥2m/3=2N/21 on connected native N=7m, m divisible3. This is an actual fixed positive gap NO in low girth, not merely exact NO or odd-chart gap.

## 2. Stronger exact physical legal response certificate, independent of global parity

Using same cyclic family, let a be copy's own p0 material bit and b the incoming p0 bit. Let w number selected among copy's seven own materials (0..7). Define d(a,b,w) minimum actual even-row count among all 7 owner rows with these fixed own/foreign bits and w own selections. This minimum is local and permits arbitrary row defects. Every copy table enumerates only 2^7 own material words and two incoming bits. Since every owner row belongs to exactly one copy, global D=sum owner costs; W=sum own weights. For complete cycle assignment, consecutive port states match by construction: b_c=a_{c+1}. Local witness completion independent of other bits once a,b fixed; arbitrary combination of table witnesses with consistent cycle states is an actual full word.

Choose lexicographic Fano labels p=1,...,7 binary nonzero and line l0=(1,2,3), p0=1. Actual other rows are (1,4,5),(1,6,7),(2,4,6),(2,5,7),(3,4,7),(3,5,6). Complete table by w ascending (dash impossible):

 a b | w0 w1 w2 w3 w4 w5 w6 w7
 0 0 | 7  4  3  0  3  4  3  -
 0 1 | 6  3  2  1  2  3  2  -
 1 0 | -  5  2  1  2  3  2  1
 1 1 | -  4  3  0  3  4  3  0

All entries independently checked by exhaustive actual local integer count, not assuming old p0 equals foreign unless forced by local oddness. For any feasible entry, direct table inequality

  3 d(a,b,w) >= 5(3−w)+(a−b).                         (1)

This is an exact verified affine lower (dual price of weight and oriented port-state potential); integer terms with w>3 may have negative RHS, still valid. Summing over all cyclic owners cancels a−b exactly and gives for ANY binary physical word

  3D >= 15m−5W.

For legal W≤7m/3, D≥10m/9=10N/63. This sharper bound requires no clean local region and no parity projection.

Attainment for m divisible9: use 2m/9 consecutive two-copy excursions 0→1→0, then remaining 5m/9 copies self-transition 0→0. For first edge (0,1) choose w1,D3, actual own mask8 (p4 selected). For second (1,0) choose w2,D2, actual own mask3 (p1,p2 selected). For self(0,0) choose w3,D0, actual own mask42 (p2,p4,p6 selected). All masks read p1=a, and incoming bit is next actual own p1 by chosen path. Each excursion has weight3, D5, i.e. deficit3 relative two-copy all w3; self copies weight3, D0. Total weight (2m/9)*3+(5m/9)*3=7m/3 exactly legal, D=(2m/9)*5=10m/9. Actual row-by-row verification of these three local patterns establishes equality, not just relaxed optimum. Thus infinite connected N multiple63 subfamily has EXACT minimum legal D=10N/63, independent of chart. For other m divisible3 (1) still proves ceil(10m/9) lower; no universal exact rounding claim. Optional exact all m response DP: state (current own port bit, accumulated own weight) and two choices of next port; choose table allowed w; require return to starting port after m transitions, total weight≤7m/3. O(m²) states constant-size transitions, exact witness actual per table. This is ordinary finite-state cyclic DP (standard), substantive here only in actual complete local response proof and sharpened legal gap.

## 3. Scope

This is same analytic raw proper square cubic Fano cyclic carrier, connected but bounded native girth, NOT row-colored in general. No random stock, source, hidden target, arbitrary solver or lower bound. Initial-pass strict affine saturation of mother and true arbitrary-word fixedgap are now separately established; local response proof does not guarantee any chart extraction on arbitrary highgirth inventories. Complete finite response table can be reproduced with 128×2 local states. The price (1) can be checked by 28 entries. Exact attained global value for m multiple9, constructive physical near witness given.
