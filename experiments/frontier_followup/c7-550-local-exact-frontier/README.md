# A positive local barrier to any strict 551st C7 trace at the known 550 layout

This is about the fixed strict [550 reference layout](../c7-550-full-both/README.md), 135 sites, 621 prescribed three-site traces. If every label moves by at most **2^-98 carrier units in infinity norm**, the realization count of prescribed traces is at most 550. All ball centers, radii and orientations of the coordinate paths can be completely reassigned; we do not require any original positive witness to survive. Also, at radius 2^-67 at most two previously absent traces can enter (thus the count is at most 552). These are local barriers for the particular reference, not global bounds for arbitrary position assignments and not a new positive layout.

If at most one label may move farther than 2^-98 (and can then move arbitrarily far), that label **cannot** give any new trace if it lies on the 37-element exclusion list in CHECK.txt. This is an exclusion test only: no success is claimed for the other 98 labels.

The reference's 324 strict endpoint-spanning positives plus 226 other strict positives establish the old 550, while the independently reconstructed 621-word roster pins its other 71 targets. For each absent target, a set of 5 labeled sites straddles its required membership. In carrier units let P_i be their offsets from one fixed old point, and c_i the signed affine cofactors for A=(1,P) with overall sign chosen positive on required inside labels. They satisfy Σ c_i=0, Σ c_i P_i=0 and L=Σ c_i||P_i||²>0. Any strictly correct ball would give a negative result upon summing its signed in/out inequalities with c_i, which contradicts this exact L. The same weighted obstruction works after perturbation if the signs of all perturbed cofactors and L persist; no restrictions on all other labels or candidate centers are used. This is stronger than using the geometry of the old projected endpoint-center search.

As in the [prior 25-label completion barrier](../c7-550-positive-motion/README.md), a coordinate box of radius ε≤2^-60 moves each subtracted 3×3 volume matrix entry by at most 2ε; multilinearity bounds the change in each cofactor by
```
ε B_i,   B_i=2 sum |2×2 minors| +8·2^-60 sum |matrix entries|+48·2^-120.
```
Hold the expansion's old origin fixed. A product bound for L is
```
|ΔL|≤ε Σ_i [B_i Σ_k (|P_i,k|+1)^2+|c_i| Σ_k (2|P_i,k|+1)].
```
The rational checker verifies a factor-two safety margin for each stored support. Every absent target has at least one support surviving the 2^-98 threshold; 69 have a support surviving 2^-67. The larger two windows are not asserted optimal or geometrically sharp. To gain a particular absent trace using a sole large displacement, its label must belong to every listed support for that trace. The union of those intersections contains only 98 labels, yielding the 37 exclusions. This records exactly why the certificate is robust to arbitrary reassignment of the centers.

Replay: `python -B check.py ../c7-550-full-both/FAST.jsonl | diff - CHECK.txt`. The checker compares the prior roster's SHA, reconstructs the prescribed traces combinatorially, and independently checks all signed lifted blockers in rational arithmetic. SITES.json is byte-identical to the exact exported 550 sites used by the prior positive-motion certificate; path sibling need only supply the prior FAST witness bytes. No continuous optimizer status is treated as proof.
