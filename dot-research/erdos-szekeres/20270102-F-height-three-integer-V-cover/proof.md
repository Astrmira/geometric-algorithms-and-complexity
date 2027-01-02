# Exact integer physical V-cover for F-order height at most three

## Scope

For actual stage-injective zero-sum-plane scores (a,c,d), the ordinary role-0 order has a and c increasing; its complementary F_0 order has a increasing and c decreasing. Let the true opposite-role critical arcs be g=(C,D) and h=(E,A). Their physically compatible pair D≤E has the canonical **V** rectangle of eligible roots

    a≥max(A,−C−E),  c≤min(C,−A−D).                         (1)

The sum of ordinary longest-chain heights over these V rectangles equals the feasible-critical-triple volume V. The corresponding **J** rectangle from actual lower/upper witnesses is smaller or empty. A root assigned to a V bucket contributes one valid chain member if all roots assigned to that bucket are ordinary-comparable. Thus an integer such assignment gives V≥|P|.

**Theorem.** If F_0 has height at most three, there is a complete integer ordinary-chain assignment in the actual V pair buckets. In particular V≥|P|. Equivalently the ordinary role-0 width is at most three. This is distinct from ordinary height three; no claim is made for general double-witness J at F-height three. The earlier F-height-two J theorem gives both counts there. All statements rotate.

## 1. Universal bucket and monotone restrictions

The global maximum-c root y and minimum-a root x give the true loops g0=(c_y,d_y), h0=(d_x,a_x) and d_y≤d_x. They have actual witnesses y,x for full-stock eligibility and form a universal bucket b0 in J and V. For any actual set U, write L^V(U) for the set of V pairs whose rectangle includes all U; this is the list at the fixed corner f=(min a(U),max c(U)). L^J(U) similarly. Empty U is not needed.

The previous northwest-corner theorem gives |L^J(U)|≥k+1 if k roots form an F-chain strictly before the entire corner (all a<min a(U), c>max c(U)). In particular each root of F-ending rank r has at least r J and hence V buckets. Also L^V(x)⊆L^V(y) when x precedes y in F, and on any ordinary chain each single bucket's set of eligible roots is an interval in its order; both follow directly from the two rectangle inequalities.

We use the established **injective V canonical bucket transport under true supplying-rank dominance**: for each actual substock, its V pairs inject into full V pairs with rectangle containment. In particular the number of pairs eligible for a fixed corner, or in the union of the lists of two fixed corners, cannot decrease on enlarging the stock. This is a statement about V; the analogous J union assertion is false and not used. Since actual J pairs are a subset of actual V pairs, any count from substock J is a valid lower bound for full V lists and their common-corner or union counts by this injection. The J substock count itself needs no metric magnitudes: for f=(a,c), list the pairs satisfying

    D≤E, A≤a, C≥c,
    ∃p: a_p≥A, c_p≥c, d_p≥D,
    ∃q: a_q≤a, c_q≤C, d_q≤E.                             (2)

These are just intersections of three coordinate order comparisons. Actual zero sum only ensures these J pairs are also physically V-feasible. The finite calculations below may use all pair-consistent permutations rather than checking their realizability: every actual stock has no pair increasing in all three coordinates. Normalize a-order to labels; a c,d rank combination is retained precisely if i<j and c_i<c_j implies d_i>d_j. This is a necessary superset of actual orders.

## 2. Three finite structural lemmas

Write the nonbase list of a root as its V list with the universal b0 removed. When we speak of two disjoint nonbase lists, all following intersection counts refer to their common-corner list (not their union). If two such ordinary-comparable roots have a common F predecessor, the northwest-corner theorem gives at least two common J pairs, hence at least two V pairs, contradicting the disjoint nonbase lists. Therefore each F predecessor of either such root is not an F predecessor of the other.

### Lemma A. No triple packing of nonbase lists on a nonminimal ordinary chain

Let y,v,w be ordinary-increasing roots, every one F-nonminimal, and suppose their three nonbase V lists are pairwise disjoint. Select F predecessors p,q,r respectively. They are distinct and none precedes another of y,v,w by the preceding observation. The necessary two-coordinate orders of these six roots are exactly

    a-order: p,y,q,v,r,w;
    c-order: y,p,v,q,w,r.

