# Eight-point exact refutation of the arbitrary rank-only Pascal partition principle

The weaker grade partition conjecture discarded all rank-word subsequence requirements and asked only for a bipartition of the actual labels. It would have implied ETV by induction on the deletion count, because its two children would have complementary output grade ranges. We now refute it in an actual sharp happy-ending stock.

Let P be the following eight integer points indexed 0,...,7 in increasing x:
((0,0),(2,14),(4,12),(6,6),(16,4),(17,9),(19,16),(20,19)).
They have distinct x and y; all 56 triple determinants are nonzero (minimum absolute value 1). Their actual longest cup and cap have 3 edges each. The exact maximum fixed-endpoint convex sizes, by rows i and columns j>i, are

i=0: 2,3,4,3,4,4,4
i=1: 2,3,3,4,4,4
i=2: 2,3,4,4,4
i=3: 2,3,3,3
i=4: 2,3,4
i=5: 2,3
i=6: 2.

Each entry is U_ij+V_ij from actual longest cup/cap with common endpoints, so all convex subsets have size at most4. The native checker also directly evaluates all 56 five-label subsets' convex hulls, confirming no convex pentagon. Thus p=q=3,n=5,d=3 and the stock attains the true eight-point ES extremal size.

The proposed weaker partition says that for some integer h∈[n−2−q,p−1]={0,1,2}, the labels split into nonempty A,B with U(A)≤h and V(B)≤n−3−h=2−h. There is no other rank or embedding requirement. Allowing an empty part would not help here: the full stock has both rank maxima 3, greater than either permitted budget. All three possibilities fail:

- h=0: A has at most one label (any two points form a one-edge cup). But P contains two disjoint actual four-point caps C1=(0,1,2,3), C2=(4,5,6,7). Deleting at most one label leaves one four-cap entirely in B, violating its cap bound2 edges.
- h=2: B has at most one label. There are actual four-cups (1,2,4,5), (1,3,6,7), (2,3,4,6), whose joint intersection is empty. Deleting at most one label cannot hit all three; A retains a four-cup, violating its cup bound2 edges.
- h=1: all triples within A must be caps, so A is one cap chain. All triples within B must be cups, so B is one cup chain. Neither can have more than four labels by the global rank maxima. Since the stock has eight labels, both must have exactly four. But the only four-caps in this actual stock are C1,C2, as the direct 4-subset determinant table confirms. Their complements are each other, also caps and not cups. Therefore no such partition exists.

This is a complete negative proof even allowing nonconsecutive A,B and disregarding all local rank-word constraints. The independent native certificate enumerates *all* 254 nonempty proper subsets A and each of h=0,1,2, evaluating exact rank DP on A and its complement, and verifies that each of the 762 trials fails. The explicit argument above explains the obstruction rather than relying on a graph search.

## Crucial strict separation: the original rank-word deletion Hall conjecture survives this counterexample
The actual eight outgoing rank boundary words are, in index order,
HVVHVH, VHHHVV, VVHHHV, VVHHVH, HVVVHH, VHVVHH, VVHVHH, VVVHHH.
They admit the following distinct three-deletion subsequences of length3:
HHH, HHV, VHH, HVH, HVV, VHV, VVH, VVV.
These exhaust all 8 binary words of length3, and each is checked directly to be a subsequence of its *own* actual rank word. Hence the main deletion-Hall conjecture remains valid in this stock. The failure of simple arbitrary grade partition proves that an eventual general Hall proof must use a genuine global assignment, not disjoint grade partitions of actual labels into independent subproblems.

The result refutes our own stated rank-only partition shortcut, not ETV, ES, or any named outside conjecture. It was found by mutating actual sharp Valtr-type stocks, not by accepting an abstract sign pattern. No general minimality of the witness size is claimed.
