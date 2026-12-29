# Exact interior comparator entry: exclusion of two-old heptagons and three-old positive-S matching faces

## Results

In a normalized actual planar arbitrary-signed B5 K17 at eight pairs, with maximum suppressed count m and D=0 (all remaining old vertices have degree three), the following reduced face types are impossible:

* O=2,M=1,S=2 (length seven), no joining-bridge side;
* O=3,M=1,S=2 or3 (length nine or ten), no joining-bridge side;
* O=3,M=1,S=1 (length eight), if the total pure-C deficit is zero.

For the first two statements no pure-add saturation is assumed. The local necessary relation search for O=3,M=1,S=1 instead forces the sole gap shape MS|empty|empty; with zero-deficit pure-add saturation it yields a direct geometric pure-corner obstruction at the third old.

This proves the exclusion of eight further m9,D0 numerical profiles after the prior MS six-face removal, leaving four: the sole O2,M2,S4 profile and the three sole O4,M0,S2 opposite-singleton profiles. This does not claim that these last four are realizable or impossible.

## 1. Actual face boundary simplicity

For O2,M1,S2 the face length is seven. No edge can repeat on the connected plane facial walk: it would be a bridge, and deleting its two darts gives two nonempty closed subwalks each length at least four (no loops, triangle-free, no immediate reversal at a retained degree-three old or hidden pole with its matching edge). Likewise any repeated vertex would split the edge-distinct walk into two subwalks of length at least four. Thus its actual boundary is simple.

For O3,M1,S=1,2,3 the length is 8,9,10. A repeated edge can only occur at length ten and give two simple four-cycles joined by that edge. A simple four-cycle with no joining bridge is either pure-C (O2,M0,S0), a type-one square (O1,M1,S1), or a hidden-only two-M/two-S square (O0,M2,S2); a four-S cycle can be a nonfacial cycle but is impossible in the present total S<=3 count. A one-M/three-S four-cycle would place opposite matched poles at S-distance three, forbidden after normalization. A C2/S2 four-cycle is impossible by incompatibility across its two adjacent S words. A repeated M edge is impossible since the face has only one M side. The two four-cycles hence consist of one pure-C and one type-one, since their total M count is one; their total S count is one, so the repeated bridge must be S to supply the remaining two S sides.

Such an S bridge is impossible. Its removal cuts Q into two components, and there is a simple Jordan curve separating these two sides that crosses the S bridge once and otherwise lies in the common open long face. This follows by taking a small regular-neighborhood boundary of the first component in the plane near the bridge, or its cofacial separating arc around its pure-C lobe. No paid matching edge crosses this curve (the one crossed edge is the suppressed path of a degree-two old, not a hidden constraint). All surviving physical cross comparisons therefore have one endpoint on each lobe's hidden boundary poles, because their actual drawn interiors cannot cross the separating curve outside the long face. The pure-C four-cycle has two hidden boundary poles, and either of its old vertices requires both negative. Choose a witness of that old on that side and any old's witness on the type-one lobe's side. Combining the two sides' coordinate signs satisfies every actual comparison within a side, while every possible cross comparator is satisfied by the pure-C side's negative boundary endpoints. This yields two simultaneous old traces, contradiction.

Hence no edge repeats. A repeated vertex would split the boundary into two edge-distinct simple cycles of lengths 4+4, 4+5, 4+6 or 5+5. Simplicity of each follows since any repetition within a subwalk would decompose it into two edge-distinct closed subwalks of length at least four, exceeding six. A repeated old would need four distinct incident C edges, impossible at degree three. If h is a repeated hidden pole, the two cycles meet only at h: if they shared k>=2 vertices, their union has E=ell<=10,V=ell−k and k+2 faces. A face of that union containing the original open face has boundary length at least ell, and the remaining faces, all of length at least four (every edge lies on a cycle, graph simple and triangle-free), would need at least 12 darts, exceeding the remaining ell<=10. Contradiction.

Take the Jordan curve through h, otherwise lying in the open face, closely following one of its lobes on the common face side, as in b5-all-C-octagon-saturation Section 1. It separates the two lobe cycles except h. Condition on h-negative, which has a witness in some old on each lobe (each incident boundary path at h is a C contact or S word except possibly one matching edge). Delete all globally fixed coordinates. The exact conditional bank keeps the original comparisons on the remaining free poles; all possible cross comparators have endpoints on the two lobes' non-h hidden boundary poles, since the separating curve elsewhere lies in the common face.

If either lobe is a pure-C four-cycle, its h-negative old witness assigns its only other hidden pole negative. Every possible cross comparison from it is satisfied by such a witness; combine with an h-negative witness of any old on the other lobe. Contradiction.