Indeed the earlier predecessor p is below y in a and above y in c, but not F-before v, so c_p<c_v; q F-before v but not y implies a_q>a_y. The identical pairwise argument yields the displayed strict block orders. Between any two consecutive two-root blocks, all a and c increase, so every d in the earlier block strictly exceeds every d in the later. The only possible d permutations are the 2^3 internal two-point orders.

Compute the true J opposite banks on this six-point substock and use (2) at each of the three common corners (y,v),(y,w),(v,w). The complete eight-row table below uses d ranks in a-order; the three entries are the respective common J pair counts:

    4,5,2,3,0,1 : 2,2,2
    4,5,2,3,1,0 : 4,4,4
    4,5,3,2,0,1 : 4,2,2
    4,5,3,2,1,0 : 4,4,4
    5,4,2,3,0,1 : 1,1,2
    5,4,2,3,1,0 : 2,2,4
    5,4,3,2,0,1 : 2,1,1
    5,4,3,2,1,0 : 2,2,2

Each row has a common J count≥2, which transports to the full physical V lists and contradicts the pairwise disjoint nonbase hypothesis. The small exact checker below independently reconstructs all three critical banks (only the two supplying banks are used).

### Lemma B. A tight top cannot have two middle predecessors with disjoint nonbase lists

Let y,v be ordinary-increasing F-nonminimal roots, both F-before x. Suppose y,v have disjoint nonbase V lists. Select distinct private F predecessors p,q. As before the four a and c orders are forced; x has larger a and smaller c than all four. The five-point substock has

    a-order: p,y,q,v,x;
    c-order: x,y,p,v,q.

There are exactly 20 pair-consistent d orders (two independent internal orders in the first two blocks, all d of first block above second, and five possible positions for d_x). In the exact replay, 18 have at least four J pairs eligible for x. The only other two are d=(2,3,0,1,4) and d=(4,3,2,1,0); both have three J pairs at x and at least two J pairs at the common corner of y,v. Transport implies the latter contradict disjoint nonbase V lists. Hence in the actual full stock disjoint-nonbase middle predecessors force |L^V(x)|≥4. In particular if a top has exactly three V pairs including b0, any two of its F-nonminimal predecessors have a shared nonbase color.

### Lemma C. Opposite forced tight tops cannot have the same three V colors

Suppose y,v are ordinary-increasing F-nonminimal roots with disjoint nonbase V lists. Let x be F-after y but not v, and z F-after v but not y. Then it is impossible for x,z to have an identical V list of exactly three pairs. Select private F predecessors p,q as above. All six roots are distinct (the intended application has y,v rank two, x,z rank three, p,q lower ranks). More generally this lemma assumes these six labels are distinct. The strict orders force

    a_p < a_y < a_x < a_v < a_z,  with a_y<a_q<a_v;
    c_x < c_y < c_z < c_v < c_q,  with c_y<c_p<c_v.

Thus q can be inserted before or after x in the displayed a sequence, and p before or after z in the displayed c sequence. To verify the inequalities: since x is F-after y, c_x<c_y and a_x>a_y; its not being F-after v implies a_x<a_v. Similarly z F-after v has a_z>a_v, and its not being F-after y implies c_z>c_y. The remaining strict bounds are the private predecessor conditions.

For the resulting four (a,c) order types the exhaustive pair-consistent d compiler has 160 states. In all but five states either x or z has at least four J pairs, or y,v have at least two common J pairs. The five residual states (listed in native.json) have J union counts of x,z equal to 4,4,5,4,4 respectively. Thus in every state at least one of the following holds in the actual substock:

    |L^J(x)|≥4, or |L^J(z)|≥4, or |L^J({y,v})|≥2,
    or |L^J(x)∪L^J(z)|≥4.

Every alternative contradicts the full-stock hypotheses by the injective V bucket transport of §1, including the last union alternative. Note carefully that a J union count is used only in the substock and transported as V-compatible distinct pairs; we do not assert any J-union monotonicity.

