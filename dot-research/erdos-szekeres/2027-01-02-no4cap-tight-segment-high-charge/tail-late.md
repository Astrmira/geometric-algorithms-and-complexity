# The late B→B crossing tail boundary pays itself

This completes the immediately-following-tail exception of the previous tight-segment high-charge theorem. Consider a late B→B stopping group Q crossing from source row y to destination B row y+1, with D=y+2, so the next row is the actual tail. Group members may be carried arbitrarily far from earlier neutral rows; all have lambda<=y, absolute e>=y+3, and occur between destination second low b1 and third anchor c1. Its general mass bound is <1/2; if tail low mass<=1/2, the tail deficit already pays it. It remains only tail low mass>1/2.

## 1. Exhaustive low tail shape

In any nonfinal tail point S<=D−1 because v>=1. For low fee<=2, E<=D+1. The actual maximum row contains only the final point, with e=E=lambda and t>=lambda−D. Thus nonfinal low points occur only in row D or D+1; in row D all lie at offsets0 or1, and in row D+1 only fee2 offset0 is possible. A late crossing forces every row D offset0 point a2 after c1 and E_a2>=D+1, hence no fee1 there (nonfinal S would be>=D, and final E would have to equal D). Fee1 at offset1 likewise impossible in tail. If both offsets0 and1 low points exist in row D, the stronger late-crossing pair-rank lemma forces second E>=D+2, impossible for nonfinal fee2. Hence row D contributes at most one fee2 (mass1/4).

If tail low mass>1/2, its only possible composition is:
(A) one fee2 in row D and the final fee1 at row D+1, E=D+1=y+3;
(B) one fee2 in row D, a nonfinal fee2 at row D+1 with E=D+1=y+3, then final fee2 at row D+2 with E=D+2=y+4.
Each has low mass exactly3/4. Indeed absent a final low point or absent a low member of row D, at most1/2 low mass is possible; if final later than D+2 it cannot have low fee.

In either composition the row-D fee2 must occupy offset1 (not offset0): if a2 offset0, then b1 and a2 have equal e=y+2, so b1→a2 type one; also c0→b1 type one, where c0 is source anchor. The row D+1 low point z has e=E=y+3. Thus c0,b1,a2,z is cup3. Also c0,q,z is cap for any q in Q (cup with type-two first edge would force e_z>=e_c0+2=y+4). Pair legality from S_c0=y requires E_z>=y+4, contradiction.

Thus only offset1 low b2 with e=E=y+3 in row D is possible in either composition. It follows c1 (same e and higher row), and the subsequent row D+1 low point a3 has e=E=y+3. Both edges c1→b2 and b2→a3 are type1 (equal e). In (B) there is additionally actual final a4, e=E=y+4.

## 2. Corridor rank pairs

Both b1 and c1 are actual destination B low members. The former is non-tight second fee2, S_b1=y; the latter E_c1=y+3. For every q in Q, b1→q type2 (q row earlier), and e_c1=e_b1+1, so b1,q,c1 must cap. Thus C_{b1,c1}=2 and pair legality implies U_{b1,c1}<=2.

For two members q_i<q_j between b1,c1, exactly one of triples b1,q_i,q_j and q_i,q_j,c1 is cup. Both cup would create a three-edge cup b1→c1, impossible; both cap would be four-cap, impossible. Let alpha_i be the actual distinct slope from b1 to q_i (GP). If alpha_i<alpha_j, the first triple is cup and second is cap, so edge q_i→q_j is type2 and e_j>=e_i+1. If alpha_i>alpha_j, first is cap so edge q_i→q_j is type1 and lambda_j>=lambda_i+1.

Let I_i be maximum number of vertices in an increasing-alpha subsequence ending at i, and J_i maximum number in a decreasing-alpha subsequence beginning at i. The pairs (I_i,J_i) are distinct: for each x-ordered pair i<j, either I_j>=I_i+1 or J_i>=J_j+1. Increase-type edges force e_i>=y+3+(I_i−1)=y+2+I_i. Decrease-type edges and lambda<=y force lambda_i<=y−(J_i−1)=y+1−J_i. Thus every fee t_i>=I_i+J_i+1.

## 3. Tail strengthens every non-record by one more fee

Every decreasing-alpha edge is type1. Each q→c1 is type1 because e_q>=e_c1. Extend a decreasing-alpha subsequence of J_i vertices from q_i by c1,b2,a3 and, in (B), a4. All consecutive turns are cups by type-one edges (the last triple b2,a3,a4 also by type1 b2→a3). Thus U_{i,final}>=J_i+2 in (A), or >=J_i+3 in (B). Both cases have U_{i,final}−E_final>=J_i−y−1.

If q_i is NOT a suffix maximum of alpha (some later q_j has alpha_j>alpha_i), the edge q_i→q_j is type2. The triple q_i,q_j,final must cap: a cup with type-two first edge requires e_final>=e_i+2>=y+5, while final e is y+3 or y+4. Therefore C_{i,final}>=2. With S_i=E_i−t_i>=e_i−t_i, pair legality implies t_i>=e_i+U_{i,final}+C_{i,final}−1−E_final>=I_i+J_i+2. Suffix maxima retain the baseline I+J+1.

## 4. Exact dyadic sum <=1/4

For fixed J, at most one suffix maximum has that J. If it has I=K, all other points of that J precede it (later ones have smaller alpha and can extend its decreasing chain, so their J is smaller); their alpha is smaller (a prior higher alpha would prepend a decreasing chain starting at the suffix maximum and give strictly larger J). Hence their I<K. Their distinct I values and extra fee give

    sum_{points with fixed J} 2^(-t) <= 2^(-J-1) [ 2^(-K) + (1/2) sum_{I=1}^{K-1} 2^(-I) ] = 2^(-J-2).

If no suffix maximum at that J, the same bound follows by summing baseline with extra factor1/2 over all I>=1. Summing J>=1 gives <1/4 for finite Q (<=1/4 sufficient). Thus the tail's low deficit1/4 pays every late stopping-group high point, even if carried arbitrarily far. No computational assumption or maximum high fee is used.

Together with the additive regular segment certificate, every late B→B stopping group now has a disjoint low-deficit payment, including actual terminal tail. Other stopping/final groups still require separate simultaneous compensation.
