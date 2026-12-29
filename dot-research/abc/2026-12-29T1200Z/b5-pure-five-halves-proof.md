# Pure-poset planar old-clique capacity: leading coefficient 5/2

## Theorem

For the actual physical planar free-placement B5 network, with t paid matched pairs, no direct old-old wires, and a pure implication sign bank admitting normalized all-zero/all-one assignments,

    c_pure(t) <= max{2t, floor((5t−1)/2)}.

This improves the preceding pure-poset coefficient 28/11. It does not close the conjectured 2t ceiling for arbitrary posets. For small budgets take the minimum with the general 13/5 bound and the exact finite c(t)=2t through t=7. In particular this is an asymptotic improvement, not a claimed eight-pair solution.

Use the actual physical normalization and comparison deletion of b5-general-faces, with auxiliary bridges joining distinct components **only between actual hidden poles**, so no old degree or corner changes. Use the new all-degree pure-C quadrangle bound of b5-thirteen-fifths and the small-face exclusions and comparison-aware pure-poset saturation of b5-pure-twenty-eight-elevenths. For reference, the reduced graph Q has suppressed degree-two old edges S, matching edges M, and contact edges C to the remaining old sites. It is triangle-free, with no three consecutive S sides on any facial walk. The all-old corner weight for a face is

    w_F = S_F + O_F − 2M_F = ell − O_F − 3M_F − B_F,

where B_F counts auxiliary bridge sides and is even. With m suppressed old sites, r remaining old sites, their degree sum d', D=d'−3r and X=(1/2)sum(ell−4), n=m+r, we have

    sum_F w_F = 2m+d'−4t,
    n <= 3t−4−D−X,
    sum_{quadrangles} w_F <= r+D.

We first show that, for pure signs, every longer face with weight exceeding ell−4 is either an all-C hexagon or touches a homogeneous suppressed old edge.

## 1. Consecutive suppressed edges cost a homogeneous word

Normalize actual pole types 0 and 1; each hidden comparator uses opposite types, so requiring two actual poles of the same type both negative is always compatible by the corresponding feasible extreme assignment. A homogeneous old word is one all of whose contacts use the same normalized physical type. At most two homogeneous old words total are possible in a nonempty disjoint clique family, at most one per extreme.

If two consecutive S edges form a--b--c, their old words impose the pairs (a,b),(b,c) negative and are incompatible. Majority closure forces a,c negative incompatible (if their pair were feasible, majority of the three pair witnesses would satisfy all three signs). Hence a,c have opposite types. Exactly one of the two S edges is homogeneous: if b has a's type, the first is homogeneous and the second mixed, and vice versa. Thus any S run of length two consumes a facial side of a homogeneous suppressed old edge. There are at most two homogeneous suppressed old vertices and two face sides per such edge.

## 2. Three-old, three-S, all-mixed face is impossible

A face of length nine with exactly three remaining old corners, no M or bridge sides and every S run of length one must have the cyclic shape

    A--p--q--B--r--s--C--u--v--A,

