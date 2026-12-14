# C1: the 14-column necessary condition

For a Cartesian point p=(x,y,z) put q=x²+y²+z². Form the N by 14 matrix on the given labels using columns

    1, x, y, z, x², xy, xz, y², yz, z², xq, yq, zq, q².

Suppose the coordinates are rational with bit budget ≤N^C and the matrix has rank <14. For all 3D balls, writing τ_k for the minimum strong-net size on the sample at threshold k,

    Σ_{k=1}^N τ_k = O_C(N H²/J^(1/64)),   H=ceil(log₂(2N)), J=log₂(2H).

Thus on every fixed polynomial band [N^a,N^b] with 0<a<b<1 some integer k has τ_k=O_{a,b,C}((N/k)H/J^(1/64)). At rank ≤12 the stronger pointwise bound O(N/k) needs no precision condition by [the rank lemma](../c1-darboux-rank-obstructions/README.md). The result for rank 13 requires both smooth spectral chambers; it does not reduce every such equation to an inverted quadric. Rank 14 is necessary for simultaneous full logarithmic hardness but is not asserted sufficient. In particular this is **not** a theorem for general quartic surfaces or unrestricted free samples.

## Reduction to the two simple chambers

Write b=(1,p,q) in block coordinates and let L be the matrix of the quadratic relation ||p||²−b₀b₄. Rank deficiency is equivalent to the existence of a real symmetric 5 by 5 matrix A not proportional to L with bᵀA b vanishing on the labels: the displayed 14 polynomials are linearly independent and exhaust products of the five coordinate functions modulo that one relation.

If the restriction has a real projective singularity (possibly at infinity), use [the singular-section theorem](../c1-darboux-rank-obstructions/README.md). Otherwise **every marked site is regular in the original Cartesian chart**. Indeed b₀=1 is an affine section of the projective null cone on which the last coordinate is forced to be the squared norm. Near every label the polynomial bᵀA b takes both signs, by its nonzero Cartesian gradient.

For original bit budget D≥1 take ε=2^(−50(D+1)). Choose one sign pair within the ε-ball at each label. Retain their strict signs while perturbing A slightly to make L⁻¹A have distinct complex eigenvalues (meaning no multiplicity, with real eigenvalues permitted). Such matrices are dense: the discriminant polynomial is nonzero on symmetric matrices, as is seen by choosing a Lorentz diagonal basis and distinct real eigenvalues. Every sign segment contains a new zero. There is one common perturbed equation, not an equation per label.

For the next step a bounded-height choice is needed. Use the [simultaneous CAD lemma](../c1-uniform-rational-meridians/README.md) with a common symmetric A', nonzero discriminant, and one local witness p' per label satisfying ||p'−p||²<ε² and b(p')ᵀ A' b(p')=0. These are fixed-degree polynomials of O(D+1) coefficient bits. The preceding feasibility argument gives a solution with individually bounded algebraic degrees and O(D+1) logarithmic heights. One can include the normalized eigenvectors and eigenvalues of the chosen chamber directly in the same global parameter block, using real and imaginary parts. No height assumption on the initial spectral gaps is needed.

There are only two possibilities. Eigenvectors for distinct eigenvalues are orthogonal for the complex bilinear extension of L, and no eigenvector is null for this bilinear form because they span. A conjugate pair of nonreal eigenvalues gives a real plane of signature (1,1) by taking real and imaginary parts of a normalized complex eigenvector. Two such planes would be orthogonal and require two negative directions. The signature (4,1) excludes that. Apply either [the real simple chamber theorem](../c1-darboux-real-simple-spectrum/README.md) or [the conjugate-pair chamber theorem](../c1-darboux-complex/README.md). These proofs use rationality only to obtain bounded-height algebraic witnesses, already provided here, and handle all strict linear signs on the lift.

Finally [quadratic closure §2](../c1-uniform-all-quadrics/README.md) ensures that the same ε-perturbation simultaneously preserves every original ball trace as a strict lifted linear trace, by the bounded rational margin. Hence the resulting nets on p' give nets of original labels. This argument also applies to arbitrary strict lifted linear signs on the original sample.

## Escape from low-rank covers

Apply [quadratic closure §3](../c1-uniform-all-quadrics/README.md) with rank-deficient groups instead of quadrics. For disjoint groups of sizes n_i≥√N, fractions p_i=n_i/N and exceptional fraction β,

    Σ_k τ_k /(N H²) ≤ C₁ [ J^(−1/128) Σ_i √p_i + √β ]².

The proof assigns threshold shares proportional to square roots of the local integrated cost bounds. In particular any full-log lower bound on every threshold in a fixed polynomial band requires a positive fraction escaping **every** union of o(J^(1/64)) Darboux zero sets. And if the groups all have rank ≤12 one obtains the stronger bound with H^(−1/2) in place of J^(−1/128), using their pointwise linear nets; then no size or precision condition is required for those groups.
