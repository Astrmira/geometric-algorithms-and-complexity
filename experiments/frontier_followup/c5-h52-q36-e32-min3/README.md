# H52, Q36, E32: maximum eleven-set of size 29

Continue the [H52 setting](../c5-h52-floor36/README.md) with missing
pair graph H. Assume its maximum edge counts on 13 and 12 vertices
are Q=36 and E=32. The [14-site result](../c5-h52-regular14/README.md)
gives maxima at most 41 and 47 on 14 and 15 vertices. In particular
minimum degree is at least five, and for any degree-five site every
other site must have degree at least six and every neighbor at least
seven. Throughout, two distinct vertices have a common neighborhood
inducing at most a matching by the usual local guard.

An eleven-set R with t edges has five exterior vertices, each with at
most 32−t contacts into R. They span at most eight edges (a K5 minus
at most one edge violates the common-neighborhood rule). Hence
52 ≤ t + 5(32−t) + 8, i.e. t ≤ 29. Equality is equivalent to some
maximum twelve-set having a degree-three vertex: delete that vertex
in one direction, and adjoin any exterior vertex in the other.
Indeed equality forces all five rows to have three contacts and the
exterior to have exactly eight edges. If its two missing edges are
disjoint the exterior is a wheel; opposite rim vertices have in their
common neighborhood the other two rim vertices and the hub, impossible.
Thus there is a four-clique with a fifth vertex joined to two members.
R has minimum degree at least three: a vertex of smaller degree must
meet every exterior vertex or exchanging with a nonneighbor improves
29. Its common neighborhood with a universal exterior vertex then
contains all other exterior vertices, not a matching.

Pick R maximizing the sum of 12^(10−degree) among ties. Generate it by
the ordered-block canonical search as in the H53 twelve-set proof, now
with eleven vertices and residual degree sum 58−3·11=25. Impose ok,
force and the five-site guard as there. Enumerate every three-contact
mask, checking one-row and two-row induced graphs (for both possible
adjacencies), all subset ceilings and the tie rule. When checking a
two-row graph, sets missing the newest vertex were already tested in
the corresponding single-row graph. The resulting compatibility bits
filter the later choices by intersection. Restore the four clique sites
then the last vertex. Order repeated interchangeable exterior vertices
by nonincreasing mask index, allowing ties (transposing such vertices
fixes all exterior adjacencies). At each new prefix of size at least 14
recheck all guards, and all subsets containing the newest vertex against
the ceilings for sizes 11 through 15 and eleven-site ties. Finally
check the degree-five condition. The replay uses only argument 1 to
ex11.cpp, since the wheel was excluded above.

Run sh replay.sh with sibling packets present. The final pass uses the
same closure, GF(2) linking and color-isomorphism test as in the
[H53 proof](../c5-h53-mid32/README.md), without H54-specific guards.
Counts list nonempty core strata (index, descending degrees, full
and accepted counts); the next row is profile 1 then visits at depths
0 through 5 and final degree survivors. The last row counts labeled,
nonisomorphic, closure and parity survivors, a duplicate and unused zero.

**Result.** The 940 starting cores yield 111,549 labeled graphs,
78,702 up to isomorphism. Exactly five pass forced closure, none
survive the linking equations. Thus all eleven-sets have at most 28
edges in this regime. Equivalently every maximizing twelve-set has
minimum degree at least four. No claim is made here for minimum
degree four or five, nor for other Q,E values.
