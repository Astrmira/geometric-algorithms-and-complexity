# Binary additive three-mode catalogs: exact independence reformulation, complete triangular peeling, minimal-rank classification, and strict compatible-form boundaries

## 1. Scope and basic exact reductions

This is an addendum to the group-algebra/Pfaffian compatible-alternating-form theorem of 2026-12-29. It concerns ordinary finite-dimensional binary vector spaces and explicit catalogs with three modes. It is not a new universal algorithm for NP, the fixed-gap promise, or arbitrary physical incidence. In particular, independent transversals need not admit a compatible alternating form.

Write each catalog after shifting its selected baseline as (C_i=(0,a_i,b_i)), with a single target (q) in a binary vector space (V). Equal modes or additional zero options are permitted. The problem is to choose exactly one mode in each catalog with total XOR (q). A selection of nonzero options is a partial transversal. Zero is the option in every unselected catalog. If the labels of a partial transversal are dependent, there is a nonempty subset of them with XOR zero. Delete that subset, preserving the target and the one-per-catalog rule. Repeated deletion strictly decreases cardinality. Thus:

**Independence reformulation.** A target (q) is attainable iff it lies in the span of some independent partial transversal. In the reverse direction, choose those labels with coefficient one in the binary representation of (q) within that independent set, and choose zero in all other catalogs.

All label vectors, including repeated vectors in different catalogs, may be represented as indexed elements of a binary linear matroid, together with the partition matroid allowing at most one per catalog. Hence maximum independent-transversal rank (t) is mechanically obtainable by ordinary matroid intersection. Let the span of all labels have rank (r). If (q) is outside this span, the answer is NO; if (t=r), every vector in the full span is attainable. These are sufficient tests, not a general solution when (t<r). For nonzero (q) in the span, compute the maximum rank (t') in (V/⟨q⟩) by the same method. If (t'<t), every independent transversal of size (t) spans (q), since otherwise its projection would remain independent. In this case one such transversal and Gaussian elimination give a target. This one-way implication is not a converse: different maximum transversals can span different subspaces. Nor does this unweighted independence identity give the weighted generating polynomial without additional machinery.

## 2. Complete acquisition of the sufficient triangular condition

The preceding form theorem introduced dummy axes (e_i) and required an order of the catalogs, together with linear functionals (f_i) on the label space such that each nonzero option (v) in catalog (i) satisfies (f_i(v)=1) and (f_j(v)=0) for (j>i). This makes every selected one-label-per-catalog matrix triangular with unit diagonal when paired against its selected dummy axes. It yields a compatible alternating form on the dummy-augmented space as in the prior proof. Zero options can be omitted from this test; if a catalog has no nonzero option, there is no functional requirement for that index.

For a fixed ordering, such functionals exist iff every nonzero option in a catalog lies outside the span of all labels in preceding catalogs. Necessity follows because (f_i) annihilates all those labels. For sufficiency, work modulo that preceding span. There are at most two nonzero quotient vectors for catalog (i). If they coincide, choose a functional of value one on that vector. If they are distinct, they are independent over GF(2), and both can be assigned value one. Extend linearly and pull back.

This characterization gives a complete polynomial-time test of this *sufficient triangular condition*:

1. In the remaining bank, locate a catalog for which every nonzero option is outside the span of the labels of every other remaining catalog.
2. Remove it and place it last in the remaining order.
3. Repeat; if no such catalog exists before the bank is empty, report that the triangular test fails.

Indeed, the last catalog of any valid ordering must satisfy step 1. Conversely, choosing any eligible catalog is safe: if a valid order exists on the remaining bank, restricting that order by deleting the chosen catalog leaves a valid order on the smaller bank, since predecessor spans only shrink. Append the chosen catalog after the smaller order. Induction proves both soundness and completeness for this particular test. All span tests are Gaussian eliminations. Repeat in any quotient such as (V/⟨q⟩) if both full and quotient forms are required. Failure does not exclude a different compatible alternating form; it is not an infeasibility certificate for the original catalog problem.

## 3. Classification at the minimum possible full rank

Suppose there are (m) catalogs, each with two indexed nonzero options, and the rank of all labels is exactly (m). Suppose further that every maximal transversal, one option in each of the (m) catalogs, is independent. Then the triangular condition always holds.

Choose (a_1,ldots,a_m) as a basis, valid by hypothesis. Express (b_1,ldots,b_m) as columns of a square matrix (C) in this basis. Replacing the basis options in a subset (S) by their alternative options gives determinant equal to the principal minor det C[S,S]: expand the identity columns indexed by the complement of (S). Thus every principal minor of (C) is one over GF(2); in particular its diagonal entries are one.

Make a directed graph on the indices, with arc (i	o j) for a nonzero off-diagonal entry (C_{ij}). If it contains a directed cycle, choose a shortest one, of length (kge2). The induced subgraph on its vertices has no other arcs: any arc not belonging to the directed cycle can be followed by the cycle's directed path back to its tail to give a strictly shorter directed cycle, including a reverse arc when (k>2). For (k=2), both off-diagonal arcs are already the selected cycle. The principal matrix on these vertices therefore has exactly two nonzero permutation terms, the diagonal identity and the selected cycle. Their determinant sum is (1+1=0) in GF(2), contradiction.

The off-diagonal digraph is acyclic. A topological permutation of the catalogs makes (C) upper triangular with unit diagonal (reverse the order if the opposite arc convention was used). Every nonzero option at an index has its own basis coordinate one and no coordinates later than that index. The dual basis functionals therefore meet the triangular condition in Section 2. Conversely, a unit triangular (C) has every principal minor one. This is an exact minimum-rank equivalence; the maximum-independent-transversal hypothesis by itself does not force rank (m).

