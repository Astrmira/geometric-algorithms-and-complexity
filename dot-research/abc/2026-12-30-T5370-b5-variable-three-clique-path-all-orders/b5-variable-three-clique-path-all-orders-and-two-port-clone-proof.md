# Full variable three-clique path circular price and a general two-port cloning gadget

## Statement

Let three old clique groups A,B,C have sizes a,b,c>=2. Join A completely to B and B completely to C, with A and C anticomplete. The old roots lie at distinct fixed positions around one disk boundary. Use the original actual physical signed matching/comparator model without direct old-old comparisons, requiring individually nonempty old traces.

The feasible circular orders are exactly, up to circular shift/reversal and exchange of A,C,

                  A^a B^{b_1} C^c B^{b_2},
           b_1+b_2=b,  b_1,b_2>=0.

Here A,C each form one contiguous block; B may be one contiguous block or two blocks, one on each intervening arc. For every such order the exact minimum paid price is

                          a+b+c-2.

This extends the earlier natural variable-size path theorem and the two-order P3[K2] price. Its upper uses a new general, logically exact two-port local old-root cloning gadget; the lower for split B is analytic and uses only force intervals and active clique rank.

## 1. Necessary circular orders

The earlier independently proved all-order pair-strip theorem for three groups with two roots each permits only AABBCC and AABCCB up to the indicated symmetries; the two endpoint groups A,C are individually consecutive in both types.

Restrict any actual realization of the larger groups to two chosen old roots in each group, by deleting unchosen old contacts and preserving the hidden bank and disk embedding. All retained old traces and conflicts remain exactly the same. If A were not contiguous, choose two A roots with at least one outsider on each of the two intervening arcs. Include those outsider witnesses in the selection of two roots in their group(s): if both are from the same group select them both, otherwise complete each chosen witness to a pair. This produces an induced pair-strip order with endpoint A separated, contradicting the previous theorem. Similarly C is contiguous. Once two disjoint A,C blocks have this property, every remaining root is in B, so B forms at most two runs, one on each intervening arc, exactly as in the displayed word.

For a single B block, the earlier natural variable path price gives the asserted result; the rest of the theorem treats b_1,b_2>0.

## 2. Two adjacent disjoint clique intervals have disjoint active coordinates in the split order

Let B_1 and B_2 be the nonempty B runs in the cyclic order A,B_1,C,B_2. Define U=A union B_1 and V=C union B_2. These are disjoint contiguous rim cliques, partitioning all old roots.

We claim no paid coordinate is active (both signs forced by some roots) on both U and V. Let its opposite forced-root sets be F_+,F_-. If both are active on both cliques, then each force set intersects both U and V.

Case 1: each of F_+,F_- contains a root of B. Such a root is universal in the demand graph. The earlier force-sign interval theorem at an opposite universal B anchor shows each of the two force sets is one circular interval in the full old order: the linear neighbor list at that anchor contains every other old root. These two intervals are disjoint. A circular interval meeting both U and V must contain both endpoints of at least one of the two consecutive rim cuts between U and V. The opposite intervals cannot both contain the same cut, since they are disjoint. As both meet U and V, they must cross different cuts. One cut is from the last B_1 root to the first C root, the other from the last B_2 root to the first A root. Therefore one force sign set contains a C root and the opposite sign set contains an A root, impossible because A and C are anticomplete.

Case 2: one sign set, say F_+, has no B root. To intersect both U,V it contains a root of A and a root of C. Hence its opposite F_- cannot contain any A/C root, since such a root would be a nonneighbor of an opposite-forcing root. It is entirely in B. Activity in U,V requires a member of F_- in both B_1 and B_2. An opposite universal B anchor makes F_+ a circular interval in the full old order, as in Case 1. But any circular interval containing a root from A and a root from C must travel across at least one of the two whole intervening B runs. Both runs contain an F_- root. This is impossible because F_+ and F_- are disjoint. The case with signs exchanged is identical. Both sets lacking B is already excluded by this same argument.

Thus U and V have disjoint active-coordinate inventories in every actual realization. The active clique rank theorem yields the lower bound

          t >= (|U|-1)+(|V|-1) = a+b+c-2.

This argument does not need to delete/contract any physical coordinate, and no assumptions on irredundance or physical SCC size enter the proof.

## 3. Exact threshold cloning of a one-port or triangular two-port old root

A local cloning operation replaces one old root by k>=1 consecutive old roots forming a clique in its former boundary interval, and preserves all its conflict relationships with other old roots. Cost k-1 private paid pairs. The new clones must have projections onto the original hidden bank equal to the original old word trace, and have disjoint traces from one another. This section states two genuine local cases.

### One-port case

If the old root requires a single literal h, use the earlier private threshold chain: k-1 private pairs p_j=0,q_j=1, clauses h OR q_1 and p_j OR q_{j+1}, and ordered clone words h,q_1; p_j,q_{j+1} for the middle roots; and p_{k-1} for the last. For h true the private bits form any monotone threshold, exactly one per clone; for h false all bits are one and no clone is satisfied. The private bank has an extension for either value of h. It is the earlier genuine tip-wedge construction from one master pole, with the clones occupying the expanded old boundary interval. k=1 requires no change.

### Two-port case and why the original comparator matters

Suppose the old root's entire direct word is the two literals a,b on distinct paid coordinates, and the original bank already entails a OR b. For k>=2 create k-1 private matching pairs p_j=0,q_j=1. Add comparators

    b OR q_1,
    p_j OR q_{j+1} for 1<=j<k-1,
    a OR p_{k-1}.

