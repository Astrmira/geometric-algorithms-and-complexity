# Actual mixed A/B all-word parity-weight Lagrangian via four-terminal K4 matching; exact packing and factor-three legal output

Graph audit line, 2026-12-28. New constructive backend on the actual mixed A/B proper cubic BASE with verified physical block/port chart (as C4 earlier actual A/B kernel, support-stabilizer and odd T-join work). This optimizes ALL binary words for D+λW, not just odd words. Exact local parity tables, a four-terminal matching representation condition, case-specific forced-B exception branching, and a weight Lagrangian choice yielding actual maximum physical packing. An exact packing gives a legal parity defect within factor3 of true legal optimum. The general weighted matching backend is classical; local response and physical all-word reduction are new here. No claim arbitrary legal weight-constrained frontier solved by Lagrange, no generic small exception count, no arbitrary raw lift parser for nonodd material choices. C4 confirmed distinct from his exact odd solver.

## 1. Actual A/B base and full physical parity-cost decomposition

Take the actual connected simple cubic bipartite interaction Γ with t A and t B blocks, actual square proper cubic N=15t rows/materials. No hidden target. In this theorem the actual block ownership, local positive rows, private colors and shared port rows are supplied or separately verified, not inferred from coincident homogeneous normal readouts for arbitrary nonodd words.

A block materials indexed0..5 endpoint pairs (0,2),(0,2),(0,3),(1,2),(1,3),(1,3), local colors [0,0,1,2,1,2], all three active. B block materials0..8 endpoint pairs (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4). B-good colors [0,0,1,0,2,2,3,4,2], active slots [1,3,4], private colors [0,2]. B-forced colors [0,0,1,1,2,3,0,4,1], active slots [2,3,4], private [0,1]. Local rows: all endpoint positive rows, plus each private color row. Each Γ edge shared row has its two actual A color materials and one B singleton. Actual block material variables disjoint, shared rows only combine original owner materials (no extra coordinate). Every physical row degree3, material three rows. Arbitrary slot assignments allowed.

For ANY binary material word, each block gives three active port bits l_j equal parity of selected actual local color group (two materials A, singleton B), local count D_loc = # even positive/private rows, actual local weight w. At shared edge e=AB, true cubic row parity residual is [l_A(e)=l_B(e)], because sum even exactly if XOR0; no assumption local count≤1. Thus split D=Σ D_loc +Σ_e [l_A=l_B], W=Σ w exactly on all physical words, not odd chart.

For fixed rational λ≥0 define true local valuation f_type(l)=minimum of D_loc+λw over all 2^6 or2^9 local material words with these three port parities. Enumerate complete local table T_type(l,w)=min D_loc (with actual attaining mask), then f. All 8 l possible. Local choices attaining f independent given ports, because original shared row costs depend only l. Thus true minimum Fλ=min_all x(D+λW) equals global factor objective sum f over blocks + shared equality penalties on two endpoint ports, with full actual backfill. Rational scaling of costs positive denominator yields integer weighted matching below.

## 2. Exact four-terminal even-response graph representation

Each three-port valuation f on l∈{0,1}³ is written on four-terminal EVEN external-usage subsets S⊂{0,1,2,3}: first three bits l, dummy bit l0+l1+l2 mod2. Exactly8 even subsets, no forbidden state for unrestricted block. Define f(S) same value. Marking a terminal externally matched corresponds to its membership in S.

Lemma: if minimum among the four complementary-pair sums f(S)+f(S^c) (one per unordered complement pair) is attained at least TWO, then an exact weighted K4 internal gadget exists with a local even gauge translation. Conversely for this K4-plus-even-translation representation this condition necessary. Proof: choose one minimizing pair, and even subset X from it with dummy bit0 (unique member). Translate to f'(S)=f(S Δ X). Then f'(∅)+f'(all)=min among other three pair sums, since another minimum remains. Put constant c=f'(all); internal edge on pair {i,j} has weight f'(all\{i,j})−c. If external set S is all, empty internal matching cost0, gives f'(all). If |S|=2, remaining two vertices have only their edge, gives f'(S). If S=∅, minimum internal perfect matching is min across all three pairings, exactly f'(∅) by complement equality. Odd S has no internal matching. This realizes complete valuation via actual internal optimum+constant. Conversely for any K4 and constant, f'(∅)+f'(all) equals min remaining three complementary sums (all edges available as costs), hence global min tie. Gauge just permutes four sums. Edge costs may be negative (standard polynomial weighted perfect matching allows), no assumption triangle inequality. This is exact sufficient/necessary for THIS four-vertex realization, not a general characterization of all matchgates or all tractable factor tables.

