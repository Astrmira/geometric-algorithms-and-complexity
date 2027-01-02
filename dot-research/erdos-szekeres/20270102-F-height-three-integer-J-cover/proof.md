# Exact integer double-witness J-cover for F-order height at most three

## 1. Statement and base tools

For actual stage-injective zero-sum-plane scores (a,c,d), the ordinary role-0 order has both a and c increasing; its complementary F_0 order has a increasing and c decreasing. Let J count the actual critical arc triples whose coordinate overlap box has a stock root weakly above its lower corner and a possibly different root weakly below its upper corner. **Theorem:** if F_0 has height at most three, there is an integer ordinary-chain cover of all roots in the actual J pair buckets, hence J≥|P| (and consequently V≥|P|). This is equivalent to ordinary role-0 width≤3, distinct from ordinary height. It strengthens the proved physical V version at this F-height. It assumes no universal J list-union monotonicity, which is false.

The opposite arcs g=(C,D) of role 1 and h=(E,A) of role 2 have a J rectangle consisting of all role-0 roots whose corner f=(a,c) satisfies

    D≤E, A≤a, C≥c,
    ∃p in witness stock: a_p≥A,c_p≥c,d_p≥D,
    ∃q in witness stock: a_q≤a,c_q≤C,d_q≤E.                 (1)

If the two witness sets are nonempty this is the coordinate rectangle stated in the earlier one-role weighted equivalence. It is allowed to use a synthetic fixed f not itself an arc or actual root. In what follows denote the list of all J pairs at f by L(f); for a root-set U its common list is at f=(min_U a,max_U c). The union of two such lists is a different object.

For every nonempty stock, b0=(g0,h0) with g0 the true loop at maximum-c root y0, h0 the true loop at minimum-a root x0 is universally eligible in J; actual witnesses y0,x0 suffice since d_y0≤d_x0. This is proved in the earlier F-height-two theorem. The earlier local northwest-corner supply theorem gives at least k+1 J pairs containing all U when k actual F-chain roots are strictly before the whole corner. Thus the list of a root of F-ending rank r contains b0 and has at least r pairs. J eligibility is monotone along F; along any ordinary chain each bucket's eligible positions form an interval because it is one coordinate rectangle.

## 2. The needed monotonicity, exactly limited in scope

With f=(a,c) and h=(E,A) fixed, (1) gives zero if A>a or a witness candidate set is empty. Otherwise the set of qualifying g arcs is exactly the prefix rectangle of the role-1 critical rank table given by

    C ≥ max(c, min_{q:a_q≤a,d_q≤E} c_q),
    D ≤ min(E, max_{p:a_p≥A,c_p≥c} d_p).                 (2)

The same argument for fixed f,g gives zero if C<c or either corresponding candidate set empty; otherwise qualifying h satisfy

    E ≥ max(D, min_{q:a_q≤a,c_q≤C} d_q),
    A ≤ min(a, max_{p:c_p≥c,d_p≥D} a_p).                 (3)

These are exact coordinate/order formulas for any finite critical-arc bank represented by a partial matching, even for intermediate synthetic banks. Hence if either supplying bank is replaced by one whose rectangular prefix counts are everywhere greater/equal, the cardinality of L(f) cannot decrease, even separately for every fixed opposite arc during that replacement. Enlarging the actual witness stock can only increase eligibility at a fixed pair. This proves monotonicity of a single fixed corner, including the common-list corner of any two roots. It does not prove union-of-lists monotonicity.

The actual substock's two unit critical tables have prefix counts dominated by those of the full stock. We use the earlier proved padded partial-rook dominance decomposition: a finite sequence of additions, single wedge expansions (input up or output down), and switches of two arcs from crossed (u_s,v_s),(u_l,v_l) with u_s<u_l,v_s<v_l to loose (u_l,v_s) and tight (u_s,v_l), each step increasing prefix counts. This is purely combinatorial and applies to the two J supplying banks. We do not use the stronger V bucket injection for J.