The unweighted feasibility assertion at rank (m) was already covered in Section 1 by existence of any full-span independent transversal. The new point here is the structural classification yielding a compatible form for the weighted algebraic method. No conclusion follows merely from rank (r>m).

An exhaustive fixed binary control enumerated all unit-diagonal matrices for sizes 1 through 4. It checked every nonempty principal minor and independently tested acyclicity via sink deletion:

| size | matrices | principal checks | all minors one | acyclic |
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|4|12|3|3|
|3|64|448|25|25|
|4|4096|61440|543|543|

All classifications agreed.

## 4. All independent transversals do not imply an arbitrary compatible form

The following is a strictly abstract catalog counterexample. It is not asserted to arise from a physical incidence reduction. Identify binary vectors in GF(2)^4 with integer masks. Let the three nonzero-option pairs be
[
 (5,15), (1,6), (11,2).
]
Every one of the eight maximal transversals is independent, as verified by exact elimination. Consequently every partial transversal is independent, and with target zero the all-zero mode tuple is the unique solution.

Adjoin the three independent dummy axes to obtain ambient dimension seven. For each nonzero option (v) of catalog (i), its dummy plane is generated by the two vectors ((v,0),(0,e_i)). A compatible binary alternating form must be nonsingular on the span of every independent plane collection from distinct catalogs. In particular its six indexed singleton plane pairings must be one. All (7 choose 2 = 21) upper-triangle entries of an alternating form were exhaustively enumerated. The six singleton linear equations have rank six and precisely 32,768 forms satisfy them. Of these, 268 satisfy all 12 two-catalog restrictions (three choices of two catalogs and four option pairs). None satisfies all eight three-catalog restrictions.

The replay tests the exact binary rank of each restricted Gram matrix. This is a complete finite nonexistence certificate within the binary compatible-form framework, including forms not meeting the stronger sufficient pairwise-orthogonality or triangular tests. It disproves any inference of such a form from the all-transversal independence assumption above minimum full rank. It does not rule out an extension-field construction with different weights, another generating polynomial identity, or another algorithm.

## 5. Strict actual source failure of the triangular sufficient condition

Use the previously proved oriented 21-fold occurrence-cloud compiler, with three copies of each occurrence, cyclic variable-occurrence wiring, and the canonical LU atom chart. The five logical row scopes, allowing repeated logical variables but not repeated physical material IDs, are
[
 (0,5,6), (1,5,4), (0,7,4), (3,5,7), (2,6,6).
]
Direct enumeration of all (2^8) logical assignments gives the unique exact target ({0,1,2,3}). The first entry of every listed logical row is its chosen onehot occurrence. The compiler produces 105 physical rows and 105 materials, with three supplied dual row colors. In the canonical private orientation, the LU component of each logical row has exactly the desired three occurrence-selector modes; the replay constructs all 15 physical local modes, checks every actual LU row exactly, and reads their original R parity contribution vectors without introducing a virtual equation. Taking the first mode as baseline, their total R contribution is all one, hence the target shift is zero.

The ten nonzero option-difference columns have rank seven. All 32 maximal transversals have rank five. The complete triangular peeling test removes catalog 4 first (zero-based indexing). Its two nonzero options each extend the span of the other catalogs. No other initial catalog has this property. With remaining catalogs 0 through 3, the ranks of the excluded-catalog span and the two individual rank extensions are respectively
[
 (5;0,1), (6;0,0), (6;0,0), (6;0,0).
]
The peeling test is stuck. This is an actual, proper cubic source control with a unique logical exact target and all maximal transversals independent, but without the sufficient triangular ordering. The canonical private orientation intentionally selects one fill rather than counting every physical private realization. Unlike Section 4, this does not say that all binary compatible forms fail on the actual bank. It is short-girth and carries no fixed-gap or universal structural conclusion.

## 6. Mechanical finest direct-sum catalog blocks

A simple exact way to apply the foregoing tests locally is to acquire the finest partition into independent label-span blocks that keeps all options of each catalog together. Choose any vector basis among the indexed nonzero option columns. For every nonbasis column, express it in the basis and union its index with each basis index appearing with nonzero coefficient. Also union the nonzero option indices belonging to a common catalog. Attach zero-only catalogs separately. These connected components commute with the direct-sum construction: each nonzero column in a component lies in the span of basis columns in that component, and the distinct basis subsets are independent. Conversely, in any partition whose component label spans form a direct sum, the support of a nonbasis vector's unique basis expression must lie in its own component, because every other component's contribution would have to vanish and the basis is independent. Such a partition must also keep catalogs together. Therefore every such partition is a coarsening of this computed one.

If the target is in the total label span, its unique decomposition into component subspaces gives independent exact subproblems on the components. Their target coefficients in the additive-mode generating polynomial multiply, including weights attached locally to catalog modes, over the chosen coefficient field. Apply full-span transversal tests, low-rank dynamic programming, triangular form tests and quotient tests component by component when valid. This is exact preprocessing, not evidence that arbitrary connected actual source banks decompose into small or minimal-rank blocks, and not a bound on the remaining largest block.

## 7. Reproducibility and conclusion

The fixed companion replay independently checks the principal-minor classification, fully enumerates the finite abstract alternating-form obstruction, and checks the actual oriented compiler local modes and all transversals for the triangular-failure example. It uses literal GF(2) elimination and physical row IDs, no sampled or approximate rank. The earlier compatible-form theorem remains conditional. This addendum clarifies a measured sufficient structural class, a complete mechanical triangular test, and two different strict failures when the full label rank exceeds the number of catalogs. The arbitrary-source core and a universal NP algorithm remain open.
