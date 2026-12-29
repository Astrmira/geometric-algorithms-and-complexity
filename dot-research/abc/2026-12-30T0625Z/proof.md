# Saturated two-old one-M length-six face forces two pure-C deficits

## Result

In the actual arbitrary-signed plane K17 at eight paid pairs, normalized with maximum m and D=0, an O=2,M=1,S=1 long face cannot occur if the total pure-C deficit is zero. More generally, if its two degree-three old words are contact-irredundant and no compatible previously-uncontacted addition splitting a pure-C quadrangle can be made in the face, then both its olds have zero pure-C corners (deficit at least two).

The local check also gives the small S<=2 shapes: O=2,M=1 with S=0,1,2 respectively has as its only necessary gap type M|empty, MS|empty, SMS|empty. Only the S=1 type is excluded by the present pure-deficit argument.

## 1. Gap reduction and simple boundary

The same exact exterior-route relaxation as b5-two-old-long-face-gap-refinement applies for S<=2. The all-boundary old contacts are irredundant by maximum m and D=0, since a redundant deletion raises m or entails the already impossible paid-pair elimination. The two old occurrences are distinct (their M-free gap has length zero, one, or two S, as proved in that note). Every actual boundary edge is distinct: a bridge's repeated darts would split the length<=7 face into two nonempty closed subwalks each of length>=4, impossible, because all remaining olds have degree three and hidden poles retain their matching edge, so no immediate reversal occurs. Likewise a repeated vertex would split the edge-distinct walk into two subwalks of length>=4. Thus the actual boundary is simple.

For the seven gap types S^i M S^j | S^k up to reversal with i+j+k<=2, the earlier necessary matching K/T propagation, all S pair disjointness and matched-boundary irredundancy clauses give just three survivors (all with k=0). The first half of the replay checks this. For S=1, the only possible shape can therefore be written

    A -- p -- q -- b -- B -- v -- A,

where p--q is the actual M side and q--b the S side. A,B have degree three with boundary contacts p,v and b,v, respectively.

## 2. Pure-add saturation implies two actual comparators and whole-word compatibility