## 3. Rigidity of saturated four-root incidence masks

Fix four retained actual roots y,v,x,z in this order of naming (not necessarily their order in the stock). Suppose the cardinalities of their J lists are equal in a smaller and larger actual stock. First enlarge the witness stock to the larger stock, retaining both small banks. Then change each bank in turn by the padded partial-rook dominance sequence. At each step all four individual list cardinalities are nondecreasing by (2),(3), with fixed final sizes, so every step preserves them exactly.

Assign each pair g×h a four-bit mask encoding eligibility at y,v,x,z with bits 1,2,4,8 respectively (incompatible/empty pair has zero mask). Rows of the rectangular mask matrix index g arcs and columns h arcs. During witness enlargement no mask can gain a bit, by cardinality saturation; during a single-arc expansion the old eligibility sets can only increase (larger C or smaller D, larger E or smaller A relaxes each respective condition in (1)), so again only its label changes. If an arc is added, the new row/column has only zero masks by saturation.

In a two-g switch, for each fixed opposite h separately the new loose pair's eligible roots include the union of the old two eligibility sets, and the new tight pair's eligible roots are a subset of their intersection: this follows directly from monotonicity of every required inequality and each existential witness condition in (1) in the appropriate C,D directions. The same property holds for a two-h switch, by the E,A directions. For a fixed root and a fixed opposite arc, the count of its two varying pair incidences cannot decrease, by its exact prefix-count formula (2) or (3) and the domination in this single step; unaffected arc incidences remain the same. Saturation of the total individual root count therefore forces equality in every fixed opposite-arc group, since all group increments are nonnegative. If the root's two old bits are both zero, both new are zero; if exactly one was one, only the loose bit is one; if both were one, both new bits must be one. Thus the operation is exactly componentwise bitwise union/intersection on the two rows (or columns); there is no unproved matching of J rectangles.

In particular suppose all rows of the initial mask matrix are pairwise comparable by coordinatewise bitset inclusion, and all columns likewise. Then every union/intersection operation merely permutes the two selected rows or columns (identical if tied), preserving the entire matrix up to row/column permutations. Such permutations preserve comparability of all other rows and columns as well. Adding an all-zero row/column preserves this comparability and can make no new active row/column; a change involving a zero row acts only as a swap of zero and nonzero. Consequently the multi-set of nonzero mask entries is fixed in this situation, including entries having x-bit but not z-bit. Inactive added rows/columns can always be omitted or restored as zero padding. This is a direct saturated-incidence invariant, not a general statement about J unions.

An independent useful fact, not required for this nested-matrix invariant, is that each single actual-root J list is Ferrers (has no induced 2K2), even with synthetic banks and actual witnesses containing the root. To see this, for f=x put U(A)=max d over stock points a≥A,c≥c_x and L(C)=min d over a≤a_x,c≤C. For any eligible row/column bounds C≥c_x,A≤a_x these sets contain x, so U(A)≥d_x≥L(C). Suppose (g1,h1),(g2,h2) are eligible; take D1≤D2 by labeling. If E1≤E2, (g1,h2) satisfies compatibility, its lower bound from (g2,h2), and upper bound from (g1,h1). If E1>E2 and E2≥d_x, (g1,h2) uses x for the upper witness and inherits the lower witness from (g2,h2). Otherwise E2<d_x, so D2≤E2<d_x<E1 or just E1>E2; (g2,h1) uses x for the lower witness and inherits the upper witness from (g2,h2), with D2≤E2<E1. At least one cross exists in every case.

## 4. Three exact local forbidden patterns for J

As in the physical V version, use pair-consistent order supersets: actual zero-sum ranks never have a pair increasing in all three coordinates. Normalize a-order, generate all d permutations satisfying i<j,c_i<c_j ⇒ d_i>d_j. All J lists are computed exactly by (1) on this finite data, which depends only on coordinate orders. Finite order enumeration is an exact proof in this small necessary supermodel, not sampling.