If either is a no-M five-cycle with O2,S1, its three hidden negative requirements have all three pairs feasible (each pair occurs as the boundary requirement pair of one of its two old words or its S word). Pair consistency gives a feasible state with all three hidden poles negative. It is a witness of its actual S word because that word has exactly the two required S endpoints. Thus taking this S witness on that side with h-negative and any old's h-negative witness on the other side satisfies all possible cross comparators. Contradiction.

For 8/9-length cases these suffice: in a 4+4 split a pure-C lobe exists; in 4+5 either the four-lobe is pure-C or it uses the sole M as type-one, leaving a no-M O2,S1 five-cycle. For length ten, the only unhandled possibilities are a type-one four-lobe plus a no-M O2,S2 six-lobe, or an O2,M1,S0 five-lobe plus a no-M O1,S3 five-lobe. This follows directly from length=2O+M+S and total O3,M1,S3.

In both latter possibilities the matching-side lobe has just three boundary hidden poles. Two are the actual matching poles P,Q, and the other is z. It has two old words requiring z-negative and respectively P-negative,Q-negative (for the type-one square one of these is its suppressed S word). If h=P or Q, conditioning h-negative deletes that coordinate, including the boundary mate, and the word requiring h-negative and z-negative gives a witness setting the sole remaining free boundary pole z negative. Again combine with a witness of an old on the opposite side in the conditional bank, satisfying all cross comparisons.

Thus only h=z could remain. The matching-side lobe then has h-negative witnesses with either polarity of P,Q, and its two other hidden boundary poles P,Q are opposite. The other lobe has exactly three non-h hidden poles a,b,c in order from one end of the h boundary interval to the other. Both a-negative and c-negative coexist with h-negative in respective old witnesses, because each is adjacent to h along an old requirement path (either S or C--old--C). To avoid conditional sidewise splicing for the two polarity choices on the matching lobe, each of P and Q must have at least one actual cross comparator neighbor among {a,b,c}: if a pole has no such neighbor, use the matching-lobe witness where that pole is positive and its mate negative, satisfying every cross comparator, then any h-negative old witness on the other side. The two neighbor sets must be disjoint as well: a common actual endpoint w would be forced globally negative by simultaneous comparators to opposite P,Q (w-positive would force both P,Q negative), contrary to individual feasibility. If either set is a singleton consisting of a or c, splice the first side's witness making that particular pole positive with the other side's witness of h-negative and that adjacent pole negative; all cross comparators satisfied (the other matching pole is negative). Therefore no singleton set can be a or c. Two disjoint nonempty sets among three poles have at least one singleton; it must be {b}, and the other set must then comprise both a,c to avoid being an adjacent singleton. But the actual comparison arcs from one matching pole to b and from the other to both a,c cannot all be noncrossing in the common face with cyclic hidden occurrence order h,P,Q,h,a,b,c (or with P,Q reversed). At least one pair alternates. Contradiction.

Thus no hidden pole repeats in the O3 matching-face types. All actual boundary vertices and old occurrences are distinct for the subsequent local tests. Extra matching-coordinate identifications not adjacent in the given M side need not be excluded; the relaxation ignores their additional constraints.

## 2. The exact first-interior comparator rule

The local relations F,E,K,T and actual chord/duplicate variables I,D, and all prior necessary exterior route, actual matching propagation, disjoint S word, duplicate, comparison redundancy and semantic-opposite comparator separator clauses are those proved in b5-four-old-single-run-saturation and b5-two-old-six-face-pure-deficit. Every clause is applicable to these simple boundary faces. We add a stronger two-end condition for any incompatibility which cannot be achieved wholly exterior.

If F(u,v) is true and E(u,v) false, choose an actual simple signed conflict route from u-negative to v-positive. Its first interior comparator has actual endpoints h,l with direction h-positive implies l-negative. All actual interior comparator endpoints are boundary hidden poles. The preceding exterior route prefix supplies E(u,h), because it forces h-positive from u-negative. The remainder starting at l-negative implies v-positive, so F(l,v) is true. Here l cannot be the actual u pole (simple route) or v (self incompatibility). Thus

    F(u,v) and not E(u,v)
        implies OR_{h,l} ( E(u,h) and I(h,l) and F(l,v) ).

The reverse orientation u,v is equally necessary. Likewise if K(u,O) true but T(u,O) false, take a simple actual route from u-negative to the positive of some direct requirement of O. Its first comparator h,l gives E(u,h), I(h,l), and K(l,O) (the remainder implies incompatibility of l-negative with that same direct requirement). Hence

    K(u,O) and not T(u,O)
        implies OR_{h,l} ( E(u,h) and I(h,l) and K(l,O) ).