If the total pure-C deficit is zero, adding either a missing contact A--b or B--p that is geometrically unobstructed and compatible splits off a pure-C quadrangle and a type-one quadrangle. The degree excess D rises by one and the pure-C corner count by two, so the new deficit would be minus one, violating the universal pure-C corner bound. Thus no compatible actual new such contact is possible (or it already exists as the old's third contact). The following local proof only needs this pure-add saturation, not a global zero deficit.

Use the finite occurrence Boolean relations F,E,K,T (negative incompatibility and exterior variants) and actual interior comparator I plus exterior duplicate contact D introduced in b5-four-old-single-run-saturation, with the exact same constraints. Here retain the actual known M pair p,q: E(p,q) true, the physical comparator p--q tautological and omitted, no literal incompatible with both, implication concatenation for F/E and K/T across the matching pair, and no q-negative can conflict with the other boundary requirement of A (otherwise A's p direct contact would be redundant). More uniformly the matched-boundary condition is F(q,v)=false. All these are the same exact necessary matching constraints from b5-two-old-long-face-gap-refinement, Section 2. The one S word is disjoint from both remaining old words. First-interior truncation and alternating exterior-route constraints are unchanged. The plane semantic-opposite comparator separator is available in K17: a comparator with E-incompatible negatives whose chord separates old occurrences on both sides is impossible because the remaining budget after its equivalence cycle does not allow seventeen olds.

For I and D the exact disk saturation rule is applied to the two candidate pure additions A--b and B--p (across the shared contact v). A blocked candidate can have an incompatible whole word, a duplicate physical contact, or some separating interior comparator. Two actual interior chords cannot alternate, and two actual exterior duplicate contact arcs cannot alternate. Any comparison a--c with a direct requirement of a given old, that old forcing c-positive and F(a,c) false, makes a redundant, so the conjunction is forbidden. A duplicate extra requirement completely determines that old's K relations via its three boundary contacts and must be disjoint from the other old. Exterior T/E intersections with duplicate arcs have the same necessary incompatible-coordinate consequences as in the previous four-old test. These are precisely the constraints proved in the referenced notes; there is no assumption of an actual sign bank for the surviving Boolean models.

For the MS|empty shape this necessary system has 24 variables, 123 clauses and a model (two branch nodes). The exact six negated-consequence checks each take just one propagation node and are unsatisfiable:

    NOT I(p,v), NOT I(b,v), K(b,A), K(p,B), D(b,A), D(p,B).

Hence both actual comparators p--v and b--v exist inside the face; A's full word is compatible with b-negative, B's full word compatible with p-negative; neither already has the other's missing boundary contact. The replay prints every check and actual model status, with no limit hit.

## 3. A direct proof of the two deficits from those conditions

Write A's third actual contact as x and B's as y. They are not boundary poles: a missing b or p would be a duplicate just excluded, q is incompatible with A's p requirement and with B's b requirement together (it would contain S(q,b)), and the other boundary poles are already their direct requirements.

The full A and B traces are disjoint. Because their whole words are compatible with the other's missing p/b-negative requirements, every cross pair involving a boundary contact is feasible. Thus x-negative and y-negative are incompatible by pair consistency. Each is compatible with p-negative,b-negative,v-negative (their own contacts and the missing-compatibility). A simple actual signed conflict route P_xy therefore avoids all three paid coordinates of p,b,v, and in particular the physical mate q of p. It is exterior to the whole six-face, since it cannot visit any boundary hidden coordinate, and an interior comparator would require such an endpoint. Its physical edges and both third-contact spokes miss the face boundary except at A,B as specified.

First exclude a pure-C partner U of A across its (v,x) corner. Its disjointness from A, sharing v,x, forces p-positive. The Jordan curve A--v--B--y followed by P_yx then x--A confines U to the exterior side adjacent to v (its actual v--U contact cannot enter the open reduced face). The connected p-positive forcing region lies strictly on the opposite side: it includes the p coordinate, misses v's coordinate because of the actual comparison p--v and feasibility of p,v negatives together in A, and misses P_xy by signed intersection as p-negative is compatible with x-negative,y-negative. It misses actual old vertices and contact-edge interiors. Every word forcing p-positive has a direct contact to this region, impossible for U in the separated side. The same argument excludes B's (v,y) pure corner with the b-positive region, using comparison b--v.

Now exclude a partner U of A across (p,x). It would force v-positive. Use instead the simple Jordan curve

    A -- p -- q -- b -- B -- y -- P_yx -- x -- A.

The p--q matching and q--b suppressed actual old path are retained Q boundary edges. The P path is exterior and avoids their coordinates, so the curve is simple; its exterior side along the long gap contains U via the actual new p--U contact (not one of the boundary darts; it cannot be inside the open six-face). The connected v-positive forcing region lies entirely on the other side, since v's actual pole is on the other boundary arc, and it misses all long-gap coordinates: p,v positives are incompatible by comparison p--v and their negatives jointly feasible; b,v positives likewise by comparison b--v and their negatives jointly feasible; the p coordinate includes q. By signed intersection R_v also misses P_xy since v-negative is compatible with x-negative,y-negative. It cannot meet actual old spokes or Q edge interiors. Thus U in the cut-off side cannot have its required direct contact to R_v. The B partner across (b,y) is excluded by the same long-gap Jordan curve. This proof of the forcing-region disjointness uses exactly the pairwise criterion of b5-conditioning-forcing-regions Section 2 (incompatible forced signs with jointly feasible opposite signs); no additional third group is needed for that pairwise conclusion.

Each old's third, boundary corner is already in the long face, so both have zero pure-C quadrangle corners. This establishes deficit at least two and excludes such a face whenever the total deficit is zero.

In the m9,D0 profile list after the earlier octagon/nonagon/all-C-eight/single-run-four-old reductions, three deficit-zero profiles contain O=2,M=1,S=1. They are thereby excluded. The theorem does not assert a deficit-zero exclusion of S=2 heptagons, nor a general clique closure.

