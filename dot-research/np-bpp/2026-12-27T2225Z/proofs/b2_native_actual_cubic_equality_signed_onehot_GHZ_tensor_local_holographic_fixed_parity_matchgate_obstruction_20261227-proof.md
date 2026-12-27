# Actual cubic equality/onehot tensor network: no edge-specific invertible local parity holography

A narrow but exact algebraic obstruction motivated by genuine ternary physical recourse. It concerns only local invertible 2×2 basis transforms making individual original cubic tensors have fixed parity, a necessary condition for usual perfect-matching matchgate signatures. It is not an obstruction to all ordinary matching gadgets, arbitrary grouped/nonlocal transforms, or a computational-complexity lower bound.

## 1. Actual tensor setup

Over a characteristic-zero field (e.g. C), represent ordinary actual proper cubic exact-one stock by its bipartite material/physical-row incidence tensor network, one 2D edge state per actual incidence. Each material of degree3 carries equality tensor
E=a e0⊗e0⊗e0+b e1⊗e1⊗e1
with a,b nonzero (ordinary unweighted a=b=1). Each physical proper row carries the onehot tensor supported on the three binary assignments whose selected count is1. Signed literal offsets can be included: in local actual edge bits x, the allowed signed bits x⊕b_row are onehot. Nonzero weights on allowed states are permitted. Edge contraction is ordinary dual pairing; all transforms must preserve the actual network contraction.

Choose arbitrary invertible matrix Q_e per edge, applied to the material leg, and Q_e^{-T} to its adjacent row leg so contraction unchanged. The question is whether ALL transformed individual material and row tensors can have support entirely in one parity class (even or odd number of1s, class may vary per tensor). This is required for standard perfect-matching matchgate signatures when external status is presence/absence: fixed number of graph vertices enforces fixed parity on feasible removed/present boundary sets, regardless of signs or weights. We prove no such local bases exist for the nonempty cubic incidence stock.

Let Z=diag(1,−1). A nonzero tensor has fixed parity exactly when Z⊗Z⊗Z acting on it gives itself or its negative; supports on parity classes are precisely these eigenspaces. Hence transformed material tensor has fixed parity iff original E is eigenvector of L_1⊗L_2⊗L_3 with L_i=Q_i^{-1} Z Q_i. Each L_i invertible involution, trace0, eigenvalues +1,−1.

## 2. Exact local symmetry classification of weighted GHZ equality tensor

Suppose arbitrary invertible L_i satisfy (⊗_i L_i)E=λE, λ≠0. Flatten at the first mode. Its rank-two image in the other two modes is the 2D space span(e0⊗e0,e1⊗e1); because a,b nonzero and L_1 invertible, the two product vectors
L_2 e0 ⊗ L_3 e0,  L_2 e1 ⊗ L_3 e1
are independent and span that same 2D space. In matrix form every vector of this space is diagonal 2×2, and its only nonzero rank-one lines are e0⊗e0 and e1⊗e1 (rank1 means exactly one diagonal coefficient zero). Thus each displayed product vector lies on one of these two distinct lines. This forces L_2 and L_3 each to be monomial matrices (rescale and possibly exchange e0,e1), with the SAME permutation. Comparing coefficients in the two remaining independent product-vector lines forces L_1 likewise monomial with the same permutation. This is a direct proof of rank-two product decomposition rigidity here, no generic tensor classification assumed.

Apply to parity involutions L_i. If their common permutation is identity, each L_i diagonal and its traceless involution form implies diag(ε_i,−ε_i), ε_i∈{±1}. Product eigenvalue on e0^⊗3 is ε_1ε_2ε_3, but on e1^⊗3 it is its negative, since degree3 odd. E includes BOTH terms nonzero, hence cannot be an eigenvector. Impossible. Therefore if a material equality tensor becomes parity-supported, ALL THREE incident L_i must be anti-diagonal monomial swaps. Their two offdiagonal entries are nonzero and the involution further forces their product1; exact scalings do not affect the support argument.

## 3. Adjacent physical row contradiction, including signed offsets and dual transform

On an adjacent row leg, the applied transform is Q_i^{-T}. Its original parity involution is
M_i=(Q_i^{-T})^{-1}Z Q_i^{-T}=Q_i^T Z Q_i^{-T}=L_i^T
because Z symmetric. Thus if neighboring material equality is parity-supported, the row leg's M_i is also anti-diagonal monomial swap. In the cubic incidence stock all three row legs touch such material equality tensors under the proposed all-local parity conversion, so all three M_i swap their binary basis states.

For a proper physical onehot tensor, applying three anti-diagonal monomial swaps maps every nonzero basis state to its coordinatewise complemented actual bits, multiplied by a nonzero scalar. In signed literal convention x⊕b_row, simultaneous complement of all actual bits complements all signed bits too. Every original nonzero state is onehot in its signed convention; every transformed support state is twohot in that same signed convention, disjoint from original support. Since transform invertible and original tensor nonzero, image cannot be a scalar multiple of original. In particular it cannot be eigenvector of the product parity involution. Contradiction.

Thus no assignment of edge-specific invertible local bases yields fixed-parity signatures simultaneously on all original cubic equality and exact-one tensors. This holds for arbitrary nonzero equality weights and nonzero onehot weights, with actual signed incidences permitted. It is not a restriction to one global orthogonal/Hadamard basis; arbitrary independent invertible edge bases and the correct dual inverse-transpose convention allowed.

A direct scope extension: if some material equality factors are exempted from the parity requirement while some rows also exempted, every nonexempt onehot row must touch at least one exempt material (otherwise the same contradiction at that row). With N rows/materials and degree3, if b row factors exempt then at least (N−b)/3 material factors must be exempt. This is only a counting lower on local parity-conversion exceptions, not physical defect or solver complexity.

## 4. Scope

The obstruction explains why exact ternary packing-hole augmentation cannot be absorbed by the obvious purely local conventional matchgate/holographic transform on the raw cubic factor graph. The preceding clean-safe packing-reference matching inequality is a different actual weight-conservation obstruction; both concern particular matching representations, neither excludes genuinely nonlocal grouping, larger state spaces, optional-vertex tables not having fixed parity, rational degenerations not invertible on the target support, nonmatching algebraic methods, or general algorithms. No ETH or NP inclusion claim. The positive target remains genuine coordinated multiport recourse. No stock rerun/frame tuning.