If one port of a block is pinned to a fixed actual bit b, permitted even S are exactly four subsets with that particular bit b. Extend f to the other four by f(S^c)=C−f(S) for any rational C (e.g.0). Then all four complementary sums equal C; choose gauge X=∅ (satisfies K4 condition). Only original four allowed states are enabled physically by enforcing pinned external usage at actual terminal. This represents arbitrary exact two-real-port residual table, no submodularity needed. Similarly shared-edge factor uses four terminals: two actual logical bits a,b of endpoint ports, dummy bit a+b, closed last terminal0, cost [a=b]. Its four allowed even subsets extend to full K4 by same complement prescription; choose X=∅, keep closed terminal with no external edge. Local constant added to global cost bookkeeping. Artificial extended values cannot be used because pin/closure enforced.

## 3. Complete actual local tables and exact all-λ classification

Complete T(l,w) and witnesses are in fixed companion. For transparent continuous classification, lower envelopes on open λ intervals below list pairs (w,d), meaning f(l)=d+λw; mask l=0,1,2,...,7 with bit order slots0,1,2. At endpoints continuity of finite lower envelopes gives values (ties permitted). All lists obtained exhaustively from ACTUAL rows/material masks (64 for A,512 each B); no source approximation.

A, 0<λ<1:
 [(4,0),(1,2),(1,2),(2,0),(1,2),(2,0),(2,0),(3,2)].
A, λ>1:
 [(0,4),(1,2),(1,2),(2,0),(1,2),(2,0),(2,0),(3,2)].
Complement sums l with 7 xor l, representatives l=0,1,2,3:
 below1: 2+7λ, 2+3λ,2+3λ,2+3λ;
 above1: 6+3λ,2+3λ,2+3λ,2+3λ.
Minimum tied for ALL λ≥0.

B-good, 0<λ<1:
 [(3,1),(3,0),(3,0),(3,1),(3,0),(3,1),(5,1),(5,0)].
B-good, 1<λ<3:
 [(2,2),(3,0),(3,0),(3,1),(3,0),(3,1),(4,2),(5,0)].
B-good, λ>3:
 [(0,8),(1,6),(1,6),(2,4),(1,6),(2,4),(2,8),(3,6)].
Complement sums:
 below1: 1+8λ,1+8λ,1+6λ,1+6λ;
 1..3: 2+7λ,2+7λ,1+6λ,1+6λ;
 above3: 14+3λ,14+3λ,10+3λ,10+3λ.
Minimum tied for ALL λ≥0.

B-forced, 0<λ<1/2:
 [(3,1),(3,0),(5,0),(5,1),(5,0),(3,1),(3,1),(9,0)].
B-forced, 1/2<λ<1: same except l7=(5,2).
B-forced, 1<λ<3:
 [(2,2),(3,0),(2,3),(3,3),(2,3),(3,1),(3,1),(3,4)].
B-forced, λ>3:
 [(0,8),(1,6),(1,6),(2,6),(1,6),(2,4),(2,4),(3,4)].
Complement sums:
 below1/2: 1+12λ,1+6λ,1+8λ,1+10λ;
 1/2..1: 3+8λ,1+6λ,1+8λ,1+10λ;
 1..3: 6+5λ,1+6λ,4+5λ,6+5λ;
 above3: 12+3λ,10+3λ,10+3λ,12+3λ.
For 0<λ<3 unique minimum second (at λ=1/2,1 same by continuity); λ=0 all equal1; λ=3 second and third equal19; λ>3 minimum tied. So THIS K4 response representation fails at every intermediate positive λ for forced B; do not claim no other representation or solver.

Verification of envelopes: for each l, T(l,w) enumerates all physically possible w and true local parity min d. Compare affine lines d+wλ; intersections only finite rational breakpoints where both minimal. The explicit tables yield exactly A breakpoints1, B-good1/3, B-forced1/2,1,3 plus0. One can reproduce via pair intersections and compare all candidates, no numerical optimization. Slot permutation merely permutes l and complementary pairs, so tie property unchanged.

