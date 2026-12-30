# The multiscale paired-digit table itself has a six-column sign-rank-six obstruction

This identifies a concrete obstruction to exactly transferring the principal paired-digit all-threshold lower construction (main note 65, §§2–4; note 238 §2) into free three-dimensional balls. It does not rule out a different table, a weakened subset of the paired table, or the unrestricted C1 conjecture.

## 1. Exact finite certificate

Use the original paired address notation with k=12 layers, m=4 precision steps, a=k+2m=20 horizontal bits, b=k+m=16 vertical bits. A label from layer i has horizontal bits u_i,…,u_a and vertical bits w_1,…,w_{i+m}, with missing bits zero and the pairing conditions
    u_(i+2h)=w_(i+h),    h=0,…,m.
Write U and W as ordinary binary integers, with bit r having value 2^(r−1); likewise query integers S,T encode the bit strings s,t. At precision j the query hits the label iff
    floor(U/2^(i+2j−1))=floor(S/2^(i+2j−1)),
    W mod 2^(i+j)=T mod 2^(i+j).
This is exactly main note 65 formula (3), also the membership realized in note 238.

The six actual legal labels are as follows (label order fixed from 0 to 5):
- 0: layer 4, U=93824, W=227
- 1: layer 11, U=93184, W=13603
- 2: layer 12, U=92160, W=7459
- 3: layer 1, U=93741, W=3
- 4: layer 7, U=93184, W=1315
- 5: layer 1, U=93861, W=3

For each row below, the first column is the canonical key min(mask,63−mask); mask itself encodes the actual positive label set by bit i for label i. These are 32 actual queries from the paired table, not abstract tests.

| key | mask | j | S | T |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 72 | 0 |
| 1 | 1 | 0 | 93824 | 19 |
| 2 | 2 | 0 | 93248 | 1315 |
| 3 | 3 | 0 | 93824 | 1315 |
| 4 | 4 | 0 | 92160 | 3363 |
| 5 | 5 | 1 | 93824 | 7459 |
| 6 | 6 | 0 | 93248 | 3363 |
| 7 | 7 | 0 | 93824 | 3363 |
| 8 | 8 | 0 | 93741 | 1 |
| 9 | 9 | 3 | 93696 | 99 |
| 10 | 10 | 0 | 93741 | 1315 |
| 11 | 52 | 3 | 93824 | 7459 |
| 12 | 12 | 1 | 93740 | 7459 |
| 13 | 50 | 3 | 93824 | 13603 |
| 14 | 14 | 0 | 93741 | 3363 |
| 15 | 48 | 3 | 93824 | 291 |
| 16 | 16 | 0 | 93184 | 163 |
| 17 | 17 | 2 | 93840 | 803 |
| 18 | 18 | 0 | 93184 | 1315 |
| 19 | 19 | 2 | 93840 | 5411 |
| 20 | 20 | 1 | 93184 | 7459 |
| 21 | 21 | 2 | 93840 | 7459 |
| 22 | 22 | 0 | 93184 | 3363 |
| 23 | 40 | 4 | 93696 | 3 |
| 24 | 24 | 2 | 93728 | 803 |
| 25 | 38 | 0 | 93861 | 3363 |
| 26 | 26 | 2 | 93728 | 5411 |
| 27 | 36 | 1 | 93860 | 7459 |
| 28 | 28 | 2 | 93728 | 7459 |
| 29 | 34 | 0 | 93861 | 1315 |
| 30 | 33 | 2 | 93856 | 99 |
| 31 | 32 | 0 | 93861 | 1 |

Direct integer shifts and remainder checks give the displayed mask in all rows. The canonical keys are exactly 0,1,…,31. Hence for every sign pattern on the six labels, at least one of it and its entrywise negative occurs as a row. The empty positive set supplies the class of the all-equal signs.

## 2. Rank obstruction

Let A be any real 32×6 matrix with strictly nonzero entries and the above sign patterns. If rank(A)≤5, choose a nonzero column dependence c with Ac=0. Extend the signs of c on its zero coefficients arbitrarily to a full six-coordinate sign vector. By the certificate there exists a row of A whose signs either match that sign vector or are its complete negative. In the matching case every nonzero row_i c_i is strictly positive, so their sum cannot be zero; in the opposite case every such product is strictly negative. This contradicts the column dependence. Consequently the 32×6 sign table has sign rank exactly six (the upper bound six is automatic for six columns). The full paired-digit table has sign rank at least six.

For real open-ball traces on physical points p_i in R³, one can always choose strict real signs for every finite trace: if it is nonempty, slightly shrink the radius without losing any strict hit to make all misses strict; empty or full traces have strict representatives as well. For closed balls use the corresponding small radius expansion. The power-score matrix has rows
    r_q²−||c_q||² + 2 c_q·p_i − ||p_i||².
It factors through the five actual point features (1,p_i,||p_i||²), so its real rank is at most five. The six-column certified sign table is therefore impossible for arbitrary ordinary 3D balls in either boundary convention, even with unbounded radius, position, coordinate magnitude or precision. Duplicate labels offer no escape because singleton sign classes separate the six labels.

Likewise any affine halfspace representation in real dimension four factors through five coordinates including the constant, and is impossible. The rank-six witness is consistent with four-dimensional balls (which lift through six coordinates), and with the proven five-dimensional ball realization and three-dimensional open tetrahedron realization of the paired table. It does not establish the exact sign rank of the entire family beyond the certified lower bound.

In particular a direct geometry reduction preserving *all* rows and labels of this original multiscale paired-digit mechanism cannot solve free 3D C1. It would fail already on the six labels and 32 rows above. A reduction keeping only selected rows or permitting changes to the pairing construction is not excluded. The obstruction is stronger than a claim based solely on the feature-column count of one standard five-dimensional formula: it applies to **any** real representation with rank≤5, not only polynomial or named lifts.

## 3. Exact genuine geometric controls

The replay first checks each label's bit lengths, missing-bit zeros and all k,m pairing equalities relevant to it, then recomputes every displayed query mask and its antipodal class. Separately it constructs the original actual five-dimensional ball coordinates from note 65 formula (6) with L=48 and δ=8^(−2L). This is a valid size parameter because k=L/4 and k+m≤L. For every certified label/query pair it evaluates squared radius minus squared distance in exact rational arithmetic, verifies its literal formula (7), and checks strict sign and the original >1 power gap. It also independently evaluates the two strict tetrahedron inequalities of note 238 on (X_U,8^i Y_W,8^i), checking the exact four-faced geometry's membership and strict outside alternatives. Thus the hard sign table is already part of the actual geometries proved in those notes; it has no invented abstract columns.
