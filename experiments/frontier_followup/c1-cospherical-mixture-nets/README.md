# Strong ball nets for arbitrary mixtures of cospherical and planar pieces

**Scope.** Deterministic weighted finite samples in three dimensions. Their pieces may lie on entirely different spheres or planes, can interleave arbitrarily, and need not have an angular density, separation, or any common center. Nets use sample points. This does not give a linear bound for arbitrary samples or close the free C1 lower-bound goal.

Partition the samples into nonempty pieces of total masses p_i (normalized sum one). Suppose each piece lies on one plane or one sphere. Let τ(ε) be the size of the smallest strong ε-net for open Euclidean balls, and let I be any selected subcollection of pieces with leftover mass q=1−Σ_{i∈I}p_i. For an absolute constant C,

    τ(ε) ≤ C/ε [(Σ_{i∈I} √p_i)^2 + q log(2+q/ε)].                (1)

When q<ε/2 no leftover net is required and the second term can be removed (with the same constant after enlargement). All inequalities also hold for closed balls. The choice I and the budget ε may vary independently across problems, but do not change the underlying sample.

**Proof.** On the sphere centered at c with radius a, the restriction of a ball centered at b with radius r is a halfspace: using ||x−c||²=a², its test is 2(b−c)·(x−c)>a²+||b−c||²−r² (use ≥ for closed). Plane restrictions are disks. Both admit linear-size strong nets, with constants independent of locations, rotations or scale; see [the corrected version by Matoušek, Seidel, Welzl](https://kam.mff.cuni.cz/~matousek/oldpaps.html) and [Pyrga–Ray](https://doi.org/10.1145/1377676.1377740). Weighted finite sets follow from the unweighted bounds by replicating copies (interpreting sampling on a multiset) or perturbing identical copies while preserving a finite roster of strict trace witnesses; approximate weights with a constant margin, using ε/2 if necessary. Every ball trace on a finite set, for either open or closed balls, is realized with strict inequalities by slightly shrinking or enlarging its radius; an empty trace is irrelevant. The same shift property holds for restricted halfspaces and disks. Thus finite weighted approximations also cover adversarial atoms at a boundary.

Set S=Σ_{i∈I}√p_i. If S>0, assign each included piece the absolute threshold b_i=(ε/2)√p_i/S. A piece of smaller total mass than b_i requires no net. All remaining pieces cost at most Σ_{i∈I} C p_i/b_i=2CS²/ε. Any missed ball has I-mass strictly less than ε/2 (or zero if I is empty). For the complement use the generic strong VC bound at absolute mass ε/2, i.e. relative mass ε/(2q), at cost O((q/ε)log(2+q/ε)) if q≥ε/2. The ball range class has bounded VC dimension, via the paraboloid lifting; the finite weighted extension uses the same strictly separated traces. This yields (1). Cauchy–Schwarz shows that S² is the optimal cost coefficient for this independent per-piece allocation: (Σ p_i/b_i)(Σ b_i)≥S². It is not an asserted lower bound on geometry-aware nets.

**Consequences for a fixed law and all finite prefixes.** Let µ be generated with a latent label i distributed according to a countable law p, with each conditional law supported on one sphere or one plane. No separation of the measures or uniqueness of the latent label is required. Let τ_N(ε) refer to the empirical multiset of the first N iid draws. Use the realized labels only to analyze the deterministic bound, and let p̂_i be the label frequencies. If S(p)=Σ_i√p_i<∞, almost surely

    sup_{N≥1, 0<ε≤1} ε τ_N(ε) < ∞.                              (2)

In fact (Σ_i√p̂_i)^2 ≤ S(p)·Σ_i p̂_i/√p_i, by Cauchy–Schwarz with weights √p_i. The last sum is the sample mean of 1/√p_label, whose finite expectation is S(p). The strong law therefore bounds it over all prefixes, not merely any fixed threshold sequence. Coincident draws can be treated as one point with its multiplicity weight; if different latent pieces share a point, internal allocations may select it more than once but the final union is a subset.

Even when S(p)=∞, for every deterministic or sample-dependent sequence with N→∞ and ε_N→0, almost surely

    ε_N τ_N(ε_N) / log(1/ε_N) → 0.                              (3)

For any fixed finite I, the empirical leftover mass tends to q, whereas the included square-root sum is bounded by √|I|. Apply (1) on the common probability-one event for the nested collections of first k labels, divide by log(1/ε_N), and send k to infinity. The same argument gives a uniform two-parameter limit along all pairs with N→∞ and ε→0. No asymptotic independence between the net and samples is used. This controls new fixed-law families beyond Lebesgue densities and is not a distribution-free improvement.

For finite weighted samples with uniform profile bounds p_i≤A i^(−s), s>1, choose I among the first ceil(log(2/ε)) pieces (use all if fewer). Then (1) gives O_{A,s}(ε^(−1)(log(2/ε))^(2−s)) if 1<s<2, O_A(ε^(−1)(1+log log(3/ε))²) if s=2, and O_{A,s}(ε^(−1)) if s>2. These are upper bounds; no sharpness is asserted. They concern deterministic component masses, not an assumed power-law fit to a finite experiment.

**What this does not imply.** A ball can distinguish radial perturbations of points on a sphere, especially when centered near the sphere center. The exact flattening does not allow replacing thin shells by spheres without a proved range margin. The number and masses of pieces for deterministic free C1 may be adversarial. The full simultaneous logarithmic lower bound on one finite free 3D sample remains open.