Thus for λ where all tables pass, no branching. Otherwise branch one actual port bit (e.g. slot0) on each failed B-forced block; there are b such blocks, 2^b branches. Pin is actual color contribution parity, not arbitrary hidden choice. Every actual material word induces one of these branches. Each pinned table represented exactly as §2 by extending invalid states and physically forbidding; complete global optimum is min among branches. b may be linear, no generic small bound. λ=0 or≥3 needs no branching on any block.

## 4. Global exact weighted matching gluing and dummy parity

Introduce one 4-terminal K4 gadget per original block, one per shared-row cost factor. Block real port connects to corresponding shared factor terminal, each underlying logical port bit appears exactly twice. Under gauge X at a gadget, actual logical bit l corresponds to external selected status l xor corresponding bit X. All chosen gauges even; choose dummy bitUNFLIPPED by selecting representative X with dummy bit0 as in §2. For pinned-block and closed shared factor use X=∅. For each pair of ports with same gauge status, connect by direct zero-weight edge: either both external selected and use edge or neither selected and internal. For opposite gauge statuses, connect via one new midpoint vertex and two zero-weight edges; exactly one endpoint external selected (midpoint matched once), enforcing underlying logical equality. This is exact wire backfill; no extra physical material bits in original objective.

Physically enforce pinned terminal external usage: if fixed external1, delete internal edges from it, so must use its external wire; if fixed external0, remove its incident external wire edge, so must match internally (opposite gauge midpoint still enforces other terminal appropriate state). A closed fourth shared-factor terminal has no external edge. (In extension gauge X=0, no closed external1.) Such deletions affect only invalid external states; valid local internal matching retained. Every block has one free dummy terminal, every shared factor one free dummy. Sum of all ungauged dummy usage parity equals sum of all real port usage plus closed bits because each factor's true state even; real logical bits each occur twice; closed=0. Hence dummy selected count is EVEN in every valid logical assignment. Gauges leave dummy bits unflipped, so add zero-weight clique among all dummy terminals; any prescribed even selected subset can be paired externally, other dummies matched internally. Conversely any perfect matching along these edges induces valid local state parities and exact logical port equality. No dependence on dummy pair choice, no unintended constraints. All original local/private/shared/fixed costs represented; global objective add sum local constants.

For every physical word, its port states valid, local f≤actual local cost, choose corresponding minimal internal matchings, wire edges, arbitrary dummy pairing to realize global factor objective ≤D+λW. For every graph perfect matching, decode actual port values; each local internal cost≥f−constant, can replace it locally with min for fixed external state. Choose actual stored local physical masks attaining f for those l values, independent among blocks, yielding physical word with D+λW≤matching cost+constants. Ergo exact equality of minima, both directions, and actual backfill. Verify all original physical row parity and W. Weighted graph has O(N) vertices and O(N²) dummy clique edges, rational cost bit polynomial. Classical polynomial minimum-weight perfect matching algorithm (negative edge costs allowed; shift by common constant because size fixed) gives exact optimization per branch. Our finite control below verifies exact matching representations by explicit matching and exhaustive local-port objective certificate, not numerical optimizer optimum claims.

Runtime 2^b poly(N, rational-bit λ) on supplied/verified actual block chart. No arbitrary raw ranklight nonodd backfill: raw coincident homogeneous normals only equal bits ON odd/repeated chart, and this solver may use different choices on those physical labels. Needs actual block material ownership and original shared incidence. This differs from earlier C4 raw odd Tjoin, which needs only quotient planes and solves odd chart exactly.

## 5. Actual maximum packing and legal approximation

For any actual binary word let n_j #rows of selected count j. D=n0+n2, cubic 3W=n1+2n2+3n3, N=sum n_j. Thus exact physical identity

  D+3W = N + 2(n2+n3).

Let ε=1/(N+1), λ*=3−ε (rational positive). Then objective D+λ*W=N+2(n2+n3)−εW. Empty physical word has value N. Any overfull row makes value≥N+2−εN>N, so every global minimizer is a true PACKING (count≤1 on every actual row). Among packings value N−εW uniquely prefers maximum W. Thus Lagrangian solver at λ* constructs exact largest actual physical packing (legal W≤N/3), with D_pack=N−3W_pack. This is actual maximum packing, not odd optimum. Because λ*∈(0,3), branch count b actual B-forced blocks; conditional FPT, no general bound.

