# Convex-hull indistinguishability: the finite ANN target stock matters by an unbounded factor

## Theorem
Fix d≥2, λ>1, k=λ⁻¹, δ=1−k² and α=acos((1+k)/2). There are two finite true Euclidean inverted stocks W and W⁺ with *identical convex hull*, full-dimensional and origin interior when a maximal horizontal code is used, whose minimum external λ-sink neighbor counts are respectively
    d(W)=2,    d(W⁺)=2+Pack_{S^{d−2}}(α).
For fixed d≥3 this ratio diverges as λ↓1. The extra sites in W⁺ are all midpoints of pairs of original sites, already lying in the old convex hull. Thus exact minimum local degree cannot be determined by the inversion hull alone, and replacing the finite target list by the entire hull can overestimate the actual finite-stock optimum by an unbounded factor. This does not refute a uniform *upper* bound in terms of the hull, or the global spherical-code extremality conjecture P.

## Explicit stock
Split R^d=R^{d−1}×R. Let X⊂S^{d−2} be a strict angular α-packing of cardinality N. Put B=2/δ and D=3B, and define
    a_x^±=(x,±B),    g^±=(0,±D),    W={a_x^±: x∈X}∪{g^+,g^-},
    v_x=(x,0)=(a_x^++a_x^-)/2,    W⁺=W∪{v_x:x∈X}.
All actual original sites are the inversions of these distinct nonzero points; source is the origin. The added sites are actual affine midpoints in the inverted coordinates, so convex hulls are identical. If X is maximal cardinality strict packing, it is inclusion-maximal; hence every horizontal unit direction has dot≥cosα>0 with some x∈X (otherwise one more vector can be added). Consequently conv X contains a positive ball in its horizontal subspace, and the prism conv X×[−B,B] ⊂conv W gives full-dimensional origin interior. The construction does not require knowing an explicit optimum code; any realizable strict code yields the corresponding exact counts with its N.

## Original W requires exactly two neighbors
Use the double-inversion ball formulation: each target w's open small ball B(w,k||w||) must be covered by selected open large balls B(s,||s||). For each a_x^+, its small ball is contained in the single large ball of g^+ because
    ||g^+−a_x^+|| + k||a_x^+|| = sqrt(1+(D−B)²)+k sqrt(1+B²) ≤ D.
Here is an explicit bound, valid for every k∈(0,1). Since sqrt(1+B²)≤B+1/(2B),
    B−k sqrt(1+B²) ≥ (1−k)B−k/(2B)
                   =2/(1+k)−kδ/4 > 3/4 .
On the other hand
    sqrt(1+(D−B)²)−(D−B)
      =1/[sqrt(1+(D−B)²)+(D−B)] ≤1/[2(D−B)]=δ/8<1/8 .
Thus the containment is strict. The negative half is symmetric. Both guards cover themselves, so selecting the guard pair suffices for all finite original targets.

Each guard is individually mandatory, even in the augmented stock. Query in inverted space at its own center g^± is in its own small bad ball (k>0). A neighbor w strictly improves there iff 2g^±·w>||g^±||²=D². For a same-side endpoint the left side is 2DB<D² since D=3B; opposite-side endpoints, midpoints, and the opposite guard also fail. Only the matching guard is accepted. Thus d(W)=2.

## Every horizontal midpoint creates a separate genuine requirement
For each x∈X, consider its added midpoint v_x. Choose inverted query y=t(x,0) with t∈(1−k,1+k) sufficiently near 1+k from below that
    t/2 > max(0,max_{z∈X,z≠x} x·z) .
This is possible because the strict packing implies all distinct dot products are <ρ=(1+k)/2, and the smaller endpoint (1−k)/2 is also strictly below ρ. The query is genuinely bad for v_x because ||y−v_x||=|t−1|<k. For a candidate w, strict improvement is exactly y·w>||y||²/2. Both guard projections are zero. For any endpoint or midpoint associated with z∈X the condition becomes x·z>t/2. Thus the only accepted neighbors for this query are the three points a_x^+,a_x^-,v_x associated with the same horizontal direction x. These accepted groups are disjoint for distinct x, and none includes either guard. Every admissible set for W⁺ therefore selects both guards and at least one member per horizontal direction, giving ≥2+N. Conversely selecting precisely the two guards plus all v_x covers all original endpoints and the added sites' own small balls. So equality holds.

For the continuum completion question, retain candidates from original W but demand coverage for every nonzero target in K=conv W. All v_x belong to K, so the same queries give a lower bound 2+N. Selecting all original vertices always covers every convex-hull target: at any bad inverted query y, target w∈K satisfies 2y·w>||y||², hence by linearity some original vertex does too. The continuum-completion optimum is thus finite but may have unbounded ratio to d(W). In d=2, X⊂S⁰ has N=2 (the two antipodes) giving degree 2 versus 4. In d≥3, already circle codes in the horizontal sphere have N→∞ as α→0; maximal codes realize the stated Pack count, so the discrepancy grows without bound at least as fast as a circle packing (and in fact with dimension d−2 angular packing order).

## Flower geometry and novelty boundary
The representation of a convex body's support function by a star-shaped union of Euclidean balls through the origin is established literature: these are the **flowers**, with a petal B_x of center x/2 and radius ||x||/2, as in E. Milman, V. Milman, L. Rotem, *Reciprocals and Flowers in Convexity*, https://arxiv.org/abs/1812.08709, and V. Milman, L. Rotem, *Novel view on classical convexity theory*, 2020, https://arxiv.org/abs/2005.11253. The unshrunk union here consists of their petals B_{2w} and is determined by conv W. That representation and the inversion/polarity connection are prior mathematical tools, not claimed novel.
The present ANN selection problem is different: it simultaneously restricts which petals may be selected and shrinks each **specified original stock target's own ball** about its center by a fixed k. The union of the shrunken target balls is not determined by the unshrunk flower (equivalently the convex hull). The explicit same-hull degree gap above makes that distinction quantitative. It also warns against replacing a finite target list by an entire convex hull or by global constant-support constraints when studying actual local ANN degree.