**A.** On an ordinary chain of F-nonminimal roots, three roots cannot have pairwise disjoint nonbase J lists. Any two sharing a common F predecessor would have at least two common J pairs by the northwest-corner theorem. Otherwise choose private predecessors p,q,r to three ordinary-increasing roots y,v,w. They are distinct and the a/c orders are forced to p,y,q,v,r,w and y,p,v,q,w,r respectively: each earlier predecessor has c below the next root (it is not its F predecessor) and each next predecessor has a above the earlier root. Every d in an earlier two-root block exceeds every d in a later block. The 8 possible d orders have the common-list counts (y,v),(y,w),(v,w) respectively:

    4,5,2,3,0,1 : 2,2,2
    4,5,2,3,1,0 : 4,4,4
    4,5,3,2,0,1 : 4,2,2
    4,5,3,2,1,0 : 4,4,4
    5,4,2,3,0,1 : 1,1,2
    5,4,2,3,1,0 : 2,2,4
    5,4,3,2,0,1 : 2,1,1
    5,4,3,2,1,0 : 2,2,2.

Each has at least one common list of size≥2. Single common-corner monotonicity from §2 transfers this to the full J lists, contradiction.

**B.** A top x with exactly three J pairs including b0 cannot have F-nonminimal ordinary-comparable F predecessors y,v with disjoint nonbase J lists. Choose private predecessors p,q as above. The five actual roots have a-order p,y,q,v,x and c-order x,y,p,v,q. The 20 pair-consistent d orders give at least four J pairs at x in 18 cases, and the other two d=(2,3,0,1,4),(4,3,2,1,0) have three at x and at least two common y,v pairs. Either bound transfers by single-corner J monotonicity and contradicts the assumption.

**C.** Let ordinary-increasing F-nonminimal y,v have disjoint nonbase J lists. Suppose x F-after y but not v, z F-after v but not y, and x,z have the same three-element list including b0. Suppose the six labels from y,v,x,z and selected private F predecessors p,q are distinct, as is automatic in the rank-layer application below. Since y,v are F predecessors of their respective tops, list nesting forces L(y) and L(v) each to have exactly two pairs: each has at least two including b0, both nonbase lists are nonempty and disjoint, and both are subsets of the common three-element top list. Their common list has exactly one pair.

The strict orders force the same four six-point (a,c) orders as the physical V proof:

    insert q before or after x in a-order p,y,x,v,z;
    insert p before or after z in c-order x,y,z,v,q.

Indeed a_y<a_x<a_v<a_z, c_x<c_y<c_z<c_v, and p/q private conditions give a_p<a_y<a_q<a_v and c_y<c_p<c_v<c_q. Pair-consistency leaves exactly 160 states. In all but five states, either x or z has ≥4 J pairs, or y,v have ≥2 common J pairs, directly contradicting the full-stock hypothesis by single-corner monotonicity.

For the five remaining states the exact small-stock counts are (|L(y)|,|L(v)|,|L(x)|,|L(z)|)=(2,2,3,3) and common y,v count one, precisely the hypothesized final sizes. The native compiler obtains the following initial mask matrices **up to row/column permutation**, with hexadecimal digits representing the bitsets from §3:

    d sequence (in a-order)              canonical matrix
    5,3,0,4,1,2                           005 / 8ef
    5,3,4,0,1,2                           005 / 8ef
    5,4,3,0,1,2                           004 / 005 / 8af
    5,4,3,0,2,1  (two different a/c types)  04 / 0d / af

