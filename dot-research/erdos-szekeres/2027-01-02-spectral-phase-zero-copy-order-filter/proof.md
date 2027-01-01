# Exact spectral-price bridge for angular phases and a promised strict-order filter

**Status:** deductions from the stated OpenAI preprint theorem and equality/copying lemmas, plus a new elementary order-filter construction. The external theorems are taken as given, as requested. No proof of the ES or phase Hall conjecture is claimed.

Primary inputs:
- OpenAI, *Euclidean geometry in the asymptotic spectrum of tensors*, Nov. 24, 2026, Theorem "Euclidean prices", source https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex . It provides a compatible spectral price for Euclidean placed tensors. A q-valued shared-label diagonal Δ_A(q) has price W(A) log₂ q, where W is normalized Gaussian mean width and a segment's W is its length.
- OpenAI, *An exponential bound for sunflowers*, Nov. 24, 2026, source https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/build/plane.tex , Theorem "Equality testing" and Lemma "Copying inside a convex hull". Under the following equality/copying promises these are used as given. Related notation and comparison proposition: https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/build/words.tex .

For one fixed finite set of sites, normalize w(A)=W(A)/W(S) if W(S)>0, and price h(T)=log₂ φ(T) for the corresponding spectral point. Restrictions do not increase price; tensor products add price; local direct sums add φ-values. Each nonempty site's scalar unit has price zero. We use the algebraically closed field in the supplied sunflower lemmas; no extension to additional coefficient fields is asserted for those filters.

## 1. Root phase cuts are exactly zero-increment shared-label events

For any finite set of Euclidean sites A and site x, W(A∪{x})−W(A)≥0. Equality holds precisely when x∈conv A. The forward containment implication follows directly from the support function: adding an interior or boundary point doesn't change the maximum in any direction. Conversely if x∉conv A, strict separation gives a nonempty open cone of directions for which its linear functional is strictly greater than every support value of A. The expectation defining normalized mean width strictly increases, because a nondegenerate Gaussian on the ambient span assigns positive mass to that cone. Thus the exact **zero-increment spectral test**
  H(Δ_(A∪{x})(2))−H(Δ_A(2))=0
is equivalent to convex containment. In the original phase geometry all labels are GP, so for a distinct four-label configuration with three noncollinear sources, containment of the fourth is strict interior.

Let e=(a,b) be a hull edge and x an inner root. The independently proved actual phase-cut criterion is
  e is a cut at x iff some z∈P outside {a,b,x} has x∈int conv{a,b,z}.
Consequently the full phase partition can be recovered from the exact zero-increment decisions for these three-site-to-four-site diagonals. Equivalently the edge-indexed planar dominance orders are characterized by these zero prices. Deleting other roots (thus possible witnesses) can only lose cuts, giving the prior hereditary coarsening.

This uses only the zero/nonzero comparison; Euclidean price magnitudes are not projective invariants. Indeed changing distances in a projective reparametrization need not preserve any positive width increment. The zero relation is convex-geometric in the original chart.

The given "Copying inside a convex hull" lemma also has a genuine operational implication. For any fixed arbitrary finite alphabet N, a label already coherently known at sources A={a,b,z} can be copied to a single new site x in their convex hull, with a controlled local restriction returning a fixed nonzero offset Q, at net normalized price at most w(A) log₂3, independent of N. More generally copying to Z⊂conv(A) costs at most w(A)log₂(|Z|+2). This is stronger than merely sublinear-in-bit-length broadcasting; it is the exact stated lemma. Hence each true dominance witness gives an alphabet-independent local shared-label propagation operation in the geometry. The lemma does not by itself propagate arbitrary unshared root labels, nor does it construct a single full network of price h−1. In particular the virtual odd codes need not geometrically contain their own root: the already frozen seven-point counterexample refutes replacing them by enclosing sets, so the zero-width relation cannot naively identify the whole virtual Hall support.

## 2. A strict order comparator at logarithmic-in-bit-length price with overlapping groups

Let P,T be disjoint nonempty groups of sites on which labels x,y∈{0,1}^b are respectively shared within their group (the usual promise). Let K=P∪T and
  g=w(P)+w(T)−w(K)>0,  ℓ=log₂(2|K|).
The supplied equality-filter theorem constructs a fixed-input/fixed-nonzero-return controlled restriction with net spectral price at most C w(K)^2ℓ/g, independent of bit length, on this promise.

There is a strict lexicographic order filter of the same type,
  R → 1_{x<y} Q,
