# Sharp dimension five for the original paired-digit all-precision table: a seven-column sign-rank-seven certificate

This strengthens the previous rank-six obstruction. The paired address construction of main note 65 itself requires Euclidean ball dimension at least five for exact representation, and the existing five-dimensional construction achieves that dimension. This is specific to the original paired table; it does not contradict the separate four-dimensional all-threshold ball construction of main note 93, nor decide the unrestricted free 3D C1 problem.

## 1. Explicit certificate inside the original paired table

Take k=14 layers and m=8 precision steps, so a=k+2m=30 and b=k+m=22. The original address rules from note 65 are:

* at layer i horizontal bits u_i,…,u_a and vertical bits w_1,…,w_{i+m}, missing positions zero, with u_(i+2h)=w_(i+h) for all h=0,…,m;
* query (j,S,T), where ordinary binary integer encodings put bit r at 2^(r−1), hits iff
    U>>(i+2j−1) = S>>(i+2j−1),    W mod 2^(i+j) = T mod 2^(i+j).

Use the seven genuine legal labels, indexed 0 through 6:
- 0: layer 1, U=748776219, W=405
- 1: layer 1, U=748773691, W=405
- 2: layer 14, U=748773376, W=3553685
- 3: layer 4, U=748780640, W=405
- 4: layer 13, U=748777472, W=555413
- 5: layer 10, U=748777472, W=100757
- 6: layer 9, U=748768000, W=6549

The accompanying certificate.json is the complete finite integer certificate: 64 actual queries, each row giving j,S,T,mask. Here bit i of the 7-bit mask is one exactly when label i is hit. For easier auditing the certificate rows are ordered by min(mask,127−mask), which takes the 64 consecutive values 0,…,63. Thus each complementary seven-sign class is represented by some actual query. The empty/full class is included via an actual empty mask. The exact replay verifies all 448 label-query signs using only the literal bit rules.

## 2. Sign rank seven, and the dimension lower bound

For any real sign-realizing 64×7 matrix A of this certificate, a nonzero column dependence c would give a vector of signs on its nonzero coordinates. Extend them arbitrarily over the zero coordinates. One of this full sign pattern and its negative is a certified row, whose product with c then has all nonzero terms strictly of the same sign. Its scalar product with c cannot vanish. Hence no nonzero column dependence exists, and the sign rank of the 64×7 certificate is exactly seven (the upper bound by seven columns is automatic).

Every finite ordinary open-ball trace can be realized with strict hits and misses by slightly adjusting its radius; the same is true of closed balls using the opposite adjustment, and trivial full or empty traces have strict representatives. For balls in R^d the signed power-score matrix factors through the d+2 point features
    (1, p_1,…,p_d, ||p||²).
Thus its real rank is at most d+2. Sign rank seven forces d≥5. The conclusion is independent of coordinate precision, point spread, ball-centre/radius bounds, or the particular embedding formula. It also rules out arbitrary affine halfspace realization in R^5, whose score rank is at most six. Labels cannot be made coincident as an escape because the singleton complementary classes distinguish all seven.

The original note-65 formula (6) realizes the entire paired table for these k,m with genuine open balls in R^5 (choose L=56, so k=L/4 and k+m≤L). Therefore for this full table the sign rank is exactly seven and the minimum Euclidean-ball realization dimension exactly five. This is a dimension-sharp obstruction to direct transfer of that combinatorial mechanism, not just a lower bound on the feature count of one formula. The three-dimensional open tetrahedra from note 238 still realize the same table by a conjunction of four inequalities, which is not a single affine or ball score.

## 3. Persistence and scope

Every larger k'≥14,m'≥8 contains this same subtable by zero-padding the U,S addresses, retaining all original read prefixes, and completing any newly required paired w bits outside the old read range from their u partners. For an arbitrary consecutive 9-level shift or an odd-step scaled copy, the earlier shifted-paired-certificate proof applies verbatim with base dimensions k₀=14,m₀=8 and seven label types rather than six: its bit-index maps and below-read/above-read repairs do not depend on the number of labels or rows. Consequently the dimension-five obstruction persists within those local precision windows and admits arbitrary hidden-bit label and unused-read row replicas. With B_c,B_r replicas per label and query type, respectively, deleting d_c columns, d_r rows and changing e within-bank signs cannot break every intact certificate unless d_c/B_c+d_r/B_r+e/(B_c B_r)≥1. The equivalent within-bank fraction bound has constants 7,64,448. These are local witness-bank robustness statements, not uniform error fractions for the entire gigantic table.

This does not rule out altering the combinatorial paired-digit equality mechanism, discarding some of its original labels or ranges in a controlled way outside the witness banks, or using a different multiscale geometry. The actual free-four-dimensional all-scale construction in note 93 uses a different strip-table family and is consistent with this obstruction.

## 4. Exact actual geometric controls

The replay validates the original addresses, all paired bits, missing-bit conventions, and all 64 antipodal classes. It independently computes the literal actual five-dimensional sphere-point score from note 65 formula (6), verifies its equation (7) and strict >1 power gaps for every certified label/query pair. It also checks both strict inequalities of the actual bounded three-dimensional tetrahedron from note 238, with every rejected label strictly outside its closure. These are real geometry checks, not only a synthetic sign matrix.