## 3. Construct the full integer V cover

The F-ending rank layers 1,2,3 are each F-antichains, hence ordinary chains. Give the rank-one roots b0. Call the rank-two layer M (middle), the rank-three layer U (top). Each middle nonbase list is nonempty. Along M every bucket is eligible on an interval. Greedily cover all middle positions with nonbase buckets: at the first remaining position choose a bucket reaching the farthest last middle position, cover its contiguous run, then repeat. The first positions of successive greedy runs have pairwise disjoint nonbase lists: if some bucket covered two run starts, its interval would reach the later start and the earlier greedy maximum would not have stopped before it. By Lemma A there can be at most two greedy runs. Denote the one or two chosen extra colors by A (and B). Thus every middle root can use at least one of these same at most two pair colors. If only one is used, any top root has ≥3 V pairs including b0, and can choose another extra color. If no rank-three layer exists the earlier height-two theorem applies.

Assume two colors A,B are used. For any top x not having V list exactly {b0,A,B}, the rank≥3 bound gives a nonbase color outside {A,B}; assign it that color. Such assignment cannot conflict with middle or minimal roots. Call the remaining tops tight. Their rank-two F predecessor sets are nonempty, and every such predecessor's nonbase list is contained in {A,B} by nesting. By Lemma B that predecessor set cannot contain both an A-only middle root and a B-only middle root. Thus either all its middle predecessors allow A, or all allow B, or both. In the first two cases a top is said to force A or B if it has a predecessor allowing only that color. To leave an unused extra color for a tight top, we intend to color all its middle predecessors by the same allowed color.

There cannot be one tight top forcing A and another forcing B. Otherwise select their respective middle witnesses y,v allowing only A and only B; they have disjoint nonbase lists. Orient their ordinary order so y precedes v (exchange color names and top roles if necessary). Each top is F-after its own witness but not the other's, by Lemma B. Choose private F predecessors p,q; all six labels distinct since their F ranks are 1,2,3 respectively and private predecessors cannot coincide. Lemma C rules out identical three-color lists of the two tight tops. This argument does not require their middle predecessor intervals to overlap.

It follows that all forced tight tops, if any, force the same color, say A; if none are forced choose A anyway. Assign A to every middle predecessor of any tight top. Those predecessors all allow A: a failure would force B. Assign any A/B color permitted by its list to each remaining middle root. Assign B to every tight top. A tight top has no middle predecessor colored B; the other tops use a color outside {b0,A,B}. No same-color pair across middle and top is F-comparable, since F-ranks strictly increase along comparisons and all relevant predecessor conflicts were excluded. All within-layer pairs are ordinary. Base b0 is confined to minima. Therefore every color class is an eligible ordinary chain. This proves the integer V-cover and the claimed count inequality for F-height at most three.

## 4. Exact replay

The mandatory finite proof parts are the eight, twenty, and 160 states above, not statistical evidence. Native.js enumerates every permutation of each fixed (a,c) order subject only to pair-consistency, calculates each opposite-role critical bank by complete exact rectangular longest-chain tables and mixed differences (requiring each difference 0 or 1), then computes the real-witness list (2) and every required intersection/union. It rejects any residual failed lemma. The 8+20+160 enumeration is tiny, self-contained and has no solver dependency. As a secondary deterministic control it also constructs the exact greedy/recoloring assignment of §3 on 908 actual stage-injective F-height-three integer stocks among 4,000 samples; all 6,600 roots verified eligible and same-color ordinary, with both forced-color branches exercised. These random controls are not needed for closure of the proved subclass. Run 'node native.js'.

Dependencies: F_series_ordinary_chain_full_J_cover_final (local northwest-corner supply); F_height_two_integer_J_cover_final (universal base and prior F-height-two result); critical_rook_dominance_canonical_bucket_transport_final (injective V rectangle transport). This is an unrestricted theorem **within F-height≤3**, not a proof for arbitrary F-height or a proof of the stronger J count at height three. It does not depend on the 200k separate empirical J controls.
