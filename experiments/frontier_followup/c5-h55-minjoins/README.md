# H55 packing two: both ends of the minimum-join range

Suppose sixteen distinct sites in Euclidean three-space have minimum
strong net 12 for open balls containing at least three sites, and
the missing exact-pair graph H is K4-free with 55 edges. If the
maximum packing of vertex-disjoint diamonds is exactly two, the
**minimum join between two disjoint diamonds is 5 or 6**.
This is not an exclusion of packing two.

Use disjoint diamonds A,B with the fewest mutual edges e.
Let the other eight sites R span E edges and send a,b edges to A,B.
The [H55 core](../c5-h55-core/README.md) gives e≤7 and E≤16 since
R is diamond-free. Neither A+R nor B+R packs two diamonds. Thus the
[weighted inequality](../c5-h58-packing-two-complete/README.md)
gives E+2a,E+2b≤42. Put d₁=16−a,d₂=16−b and use
55=10+e+E+a+b. Then

    e≥3,   |d₁−d₂|≤e−3,   d₁+d₂=E−(13−e),
    0≤dᵢ≤e−1.

The last cap follows because each anchor touches 5+e+16−dᵢ edges
and [every four-set touches ≥22](../c5-h55-linking-cap/README.md).

## Residual first, e=3,4

Use the [H56 packing-two search](../c5-h56-packing-two-complete/README.md)
and its common header. For d=d₁+d₂ the larger possible individual
deficit is at most m=min(e−1,floor((d+e−3)/2)); skip d>2m.
Generate all R shapes by a densest four-set and its complement
(up to internal vertex permutations, joining masks normalized under
both automorphism groups). Use the maximum-two neighbor rule into
the densest set, reversed only on ties. Verify the maximum,
diamond freedom and local guards.

For each side enumerate all attachment masks of ≤2 contacts per site
in R within budget m. Reject any induced local violation and any
two disjoint diamonds on that side with R. Quotient only by that
anchor's automorphisms, keeping R labeled. Pair lists with d₁≤d₂
using the displayed constraints. Already every four-set inside R
has its full touch, checked before trying all labeled joins with e
edges. On the full chart require the local guards, no three disjoint
diamonds and all four-set touches. No other use of minimality is
needed in these two cases.

## Anchor first, e=7

Here every disjoint pair has seven mutual edges. Use the ten normalized
H56 cores modulo both anchor automorphisms and anchor interchange.
Every new vertex of R is assigned all its anchor contacts together.
If a present diamond disjoint from an original anchor sends fewer than
seven contacts to it, that is final: a sixth internal edge is forbidden
and all contacts to the untouched anchor are fixed. Use this for one
and two assigned labels and when testing a prospective R edge alone.
Order labels by decreasing contacts with ties fixed, allowing repeats.
For each partial roster the current deficit plus all remaining slots
times the next deficit must be ≤10 since E=6+d≤16. Each side has
deficit ≤6; at completion require difference ≤4.

Check every four-set inside the eight anchor vertices for touch at
roster completion. Any R edge infeasible in isolation by the preceding
test, the local guards or triple packing can be discarded. Even the
union of the remaining edges must meet all touch lower bounds and
have at least E candidates. Enumerate all size-E subsets with local
checks, diamond freedom inside R and no triple packing as in H56,
then require all touches. The inherited hereditary guards are the
common-neighborhood matching caps and the forced-completion tests
including reciprocity, detailed in the cited H56 proof.

Run `sh replay.sh` with C++17. Counts use labeled joins and rosters
rather than isomorphism counts of full graphs. The e=7 roster count
here is after the additional anchor touch test.
