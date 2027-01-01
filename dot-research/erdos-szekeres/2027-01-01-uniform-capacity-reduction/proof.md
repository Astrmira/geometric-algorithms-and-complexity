# Erdős–Szekeres path dual: all heterogeneous caps reduce to uniform disjoint sequences

## Exact theorem and relation to the original problem

Use the actual planar general-position ordered stocks, endpoint chain lengths U_ij,C_ij,H_ij=U_ij+C_ij, u_j=max_i U_ij, v_i=max_j C_ij, and increasing subsequence score

    L_P(J)=u_first+sum_consecutive(H_ij−1)+v_last,   L_P(empty)=0

from experiments/erdos_szekeres_20261231/path_dual.md, main blob sha229482f1a3b2057e7ad3578695da8a31094f7b45364a28e13af52feae1321b3c. Here all lengths count edges, except H is the sum of the endpoint chains as in that source. Define h(x)=inf_{k≥0 integers}(2^(-k)+kx), so h(0)=0 and h(2^(-k))=(k+1)2^(-k), with affine interpolation between consecutive such arguments.

For a fixed q=2^s, s≥1, assume the single uniform statement (3) for **every** finite actual general-position planar stock P:

    there exist at most q disjoint increasing subsequences with total L_P≥(s+1)|P|−q.

Then for every such stock and every capacity vector 0≤m_i≤q/2 of integers, there exist q increasing subsequences J_l, including possibly empty ones and with overlap allowed, satisfying

    # {l:i∈J_l} ≤ m_i,
    sum_l L_P(J_l) ≥ q sum_i h(m_i/q)−q.                        (A)

In particular the assumed uniform statement implies the full probability target (1) of path_dual.md for every real cap vector whose entries lie in {0}∪[1/q,1/2], not merely integer grid values. It implies all lower uniform dyadic levels as well. Consequently the uniform statements (3) over all powers of two are **equivalent** to the general arbitrary-real heterogeneous-cap probability inequality in the repository. Uniform remains open; neither this reduction nor the finite controls resolve the original ES conjecture.

## A physical thin-cluster identity with arbitrary local banks

For each m_i>0 replace original center i with a small actual stock B_i of m_i points, denoted by its local labels (i,r) in x order, forming P'. Drop zero-capacity centers for this construction; write P^+ for the centers kept. A shear of P^+ makes all its intercenter slopes strictly negative, preserving triple orientations. Independently shear each B_i so all its internal slopes are positive (vacuous for a singleton). Place each sheared B_i in a sufficiently small translated, uniformly scaled neighborhood of its sheared center. Finiteness and strict center general position ensure all x-projection cluster intervals disjoint in center order, all intercluster slopes negative, and all triples from distinct clusters have exactly the old center orientations. Two points of one cluster and one of another cannot be collinear because their internal edge is positive while the cross edge is negative. Together with the internal noncollinearity this proves actual general position for P'. This is a literal realization, not an abstract rank duplication.

Write u^i_r,v^i_r and U^i,C^i,H^i for internal ranks in B_i. For i<j and arbitrary actual clone endpoints a=(i,r), b=(j,s), the following are exact:

    U'_{ab}=U^+_{ij}+u^j_s,
    C'_{ab}=C^+_{ij}+v^i_r.                                     (B)

An increasing-slope chain from a to b cannot use two labels in any cluster other than its terminal cluster: once it has an internal positive slope, a later intercluster negative slope would violate strict increase. In particular it cannot take multiple labels in the starting cluster or in an intermediate cluster. Projecting the initial portion (one label per cluster, including the first label it meets in its final cluster) gives an increasing-slope center chain since triple orientations from distinct clusters are preserved. Its number of edges is bounded by U^+_{ij}; the remaining local terminal portion by u^j_s. Conversely take a longest center cup from i to j. Choose a as its starting clone, choose arbitrary actual labels in intermediate clusters, and choose the first point of an internal longest cup ending at b as its last center representative. All successive intercluster slopes still increase by the preserved orientations; the last cross slope is negative and any first internal slope is positive, so the internal longest cup appends with strict correct turn. This realizes the sum exactly. This includes the case in which the local cup has zero edges. The decreasing-slope chain proof is symmetric: local positive edges may only occur in the initial cluster, followed by negative cross edges; take a longest initial internal cap starting at a and then the center cap all the way to b. Thus its value is exactly C^+_{ij}+v^i_r.

Within the same cluster all between-endpoint labels remain inside its x interval; hence within-cluster U',C' equal U^i,C^i exactly. Maximizing (B) over unrestricted initial/terminal labels, including those in the same cluster, gives

    u'_a=u^+_i+u^i_r,  v'_a=v^+_i+v^i_r.