Use ordered clone words b,q_1 for the first clone, p_j,q_{j+1} for the middle clones, and a,p_{k-1} for the last clone. The private bits are nondecreasing. If a and b are both true, the two endpoint clauses are automatic and exactly one of the k monotone threshold rows satisfies each clone. If a is false, it forces p_{k-1} and hence every bit zero; the only potentially satisfied old word is the last, but it requires a, so no clone is satisfied. If b is false, it forces q_1 and all bits one; the first clone requires b and thus no clone is satisfied. If both are false their forced all-zero/all-one private assignments are inconsistent. Thus the existential projection of the new private bank to its two ports is exactly a OR b, already entailed by the original bank. No original allowed row is lost. Every clone's projected trace is exactly a and b true, and siblings have disjoint threshold rows. This matters: without the prior entailed OR clause, the gadget would add a new constraint on other words and need not preserve the old graph.

For the physically useful case here, the original two contacts and actual comparator a-b bound the triangular inner face (a,b,O) at the old rim root O, with all three vertices distinct. Expand the rim corner O into k consecutive roots. Keep a-b on the other side of the triangular wedge, and inside its expanded disk draw the spine

       b - q_1 - p_1 - q_2 - p_2 - ... - q_{k-1} - p_{k-1} - a.

Consecutive spine edges alternate actual comparator/matching edges as specified. Attach each new old root to the adjacent spine endpoints belonging to its clone word. This is the genuine noncrossing threshold-chain layout: place the spine horizontally along the inside strip of a rectangle with b and a at its two ends, and the old clones in order along the outer strip, each in the disjoint contact wedge to its two adjacent spine endpoints; transport the rectangle to the corner disk with those ports. The old a-b edge remains at the inner boundary of the expanded original triangular face (it can alternatively be removed since the chain projects to the same clause). The two outer neighboring original faces extend along the first and last clone respectively. There is no need to duplicate each old contact fan across every clone, which would generally cross. Multiple such corner operations in distinct inner faces keep disjoint interiors, so they preserve the physical disk embedding even when sharing original hidden poles. For k=1 the original root and triangle are retained.

The independent rotation replay below verifies this operation as exact local face surgery, including at a one-port corner. It directly builds the new triangular faces, four-sided faces along each matching segment, the central spine face when two ports are present, and the updated original faces and rim. This supplies a reproducible physical construction, not merely an implication-bank template.

Conditional on any original hidden model, all newly introduced private chains are independent. Since each gadget projects to either the entire original one-port sign space or the already-entailed two-port OR, combining several operations keeps the entire original hidden bank's projection unchanged. For any compatible original pair of old words, appropriate clones can choose their threshold rows independently. For incompatible originals no combination of clones can be compatible because their projected traces remain the originals. Thus every desired clique substitution and every old compatibility/conflict is preserved exactly.

## 4. A single genuine six-root base for arbitrary sizes and both B runs

Use the earlier positive four-pair stock for the nested pair order A A B C C B. Old labels 0..5 appear in that order; hidden poles 6..13 are paired consecutively:

Matching: (6,7),(8,9),(10,11),(12,13).
Comparators: (6,11),(6,13),(8,10),(8,12).
Old contacts: (0,8),(0,10),(1,6),(1,11),(2,7),(3,6),(3,13),(4,8),(4,12),(5,9).

The actual inner facial walks are
  [10,8,0], [0,1,11,10], [1,6,11], [1,2,7,6],
  [5,0,8,9], [8,10,11,6,13,12], [4,5,9,8], [8,12,4],
  [6,7,2,3], [3,4,12,13], [13,6,3].
They give a genuine plane rotation on adding the reverse old rim exterior walk. The four base pair sign integers (bit j selects the odd literal of pair j when one) have allowed rows 0,2,4,8,12,13, whose six old traces are [0,8],[4,12],[13],[8,12],[0,4],[2]. This explicitly gives every required conflict and all four A-C compatibilities. All four old roots of A and C have exactly two ports, an actual comparator between them, and a dedicated inner triangular face at the root: [10,8,0], [1,6,11], [13,6,3], [8,12,4]. The two B roots are one-port.

Expand roots 0,1 into positive consecutive clone sizes k_0,k_1 summing to a; expand root 2 into b_1 clones; expand roots 3,4 into sizes k_3,k_4 summing to c; expand root 5 into b_2 clones. The one-/two-port operations preserve all original old relations and split each clone set into a clique, yielding exactly the desired A^a B^{b_1} C^c B^{b_2} graph. The number of actual paid pairs is

       4+(a-2)+(b_1-1)+(c-2)+(b_2-1) = a+b+c-2.

Since a,c>=2 and b_1,b_2>=1, those clone sizes can always be chosen. The arbitrary fixed old rim positions of that circular order follow by a disk homeomorphism of the constructed embedding. This proves sufficiency of all listed orders and attains the lower price.

## 5. Independent full rotation and exact row controls

The replay builds the nested base from its actual edges and facial walks, then carries out the explicit local rotations/faces for arbitrary clone vectors. It validates connectedness, each directed face incidence, one cyclic vertex rotation per vertex, Euler characteristic on appending the reversed outer rim face, and the actual signed implication closures from E. For small stocks it enumerates every complete Boolean row and verifies all old traces and forces directly. The upper constructions and the analytic active-inventory lower are independent of the earlier finite search for the base positive stock (its actual rotation/model witness is embedded and revalidated).

The new exact result covers all variable three-group paths with a,b,c>=2. The cloning gadget is more general, but its two-port physical version is deliberately restricted to a genuine adjacent comparator triangular rim corner, and its logical projection requires the entailed a OR b. It is not a claim that arbitrary many-port old-root substitutions preserve planarity.
