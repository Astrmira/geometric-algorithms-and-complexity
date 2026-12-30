# C7 roster addendum: at most 43 requests if the 21 sites lie on two planes/spheres

## Theorem

Take **any Latin square** of order seven, with all 21 sites distinct and split into its three columns of seven. If every site lies on the union of two planes or spheres in \(\mathbb R^3\) (one of each allowed, intersections arbitrary), at most **43 of the 49 requested triples** can be isolated by ordinary balls. This improves the immediate complete-incidence consequence of the companion one-surface theorem (at least one miss); here at least six requests must fail. It does not purport to be sharp at 43, and it does not bound the completely unrestricted free placement.

## Proof

Assign every site to one containing surface; overlaps are assigned arbitrarily. Let the first substock have size \(s\le10\) (switch surfaces otherwise), and sorted column counts \(a\ge b\ge c\). Column permutation is harmless; the other counts are \(7-a,7-b,7-c\). Let \(t,u\) be the numbers of ALL originally requested triples monochromatic in the first and second substock respectively. We count original requests, not just realized ones.

Every request has exactly three labels, so belongs to exactly one substock by having a majority of at least two labels there. The sum of within-substock cross-column pair counts is \(P=49+2(t+u)\): a monochromatic request contributes three such pairs, any other contributes one. Pair uniqueness gives
\[
 P=ab+ac+bc+(7-a)(7-b)+(7-a)(7-c)+(7-b)(7-c),
\]
hence
\[
 t+u=49-7s+ab+ac+bc. \tag{1}
\]
This identity is independent of the Latin square.

For a substock with counts \(x,y,z\), \(n=x+y+z\), and \(w\) monochromatic original requests, let \(d\) be the number of missing majority requests assigned to this substock. Project the realized traces onto its plane/sphere exactly as in the previous proof and use the planar hull graph. Among all majority requests, a split request compels its one surviving pair, and a monochromatic request compels at least two of its three edges. Thus the full majority demand is \(xy+xz+yz-w\) distinct support edges. The total planar edge capacity is \(P_n=3n-6\) for \(n\ge3\), and \(P_n=\binom n2\) otherwise. Define
\[
 D=\max(0,xy+xz+yz-w-P_n).
\]
Each missing request removes at most two from that demand, and at most \(w\) missing requests can remove two instead of one. It follows that \(d\ge \lceil D/2\rceil\) and \(d\ge D-w\).

Moreover the three planar bipartite cuts have capacity \(B_n=2n-4\) for \(n\ge3\), and \(B_n=\binom n2\) otherwise. The full majority demand across the first cut is \(x(y+z)-w\). Each omitted majority request removes at most one from this *lower bound*: for a monochromatic request at least one edge was charged, and for a split request only one survives. The analogous two inequalities give
\[
 d\ \ge\ L(x,y,z,w):=\max\left\{
 0,\left\lceil D/2\right\rceil,D-w,
 x(y+z)-w-B_n,\ y(x+z)-w-B_n,\ z(x+y)-w-B_n
 \right\}. \tag{2}
\]
These are valid even for empty columns or very small substocks. The cap-connectivity argument still applies to at most three points; no full-dimensional sphere hull is needed for the elementary small graph budgets.

The missed majority requests for the two disjoint substocks are disjoint, hence the total number of misses is at least
\[
 L(a,b,c,t)+L(7-a,7-b,7-c,u). \tag{3}
\]
Use (1) to allow every integer \(t\in[0,bc]\) and \(u=49-7s+ab+ac+bc-t\) satisfying \(0\le u\le\min((7-a)(7-b),(7-a)(7-c),(7-b)(7-c))\). This relaxes the actual Latin-square structure and is therefore safe for *every* Latin square. For every \(s\) the two quantities in the following table are the total number of tested profiles and the smallest value of (3):
\[
\begin{array}{c|rrrrrrrrrrr}
s&0&1&2&3&4&5&6&7&8&9&10\\\hline
\#&1&1&2&4&5&8&14&18&25&35&34\\
\min&21&19&17&15&13&11&9&8&7&6&6
\end{array}
\]
The purely integer replay enumerates the 147 profiles; no coordinate search or particular Latin square is needed. At minimum six, the only count profiles are \(3,3,3\) (with \(2\le t\le7\)) and \(4,3,3\) (with \(5\le t\le7\)). Thus if 43 were attained, the smaller surface would have one of those balanced profiles, not a concentrated whole column. An independent tighter small four-variable count in the replay verifies the same minimum using the simultaneously available numbers of each split-pair type and monochromatic type. This is a necessary-count lower bound on misses, not a construction of 43.

The proof uses the actual spatial ball traces restricted separately to the two surfaces, with the original pair uniqueness. It does not assume that a surface contains a particular column, that the surfaces meet transversely, or that the witnesses are spherical caps in the ambient unrestricted 21-point stock.