For every increasing subsequence J' on P', its visited labels in each cluster are contiguous in the sequence (all cluster x intervals are strictly ordered). Project J' by replacing each consecutive nonempty cluster portion by the single center label, obtaining increasing J on P^+, and denote the local increasing subsequence in cluster i by J'_i. Then

    L_{P'}(J') = L_{P^+}(J)+sum_i L_{B_i}(J'_i).                 (C)

For every cross-cluster consecutive edge in J', apply (B) to H'−1: it is the projected center edge score H^+−1 plus the internal suffix v at the outgoing clone and internal prefix u at the incoming clone. Global first u' and last v' split in the same way. The within-cluster edge scores are unchanged. Each visited cluster's prefix, internal edges and suffix therefore comprise exactly its internal L; projected terms give L_{P^+}. The identity also holds for one visited cluster and for the empty sequence, when all terms are zero.

For any increasing J_i in B_i,

    L_{B_i}(J_i)≤sum_{r∈J_i}(u^i_r+v^i_r),

because H^i_ab=U^i_ab+C^i_ab≤u^i_b+v^i_a, so merging two singleton consecutive parts loses at least one by the −1 in each edge score. In fact the loss is at least |J_i|−1 for nonempty J_i. If q subsequences are disjoint on the actual clone stock, the sum over all q local subsequences in a single cluster is at most sum of u^i_r+v^i_r over all the original labels of that cluster.

## Exact physical prefix-length bank of any size m

Take any ordered finite full binary tree, with every internal node having precisely two children. It is realized recursively by a genuine point stock with the left subtree's x range before the right one's and all slopes between subtrees smaller than all internal slopes of either subtree. Start with actual singleton coordinates at leaves. At a node, translate the right stock sufficiently far to the right for disjoint x intervals, then sufficiently far down to make every cross slope strictly smaller than the finite internal minima. This can be done with integers on integer stocks. All mixed triples of two labels from one side and one from the other are noncollinear by slope separation, and internal stocks already satisfy general position.

For a left label, its longest incoming cup u is unchanged (all possible predecessors still lie on the left). Its longest outgoing cap v increases by exactly one: every local cap can be extended by one arbitrary point from the right, since the cross slope is smaller than all prior left internal slopes; after that crossing it cannot use a right internal slope, all strictly greater. A cap with no crossing was already local. For a right label the outgoing cap v is unchanged, whereas the incoming cup u increases by exactly one: prepend any left label before a longest right internal cup, and no incoming cup can include two left labels because their internal slope is greater than the cross slope. This includes singleton subtrees and zero-edge chains. Therefore every leaf label has u+v exactly its depth in the full binary tree.

For any m≥1 set k=floor(log₂ m). Start with 2^k leaves at depth k and split m−2^k individual leaves into two children each. The resulting m depths are k and k+1. Their sum, and hence the exact sum of u+v of this actual bank, is

    b(m)=(k+2)m−2^(k+1).

Set b(0)=0 for omitted clusters. We use these banks B_i in the thin-cluster identity. Notice that the bank can be independently sheared to positive slopes for that embedding without changing any turns or ranks.

## Reduction and exact numerical identity

Let q=2^s, m∈{1,...,q/2}. By the piecewise affine definition of h, writing k=floor(log₂ m),

    q h(m/q)=(s−k−1)m+2^(k+1)
             =(s+1)m−b(m).                                  (D)

This follows from linear interpolation between m=2^k and m=2^(k+1); at the domain endpoint m=q/2 it still holds at the lower interpolation endpoint. The formula for m=0 uses h(0)=b(0)=0.

If every m_i is zero, take all q sequences empty; their score zero is at least −q. Otherwise construct the actual clone stock P' of N=sum m_i labels. Apply the assumed uniform bound (3) to P' at the *same q*, padding empty sequences to q if needed. Project all q disjoint subsequences as in (C). Each center i occurs in no more than m_i projected sequences: each occurrence used at least one different actual clone in the corresponding original sequence; no projected sequence uses a center twice, because cluster portions are contiguous. Empty sequences project to empty sequences. The total local score across any cluster is at most b(m_i), by disjointness and the internal score bound. Therefore

    sum_l L_{P^+}(J_l)
       ≥ (s+1)N−q−sum_i b(m_i)
       = q sum_i h(m_i/q)−q

by (D). Reinstating the zero-capacity centers cannot decrease u,v,H of any projected sequence, since those ranks are maxima over all permissible intervening points. This is exactly (A) in the original stock, including the correct full-stock L semantics rather than ranks recomputed on the selected path.

## Real caps and equivalence

Give the q projected sequences equal probability to obtain the desired caps and expectation for integer grid values. If x_i=0 keep it exactly zero. If 1/q≤x_i≤1/2, it lies between two consecutive powers of two with denominator at most q (or equals an endpoint). Randomize each cap between those two endpoints with probabilities whose mean is x_i. For every realized vector the grid theorem supplies a path distribution; mix these finite distributions with the chosen endpoint-vector probabilities. The resulting margins are ≤x_i and the expected score at least sum h(x_i)−1, exactly because h is affine between the chosen endpoints. Thus for the fixed q all positive caps ≥1/q are covered. Taking every x_i=1/q' for any smaller dyadic q' gives the corresponding lower-level probability statement and then its integral disjoint path realization via the known flow integrality from path_dual.md. (Alternatively apply (A) at q with m_i=q/q' and divide the integral optimum by q using that same network.)

If (3) holds at every dyadic q, arbitrary real caps are covered directly by choosing q sufficiently large that all positive caps of this fixed finite vector are ≥1/q. No uniform positive lower bound across different vectors is needed. Equivalently one may approximate all caps from below by dyadic grids and use finite probability simplex compactness and continuity of h. Conversely the general probability inequality at equal caps x_i=1/q has precisely the uniform expected score bound by h(1/q)=(s+1)/q; the finite max-cost path flow integrality in the source document gives (3). This proves the equivalence.

## Independent native controls

The replay uses 40 capacity banks, including five all-zero and 35 nonzero actual integer stocks, q=2,4,8,16,32, heterogeneous true prefix banks and zero deletions. It creates 455 actual clone labels, verifies no-three-collinear with integer determinants, checks 4,963 within/cross rank pairs in both directions, and checks the exact score identity on 33,422 actual increasing subsequences (whole subsets for smaller banks and deterministic sampling for larger). It independently performs max-cost integral path flows on all nonzero clone stocks and projects 434 paths to check actual original scores, quota bounds, and numerical identities. The finite verification illustrates the reduction; the uniform (3) at arbitrary q is still the open mathematical obligation.
