# H55: K4-free forces two disjoint diamonds

For sixteen sites in Euclidean three-space with minimum strong net 12 for
open balls containing ≥3 sites, suppose the missing exact-pair graph H
has 55 edges and no four-clique. Then **two vertex-disjoint diamonds
exist**. This does not assert a partner for every diamond or exclude
packings of sizes two through four.

## Losing two contacts by exchange

Call a site outside a diamond full if it sees two of its vertices;
no exterior site sees more by the [five-site rule](../c5-h57-diamondfree/README.md).
If there is a diamond, **some** diamond sends at most 22 contacts outside.

Otherwise each diamond has at least eleven full sites and at most one
nonfull site. Fix a diamond with tips x,y and centers a,b. Among its
full exterior sites write T for those seeing x,y; C for those seeing
a,b; X for those seeing x and one center; Y similarly with y.
Both T and C have size at most three since common neighborhoods have
size at most five, including two original sites.

If v belongs to C, it can replace either x or y to give a new diamond.
No site of X can be adjacent to v, since replacing y would give it
three contacts. Replacing x thus makes every site in X nonfull.
Hence |X|≤1 and symmetrically |Y|≤1, impossible. Thus C is empty.

For v in X replace y by v. Among T and Y together at most one site can
fail to see v, as every failure becomes nonfull. The pair y,v shares
also one center. Hence |T|+|Y|≤5. If both X and Y are nonempty,
adding the symmetric bound contradicts the eleven full sites.
Suppose X is empty. Each center and y already share the other center,
so |Y|≤8. Necessarily |Y|=8 and |T|=3. Each v in Y can replace x,
so it sees at least two of T. But each t in T shares at most five
neighbors with y; thus at most fifteen T–Y edges are possible instead
of sixteen. This excludes the last case.

When H is diamond-free, it contains an induced four-cycle: without
one, every pair would have at most one common neighbor, contradicting
the count of two-edge paths at degree sum 110. On a four-cycle,
each opposite pair supports at most three full sites and each adjacent
pair at most one (else a diamond). Outsiders see at most two vertices
by maximality. Thus **every** such cycle sends at most 22 contacts.

## Squeezing the exterior before assigning labels

Assume at most one disjoint diamond can be packed. Take the diamond
just proved to exist with ≤22 contacts, or a four-cycle in the
diamond-free case. Its twelve-site exterior R is diamond-free. Its
edge count E is ≥28 or ≥29 respectively and ≤31 by the
[twelve-site bound](../c5-h60-equality-structure/README.md). Thus
the [H57 streams](../c5-h57-diamondfree/README.md) already cover
all needed exterior graphs (the enumeration there depends only on R).

For v in R write d_v=2 minus the number of contacts into the anchor.
Try every vector in {0,1,2}^12 of sum E−26 for a diamond, E−27 for a
cycle. For every four-set U in R, put t=e(U), b=e(U,R−U). Then

    t−3 ≤ sum_{v in U} d_v ≤ t+b−14                        (diamond)
       0 ≤ sum_{v in U} d_v ≤ t+b−14                        (cycle).

The upper bound follows from [touch ≥22](../c5-h55-linking-cap/README.md).
For the lower bound in the diamond case the anchor with U spans
5+t+8−sum d_v edges. It cannot reach 17 by
[the two-diamond consequence](../c5-h55-core/README.md), under our
packing assumption. Thus the double-contact sites induce neither a
four-cycle nor a paw. In particular this pruning is not used to assert
that an arbitrary unpartnered diamond has this property.

Try all masks of size 2−d_v into the anchor, in minimum-domain order.
At each insertion require the [H56 local guards](../c5-h56-diamondfree/README.md):
common neighborhoods of size ≤5 inducing matchings with at most one
edge at size five and none for adjacent endpoints; forced completions
of edges capped at three, independent and unique at three, with
reciprocity for adjacent completions. For clarity, these partial
checks are sound even before every anchor contact is inserted: every
overfull witness persists, and any set already at capacity must
remain unchanged. An adjacent pair of completions cannot become an
independent triple. Require diamond freedom throughout only in the
cycle case. At completion check all four-set touches ≥22.

Run `sh replay.sh` using C++17. All seven searches end with zero leaves.
Only sibling sources and hashes are used, not stored generated graphs.
