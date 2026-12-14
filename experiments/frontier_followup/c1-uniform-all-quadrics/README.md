# C1: the degree-two obstruction and its inverse for free samples

For N rational Cartesian labels of bit budget ≤N^C, write τ_k for the minimum number of sample labels hitting every ball containing ≥k labels. Let L=ceil(log₂(2N)), J=log₂(2L). If **any nonzero real polynomial of degree at most two vanishes on the sample**, then

    Σ_{k=1}^N τ_k = O_C(N L²/J^(1/64)).

There is one constant independent of the containing polynomial. This includes singular and reducible quadrics, arbitrary paraboloids, and limits of quadrics. More generally, a simultaneous full logarithmic lower bound through a fixed polynomial band requires positive mass escaping every union of o(J^(1/64)) quadrics; see §3. The sites need not have general position, and queries are all open or closed 3D balls. Free C1 remains open.

## 1. Uniform central input and its precision

Use the results for [ellipsoids](../c1-uniform-triaxial-ellipsoids/README.md), [two-sheet](../c1-uniform-two-sheet-hyperboloids/README.md) and [one-sheet](../c1-uniform-one-sheet-hyperboloids/README.md) hyperboloids with distinct signed squared axes. Their proofs apply without change when the common Euclidean frame, center, signed squared axes and site coordinates are already individually algebraic of bounded degree and polynomial bit height. Indeed rationality was used there only to obtain one such description; the subsequent coordinates require a bounded number of arithmetic operations and square roots, and occupied dyadic exponents are polynomial by [rational §4](../c1-uniform-rational-meridians/README.md). All the proofs treat arbitrary strict linear tests on the lift b=(1,p₁,p₂,p₃,||p||²), not just balls. Thus the net conclusion holds for that family. We will construct the bounded-height descriptions existentially, without assuming the original equation is algebraic.

## 2. Simultaneous approximation, preserving all traces

Write the original nonzero polynomial as F(p)=pᵀM p+vᵀp+d with M symmetric. Fix an arbitrarily small positive rational radius ε around each label.

* At each regular zero there are two points of opposite signs within this radius, by the nonzero derivative.
* If singular zeros occur then M≠0 (a nonzero affine polynomial with a zero has nonzero gradient). Choose a unit direction e with eᵀM e≠0. At every singular zero p, F(p+h e)=h² eᵀM e. Shift the constant term slightly **against** that common sign so that p and p+(ε/2)e now have opposite signs. Make the shift small enough to preserve the regular sign pairs as well.

These finitely many strict sign conditions persist under small changes of all coefficients. Choose a nearby equation with nonsingular quadratic part of distinct eigenvalues and nonzero value at its center. These are dense conditions: one can perturb the eigenvalues independently and then the constant. There is a nearby zero for each label on its sign segment. Since real zeros exist, completion of squares and orthogonal diagonalization produce an ellipsoid or one of the two hyperboloid types with finite distinct nonzero signed squared axes, none subject to a shape bound. Crucially one common perturbation works for all labels.

Now choose ε small enough using only the original bit budget D≤N^C. By [principal §5](../c1-principal-curvature-missing-scale/README.md), every strict trace on the original labels admits a separator ||w||∞≤1 with signed margin at least

    γ = 1/[2^(6D) 6! (3·2^(6D))⁶].

The sign convention is negative for membership; any finite closed-ball trace can be made strict. For any movement ||p'−p||₂<ε≤1,

    ||b(p')−b(p)||₁ ≤ (√3+2√3·2^D+1) ε.

Thus ε=2^(−50(D+1)) suffices, uniformly over all traces. Every assignment of labels within those neighborhoods preserves every original ball trace as a strict lifted linear trace. We do not require that it preserve every trace as a ball.

For the actual nearby realization apply the simultaneous witness lemma [rational §4](../c1-uniform-rational-meridians/README.md) to common parameters specifying center, orthogonal frame, and the three signed squared axes with the required signs and distinctness. At each label the local variables are a nearby site p' constrained by ||p'−p||²<ε² and the common quadric equation. This is fixed-dimensional and fixed-degree after clearing denominators, with O(D+1) coefficient bits. Its feasibility was just shown. It gives both common parameters and nearby sites individually of bounded algebraic degrees and O(D+1) logarithmic heights. Apply §1 to these labels, then return the original labels with identical indices. This proves the theorem including the parabolic and singular cases.

## 3. A quantitative constraint on free 3D constructions

Partition the sample into arbitrary nonempty groups on possibly different quadrics and an exceptional set. Overlaps of a cover can simply be assigned once. For groups of size n_i≥√N let p_i=n_i/N; put all smaller groups into the exceptional set, of resulting fraction β. Then

    Σ_k τ_k / (N L²) ≤ C₁ [ J^(−1/128) Σ_i √p_i + √β ]².              (1)

Indeed the large groups have bit budget ≤n_i^(2C), and their integrated net costs are O_C(n_i L²/J^(1/64)). For the exceptional set the ordinary bounded-VC ε-net bound gives O(βN L²) integrated cost. For an empty exceptional set omit its term. If the positive threshold shares θ_i (including the exception when nonempty) sum to one, a query with k hits has at least ⌈θ_i k⌉ in one group. Summing the union-net cost over k charges each local threshold at most ⌈1/θ_i⌉≤2/θ_i times. Taking the shares proportional to the square roots of the displayed local cost bounds gives (1).

In particular if K quadrics cover all but a fraction α of the sites then the right side is at most

    C₁ [ √(K/J^(1/64)) + √(min(1, α+K/√N)) ]².

If τ_k≥c(N/k) log(N/k) for every k∈[N^a,N^b], 0<a<b<1 fixed, the left side of (1) is bounded below by a positive constant depending only on a,b,c, by harmonic summation. Hence for K=o(J^(1/64)) a positive fraction of labels must escape **every** such cover. Even many unequal sheets cannot suffice if Σ_i √p_i=o(J^(1/128)) and β=o(1). For a single quadric the obstruction is equivalently rank <10 of the evaluation matrix on the ten monomials of degree ≤2. Full rank alone is only necessary, not sufficient.
