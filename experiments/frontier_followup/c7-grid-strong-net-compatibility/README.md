# Strong-net lower bound 82 on the fixed 135-site C7 grid

Keep exactly the [same signed-32-bit sample](../c7-int32-621/README.md).
The [first strengthened bound](../c7-grid-strong-net-75/README.md)
used separate group extremes and 19 cross traces. Here the same
groups, with the same 1,625 within-group strict traces, are combined
with **4,415** two-group cross traces. Every bounded open-ball strong
net at threshold three has at least **82** sites on this fixed
instance. This does not prove that 82 suffices; adding other
balls can only increase the lower bound.

For an independent set (complement of a hitting set), let d_i be its
deficit from maximum size inside group i. The five caps are
(13,12,12,14,12). A set of local size M_i−d_i is explicitly
enumerated by include/exclude recursion under the verified triples;
the verifier also rules out size M_i+1. Every selected pair in
a group accumulates the mask of all third vertices that would
complete a two-group trace. Two chosen blocks are compatible if
neither of their masks hits the other block. These are exact tests:
every two-group triple has at least two sites in one of its two groups.
They are necessary, not sufficient, for avoiding all ball traces.

The table Q in verify.py lower-bounds d_i+d_j by checking every pair
of local sets with smaller combined deficit. On these inequalities
alone the total deficit is at least six (a five-dimensional integer
check). For each remaining integer deficit pattern through 9,
compatible group choices are sought by recursively assigning the
smallest current domain and filtering all other domains. No such
pattern has a compatibility clique on all five groups. Hence the
complement has at most 63−(9+1)=53 sites.

The compressed text contains rational centers and squared radii,
not solver output. Each row has three zero-based indices, three
center numerators and a common denominator, followed by the
numerator and denominator of the squared radius. Replay with
`python3 -B verify.py | diff - CHECK.txt`. Discovery used exploratory
order-three Voronoi adjacency; none of its numerical decisions is
taken as evidence by this verifier.

## Extension: the same certificates force at least 85 points

No new geometric input is needed. The compatibility search in
`compatibility85.cpp` represents each 27-site block by a 32-bit mask.
It enumerates an independent block by adding its least remaining
chosen site and masks out every vertex completing a triple with two
already chosen sites. When a block is completed, its five forbidden
masks give the exact two-group compatibility test against another
block. It uses the same verified balls and group caps as verify.py.
For total deficits 10, 11 and 12 there are 209, 359 and 573 integer
patterns satisfying the pair inequalities; all are rejected by
compatibility. The largest necessary one-group deficit is eight.
Thus the complement size is at most 63−13=50 and a strong net has
at least **85** sites. This remains a lower bound.

Run `sh replay85.sh` for the exact ball checks, the earlier profile
cases 0–9, and the additional compact census. The count and the
decoder are deterministic.

## Three-group constraints raise the lower bound to 87

At total deficit 13, the two-group tests alone allow a compatible
choice. Add the enclosed 753 exact three-group triples. During a
search branch, a newly selected block and each already assigned
block forbid any third vertex belonging to such a triple in each
remaining block. The exact trace checks and the same compatibility
search leave zero completions over all 865 deficit-13 and 1,250 deficit-14
patterns. The complement thus has size at most 63−15=48, proving a
strong net needs **at least 87** sites. Attainability remains open.
Replay the entire chain with `sh replay86.sh`.

For clarity, the finite certificate hypergraph itself has a hitter of
size 87. An exact complement witness, encoded by 27-bit local masks
in increasing global site order within each group, is
`103224900 67161949 52438916 51708098 37904453`.
This certifies an upper bound only for the listed traces, not for all
open balls on the sample.
