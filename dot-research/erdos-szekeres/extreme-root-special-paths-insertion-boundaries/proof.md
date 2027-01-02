# F0-extreme roots, endpoint deletion paths, and a sufficient canonical insertion rule

## 1. Ordinary minimal/maximal deletion special structure

Use the original input suffix/output prefix table H(i,j), its genuine deletion H', and Δ=H−H'. The established general single-root deletion theorem gives binary Δ with every row/column an interval and with left and right endpoints of nonempty rows weakly increasing with input cutoff i.

Suppose deleted x is ordinary minimal, i.e. there is no earlier input root with smaller output. On every cut containing x, the longest through-x chain has length T=B(j), independent of input cutoff i≤x: its incoming part is just x, and all its true ordinary successors already have input≥x. The deletion difference is 1 precisely when H'=T−1 on this domain. If Δ(i,j)=1 then at every tighter cutoff i' between i and x, H' cannot increase, and remains at least the through-x witness minus its root, T−1. Thus Δ(i',j)=1. Every positive column extends through row x. It follows that the nonempty rows form a suffix of rows ending at x, each positive interval contained in the next. The already proved monotone endpoints imply all these intervals have the same left endpoint and weakly increasing right endpoint.

If Δ is nonempty, its row x is a suffix in the output axis ending at the maximal output threshold: in the mixed difference of H−H', row x has no negative arc since x's input row is absent from the deleted stock's matching, and Δ(x+1,·)=0. Its cumulative row difference is Δ(x,·). This must be a single unit positive suffix, since the original critical partial matching has at most one rook in row x. Hence x is a critical source exactly when Δ is nonempty (one direction follows from this, the other from deletion removing its source row). If it is not a source, the entire height table is unchanged. The dual statements for ordinary maximal x follow by reversing both ordinary coordinate orders: source and target exchange, and a noncritical target's deletion changes no height.

### At most two paths, no cycles (not necessarily one path)

Write the common left output column j0, and the increasing right endpoints r_i of the nonempty rows. Their last endpoint is the final column. The cumulative signed difference of critical rook row i is Δ(i,·)−Δ(i+1,·). At the entry into the first positive row, if this is not the first input row, that difference is one negative interval from j0 through its right endpoint; subsequent changes of right endpoint give successive adjacent negative intervals, partitioning the rest up to the final column. A negative interval [s,t] contributes a negative mixed entry at column s, and a positive one at t+1 if within the grid. Finally row x contributes the single positive mixed entry at j0. These entries form one alternating path if the first nonempty row is not the first input row (the adjacent negative intervals share end/start columns, and row x connects at j0).

If the first input row is already nonempty, its initial positive interval has no entry row inside the grid. Subsequent expansions, if any, give one alternating path starting strictly after j0, and row x's positive entry at j0 is then an isolated edge. If there are no expansions, the only change is this isolated edge. Thus in every minimal deletion there are at most two path components, no alternating cycle, and in the two-component case one is isolated. The maximal deletion statement is dual. This does not assert a constant number of changed edges: a single alternating path can still be long. Nor is there a single-path theorem: permutation [1,0] deleting the last, ordinary-minimal root gives two isolated changed edges.

## 2. F0-maximal roots and roles

An actual F0-maximal root x has no distinct stock root with a>a_x,c<c_x. It is ordinary-minimal in role1, since a hypothetical role1 predecessor y with c_y<c_x,d_y<d_x would, by zero sum, satisfy a_y>a_x. Likewise it is ordinary-maximal in role2, because a role2 successor y with d_y>d_x,a_y>a_x would satisfy c_y<c_x. Its role1 source and role2 target deletion changes therefore have precisely the special structure above.

Also F0-maximal roots are exactly role0 self-loop critical arcs. At its own role0 cut, an F0-maximal root is the sole eligible root (all coordinates injective), so the mixed difference at its coincident row/column equals 1. Conversely all other roots eligible at a root's own cut are F0-comparable with it and ordinary-incomparable. If any such root exists, deleting just the cut root cannot decrease ordinary height: a chain containing it has length only one, and an alternative eligible singleton remains. Therefore it cannot be a positive mixed-difference loop.

## 3. Sufficient insertability via an adjacent role critical endpoint

Assume the other roots are already covered by ordinary-0 chains assigned to distinct actual canonical role1-role2 pair buckets of the FULL stock, for example by transporting a smaller-stock cover using the previous exact dominance injection theorem.

