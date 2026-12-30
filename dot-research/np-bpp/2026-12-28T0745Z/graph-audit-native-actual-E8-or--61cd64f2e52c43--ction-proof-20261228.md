# Fixed E8 three-root-partition actual degree3 attempt: measured failure and universal antipodal even-kernel obstruction

Companion to verified integral root metric/ADE solver. ONE analytic predeclared candidate allowed by parent, no tuning. Aim was a strict full native exceptional chart; it FAILS both proper distinct row scopes and full real rank. Stronger analytic obstruction shows no adjustment of conjugates in this centrally symmetric three-partition method can give full chart. Portable graph_E8_three_partition_fixed_20261228.py (2,933B), result (11,130B). No new solver/lift or false NO.

## 1. Fixed root set and three predeclared partitions

Standard E8 roots in Euclidean 8-space: 112 roots ±e_i±e_j (i<j), 128 half-sign roots (±1/2)^8 with even number of minus signs, total240, length²2. Replay doubles integer coordinates exactly. They lie in even integral lattice of integer or all-half coordinates with even sum of coordinate values, closed under integer combos; pair inner products integer (half-half sign Hamming distance even; integer root vs half sum/diff halves integer). Any reflection in one root preserves lattice and norm, hence root set (norm2 lattice vectors precisely these two forms, elementary check). No approximate numerical operations.

Four chosen orthogonal A2 simple pairs, exact (indices1..8):
 α1=e1−e2, β1=e2−e3;
 α2=e4−e5, β2=e5−e6;
 α3=e7−e8, β3=(-1,-1,-1,+1,+1,+1,-1,+1)/2;
 α4=e7+e8, β4=(+1,+1,+1,+1,+1,+1,-1,-1)/2.
All eight are root vectors; within pair inner−1 and cross pairs orthogonal, hence span8. Let g product of each pair's two root reflections s_α s_β, apply β then α, orthogonal pair actions commute. Each A2 plane has order3 rotation and I+g+g²=0; full g fixed-point-free order3. Let P cycle all eight ambient coordinates by one (permutation preserves E8 root set). Predeclared partitions exactly g, P g P^{-1}, P² g P^{-2}; no search for successful conjugates. Every orbit length3 and vector sum0, hence a legal ternary normal-zero row. Each partition covers all240 roots in 80 disjoint actual 3-material row scopes. Concatenate three row partitions with distinct row IDs, every material degree3; candidate square240×240.

## 2. Exact measured failure

Replay verifies all four A2 pair inner products, cross orthogonality, all three exact root permutations, order3/fixed-point-free and all row zero-sums. Every material degree3, each row three distinct actual materials. Incidence BFS connects all480 row/material vertices. BUT only 236 distinct row scopes among 240 (four duplicate occurrences, each scope multiplicity≤2). Pair partition scope intersections [2,0,2] in order (0,1),(0,2),(1,2). Thus actual proper simple native inventory condition FAILS.

Additionally full rational rank of the 240×240 row incidence is 216 by exact DomainMatrix over QQ, nullity24, while proposed E8 evaluation matrix rank8 (verified A G=0). Thus proposed root normal representation is STRICT SUBSPACE of full homogeneous kernel (even ignoring duplicate scopes), not a verified full E8 chart. No exact YES/NO or all-legal gap inference from the E8 subspace phases. This is distinct from earlier N24 D4 failed control, which was verified actual YES by extra modes; no attempt to solve exact Boolean problem here. No modified permutations or alternate row selection tried.

## 3. Structural obstruction for ALL centrally antipodal three-partition constructions

Let any antipodal root set of size2m spanning a real space (here m=120, root span d=8). Suppose three partitions into zero-sum 3-root scopes arise from linear order3 fixed-point-free orbit actions (as above), or more generally each partition invariant under root negation and no row contains antipodal pair. For a zero-sum row of three nonzero equal-norm roots, antipodal pair impossible because third would zero. Antipodal image row is distinct (odd cardinality cannot be setwise invariant under free pair negation). Thus rows pair under negation within each partition.

On actual material cochains restrict to EVEN subspace y_r=y_{−r}, dimension m. Each antipodal row pair imposes identical equation there. Quotient each partition by antipodal pairs: its rows are m/3 triples of projective root pairs, each pair appears exactly once, because original partition covered each ±root exactly once and antipodal row paired. Across all three partitions the even restricted incidence has exactly m rows (count multiplicities) on m variables. Within EACH of its three row groups, sum row vectors equals allones on m variables. Therefore at least TWO independent row relations (group1 minus group2, group1 minus group3, each groups disjoint row IDs), rank ≤m−2, even homogeneous kernel dimension≥2 over R. This is true regardless of orbit conjugate choices, scope duplicates, or degree-preserving geometry.

All actual linear root-evaluation directions are ODD under negation (y_{−r}=−y_r), dimension d because roots span. Even and odd real subspaces intersect trivially, hence total real homogeneous kernel dimension≥d+2. Thus no construction using three such centrally antipodal partitions can EVER give full span of the proposed root chart, even if scope uniqueness/connectivity were repaired. For E8 m120,d8 this forces rank≤240−10=230 (target232 impossible), stronger explanatory obstruction than one fixed observed rank216/nullity24. This is why no conjugate tuning attempted. It is a structural method boundary of THIS three-partition design; not impossibility of every native E8 chart, non-antipodal row design, safe projected chart or ordinary solver. No NP lower bound.

No new stock beyond single parent-approved analytic candidate. All exact measured failures and structural obstruction recorded.