Here slashes separate matrix rows, so the dimensions are 2×3, 3×3, 3×2. The exact a/c orders for all five are recorded in native.json. Every pair of rows and every pair of columns in each displayed matrix are coordinatewise nested bitsets (this can be read directly; e.g. 4⊆5⊆f and 8⊆a⊆f in the middle matrix). Each matrix has a mask containing x-bit without z-bit and a mask containing z-bit without x-bit. By the saturated-incidence theorem of §3, enlargement from this actual substock to the full stock preserves all nonzero masks up to permutation, so the final x and z lists cannot become equal. This contradicts the hypothesis in all five cases.

For completeness the native verifier explicitly enumerates row/column union/intersection compression reachability, modulo row and column permutations. Each of the five matrices has exactly one reachable canonical state: itself. It enumerates 4,4,6,4,4 =22 unordered row/column pair moves across the five cases, all preserving the unique state. The direct nesting proof makes this BFS redundant, but it provides an independent exact guard. No J union monotonicity is claimed or used. (The residual substock J unions themselves have counts 4,4,5,4,4, but unlike V these numbers are not the argument for transfer.)

## 5. Full height-three integer assignment

Give all F-minimal roots the universal base b0. Every F-ending rank layer is an F-antichain and hence an ordinary chain. Let M be rank two and T rank three. Each y in M has at least one nonbase J color. Along M each bucket's eligible positions are an interval. Greedily cover M with intervals: at the first uncovered root choose a bucket extending furthest to the right and cover through that endpoint. The starts of different greedy runs cannot share any nonbase bucket (its contiguous interval would extend the earlier greedy run). By A there are at most two runs/colors, call them A,B. Every middle root permits one or both. With only one color, each top has at least three total colors and can choose a different nonbase color.

With two middle colors, every top whose list is not exactly {b0,A,B} has a spare nonbase color outside A/B and receives it. The remaining tight tops have that common three-color list. By list nesting, each middle F predecessor has its nonbase list contained in {A,B}. By B no tight top can have both an A-only and a B-only middle predecessor. If it has an A-only predecessor, it forces A as the common color for its middle predecessors, and similarly B. Tops with no forced predecessor allow either common choice.

By C two tight tops cannot force opposite choices: selecting their respective A-only and B-only witnesses gives distinct ordinary-comparable middle y,v with disjoint nonbase lists, each top F-after its own witness and not the other (by B), and each witness has a private rank-one predecessor. Orient names so y ordinary-before v. All six labels are distinct by ranks and privacy, precisely C. Therefore every forced tight top agrees on the same color (choose either if none forced), say A. Color every middle predecessor of any tight top with A, which is permitted because none forces B. Color remaining middle roots by any allowed A/B. Give every tight top B. All other tops use outside colors chosen earlier. The middle layer and top layer are each ordinary chains; across layers the only possible F conflict is a middle predecessor sharing its top's color, which this construction excludes. Base is confined to minima. Thus every color class is one eligible ordinary chain, establishing the theorem. The cases of smaller F-height follow as well (rank one or two alone, with no top).

## 6. Independent exact reproducibility and scope

Native.js generates all 8+20+160 necessary order states, reconstructs the complete two-coordinate critical rank banks by exact longest-chain DP and mixed differences (each required to be 0 or 1), evaluates the actual order-only witness predicate (1), checks all three finite lemma filters, and reruns the mask-state compression for the five residuals including saturation counts. It also constructs the actual greedy/recoloring integer J assignment on 3,574 actual stage-injective F-height-three score stocks among 16,000 generated (25,938 roots), exercising both forced-color branches. Those random controls are not needed for theorem closure. Run 'node native.js'; native.json records the exact output.

Dependencies: local northwest-corner supply (F_series_ordinary_chain_full_J_cover_final), F-height-two J integer cover, and the padded-rook prefix-dominance decomposition (critical_rook_dominance_canonical_bucket_transport_final). The finite 8/20/160 pattern structure agrees with the earlier physical-V proof; the crucial new ingredient is saturated J incidence rigidity, permitting full J closure in this subclass. General J and V above F-height three remain open.