where the S edges are p-q, r-s and u-v. Here we assume all three S words mixed. The following argument applies to the indicated simple cycle: if its nine-step boundary repeated a vertex, it would split into shorter closed walks of lengths four and five (no immediate reversal at an S or C endpoint, no triangle). The four-subwalk is a genuine four-cycle with no M: it cannot contain S (all S would have three consecutive S sides along the subwalk; two C and two S is forbidden by majority using the old's endpoint requirements). Thus it would be a pure-C rectangle. The remaining length-five subwalk, if it has any S sides, would have all three S sides of the original face. But in the original facial walk each S side is isolated from the next by the two C sides at an old corner. A single length-five consecutive subwalk cannot contain three such isolated S sides: their two intermediate gaps each have at least two C edges, requiring length at least seven. This rules out repetition. Indeed the pure-C rectangle itself would require four consecutive C sides on the original facial walk, whereas each interval of C sides around the displayed equality cycle contains exactly two. The shorter latter argument also shows simplicity. A repeated boundary could not produce a closed walk of length<=3, since all S/C endpoints have an additional incident edge and Q is simple triangle-free.

Along the hidden six-pole cycle p,q,r,s,u,v every consecutive pair of negative requirements is feasible (by the S words and A,B,C contacts). For any actual exterior hidden conflict pair write E(a,b). A first interior comparator along a conflict route from a starts at a positive boundary pole h with E(a,h), by the earlier exterior truncation lemma. If h is a boundary contact of the target old, we can truncate at h and append its C edge to that target; therefore the resulting route to the old can be chosen exterior. For each short S side, its disjointness from its two neighboring old words forces a conflict from each end to the opposite neighboring old. The two resulting paths, if both exterior, would connect alternating boundary endpoints. They cannot intersect: equal-sign intersection forces some requirement pair of one of those old words incompatible, and opposite-sign intersection forces the S word infeasible. Thus at least one of the two routes cannot be realized exterior. This gives necessary exterior conflict choices below.

Every incompatibility between two boundary negatives must join opposite normalized types. Exterior conflict paths for alternating endpoint pairs must intersect, and as before any common-coordinate intersection forces one of the two alternative pairings to consist of exterior conflicts too. Either pairing is ruled out whenever it contains a same-type pair, a feasible consecutive pair, or an exterior conflict independently excluded. This closure condition only uses subpaths of the original exterior paths and reverse-complementation, so the resulting conflict routes really are exterior.

Since all three S edges join opposite types, the number of mixed-type pairs among the other three old-boundary segments (q,r), (s,u), (v,p) is odd: each type flip around a closed cycle contributes one, and the total number of flips is even. There are two cases.

**Three mixed old-boundary segments.** All six hidden poles alternate types. The only nonadjacent opposite-type pairs are the three antipodal pairs p-s, q-u, r-v, so these are the only possible E pairs. For the S(p,q) word, a q→A route that cannot be made exterior must yield E(q,u) (the only nonadjacent opposite-type boundary pole available to its first interior comparator); likewise the p→B route must yield E(p,s) if not exterior. Therefore

    E(p,s) or E(q,u).

The other two S words similarly require E(p,s) or E(r,v), and E(q,u) or E(r,v). At least two antipodal E pairs are thus required. But all pairs of antipodal diagonals alternate, and both possible sign-concatenation pairings contain a feasible same-type or adjacent pair. Their exterior paths cannot intersect yet would have to. At most one E pair can exist, contradiction.

**Exactly one mixed old-boundary segment.** Rotate the labels by whole old/S wedges and flip all normalized types if necessary, so the mixed old segment is v-p (A has mixed boundary signs) and the normalized physical types of p,q,r,s,u,v are

    0,1,1,0,0,1.

The only nonadjacent opposite-type pairs are p-r, q-s, q-u, r-u, s-v. For S(p,q), the conflict p→B can always be made exterior: if it uses a first interior comparator, the only possible incompatible boundary-positive pole reached is r, a B contact, at which truncate. The q→A conflict route must therefore be nonexterior, forcing E(q,s) or E(q,u). For S(r,s), the r→C route if nonexterior can be truncated at u (a C contact) unless its first interior starts at p positive; the s→B route can be truncated at q (a B contact) unless its first interior starts at v positive. At least one cannot be made exterior, giving E(p,r) or E(s,v). Finally for S(u,v), the v→C route can always be made exterior by truncating at s if needed; nonexterior u→A thus forces E(q,u) or E(r,u). The three necessary conditions are

    E(q,s) or E(q,u);
    E(p,r) or E(s,v);
    E(q,u) or E(r,u).

If E(p,r), it alternates with each of E(q,s) and E(q,u). In either case both possible intersecting-path concatenation patterns contain a same-type pair or a feasible consecutive pair (in particular p,q and r,s or the same-type p,u and q,r), impossible. Thus E(p,r) absent, forcing E(s,v). But E(s,v) alternates with each of E(q,u) and E(r,u); both intersection alternatives contain a feasible same-type or adjacent pair (for q/u: v,u or s,u/v,q; for r/u: r,v/s,u or r,s/u,v). Neither E(q,u) nor E(r,u) can coexist. This contradicts the third condition.

Both normalized type patterns are impossible. This exclusion is for the fully mixed S-word configuration and does not require the original old A,B,C to be degree three or mixed; only their boundary type pairs are used.

## 3. Face excess charged to all-C hexagons and homogeneous S sides

For a longer face, positivity of the excess w_F−(ell−4) is equivalent to

    O_F + 3M_F + B_F < 4.

If M_F>=1 the only possibility is one M and no old/bridge side; then the remaining ell−1>=4 consecutive S sides are forbidden. If M_F=0 and B_F>=2, a violation requires B_F=2 and at most one old corner. The two auxiliary bridge darts split the face into nonempty subwalks, at least one containing no old or matching side, hence solely S sides. Such a subwalk is impossible by the same no-three-S and endpoint-degree arguments as in b5-pure-twenty-eight-elevenths.

Thus positive excess requires M_F=B_F=0 and at most three old corners. No old or one old is impossible for a long face by the no-three-S run rule. Exactly two old corners is impossible by the previous generalized two-old face exclusion. Exactly three old corners gives w_F=ell−3, an excess of exactly one. If S_F=0 this is an all-C hexagon. If S_F=1 or 2 it is impossible by the previous three-old small-face theorem. If S_F>=3 then either some S run has length two, in which case a homogeneous suppressed old side exists by Section 1, or all S runs have length at most one. In the latter case S_F=3, distributed one in each gap; Section 2 excludes the case where all three S words are mixed, so a homogeneous S side again exists.

Let H count all-C hexagons and let h_S be the number of homogeneous suppressed old vertices. Charging the other exceptional long faces to a homogeneous S side shows there are at most 2h_S of them, since every S edge contributes exactly two sides (including possible bridges, counted with multiplicity). It follows that

    sum_{ell>4} w_F <= 2X + H + 2h_S.

Combining with the quadrangle weight bound r+D gives

    2m+3r+D−4t <= r+D + 2X + H+2h_S,
    n <= 2t+X + H/2 + h_S.

## 4. Saturate actual hexagon contacts and refine the homogeneous budget

Use the pure-poset comparison-aware saturation procedure from b5-pure-twenty-eight-elevenths. On an all-C hexagon, all three actual boundary pole negatives are pairwise feasible. At most one of its old words is incompatible with adding the missing boundary pole negative, by the alternating exterior-conflict paths. A degree-three old cannot already contact the missing boundary pole elsewhere (the other two old words would be forced to have alternating exterior conflicts). If all three boundary poles are the same normalized type and all old vertices degree three, at least one missing-pole contact can therefore be added inside the face, where no comparator of same-type poles is allowed. If two poles are of one type and the third opposite, focus on the old between the two same-type poles. If this old is mixed and degree three, the missing pole opposite type is compatible with its third contact by the pure extremes and with its two face contacts by the other old words; thus it can be added. The only obstructing comparison would join the two same-type boundary poles, prohibited by purity; the new edge can traverse the remaining actual comparator wedge. Each such addition retains a nonempty old trace and all disjointness, is an actual plane contact addition, and splits one all-C hexagon into two quadrangles. It increases D and decreases X by one, leaving n,t unchanged. Repeat until no such addition applies.

Let h_H count homogeneous remaining old vertices, and write D=D_mix+D_hom for the degree excess of mixed and homogeneous remaining old sites separately. After saturation each all-C hexagon can be charged to a high-degree old (degree>=4) on a same-type corner, or to a homogeneous old on a same-type corner, by the argument proved in the preceding note. A mixed old of degree d has at most d−2 same-type corners in cyclic order, hence if d>=4 its charge is at most 2(d−3). Each homogeneous old has at most its d corners, or (d−3)+3. Consequently

    H <= 2D_mix + D_hom + 3 h_H.

Both categories of homogeneous old sites, suppressed and remaining, share the same budget:

    h_H+h_S <= 2,

since within either normalized common sign all such words contain the same extreme sign assignment. Adding contacts retains the pure sign bank and nonempty/disjoint clique traces, so the budget remains true after saturation.

Substitution into the face bound gives

    n <= 2t+X+D_mix + D_hom/2 + (3/2)h_H + h_S
      <= 2t+X+D+3.

Adding Euler n<=3t−4−D−X yields

    2n <= 5t−1.

This is the stated normalized pure-poset bound with slightly sharper additive constant than treating the two homogeneous categories independently.

The safe physical normalization preserves the pure bank (all remaining comparisons still join opposite normalized types) and deletes at most two old sites when eliminating at least one paid pair. The integer function max{2t,floor((5t−1)/2)}=2t+max(0,floor((t−1)/2)) has slope at least two between positive integer budgets; thus any hypothetical counterexample persists through positive-budget reductions. A t=1 bank has at most two nonempty disjoint traces; and a direct reduction from t>=2 to zero would leave at least three old sites on a one-state bank, impossible. This proves the theorem before normalization.

## 5. Independent replay

The companion JavaScript exhausts all eight assignments of normalized types to the three mixed S edges, giving two all-mixed-old-boundary patterns and six one-mixed-old-boundary patterns. Up to the cyclic rotation and global sign flip, these are exactly the two cases in Section 2. It enumerates all 208 possible exterior conflict subsets for these patterns; 98 pass the three required truncation conditions; none satisfies the crossing-closure rule. It verifies the shared homogeneous budget over 61,206 combinations of homogeneous counts and degree excess, and the face excess inequality over 11,332,487 allowed integer count tuples for lengths up to 180, with 130,816 normalization slope checks. Previous packets contain the independent majority, actual sphere rotations, and pure contact-saturation controls. These are exact controls for the logical and arithmetic steps, not a complete enumeration of plane drawings.

**Scope.** The theorem is pure-poset-specific and keeps the exact physical signed arrangement throughout. The general arbitrary signed 13/5 bound and the universal normalized quadrangulation 2t theorem are unaffected. The proof shows that any remaining pure-poset excess over 2t must come from nonquadrangular face excess and exceptional homogeneous/high-degree charges, not an unbounded number of arbitrary local support configurations. It does not claim full 2t or a universal optimal leading coefficient.
