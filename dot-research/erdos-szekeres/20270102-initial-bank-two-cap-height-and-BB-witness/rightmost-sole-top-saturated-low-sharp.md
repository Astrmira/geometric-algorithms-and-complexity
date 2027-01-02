# Sharp bound with all K-caps ending at the rightmost label and saturated low remainder

This new result allows the right endpoint to end genuine cups (it need not be a universal anchor). It covers all slack values K>=b+2 when the remainder has no high row larger than b. In particular it covers the entire zero-slack case in which deleting the rightmost label kills all K-caps.

Use the actual sector hypotheses and F=M+b(K-b-2), M=binomial(b+2,2). Let z be rightmost and Q=P minus {z}. Assume cmax(Q)<=K-1. Let S be its low substock c_Q<=b+1. Suppose every higher row of Q has at most b points. Then |P|<=F.

The additional high-row condition is automatic at K=b+2, since there are no higher rows. It is also automatic if S is saturated: the resulting low unique non-wide fullheight root excludes any high row with b+1 labels, as justified below. For positive slack the only possible failing row case at minimal overage is one high row of b+1 and a single missing low ideal.

## 1. Overcount forces exact saturation

The ordinary incoming cap census gives |S|<=M. There are at most s=K-b-2 higher rows, each of size <=b by hypothesis. Therefore |Q|<=F. If |P|>F, equality is forced, hence S has every ordinary outgoing and incoming ideal in [2] x [b] and each high row is full with b points.

Recall the following saturation duality, using exact incoming and outgoing ideals of S. The incoming ideal is contained in the complement of the 180-degree rotated outgoing ideal at every label: if complementary incoming and outgoing cells were both present, their witnessed common last/first edge turn would concatenate either to a cup of at least three edges or a cap of at least b+1 edges. At saturation both injective ideal families exhaust the same finite grid, and summing their sizes forces equality at each label.

Write U_j for the ordinary outgoing ideal (j,0), j=0,...,b (column heights), and U=U_b. By saturation duality, their incoming ideal first height is b, hence c_S(U_j)=c_Q(U_j)=b+1. This full c_Q row is entirely B-related. It has no wide label, where wide means a genuine two-edge Bcup starts there in Q: a wide label has no C predecessor and hence its incoming cap of b edges is entirely B. Joining its witnessed Bcup2 to that incoming cap gives either a Bcap of b+1 when the first joining turn is cap, or a three-edge ordinary cup when that turn is cup. Both forbidden.

Thus this entire row is a strict Bcap, in the order U_b,...,U_0 (which also follows from strict containment of their outgoing ordinary ideals). Their actual outgoing B heights in Q strictly decrease along that row, since any non-wide B predecessor can prepend a Bcap at the successor. They are b+1 distinct integers in [0,b], so the actual Bheight of U_j is exactly j, including U0 of height zero and U of height b. These statements are about full Q heights, not merely the low substock's ordinary ranks.

There can be at most one non-wide point of height b in Q: equal non-wide Btypes cannot have a B edge by exact outgoing B-rank separation, and the earlier fullheight point cannot have C outgoing even in the original P. Hence U is this unique root. Every higher c_Q row consists of non-wide points: a wide label has every incoming cap entirely B and thus incoming cardinality <=b+1. A full b-label higher row is an all-B cap with b distinct heights, none b; it has exactly the heights b-1,...,0 in that order.

## 2. Two actual low cap paths

For j=1,...,b write A_j=(b,j) for the low outgoing ordinary ideal, with A_0=U. The sequence A_b,...,A_1,U is an actual ordinary cap of length b: every consecutive edge has ideal difference a singleton second-column cell, hence prescribed first-edge ordinary cup rank two. Every turn into such an edge is cap by the no-four-cup condition.

Because U begins a true Bcap of b edges, it cannot have a C successor in P, so U->z is B. Triangle A_1,U,z is a strict cup. If A_1->U is C this is automatic. If it is B, the entire just-displayed ordinary cap A_b,...,U is B: a cap cannot change from C to B. Appending z along a cap turn would thus give a Bcap of b+1 edges, so the turn must instead be cup.

