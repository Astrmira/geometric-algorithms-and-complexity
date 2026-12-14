# The C7 inverted chart has optimum 86 on a 5,000-grid-unit pole cube

Keep the prescribed [135 integer sites](../c7-int32-621/README.md).
For inversion Y=(X−p)/||X−p||², every pole p∈[−5000,5000]³ has
minimum strong net **86** for bounded open balls with at least three
sites. The same 86 labels work throughout [−10000,10000]³ for the
upper bound. This widens the old exact [−1,1]³ neighborhood by a factor
of 5000 in each direction; there is no assertion of local optimality of
this cube, or of the global minimum over poles.

## Upper: interpolation in the lifted cube

For each possible omitted triple, certify a signed conic expression
for V(p)=(p,||p||²,1) from Vᵢ=(Xᵢ,||Xᵢ||²,1): positive coefficients can
appear only on that triple, negative ones only on selected labels.
The sixteen corners of [−10000,10000]³×[0,3·10000²] suffice, since
for any fixed triple its sign cone is convex and includes each corner.
A different basis can witness different corners for that same cone.
The verifier enumerates 18,424 omitted triples and computes every
candidate cofactor sign by exact integer arithmetic. A basis
witnessing two omitted labels applies to all triples containing them.
For V(p)=ΣλᵢVᵢ, set μᵢ=λᵢ||Xᵢ−p||². Then Σμᵢ=0, ΣμᵢYᵢ=0
and Σμᵢ||Yᵢ||²=1, which rules out a ball with the signed separation.
This proves the upper bound without a generic-position assumption.

## Lower: exhaust the exact signed triples as a hypergraph

For each listed rational center c/d and sign s in the earlier exact
certificates, verify its three scored sites are strictly first by
s||dX−c||². The exact minimum of that score at the pole over
[−5000,5000]³ is the sum over coordinates of the signed squared
nearest interval point (s=+1) or farthest endpoint (s=−1).
If that pole score is above all three site scores, choose an
intermediate strict threshold below all other site scores as well.
Inversion gives a bounded open ball because the signed cap avoids
the pole. The 6,467 distinct resulting triples forbid omission of 50
labels. The exact finite census uses the earlier five 27-site groups:
within-group independent sets are exhaustive at every feasible deficit,
pair deficit cutoffs are calculated anew, and the cross-mask recursion
rejects every surviving allocation of an omitted 50-set. Any larger
omission contains a 50-set.

Replay with Python 3 and C++17, assertions enabled:
`sh replay.sh | diff - CHECK.txt`. Dependencies are the cited
sibling evidence packets; no solver or floating-point arithmetic.