These are exact consequences of **both endpoints of the same first entering actual comparator**, not merely constraints on independent possible exterior prefixes. Each OR of conjunctions gets auxiliary witnesses for its allowed ordered chord endpoints, each with implication clauses to all three required relation bits and with one conditional OR clause. This is a necessary finite relaxation: any actual route provides a witness choice. No assumption of sufficiency, guessed complete hidden bank, or exact relation between omitted matched coordinates is made.

For the preceding exclusion of O2,M1,S2 and O3,M1,S2/3, no pure-add saturation clauses are used, so any compatible potential added contact is allowed. The semantic-opposite comparator separator is applied explicitly in K17 to any actual I(a,b) with E(a,b) and old boundary occurrences on both arcs of the chord: its external route plus chord gives the equivalence Jordan cycle with old vertices on opposite sides (interior regions on opposite sides of the chord connect to their old boundary occurrences). The cycle-budget consequence excludes it in this specific clique. All other clauses, including irredundancy, come from maximum m and D=0, as before.

## 3. Complete finite checks

The standalone replay enumerates every gap word S^i M S^j | S^k for O2 with i+j+k=2 (i<=j by reversal), and every S^i M S^j | S^k | S^l for O3 with sum of S lengths one, two or three. Each run length is at most two. Rotation sets the single-M-containing gap first; reversal swaps (i,k) with (j,l), so the lex condition on these ordered pairs gives the exhaustive symmetry representatives.

For O2,S2 the four cases have 102 variables and respectively 477,477,488,487 clauses; all are unsatisfiable after one propagation node. For O3 there are sixteen types (16 exact records in controls). Every O3 type with S=2 or3 is unsatisfiable, with at most eleven branching/propagation nodes. Among the two O3 types with S=1, only MS|empty|empty survives. The other M|empty|S is unsatisfiable after one propagation node. All checks finish without a cut-off; nothing is inferred from an untested relation.

## 4. Remove the surviving O3,M1,S1 shape for zero pure deficit

Write its actual simple boundary as

    A -- p -- q -- b -- B -- u -- C -- v -- A,

M=p--q, S=q--b, old words A,B,C with respective boundary C contacts (v,p),(b,u),(u,v). With total deficit zero, any compatible new contact across one of the two zero-S gaps to the other neighboring old's other boundary pole would split off a pure-C quadrangle, increasing D by one and pure-C old corners by two, so the new deficit would be negative. Thus pure-add saturation holds and we can add those exact access clauses to the finite relation test.

This augmented system (123 variables, 687 clauses before queries) forces actual comparison I(u,v), and all of
    A compatible with u-negative;
    B compatible with v-negative and p-negative;
    C compatible with p-negative.
The five opposite-query runs have branch counts 15,1,1,1,1 and all are unsatisfiable. This is a necessary pattern, not yet an existence claim.

Let x be the third direct contact of C. To exclude a pure-C partner across (u,x), use C's disjointness from its neighbor B: B's whole word is compatible with both u-negative and v-negative, so the conflicting pair must consist of x-negative and a direct required literal y-negative of B. Both x and y are compatible with p-,u-,v-negative (the whole-word compatibilities above and their own boundary contacts). The actual simple conflict route P_xy therefore avoids all three of those paid coordinates, including q as p's mate. The only remaining boundary hidden pole of the long face is b. No actual effective interior comparator can be traversed by this route, since every one has two distinct boundary hidden endpoints, all but b on the avoided coordinates. Thus the route is wholly exterior. Its endpoint y may be b (then append the actual B--b boundary contact) or an exterior third pole; the route and appended contact remain simple and avoid the shared pole u.

A pure-C partner U of C across (u,x) would force v-positive by pair consistency, sharing the two other requirements. The simple Jordan curve C--u--B--y--P_yx--x--C cuts off the exterior sector of the face adjacent to u. The contact u--U places U inside. The connected v-positive forcing region lies on the other side: it contains v, misses u's coordinate since the actual comparator u--v forces their positives incompatible and C witnesses their negatives together, and misses P_xy because v-negative compatible with both endpoint negatives. It misses all actual old spokes. Thus U cannot connect by its necessary contact to the v-positive forcing region. Contradiction. This is the same physical forcing-region argument as the earlier pure-deficit theorems; it permits arbitrary partner degree, and only pairwise disjointness of forcing regions is used.

The (v,x) corner uses neighbor A analogously. A's whole word compatible with both C boundary negatives v,u means some required y of A conflicts with x. Both x,y compatible with p-,u-,v-negative, so its route avoids the same three paid coordinates, remains exterior, and the shared-v sector argument uses the opposite u-positive region. The remaining (u,v) corner of C belongs to the eight-face. Thus C has no pure-C corner, giving deficit at least one and contradicting zero.

All statements use the original signed plane geometry and independently replayable bounded local occurrence logic. There is no abstract existence claim about the remaining global K17 profiles.