There is a second actual low cap of b edges with endpoints A_1 and U0, namely

    (b,1), (b-1,1), ..., (1,1), (0,0)=U0.

Every non-final prescribed first edge removes a singleton first-column cell and has cup rank one. Therefore every ensuing turn is cap. This path omits U=(b,0), and all its labels are actual S labels.

## 3. The rightmost z lies below the final height-zero endpoint of Q

First suppose s=0. Then Q=S and its final label is U0=(0,0), since the outgoing ideal of any label with a successor would be nonempty. Its incoming ideal of S is full, namely (b,b), either by saturation duality or because the full incoming ideal label must follow all others by incoming rank separation. Thus one common prescribed final edge ending at U0 supports both an actual ordinary cup of two edges and an actual ordinary cap of b edges. The latter cap is entirely B, because the final edge of any two-edge cup is B and a cap cannot change C to B. If z were above U0, the last joining turn to the B edge U0->z could not be cap (it would extend that Bcap to b+1 edges) or cup (it would extend the witnessed two-edge cup to a four-point cup). Consequently z.y<U0.y.

Now suppose s>=1. The last high row c_Q=K-1 has actual heights b-1,...,0, and forms a true Bcap q_{b-1},...,q_0. The label q_0 is the very last point in Q: a following point would be C-related from q_0 (it has no B successor), extending its cap rank beyond K-1.

The low U precedes this whole row. Otherwise its first label q_{b-1} would precede U. A B edge q_{b-1}->U would prepend to U's full Bcap because q_{b-1} is non-wide, producing b+1 Bcap edges. A C edge would extend c_Q(q_{b-1})=K-1 beyond the cap maximum. Both impossible. The edge U->q_{b-1} is B since U has no C successor, and this prepends U to the entire row Bcap by non-wideness of U. The resulting Bcap ends at q_0 and has exactly b edges.

If z were above q_0, the final joining turn q_1,q_0,z would have to be cup to avoid extending this b-edge Bcap by its final B edge. But q_1 belongs to the high row c_Q=K-1>b+1. Its witnessed maximal ordinary incoming cap therefore cannot have a final B edge (in that case the whole cap would be B and have at most b+1 vertices). It gives a true C predecessor t of q_1. The triangle t,q_1,q_0 is a C-B cup. Following it by the purported cup turn q_1,q_0,z gives a forbidden four-point cup. Hence z is strictly below q_0.

## 4. Contradiction by one lower vertex

Start with the second low cap from A_1 through U0 in section 2. When s>0, append the unique height-zero label of each high row, in increasing c_Q. Such points and U0 have actual Bheight zero, so every connecting edge is C. Their ordering follows from the strict increase of c_Q along every C edge. These C edges extend any cap, including the low cap. When s=0 no high extension is needed. Thus there is a true ordinary cap of b+s=K-2 edges in Q ending at its last label (U0 for s=0 or q_0 otherwise), avoiding U.

By section 3 the edge from that last label to z is C, so append z to obtain a K-vertex cap in P from A_1 to z, still avoiding U. But A_1,U,z is the actual strict lower cup of section 2, with the same x-extreme endpoints. Their union has K+1 convex-position vertices. Contradiction.

## Scope and remaining one-hole subcase

The additional higher-row-size premise is not silently presumed in all positive slack stocks. A row larger than b must have b+1 points and its first label is non-wide of full actual height b. Such a point is unique in Q by B-rank separation and no C out at fullheight. In a minimally overfull P of F+1 points, equality analysis of the ordinary cap census for Q gives just two possibilities: (i) the one treated here, with S full and every high row exactly b; (ii) one high row with b+1, all other high rows of size b, and S missing exactly one ideal. If S were full, its U would already be a non-wide fullheight root at c_Q=b+1 and exclude this exceptional high row. The second case is genuinely one low hole, not proved here.

This proof also does not assume that arbitrary P has cmax(P minus rightmost)<=K-1. Several possible top endpoints remain outside this reduction. All constructed upper and lower chains above are real strict chains in the given geometry, and the proof is independent of a computational search and of the external ETV theorem.
