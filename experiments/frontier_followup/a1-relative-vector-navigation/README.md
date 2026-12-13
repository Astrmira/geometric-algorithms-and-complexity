# A1: relative vector errors still permit constant-degree exact retrieval

Under the [hub/list setup](../a1-linear-degree-exact-retrieval/README.md),
suppose that for each current hub x the only approximate query vector
is z_x with `||z_x-(q-x)||≤||q-x||/128`. Errors may depend
adversarially on the search history. At terminal candidates only
a scalar score within relative error 1/128 is needed. A sparse
directed graph still retrieves the exact nearest point. In
particular **no global absolute distance precision of order h is
required**, and each nonterminal move needs only a direction
lookup, without scoring competing neighbors.

This is a different observation model from arbitrary relative
**scalar** errors during navigation: it gives a direction. A
fixed-bit absolute coordinate quantizer is not claimed to supply
relative vector accuracy on every near-zero query displacement.
The theorem is deterministic conditional on the stated observations.

## Direction table

As before choose h-separated hubs Q with cluster radius h, giving
a 2h-net of Ω, and retain every hub neighbor within R=16h for
terminal lookup; packing bounds this directed degree by a constant
depending only on d. For each hub and each vector of a fixed
Euclidean 1/64-net of the unit sphere, also store a hub neighbor of
length ≤R maximizing projection in that tabulated direction,
if the list is nonempty. The table size is constant in n
for fixed d. Table scoring happens in construction only.

If r=||q-x||>R-2h, the true waypoint along q-x of length R-2h
has a hub witness within 2h, yielding a hub neighbor with
projection ≥R-4h onto the true unit direction. The direction
of z_x differs from the true direction by ≤2/128=1/64:
triangle inequality bounds the change in norm and vector,
then divide the two difference terms by the true norm.
The closest tabulated direction to z_x is therefore within
1/32 of the true direction. Its chosen candidate has
true projection at least `R-4h-2R/32=11h`, because each
direction substitution costs at most R/32. Thus

```
r_new² ≤ r²−22rh+256h² ≤ (r−h)²
```

for r>14h. Every move decreases exact distance by ≥h,
even if any candidate comparison on noisy scalar distances
would have been unreliable. This is deterministic;
the same geometric waypoint prevents an empty direction table
on a nonterminal call.

Set T=14h. A norm report s gives interval
[s/(1+e),s/(1−e)] for e=1/128. Verify exactly only if this
interval straddles T. One such exact read is enough:
a nonterminal straddle implies r−T≤2 e T/(1−e)<h, and the
next step is therefore terminal by the certified progress,
whether or not its own observation is ambiguous.

## Relative terminal filter and one constant-exact guarantee

At true terminal distance ≤R−2h, every globally nearest sample
p is in an x-neighbor hub list, by q-to-p≤h and p-to-hub≤h.
If r_*=min distance, let U be the minimum upper interval
endpoint in these lists; then U≤(1+e)/(1−e) r_*.
Read exactly only sites whose lower endpoint is ≤U. They include
all exact minimizers and lie within
`[(1+e)/(1−e)]² r_* < 2 r_*` of q. The zero-distance case
is exact automatically. Use exact values and the chosen tie
rule on the survivors. For any data-independent query in the
uniform cube, the prior volume argument bounds the expected
number within 2 r_* by O_d(1). Thus exact scoring remains
constant in expectation using **fixed relative tolerance**,
with no condition δ=O(n^-1/d). The initial optional exact hub
read adds at most one. The same uniform covering/occupancy
event yields O_d((n/log(n/zeta))^(1/d)+log(n/zeta)) query work;
the directional moves use a single approximate vector
observation, with all table work independent of n.
The terminal scan still visits the local lists. There is no
claim for pruned ANN graphs on real embeddings without the
stated net/hub and observation properties.

Replay checks exact rational margin and relative interval
inclusion on finite grids, including zero radius and ties;
the arbitrary history and random uniform consequences are
given by the analytic proof rather than simulations.