If F0-maximal x is an actual role1 critical source, let g=(c_x,d_y), where the actual arc target y is an ordinary role1 successor or y=x loop; thus d_y≥d_x,c_y≥c_x. At the actual cut (a,c,d)=(−c_x−d_y,c_x,d_y), y has d_y≥d_cut and a_y=−c_y−d_y≤a_cut, so L2≥1. The true critical arc decomposition supplies some h active there. The pair g,h meets the cut; its canonical c threshold equals c_x (g's own upper c bound and the displayed witness), and its canonical a threshold is ≤−c_x−d_y≤a_x. Hence its bucket contains x, and every eligible root of this bucket is ordinary-comparable with x: northwest F0 ancestors have c>c_x and are excluded by that threshold; southeast F0 successors are absent by maximality. All coordinates distinct. Therefore x can be inserted into the ordinary chain assigned to this bucket, or if it was unused, assigned alone. No conflict occurs.

Dually if x is a role2 actual critical target, take h=(d_y,a_x) from its ordinary role2 predecessor y or loop, and the cut (a,c,d)=(a_x,−a_x−d_y,d_y). Here y has c_y≥c_cut,d_y=d_cut, so an actual g is active. The canonical a threshold equals a_x, c threshold≥c_x. Northwest ancestors are excluded by the a threshold, southeast successors do not exist, so insertion again works for any prior chain in this bucket.

Thus a fixed-role induction would prove chain coloring for a subclass closed under removal of an F0-maximal root with at least one of these actual adjacent-role critical endpoints. Neither existence in every stock, nor existence in some rotated role, is universal.

## 4. Exact negative controls, and why no universal single-extreme induction follows

The independent literal actual stocks in endpoint-control.json demonstrate:

1. Six roots with no such adjacent endpoint in any of the three roles, all three ordinary critical matchings are all-loop, V=8. This is a counterexample to endpoint existence only.
2. Ten roots with no such endpoint in any role, even though every role has a nonloop. Actual V=26. The nonloop sets and all Fmax sets are explicit. For every Fmax root in these fixtures, both adjacent role tables are unchanged by deleting it (as §1 requires); this is checked via exact equality of the old critical rook set and the relabeled new set.
3. Sixteen roots, each role nonloop, V=76. In each role there is no Fmax root with ANY canonical bucket containing it and excluding all of its ordinary-incomparable roots (the stronger free-comparability condition), not only the endpoint sufficient condition. Every Fmax root's full deletion loss is zero here.
4. Fifteen roots, each role nonloop, V=42. The three Fmax sets are singletons {14},{12},{0} (zero-based), each has full deletion loss zero, no endpoint and no free-comparability bucket. This refutes the proposed stronger statement that some Fmax root in some rotation must always have positive full deletion loss.

None of these stocks violates the original co-point count; all have V well above n. They rule out only these simple extreme-root induction strategies, leaving non-extreme/multi-root strategies and chain reassignment open.

## 5. Independent exact controls

The permutation-path control exhausts all permutations of size 2 through 7 (5912 permutations), each ordinary minimal and ordinary maximal root (15170 each). In their 30340 deletion instances it checks the anchored/nested sensitivity intervals for minima, exact mixed difference graph cycles and components for both extrema, obtaining 13516 empty updates, 8508 single paths and 8316 two-path updates. In every two-path case at least one component is an isolated changed edge, no cycle occurs. It retains the literal smallest two-path example above.

The actual endpoint-control separately evaluates each critical arc family, Fmax/loop equivalence, neighboring role minimal/maximal status, sufficient endpoint insertion versus geometrically free bucket membership, relabeled old/new arc equality by root deletion, and exact full feasible-triple volume changes of the Fmax roots. It includes the four negative stocks above and 1429 deterministic integer stocks (12536 roots; 8809 role-specific Fmax occurrences; 6030 endpoint-sufficient candidates; 7694 free-comparability candidates). All checks agree. Among 17618 adjacent role deletion checks, 11374 remain unchanged and 6244 change. Among the distinct tested Fmax roots 6398 have positive full deletion loss. No statistics are treated as a universal theorem.

Dependencies: single-root monotone sensitivity band f1ec354d78b50d8ab3725bb3a50a8abbfca09b121b1121f7757abfb63e346229; canonical bucket direct dominance transport d0b8a18026a3eaf77dd00d706dd64fc5991e83decfdb1ddc0e1b5ca98479f940; feasible triple count. No unrestricted chain coloring, co-point count or ES closure is asserted.
