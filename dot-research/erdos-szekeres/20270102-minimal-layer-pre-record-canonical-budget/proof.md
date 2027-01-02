# Strict pre-record capacity: sharpened safe degree-cell budget

Use the exact minimum-layer trim, new loop partner body K, disjoint lost cells L, and residual V(S)-V(B)=|K|-|L|+G, G>=0. Fix ordinary role0 increasing a,c, A its global minimum layer, B=S minus A, m=last A in a-order. The q=1 row of K contributes g1(S) wholly nonlost cells.

Let x_1,...,x_k be the strict d-prefix records of A (exactly the global F2-maximal roots). For any record x_j define b_j^- as the maximum p with a true cut in the new loop wedge W_m, a STRICTLY less than a_(x_j), and simultaneously L1>=p,L2>=1. Assign zero when none exists. Then

    V(S)-V(B) >= g1(S)+sum_{j=1}^k b_j^-.

This is sharper than using only capacities at the previous record. It pays new exact canonical atoms at all available p rows as the record threshold is reached; intermediate A and B roots may increase the pre-record capacities.

## 1. Exact new safe cells at each record threshold

For fixed p<=b_j^- choose the maximum integer q achievable at any cut in W_m STRICTLY before that record input. This integer maximum exists (the finite nonempty set of possible positive ranks has a largest element, which has a genuine witness before the threshold). Every root of the witness role2 chain has a at most the cut a, hence strictly before the record. All such roots have d<d_(x_j), because an earlier A root has smaller d by the record property and every earlier B root has an earlier A ordinary predecessor with larger d. Append the record x_j to the role2 chain. Modify cut a to a_(x_j), retain d, and set c=-a-d. The first role1 chain still fits (c threshold decreases, d unchanged), the new role2 chain of length q+1 fits (a threshold increases, d unchanged), and the new cut is in W_m since d<d_(x_j) forces c>c_(x_j)>=c_m. This yields the new pair degree (p,q+1) at a=a_(x_j).

There was no cut in W_m with this degree strictly before the record, by maximality of the chosen q. Moreover the GLOBAL simultaneous canonical min-a,max-c cut for this pair degree lies in W_m (it dominates the witness). Thus its true canonical min a is EXACTLY a_(x_j). It cannot be a lost cell, because every lost canonical a lies strictly within a consecutive A input gap, and no shrink interval contains any A input.

Each pair (record x_j, p<=b_j^-) gives a distinct cell: within one record the p coordinates differ, and between records the canonical min-a coordinates differ. Also every chosen cell has q+1>=2, so is disjoint from the already-counted entirely safe q=1 row. This proves the bound.

## 2. Closed exact critical-arc formula for b_j^-

The first record is the global minimum-a root, so b_1^-=0. For subsequent record x, let y be its preceding d-prefix record in A. Then y is the root of maximum d among ALL stock roots strictly before x in a-order: any B there has an even earlier A predecessor with larger d. At any cut a<a_x with positive role2 rank, some eligible role2 root has a_root<=a and d_root>=cut d, hence cut d<=d_y. The additive identity gives c=-a-d > -a_x-d_y. Thus every eligible role1 chain there uses only arc events with input C> -a_x-d_y and output D1<=d_y.

Conversely choose a<a_x sufficiently close to a_x that it exceeds every stock input score strictly before a_x (and in particular a_y), and that c=-a-d_y remains below all the finitely many role1 input scores strictly greater than -a_x-d_y. Set d=d_y. Then y is eligible role2, and every one of those role1 arcs with C> -a_x-d_y,D1<=d_y is active. This cut lies in W_m: a<a_x<=a_m and c> -a_x-d_y> -a_x-d_x=c_x>=c_m. Therefore the bound is attained by an actual strict-near-record cut and

    b_j^- = #{role1 critical arcs with input C> -a_x-d_y and output <=d_y},   j>=2.

The strict first inequality is necessary; equality arcs cannot yet activate at a<a_x. In particular b_j^- >= L1(c_y,d_y), recovering the previous local-record formula. It also dominates the role1 chain rank of the entire strict a-prefix of S before x. For every such prefix root z one has a_z<a_x and d_z<=d_y, hence c_z=-a_z-d_z > -a_x-d_y. All prefix roots are therefore eligible in role1 at the common near-record cut used above. In particular b_j^- dominates the decreasing-d subsequence rank of all A roots BEFORE x (in a-order), not just the rank at the preceding record.

The earlier whole-layer hook and ordinary2-chain closures remain valid. The improved prefix bound also settles, for example, an A sequence consisting of decreasing consecutive blocks of equal length m whose d ranges strictly increase from block to block: each block begins a new record, each later record's strict prefix has LDS equal to m, and the global role1 rank is at least m, so the gain is at least m times the number of blocks. No unrestricted ordinal-only layer-size bound is claimed.

## 3. Further exact safe-atom strengthening (optional direct computation)

By the independent canonical-measure identity, the multiset of kappa_S(p,q) is the multiset of compatible role1/2 pair canonical corners. Every such atom in W_m whose min a equals ANY A input is safe regardless of whether that A root is a d-record. Thus an additional (at least as strong as the strict pre-record one) computable lower bound is

    V(S)-V(B) >= g1(S) + #{(p,q) in K : q>=2, canonical min a belongs to the A input set}.

In particular ordinary nonrecord A inputs may also yield safe cells. No claim that this always pays the entire minimum layer. It is a precise geometry-sensitive strengthening using the true pair canonical measure, not merely the rank permutation of A.

## Exact replay
The checker verifies the new bounds on small exact actual stocks, recomputes b^- via critical arcs and via direct physical strict input-threshold cut tests, and uses the earlier canonical-point computation to audit safe degree cells at each record. The maximum-layer version follows analytically by the same signed reflection as before.
