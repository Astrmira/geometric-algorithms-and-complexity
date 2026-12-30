# Exact nonempty-trace injectivity of paired digits, and a distinct-trace global deletion barrier

This strengthens the earlier global row/column deletion barrier from uniform raw/effective query-address fractions to uniform fractions of **distinct nonempty designated traces within each precision level**, with the same 2^−44 constant. It uses the literal paired-address table and its sharp sign-rank-seven witness, and is not a bound for additional real ball traces.

## 1. Every nonempty effective query trace determines its full effective address

At a fixed precision j of the main paired construction (k layers, m levels, a=k+2m,b=k+m), the effective query strings consist of horizontal bits r≥1+2j and vertical bits r≤k+j. Thus there are E_j=2k+2m−j effective bits in total. In layer i a query has a nonempty designated block iff
    s_(i+2j)=t_(i+j).
When equal, its entire hit block has exactly 2^j labels, determined by the visible horizontal suffix r≥i+2j and vertical prefix r≤i+j. These are the elementary pairing facts of note 65 §2: the sole paired constraint with both ends read is h=j, the unread free bits are exactly u_(i+1),u_(i+3),…,u_(i+2j−1), and distinct visible assignments in one layer have disjoint nonempty blocks.

Let F be any nonempty designated trace and let i₋,i₊ be its first and last nonempty layers. From any one label in layer i₋ we can recover every horizontal query bit r≥i₋+2j. From any hit label in layer i₊ we can recover every vertical query bit r≤i₊+j. The only still unknown effective horizontal bits are s_(i+2j) for 1≤i<i₋. Each such layer is empty, so its two tested paired bits differ, forcing
    s_(i+2j)=1−t_(i+j),
whose right side is already known. Likewise the only unknown vertical bits are t_(i+j) for i₊<i≤k, forced to 1−s_(i+2j) because those layers are empty. Thus every effective query bit is recovered. The map from effective addresses with nonempty trace to their distinct full designated nonempty trace masks is **injective**, not merely at most polynomial-to-one.

The k equality tests involve disjoint horizontal/vertical bit positions. An empty trace requires all k inequalities, so exactly 2^(E_j−k)=2^(k+2m−j) effective addresses have empty trace. Consequently the precise number of distinct nonempty traces at precision j is
    (2^k−1) 2^(k+2m−j).
Including the one empty trace adds one. Nonempty traces at different j are also distinct, since every hit layer has exactly 2^j labels.

These are exact combinatorial statements for the complete original paired address stock, not for an arbitrarily thinned stock. Deletion fractions below are measured relative to these original full-stock trace types, before label deletion.

## 2. Retain only the 63 nontrivial antipodal witness classes for affine/ball impossibility

Use the previous seven-label rank-seven certificate and its flip orbit at any translated layer block/precision window. In its 64 rows one actual mask is empty on the seven witness labels (mask 0); all the other 63 rows represent the nontrivial antipodal classes and have at least one actual positive witness label. Every such row remains nonempty on the full paired stock after any legal flip.

The 63 nontrivial classes already forbid an exact 4D ball or R⁵ affine halfspace representation on the seven labels. Indeed the actual point-feature matrix has six rows including the constant 1: for a 4D ball use (1,p,||p||²), and for a 5D affine halfspace use (1,p). Seven columns have a nonzero dependence c, and the constant coordinate gives Σ c_i=0, so its nonzero signs include both a positive and a negative. Any extension of its zero coefficients' signs is a nontrivial sign class, covered by the retained 63 rows. That row or its opposite strictly aligns with c, contradicting the dependence. This argument uses the actual affine/ball feature space, not the stronger arbitrary-matrix sign-rank claim on the 63-row subset; the full 64-row sign-rank-seven certificate remains available separately.

## 3. Global deletion barrier using distinct nonempty trace fractions

In a larger paired table k≥14,m≥8 let δ_i be the fraction of original layer-i labels deleted and ε_j the fraction of the original **distinct nonempty** designated traces at precision j deleted. Suppose the retained incidence table admits exact 4D balls, 3D balls, or R⁵ affine halfspaces.

For an arbitrary shifted witness bank the previously constructed digit-flip subspace G has codimension 44. Every retained nontrivial witness row remains a true nonempty designated trace after each flip. Its effective query address is uniform on an orbit of size at least 2^(E_j−44), by the previous projection/fiber proof. By injectivity in §1, the number of those effective addresses whose distinct nonempty trace was deleted is precisely the corresponding number of deleted trace types in that orbit. In particular, it is at most ε_j(2^k−1)2^(k+2m−j)≤ε_j 2^E_j. The row deletion probability is therefore at most 2^44 ε_j, with no loss from address duplication. The witness label deletion probability remains at most 2^44 δ_i.

Every flip of the bank must lose at least one of its seven labels or 63 nontrivial rows, by §2. The union bound hence gives for every layer and precision shift
    sum_over_7_labels δ_(c+i_ℓ) + sum_over_63_rows ε_(j₀+j_r) ≥ 2^(−44).
Average over layer and precision shifts exactly as in the previous global deletion theorem. If δ̄ is the uniform average of δ_i over layers and ε̄ the uniform average of ε_j over precision levels,
    7 k/(k−13) δ̄ + 63 (m+1)/(m−7) ε̄ ≥ 2^(−44).
There is no large-k assumption beyond the original witness size. This is a constant fraction necessary deletion of original labels or **precision-uniform distinct nonempty trace types**, not just duplicated raw query addresses. Uniform averaging over precision is essential because their numbers differ exponentially; no conclusion about unweighted pooling of distinct traces across all j or uniform sign-entry error fractions is asserted. As before, deleting some constant fraction of original data/rows or changing the pairing mechanism is not ruled out, and the free C1 problem remains open.

## 4. Exact controls

The replay exhausts several small full address tables at every precision, builds their actual nonempty block masks, verifies exact injectivity by reconstructing each effective query from its first/last hit layers and their visible assignments, counts the empty fibers and checks the exact distinct nonempty trace formula. Five whole address stocks over 15 precision banks yield 132,312 enumerated effective queries, 4,636 empty queries, 127,676 unique nonempty traces reconstructed exactly from their first/last hit layers, 211,552 recovered absent-layer bits, 649,368 layer block checks, and 127,676 cross-precision distinctness tests. The previous rank-seven certificate and legal flip replay establish independently that the 63 nontrivial row replicas always have actual witness hits; no new geometric model is assumed.
