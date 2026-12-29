# C7: finite equal-width pair upper bounds via a two-word acyclic offset obstruction

We consider the actual old and new whole-axis cubic scores p_i and p_i+d_i with pairwise distinct offsets, permitting arbitrary real coefficients, arbitrary offsets, nonsimple contacts, and arbitrary positive marked displacement. A marked pair comprises equal-width finite strict-winner runs of one owner A, with old interval (a,b) and new (c,d), a<c<b<d, and different marked closed union spans [a,d] disjoint.

The following finite upper bounds are new necessary consequences:
\[
 M_{\rm pair}(4)\le4,\quad M_{\rm pair}(5)\le6,\quad
 M_{\rm pair}(6)\le8,\quad M_{\rm pair}(7)\le10.
\]
These are upper bounds only, not assertions of attainment. They improve the immediate bounds from the maximum envelope lengths 12,17,22,27. All shifts and coefficients may be real.

## 1. Encoding even isolated maximum ties in DS3 words

In either score list, collapse identical polynomial functions into classes and choose one fixed label representative per class. A label with a strict winner interval is itself the unique label in its class, so all marked owners retain their original labels in both lists. Between the finitely many roots of differences of distinct classes, a unique class is maximal. Record that class's representative for each maximal interval on which it is the unique maximizing class. When the same class is the unique maximizer immediately on both sides of an isolated time at which another distinct class ties for maximum, insert any one representative of a distinct tied class between the repeated copies. At a genuine change of maximal class simply record the adjacent interval winners. A nonmaximal tie does not interrupt an interval. This yields a finite word with no equal adjacent symbols and with a strictly increasing sequence of sample times at which each listed symbol is a weak maximizer of the original list (the inserted symbol is evaluated at its tie time). Duplicate-class intervals are represented by one label even if no original label is strictly winning there.

This word is DS of order three, including the inserted weak ties. For two distinct representative functions the difference is a nonzero polynomial of degree at most three. Traverse its distinct real roots, taking account of multiplicities. Away from roots the sign is constant between successive roots. At an odd-multiplicity root the sign on either side is opposite; if a weak sample lies exactly at that root and is assigned either sign, the transition count across left sign, possible assigned sign, right sign is exactly one. At an even-multiplicity root the side signs agree and an assigned sign can add at most two transitions. These counts are at most the respective multiplicities, and there is at most one sample at each time. Thus the number of alternations in any sequence of weak sign assignments at increasing sample times is at most the polynomial degree. Applying this to the pairwise weak-maximizer samples excludes five alternating letters. Distinct representatives ensure the difference is not identically zero.

Each marked finite strict run corresponds to an internal position of its respective encoded word. Neighboring marked positions are impossible because actual adjacent strict runs' closures share a boundary; the disjoint closed-span requirement precludes this. The inserted weak tie symbols can only increase separation, which is safe for a necessary condition. The owner sequence of the marked positions is identical in the two words, since the union spans are ordered and disjoint.

## 2. Acyclic directed inequalities

For every marked A, let B be its old successor symbol, and C its new predecessor symbol. At old right endpoint b, B ties A for the old maximum. This is true either for a genuine switch or for the inserted tied representative at a same-owner tangency. Since a<c<b<d, the new A is the unique strict winner at b, so
\[
 d_A>d_B.
\]
At the new left endpoint c, C ties A for the new maximum and old A is uniquely strict, so
\[
 d_C>d_A.
\]
Thus the following purely combinatorial conditions are necessary: two DS3 words on labels from a common alphabet of size N, internal nonadjacent marked positions in both, identical ordered marked-owner sequence, and the union of directed edges \(A\to B_{\rm old\ successor}\) and \(C_{\rm new\ predecessor}\to A\), pointing toward smaller offsets, is acyclic. This argument does not assume old and new neighboring labels coincide, simple switches, rationality, or infinitesimal offsets.

## 3. Finite exhaustive search

Let λ_3(N) be the abstract DS3 maximum, with λ_3(3..7)=8,12,17,22,27 as in v5 chapter 04-counts.tex. A word of length L with m internal nonadjacent marks requires L≥2m+1. For all tested exclusions, 2m+1 exceeds λ_3(N−1), so each of the two encoded words necessarily uses all N distinct original labels. It suffices to enumerate canonical words, relabeling by first appearance, independently for old and new.

A DFS appends only a nonidentical next label, either an already introduced label or the next unused canonical label. It stores for every introduced pair its number of projected alternating runs (at most four) and last projected member. Appending a new member to a previously singleton pair creates two runs. Any fifth projected run rejects the prefix. This is exactly the DS3 constraint, and by first-appearance canonicalization no valid word is missed. Stop at the established λ_3(N).

For every word of length ≥2m+1 using all N letters, enumerate every increasing m-subset of internal positions with gaps at least two. Canonically relabel the marked owners by their first appearance among the marks and permute the other unmarked labels in every possible way. This covers every relative alignment between old and new words having the same ordered owner sequence. Group by that sequence. Store the distinct directed inequality masks from each side; duplicates can be dropped because in this test no additional ordering information is used. Discard masks already cyclic. For each pair of old/new masks in the same group, test the union for acyclicity by repeatedly deleting a vertex with no incoming edge. An empty set of successful unions proves impossibility.

The replay obtained zero compatible unions at (N,m)=(4,5),(5,7),(6,9),(7,11). Larger m in those N are also impossible because one may drop marks. It additionally excludes (5,8),(6,10),(7,12),(7,13). The direct search sees 557, 17,978, 880,641, and 59,509,312 canonical prefixes for N=4,5,6,7 respectively. At the strongest four targets the number of acyclic single-side-mask combinations tested is respectively 67, 1,589, 87,431, and 10,945,697; all fail the combined offset order. The result is a finite combinatorial certificate independent of solving polynomial equations. Smaller targets may admit combinatorial candidates without any claim that corresponding cubic score banks exist.

## 4. Why this does not settle the asymptotic linear bound

Take any DS3 word W of length L on N letters. Assign offsets in increasing first-occurrence order. If two adjacent letters are neither at their respective first nor last appearances, the transition must go from later first appearance to earlier first appearance: an earlier occurrence of the successor and a later occurrence of the predecessor give a four-term alternating subsequence, and the opposite first-occurrence ordering would extend it to five. Discard every position which itself or either neighbor is a first or last occurrence (at most 6N excluded positions). Every remaining position has descending offset transitions on both sides. Choose a nonadjacent subset of at least (L−6N)/2 of these positions.

Set both abstract words equal to W and mark exactly this subset. All directed inequalities above are satisfied. If increasing original switch times are arbitrarily chosen, shift both endpoints of every marked run right by the same sufficiently small positive h, leaving other switches unchanged. Marked endpoint sets are disjoint, order is preserved, each marked width is preserved, and the closed union spans remain disjoint because neighboring marked runs have at least one intervening run. On any time sector where the two resulting *abstract* winner schedules differ, the new winner is the earlier owner of a descending transition, so its offset rank exceeds the old winner's. Thus even the additional necessary pointwise dominance and schedule overlap conditions are satisfied combinatorially.

Known actual cubic words have L/N unbounded; one may start with their original realized switch times in this abstract argument. There is no assertion that the modified schedule is realized by adding constants to the original cubics, or even by a different cubic bank. This demonstrates precisely that the present discrete offset ordering test, despite the finite improvements, is insufficient by itself to prove an asymptotic linear bound. Further algebraic/analytic relations among the times and coefficients are needed.
