# Integer and fractional J-chain assignment transport under supplying-rank dominance

## Scope and statement

Work in a finite actual stage-injective zero-sum score plane (a,c,d), and fix missing role 0. A bucket is a pair of supplied role-1 and role-2 arcs g=(C,D), h=(E,A), with actual witness stock W. Its refined double-witness J rectangle is empty if D>E or either witness set

    S={p∈W:a_p≥A,d_p≥D}, T={p∈W:c_p≤C,d_p≤E}

is empty. Otherwise it consists of all roots in

    a≥max(A,min_{p∈T}a_p),   c≤min(C,max_{p∈S}c_p).          (1)

An eligible chain is any ordinary role-0 chain (strictly increasing a and c) contained in the rectangle. Empty chains are always allowed, even for incompatible pairs. All scopes can be rotated.

**Theorem.** If one enlarges the actual witness stock and/or replaces either supplied partial rook bank by one dominating its rectangular prefix counts, every old integer assignment of roots to eligible chains in distinct buckets can be transported to eligible chains in the new buckets while retaining all roots. More generally the full Minkowski sum of their chain-incidence polytopes is contained in that of the new buckets: for any family of probability distributions on old eligible chains, one on each old bucket, there are new such distributions whose sum of inclusion expectations at every root is exactly the same. This is exact coefficientwise containment on any fixed root stock. In particular any feasible fractional cover on a substock transports to the larger true supplied banks and witness stock, still covering the old roots. Newly added roots are not asserted covered.

This is stronger for J than mere rank support monotonicity, but weaker than injective bucket-rectangle domination (which is false for J; the fixed-list union counterexample illustrates why). It does not require integer assignment to survive without repartitioning chains.

## 1. Rectangle relation for each padded-rook move

Use the earlier proved partial-rook prefix dominance decomposition into arc addition, single wedge expansion (larger input or smaller output), and two-arc switch from crossed (u_s,v_s),(u_l,v_l), u_s<u_l,v_s<v_l, to loose (u_l,v_s) and tight (u_s,v_l). Keep the opposite bank and actual witness stock fixed during each move. Witness-stock enlargement can only increase every eligible rectangle, and addition leaves all old buckets unchanged. A single arc expansion weakens every defining coordinate or witness inequality, so the old bucket can be renamed to the expanded one.

For a role-1 switch with h=(E,A) fixed, write

    α(C)=max(A,min{a_p:p∈W,c_p≤C,d_p≤E}),
    β(D)=max{c_p:p∈W,a_p≥A,d_p≥D}.

The empty-set conventions are as in (1); where defined α is nonincreasing as C increases and β nonincreasing as D increases. A bucket has rectangle a≥α(C), c≤min(C,β(D)). Suppose the two old crossed arcs are (C_s,D_s),(C_l,D_l) with both thresholds strictly increasing. If both old pairs are compatible and both have nonempty witness sets, the loose and tight pairs also have nonempty witness sets: the loose uses the larger T set and larger S set, and the tight inherits T from the old smaller-C pair and S from the old larger-D pair. Both D_s,D_l≤E. Their thresholds satisfy

    a_loose=min(a_old1,a_old2),
    c_loose≥max(c_old1,c_old2),
    a_tight=max(a_old1,a_old2),
    c_tight=min(c_old1,c_old2).

Indeed a_loose=α(C_l), a_tight=α(C_s), and min(C_s,β(D_l)) equals the minimum of min(C_s,β(D_s)) and min(C_l,β(D_l)). Thus the loose rectangle contains the coordinatewise bounding hull of the two old rectangles, and the tight rectangle equals their intersection as subsets of the plane (after intersecting with actual eligible stock roots the same set equality holds). If only one old pair has both compatibility and nonempty candidates, the loose pair is guaranteed to have these too and contains its full rectangle by the monotone weakening in both arc coordinates; the other old bucket is empty. If both old buckets are empty there is no eligible nonempty chain to transfer. This covers incompatibility and empty witnesses, not just rectangles with no actual roots.

For a role-2 switch keep g=(C,D) fixed and write

    α(E)=min{a_p:p∈W,c_p≤C,d_p≤E},
    β(A)=max{c_p:p∈W,a_p≥A,d_p≥D}.

A valid rectangle has a≥max(A,α(E)), c≤min(C,β(A)), with α nonincreasing as E increases and β nonincreasing as A increases. For crossed (E_s,A_s),(E_l,A_l), the loose (E_l,A_s) contains their bounding hull and the tight (E_s,A_l) is their exact intersection, because max(A_l,α(E_s)) is the maximum of the two old a thresholds and min(C,β(A_l)) is the smaller old c threshold. The same candidate-set inheritance and compatibility argument applies (now compatibility E≥D). If just one old valid rectangle, it is contained in the loose; if neither, no nonempty old chain exists.

Thus the only new step beyond direct renaming is the replacement of two old eligible rectangles by a rectangle containing their bounding hull and their exact intersection. Distinct opposite arc labels are independent groups, so this can be done for each fixed opposite arc without any cross-group collision.

## 2. Two-chain uncrossing, including multiplicities

Let the old rectangles be R1={a≥a1,c≤c1}, R2={a≥a2,c≤c2}, with old ordinary chains X,Y. If one rectangle contains the other, assign the old chain from the smaller rectangle to their intersection and the larger to the hull; the same is true at equal thresholds. Otherwise relabel so a1<a2 and c1<c2. They are genuinely crossed in the two threshold coordinates. The desired loose hull is {a≥a1,c≤c2}; the tight intersection is {a≥a2,c≤c1}.