which retains the controls and has a fixed nonzero Q independent of the values of x,y, and net price at most
  C w(K)^2ℓ/g + log₂ b
for b≥1. The alphabet [N] can be embedded in b=ceil(log₂ N) bits in its given order, so this is O(log log N) plus the given geometric constant. It is not asserted to be alphabet-independent.

Proof. For every j=1,...,b, write the disjoint first-difference decomposition
  1_{x<y} = Σ_j 1_{x_{<j}=y_{<j}} 1_{x_j=0} 1_{y_j=1}.
The factors x_j,y_j are tested locally at one site of each group using the retained shared labels as controls. For the prefix equality, apply the given equality filter for length j−1, with fixed input R_j and fixed nonzero offset Q_j, unit at j=1. These maps are controlled by the corresponding prefix and preserve original controls. Let Q be the tensor product of all Q_j over j.

For branch j supply R_j and all other Q_k, pass the other Q_k unchanged, and multiply by the two local bit selectors. On the agreed-control domain this branch returns the common Q precisely when its prefix-equality and bit conditions hold, zero otherwise. Take the local direct sum of the b branch inputs, with maps into the same output space. On true x<y exactly one branch survives (the first differing bit), so the output equals Q; on x≥y none survive, giving zero. There are no cancellations or multiplicity coefficients. On the agreed-control domain all controls may be retained unchanged.

Direct-sum additivity and product multiplicativity give
  φ(R)/φ(Q)=Σ_j φ(R_j)/φ(Q_j)≤b·2^{Cw(K)^2ℓ/g}.
Taking log₂ proves the bound. For b=1 the bit comparison is local and costs zero; the displayed bound remains valid. No extra cost from routing is used: all operations are controlled restrictions on the already specified sites.

This gives a concrete comparison gate beyond equality, enabling a potential local geometric filter involving the order of finite angular symbols. The direct-sum premium log₂ b is real in this argument. A uniform bound would require a further construction, potentially using the borrowed-diagonal or shared-prefix compensation ideas of the supplied equality-filter proof.

## 3. Exact-rank obstruction to an unsupported constant-cost comparison shortcut

For b-bit labels in two distinct singleton sites u,v, a promised comparator on arbitrary controls is a genuine exact entry filter. Feed independent coherent sum vectors over both control labels and retain their basis registers. A strict-order gate with fixed offset Q would yield the bipartite tensor
  M_N⊗Q,   M_N=Σ_(i<j) e_i⊗e_j .
All two-party tensors are locally equivalent to shared diagonals of their matrix rank. The matrix M_N has rank N−1 over every field: its first column and last row are zero, and the first N−1 rows with last N−1 columns form an upper triangular matrix with diagonal ones. The input control product has rank one, so monotonicity and multiplicativity give required net Euclidean spectral price at least
  ||u−v||·log₂(N−1).
This is not contradicted by §2, because the positive-overlap-width hypothesis g>0 fails for singleton source groups (g=−w({u,v})<0). It shows why treating a sign comparison as a low ordinary rank or low exact cost is invalid. The signed differences (i−j) have ordinary rank at most two, but their 0/1 strict-order filter has rank N−1.

## 4. Relation to the ES phase strategy and limits

The generic two-party support matrix on roots versus virtual odd codes has rank exactly its maximum matching, as previously proved using root-specific positive Grassmannian supports. Putting all code bits together at one site and root index at another gives price exactly distance times log(rank). This merely re-expresses the same matching; it proves no lower bound by itself. A substantive spectral application would need separate hull-bit sites, geometric price inequalities, and local restrictions that exploit actual root phases to create a new shared-label diagonal.

The sunflower comparison argument creates a shared whole-word label by testing local columns. For ES, a natural prospective test uses ordered angular labels and the real copoint phase geometry. The required property would be that every non-repeated tuple of root words either fails a coordinate-local test or yields a real convex subset of size K+1. That construction is still missing. Bare phase partitions do not uniquely identify roots (all roots of a classical XES block have the same three phase classes despite many distinct grades and labels). Moreover a bound obtained by an order gate with log alphabet-length cost, or by the supplied sunflower theorem with petal count K+1 and its nonsharp constants, is not the desired exact base-2 ES estimate. The useful new items here are the zero-increment witness formulation, constant-cost convex-hull copying, and a rigorous sublogarithmic-in-alphabet comparison gate under its actual overlap hypothesis.

No claimed relation between Euclidean mean width and arbitrary projective distances is used; no claim that the external sunflower theorem solves an ES closure.
