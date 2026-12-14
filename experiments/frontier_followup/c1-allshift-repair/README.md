# One shared sample repairs the entire union pointwise

Under precisely the full rank-five hypothesis of
[the width-transition theorem](../c1-allshift-transition/README.md),
with H=1+⌈log₂ D⌉ and D=d+1,
$$
 \boxed{\ τ(k)\le O\left(\frac{W}{k} H²\right)\quad
       \text{for every }k>0\ }.
$$
Here τ hits the **whole union** of shifts and all contiguous level
intervals. Consequently when W=N is the number of unit labels and
D=O(log N), a full Ω((N/k)log N) cannot occur even at one
threshold in this complete representation. The known single-bank
hard lag-zero table is not a contradiction: all other word/shift
signs on the same placement are essential, though arbitrary interval
restrictions do not have to be realized. Arbitrary free 3D balls,
selected partial tables, and other shift rules are not bounded here.

## A reusable weighted path repair

Suppose an indexed family of rooted forests has vertices carrying
nonempty sets of labels, pairwise disjoint within each forest.
A vertex weight is the sum of its label weights. Assume the total
vertex weight over all forests is ≤R W, R≥1. Inter-forest overlaps
are arbitrary. We can hit **every** downward path segment of
weight ≥3B in any forest by
$$
 (1+\log R)W/B
$$
original labels.

Within each tree assign to a vertex the half-open interval from the
sum of weights of its strict ancestors (excluded) to the sum
including itself (included). Mark the vertices whose intervals meet
one lattice modulo B. Uniform offset gives expected count at most
the tree weight divided by B; choose offsets attaining at most
the summed mean. These are deterministic landmarks, not yet
purchases. For every landmark v with inclusive ancestor weight
at least B, fix the shortest suffix ending there of weight ≥B
and let U_v be its union of labels.

Each segment of mass ≥3B contains one of these U_v in full.
Indeed write (a,b] for its concatenated interval. Take a lattice
point in (a+B,b]. Its vertex v is in the segment, and the
segment's prefix through v already weighs more than B. The
shortest qualifying ancestor suffix therefore starts within the
segment. This remains true for arbitrarily large individual weights.

Choose each original label of weight w independently with
probability 1−exp(−w log R/B), **once for all forests**.
Expected cost is at most W log R/B. For each fixed U_v still
missed buy one label of v. Because labels do not repeat within
a path, the missed probability is at most 1/R. There are at
most R W/B landmarks, so repair costs at most W/B in expectation.
Every heavy segment is now hit. This argument uses no independence
of events in different forests.

## Apply to the full horizontal table

Use the initial laminar purchase of the transition theorem §4
at k/8, costing ≤8W/k collectively. By §§1–3 there, any heavy
test still missed contains an entire consecutive colour segment
of hit cells weighing ≥k/(160H). The colours give actual rooted
forests: the parent is the last previous cell of the same colour
in the path order, known from the present position and its
ancestors. Within-node ties are linearly ordered; predecessor lists
are consistent by online colouring. A colour segment therefore
follows a downward path, with no intermediate same-colour cell
omitted. For each shift, aligned block and type, the group/colour
forests use disjoint cells. The weight sum is at most 2HD W,
since each label occurs for at most H blocks at its own level,
two types per block and D shifts.

Apply the repair with R=2HD and B=k/(512H). As
3B≤k/(160H), this hits every outstanding test simultaneously.
The total cost is at most
$$
 (8+512H(1+\log(2HD)))\, W/k,
$$
which gives the claim. In contrast to integrating across scales,
this argument does not truncate the small cells of each path.

Run python3 -B check.py for finite validation of the landmark
containment invariant and repair coverage on overlapping forests.