Choose a sufficiently large closed auxiliary rectangle, with bottom strictly below all chain vertices and c1,c2, right strictly above all chain vertices and a1,a2, and left/top beyond all specified endpoints. In it connect (a1,bottom) along the ordinary increasing chain X to (right,c1) by piecewise linear coordinatewise nondecreasing segments. This is possible because X lies in R1 and its successive roots strictly increase in both coordinates. The chain can be empty; then use a direct nondecreasing path between the two boundary points. Do likewise for Y from (a2,bottom) to (right,c2). Their two endpoint pairs alternate on the auxiliary rectangle boundary in cyclic order (a1,bottom),(a2,bottom),(right,c1),(right,c2), with all four endpoints distinct. Therefore these paths intersect (the familiar planar crossing lemma, following by Jordan separation; boundary-touching paths can be approximated inside except the fixed distinct endpoints if necessary, and if the original compact paths were disjoint their positive separation would preserve disjointness under approximation). Choose an intersection and exchange the suffixes of the two paths there. The resulting coordinatewise nondecreasing paths join bottom a1 to right c2, and bottom a2 to right c1, respectively: exactly the loose and tight rectangles.

Every original root occurrence belongs to one of the former prefixes or exchanged suffixes. If the original chains are disjoint and an original root lies at the chosen crossing, retain that occurrence just once in either resulting path incident at the crossing. If there is a common actual root, choose the crossing at such a root instead: put one of its copies at the junction of each new path. Every other shared root lies before that chosen common root on both original chains, or after it on both, because their strict orders agree. Its two old occurrences therefore also remain one copy on each new path. No resulting path contains two copies of a root within the same chain. If the original chains are disjoint but the crossing is not a root, every root occurrence is retained by the exchange, exactly once. For shared roots not at the crossing this shared-root argument avoids any ambiguity about copy assignment. The roots on each resulting path are coordinatewise nondecreasing in path order; distinct actual roots have distinct a and distinct c, so every consecutive distinct root pair in that new chain strictly increases in both coordinates. Hence both resulting collections are valid ordinary chains, conserve the complete original multiset of root occurrences, and meet the loose/tight bounds. This is a geometric proof of the discrete tail switch; no root interpolation or new root is part of the chains.

The corresponding discrete reconstruction is also elementary: scan the two ordered root sequences for their indices before/after a suitable crossing, concatenate the first prefix with the second suffix and vice versa. If there is a common root, split both just after that copy. Either the first or second concatenated sequence is the loose one. The proof above guarantees suitable index choices, which can be found even by trying all pairs of split indices if desired.

## 3. Transport of all chains and their convex hulls

Apply §2 for every affected opposite label at each two-arc switch. In the one-valid-old-bucket case its chain goes to loose and the other new bucket stays empty; no old occurrence from an incompatible/empty rectangle can require transfer. If both valid rectangles but one assigned chain is empty, the same tail argument (or direct inclusion) still applies. Unaffected chains remain fixed, and pair labels from distinct opposite arcs never collide. Thus the operation preserves the entire multiset of all assigned occurrences on the fixed actual root stock. In particular if the roots appeared exactly once in the old integer chain assignment, they still appear exactly once in the resulting assignment. Repeating along the finite prefix-dominance sequences for either or both supplies proves integer transport; enlarging witnesses before or after is monotone.

For the fractional assertion, every bucket has finitely many eligible chain incidence vectors (include the empty chain). A point of the corresponding Minkowski sum is specified by one probability distribution per bucket. For a two-bucket switch take their independent joint product distribution. For each sampled ordered pair of chains perform the deterministic uncrossing choice of §2, using any fixed ordering of the finite possible outputs to resolve nonuniqueness. The output marginals are distributions on the two new buckets, and for every root p the pointwise sum of its two output membership indicators equals the sum of its two input indicators, by the occurrence conservation just proved (including when p appeared in both). Taking expectation under the product law shows that the sum of the marginals' inclusion probabilities is unchanged. One can discard dependencies between buckets after the move: the Minkowski sum records only marginal expectations, not joint couplings. Apply this for each fixed opposite label separately, and take empty-point distributions for new unused buckets. Composition gives exact containment of the old Minkowski sum in the new one. No rounding or integral-to-fractional inference is assumed.

## 4. Reproducibility and exact controls

Native.js independently reconstructs both actual prefix rank banks of sampled substock/stock via exact integer rectangular longest-chain DP and mixed differences, generates the padded-rank-dominance swap path, and maintains sampled eligible chains in every bucket. It explicitly checks the loose dominates both valid rectangles, the tight equals their intersection whenever both are valid, the one-/zero-valid cases, and the entire multiset of actual root occurrences and strict chain eligibility after every move. The old chains are sampled independently across buckets, so shared roots and empty chains occur. The implementation uses exhaustive discrete split indices if direct containment transfer fails. Two separate crossed-rectangle controls force a tail exchange, one with a shared root whose two copies are checked retained. All arithmetic on actual scores is exact safe JS integer arithmetic.

The frozen result has 1,500 actual integer stocks and all 4,500 cyclic rotations, 37,144 projected role moves (including invisible steps), 3,167 fixed-opposite swap groups, 2,373 both-valid / 333 one-valid / 461 zero-valid rectangle cases, 61 actual forced tail exchanges including one with shared root copies, 31,924 initial root occurrences including 8,735 roots used in multiple old buckets, and 41,644 complete incidence/eligibility checks. These data only test the exact transport theorem. Run 'node native.js'.

Dependency: critical_rook_dominance_canonical_bucket_transport_final, manifest d0b8a18026a3eaf77dd00d706dd64fc5991e83decfdb1ddc0e1b5ca98479f940 (prefix decomposition and previous elementary NE path crossing idea). The present application to J, exact intersection identities and multiset/fractional transport are separate; no universal cover existence or ability to insert a new root is asserted.