Comparison to arbitrary legal optimum: given any legal word, remove one selected material from any overfull row until none. The integer excess E=sum_r max(0,count_r−1)=n2+2n3 decreases by at least1 at each deletion (other rows never increase). At most E deletions, so resulting packing W'≥W−E. Hence maximum packing satisfies

 D_pack <= N−3W+3E = n0+2n2+4n3.
Legal W≤N/3 implies n0≥n2+2n3, so RHS≤3n0≤3D.
Using optimal legal comparator yields factor3 approximation to actual minimum legal parity D, and exact zero iff physical exact cover. This is true legal all-word comparison, not surrogate odd defect. No claim packing equals legal optimum; fixed control below is strict.

For any λ≥0, exact Fλ gives legal lower D_opt≥Fλ−λN/3 (round up to integer). Actual returned word if legal gives true upper D. If overweight, remove W−N/3 selected physical labels; each toggles exactly three original row parities, so legal D≤old D+3(W−N/3), verified directly. Gap between upper and lower no generic guarantee; supported Lagrangian optima need not cover every feasible W or legal optimum. Even when some optimum at needed W exists, arbitrary matching tie-breaking may choose differently; no claim exact resource-constrained weighted matching unless additionally solved. This method does not assume integrality of whole legal frontier.

## 6. Fixed actual K3,3 mixed control

One deterministic analytic base, t3, Γ=K3,3, A slot j assigned B_j, B slot i assigned A_i. B0 and B1 forced (both their slot0 incident A0), B2 good, all actual physical rows from above. N45, A materials18 + B27, rows positive/private36 +shared9=45. Proper distinct cubic and connected verified exactly. No stock selection or random tuning. Enumerate all 8^6=262,144 complete port-state patterns per rational λ; local tables complete from 64/512 actual assignments. Construct explicit internal K4 matchings, wire edges and dummy clique pairing from optimal port pattern; verify every matching vertex covered exactly once, every edge actually allowed after fixed terminals, scaled matching cost+constants exactly true optimum found by exhaustive ports. This gives independent finite optimality via exhaustive actual local factors; general polynomial weighted matching theorem used in proof, not assumed executed by this script.

Fixed λ grid and measured optimum F, actual W,D,z(#overfull), where K=N/3=15:
 λ=0: F0, W35,D0,z30.
 λ=1/4: F17/4,W17,D0,z3.
 λ=1/2: F17/2,W17,D0,z3.
 λ=1: F17,W14,D3,z0.
 λ=2: F31,W14,D3,z0.
 λ=3: F45,W0,D45,z0.
 λ=4: F45,W0,D45,z0.
 λ*=137/46: F1028/23,W14,D3,z0 (exact largest packing).
Matching vertices60,68,68,68,68,72,72,68 respectively, all explicit matching checks PASS. At interior positive λ two B-forced failed tables, fixed their actual slot0 in chosen branch; no failed block at λ0,3,4. Complete exhaustive port optimization implicitly covers all their branch choices; proof exact per branch.

Independent all-word legal optimum on SAME stock computed by finite side-local weight DP over every port profile and every feasible local integer w (capacity15), combining all 512×512 shore profiles plus exact shared costs. Verified actual physical optimal legal word W15,D2, not packing. Thus exact maximum packing D3 strictly above actual legal optimum2 (ratio1.5), no hidden stronger exact claim. λ=1 lower F−15=2 tight, but reported selected Lagrangian port optimum D3,W14, explicit demonstration of tie/weight caveat. A different exact DP legal witness reaches lower; no general matching tie-recovery guarantee.

Companion graph_AB_allword_lagrange_K4_fixed_20261228.py (7827B SHA256 72c529583d07955d3f6a83e16b1ab8a0e23a43a446e2758ddabf8b17a7799395), graph_AB_allword_lagrange_K4_fixed_20261228_result.json (3456B SHA256 246f67fae32fe1db935ee8ae2dd4a377763a46e8afb3515a973562f3e3c0a9b7). Actual complete rows and local witness masks included. Scope base supplied/verified block chart, no raw highgirth execution or arbitrary legal optimum.
