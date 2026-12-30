# Right-stabilizer algebra of the actual Jacobian image: deterministic trace/Fitting recognition of a fully independent-column basis
2026-12-27 | B4 | Pure mathematics | Basis-invariant acquisition for the nonlinear semantic chart solver

This addendum addresses a limitation of the actual Jacobian column-image matroid-intersection theorem: a poor choice of basis in its common isotropic direction space can hide a completely independent-column image. The new criterion is basis invariant for that fixed isotropic space. It admits an elementary, deterministic polynomial recognition and reconstruction, using noncentral idempotents of the actual right-stabilizer algebra, a linear trace witness for a Fitting split, and an explicit structural preorder conjugation proof. No general semisimple algebra decomposition algorithm is assumed. C4's earlier group chart, common-isotropic backfill and algebraic pencil work are credited; C4 confirms this particular Jacobian right-stabilizer recognition is distinct.

## 1. Actual matrix image and its right-stabilizer

On a verified actual common-isotropic quadratic chart (as in the preceding note), the true affine-fiber profile matrix is an affine pencil \(J(a)=J_0+\mathcal M(a)\) with image-variation space
\[
 V=\operatorname{im}\mathcal M\subseteq\operatorname{Hom}(S,Y),\quad
 S\simeq\mathbb F_2^p,\quad Y\simeq\mathbb F_2^m.
\]
All spaces and maps are actually computed from the verified polynomials and chosen isotropic tangent S. A change of basis of S changes the column coordinates of V, not the available real fiber images. For a chosen basis, the earlier independent-column theorem defines V_j=its variation matrices supported only on column j, with coupled residual rank \(h=\dim V-\sum_j\dim V_j\).

Define the actual unital right-stabilizer algebra
\[
 \mathcal A=\{T\in\operatorname{End}_{\mathbb F_2}(S):XT\in V\text{ for every }X\in V\}.
\]
It is an associative linear subalgebra of End(S), contains I, and is explicitly acquired by Gaussian elimination: for each actual basis matrix X of V require the flattened matrix XT to satisfy the actual linear equations of V (acquired by taking its annihilator). These are linear equations in actual T entries, and closure under composition follows by the displayed defining property. No multiplication table of exponential size or hidden basis is used.

**Equivalence.** There exists a basis of S in which h=0 if and only if \(\mathcal A\) contains a complete set of p pairwise orthogonal rank-one idempotents \(E_1,\ldots,E_p\) summing to I.

Indeed in any independent-column basis every coordinate projection E_j preserves V by right multiplication, and the coordinate projectors give the requisite system. Conversely such actual idempotents satisfy \(E_iE_j=0\) for i≠j, \(E_i^2=E_i\), and sum I. Their images give a direct decomposition of S into one-dimensional spaces. In the basis consisting of a nonzero vector on each image, \(\mathcal A\) contains the coordinate projections. Every X∈V splits as \(\sum_jXE_j\), and each term belongs to V and is supported on only column j. Thus h=0. Both directions include zero column option subspaces harmlessly.

A row basis change in Y leaves the algebra unchanged by its definition, and a column basis change in S conjugates it. The criterion and the following recognition are therefore genuinely invariant under both arbitrary coordinate descriptions of this fixed actual S.

## 2. Polynomial nontrivial idempotent splitting via LINEAR trace witness

Let E∈\(\mathcal A\) be a current idempotent, and U=im E of dimension t. The actual corner algebra
\[
 \mathcal A_E=E\mathcal A E
\]
is computed by taking the span of E T E over an actual basis T of \(\mathcal A\) and representing its restriction to U. On U it is unital with identity E|_U, and it acts as zero on the complementary kernel of E in S. Extend a matrix obtained in the corner to S in this manner when referring to it in the full algebra.

If t=1, E is already a rank-one block. If t>1, choose any actual binary basis u_1,...,u_t of U. Enumerate the nonzero vectors u_i and u_i+u_j for i<j. For each such v solve the actual linear system in the corner matrix T
\[
 Tv=0,\qquad \operatorname{tr}_{U}(T)=1.
\]
This is Gaussian over GF2. There are O(t²) vectors and polynomially many unknowns. If the corner contains ANY rank-one idempotent P, at least one of these tests is feasible: P has rank-one form \(\xi\lambda^\top\) with \(\lambda(\xi)=1\), trace one, and a codimension-one kernel. If some basis vector lies in its kernel take it; otherwise \(\lambda(u_i)=1\) for every i, so any pair sum of distinct basis vectors is a nonzero kernel vector. With that v the real P itself is a feasible T, even though the algorithm has not proposed it.

When ANY test succeeds, the returned T need not be idempotent or rank one. But it is singular since v≠0 and Tv=0, and it is not nilpotent since nilpotent matrices have trace zero (their characteristic polynomial has all roots zero). Hence its actual stable-kernel/stable-image Fitting decomposition on U,
\[
 U=\ker T^t\ \oplus\ \operatorname{im}T^t ,
\]
has both terms nonzero. For clarity, images and kernels stabilize by exponent t from monotonically changing dimensions; if T^t u in their intersection, T^{2t}u=0 gives u in the stabilized kernel and T^t u=0. Dimensions sum to t, giving the decomposition.

Let Q be the actual projector onto \(\operatorname{im}T^t\) along \(\ker T^t\). It belongs to \(\mathcal A_E\), not merely End(U). Indeed on the stable image T is invertible; its inverse powers are polynomials in T there by its minimal polynomial with nonzero constant. Thus Q is T^t times such a polynomial, kills the stable kernel and acts as identity on the stable image. Equivalently use the coprime factors \(x^s\) and \(g(x)\) of the minimal polynomial with g(0)≠0, and polynomial CRT to realize zero/one on the respective components. The corner identity is E, so polynomial operations stay in \(\mathcal A_E\). Operationally Q can simply be computed by Gaussian from actual bases of the two components and verified for its projector identities and membership in the corner. Extend it by zero off U. It is nonzero and proper, and Q and E−Q are orthogonal idempotents summing to E. This gives a real noncentral split, unlike requiring a central idempotent.

Starting E=I, recursively split each block of dimension >1 whenever the linear test succeeds. There are at most 2p−1 blocks in a complete binary splitting recursion since every split partitions a positive dimension into two smaller positive dimensions. Even if recursion stalls early, retain its verified actual projector bank. We do not assert that every individual algebra containing some higher-rank idempotent is split by this test; the exact criterion concerns a COMPLETE rank-one bank, and needs the preservation lemma next.

## 3. Crucial preservation: complete rank-one algebra structure survives arbitrary idempotent splitting

**Lemma.** If a finite-dimensional unital matrix algebra \(\mathcal A\subseteq\operatorname{End}(\mathbb F_2^p)\) contains a complete orthogonal rank-one idempotent system, every corner E\(\mathcal A\)E of every idempotent E∈\(\mathcal A\) contains a complete rank-one idempotent system on im E.

Here is a direct proof, avoiding any invocation of general Jacobson radical or noncommutative Wedderburn decomposition algorithms.

Use the basis of images of the assumed complete rank-one system. In this basis all coordinate matrix units E_{ii} lie in \(\mathcal A\). If some T∈\(\mathcal A\) has a nonzero ij entry, then \(E_{ii}TE_{jj}=E_{ij}\) belongs to \(\mathcal A\) (over GF2 the nonzero scalar is one). Conversely no matrix has a nonzero entry where the corresponding unit is absent. Thus \(\mathcal A\) is exactly the linear span of allowed matrix units. The allowed relation i→j, meaning E_{ij}∈\(\mathcal A\), is reflexive and transitive by closure under matrix multiplication \(E_{ij}E_{jk}=E_{ik}\). Mutual reach defines equivalent indices. Within each equivalence class every matrix unit is allowed, giving its full matrix block. Between different classes the strict relation is acyclic; order the classes topologically. All cross-class allowed blocks then lie strictly on one side of the diagonal (with this ordering upper triangular). This is a structural preorder algebra.

Let N be its subspace of matrices with only cross-class blocks. By transitivity it is an ideal of \(\mathcal A\) and it is nilpotent (products of at least the number of classes strictly advance through too many classes). The block-diagonal projection is an algebra homomorphism to the direct product of the full within-class matrix algebras: any contribution from a cross-class block to a diagonal block of a product would require a reverse allowed class relation, impossible for distinct equivalent classes. Its kernel is N.

Take ANY idempotent E∈\(\mathcal A\). Let F be its block-diagonal part. By the homomorphism F is idempotent, F∈\(\mathcal A\), and E−F∈N. Define
\[
 u=FE+(I-F)(I-E).
\]
This element belongs to \(\mathcal A\), and modulo N it is \(E^2+(I-E)^2=I\). Therefore u=I+n for a nilpotent n∈N, and is invertible with inverse in \(\mathcal A\) by the finite geometric series. Direct multiplication gives \(uE=FE=Fu\), so \(F=uEu^{-1}\). This is an explicit conjugation inside the actual algebra, not an assertion that an arbitrary lift is already diagonal.

Each diagonal class block of F is an ordinary idempotent matrix in a full matrix algebra. Within that class use a basis of its image and kernel to diagonalize it to an identity plus zero block; the combined block-diagonal change of basis and its inverse belong to \(\mathcal A\). Thus F, and consequently E, are conjugate within \(\mathcal A\) to a sum of some original coordinate rank-one idempotents. In the corner of that diagonal sum the selected coordinate rank-one idempotents form a complete orthogonal system. Conjugating back gives a complete system on im E contained in E\(\mathcal A\)E. The same also holds on every complementary idempotent. This proves the lemma.

This preservation is independent of which feasible T the linear test returned, which nontrivial Fitting split occurred, or which initial coordinate basis of its block was used.

## 4. Exact basis-invariant polynomial recognition and reconstruction

Run the recursion in Section 2 on the actual right-stabilizer algebra from Section 1.

* If every terminal block has dimension one, the actual projectors are a complete rank-one system. Choose one actual nonzero vector from each image. Their direct-sum property gives a genuine basis of S. In it the actual variation matrix space splits into independent column subspaces V=\(\bigoplus_j VE_j\) by the verified right-stabilizer property, hence h=0. The earlier column-option linear/partition matroid intersection reconstructs the exact maximum attainable Jacobian rank in polynomial time, with actual control preimages, without any residual enumeration. If the maximum is full row rank, obtain the true requested profile by Gaussian and verify original physical backfill.
* If some block of dimension >1 stalls (none of its O(t²) linear systems is feasible), an independent-column basis of this S DOES NOT exist. Otherwise by Section 1 the original algebra would contain a complete rank-one system, Section 3 would preserve that property on this exact reached corner, and Section 2 would find a feasible trace witness, contradiction. Thus stalled recognition is an exact negative statement for existence of any h=0 basis of the fixed S—not just failure of its chosen coordinate flags.

The entire acquisition is deterministic polynomial in actual chart size: linear constraints to construct \(\mathcal A\), at most 2p−1 block nodes, O(p²) actual tested vectors/node, Gaussian solves, stable images/kernels, polynomial projector verification, actual basis reconstruction and standard polynomial matroid intersection. Every acquired matrix is an exact actual algebra element. No field extension, eigenvalue numerical test, random element sampling or black-box noncentral idempotent enumeration is used.

The exact negative statement does not mean the best coupled residual rank h over bases is large, nor that the true profile lacks a solution. If recursion stalls the verified coarse blocks may still be useful for a subsequent measured h computation in any chosen basis, or the other actual rank-deficient backend. We do not claim that a partially split projector bank maximizes the number of rank-one pieces when no complete bank exists. Full column independence can also depend on the choice of initial common isotropic space S; the theorem optimizes recognition over its bases, not over arbitrary choices of S.

## 5. Transfer to the SAME actual D4 rare-fiber product control in arbitrary quotient coordinates

In the preceding actual D4 product source control (m actual commutators pinned to r², shared identity occurrence-clone path, connected proper OR3 physical Boolean variables 1384m+55, rows 4648m+90, degree<=99), the exact obstruction system after the verified group chart is
\[
 a_i s_i=1,\quad i=1,\ldots,m.
\]
Its actual common maximal isotropic spaces, in the original coordinate model, are direct products of one-dimensional lines in the m local two-dimensional pairs. This follows because each coordinate projection of a common isotropic S lies in a local isotropic line (or zero), and any strict subspace of the product of these lines can be enlarged; a zero projected coordinate can be given any nonzero local line. Thus every maximal such S has dimension m, with one actual local line in each pair. This is an invariant statement under an arbitrary invertible affine quotient reparameterization and arbitrary independent output polynomial basis.

In bases of the local lines, with suitable complement quotient coordinates, the actual Jacobian variation image is the full diagonal space of m by m matrices. Each variation coefficient is the nondegenerate local polar pairing of a complement coordinate with its local isotropic line; these m pairings are independent on ANY complement of S, because their common kernel is exactly S. An arbitrary row basis and arbitrary actual basis of S turn this space into
\[
 V_{\rm actual}=L\,\operatorname{Diag}(\mathbb F_2^m)\,R
\]
for invertible binary L,R. The right-stabilizer algebra is accordingly \(R^{-1}\operatorname{Diag}R\): from preserving all diagonals, in particular preserving the identity diagonal, one obtains the inclusion in that conjugate diagonal algebra, while every member of it preserves the space. Therefore it has a complete rank-one projector bank, whether or not the initial arbitrary Gaussian column basis visibly decomposes the pencil. The deterministic noncentral trace/Fitting recognition finds a basis with h=0.

There is a full-rank fiber for every such S. At the unique valid quotient word where each original local pair is (1,1), adding the nonzero vector of its local line makes that specific product change from 1 to 0 and affects no other output in the local line bases. Thus the true restriction's affine linear matrix at that coset is invertible. Full rank is invariant under affine quotient coordinates and row/column basis changes. The actual independent-column matroid intersection in the acquired basis therefore finds a genuine full-rank control and exact profile backfill deterministically, without being supplied the valid quotient word or the local line labels in the current chart.

This improves the preceding natural-coordinate D4 control's acquisition statement: any greedy maximal common-isotropic choice, any actual affine quotient coordinates, and any independent polynomial output basis of that verified control now admit the same deterministic polynomial kernel/image/algebra/matroid acquisition. Uniform random parallel-fiber sampling still has probability exactly \(2^{-m}\) of consistency (one valid quotient word, m-dimensional isotropic space, total dimension 2m). The source remains an easy structured product via its explicit semantics and an actual verified chart; no generic recognition of these semantics in arbitrary raw 3SAT or native B2, no highgirth source condition, and no hardness lower bound is asserted. The physical carrier is unchanged; no retuning or new raw run is used.

## Scope

For the actual matrix-image of a fixed verified quadratic semantic isotropic chart, this is an exact and basis-invariant recognition of the completely independent-column case, with actual acquisition and deterministic maximum-rank/fullrank backfill from the preceding theorem. The structural preorder conjugation lemma guarantees that arbitrary noncentral Fitting splits are safe for this precise complete-bank criterion; the method does not assume the center of the algebra has rank-one projectors (a full matrix block would defeat that assumption). General coupled image residual, no-fullrank fibers, other isotropic choices and arbitrary source semantic recognition remain separate. No universal NP/QP/BPP inclusion follows.

Independent root finite GF2 algebra control: exhaustive checks of all 29 reflexive transitive structural algebras on three coordinates, all 327 idempotent corners of rank at least two, and all 1,879 witnessed singular trace-one Fitting splits. Root's finite replay used the power T^168 for the projector on these three-dimensional binary blocks. Both child corners admitted complete rank-one decompositions in every checked split. These synthetic algebraic checks do not replace the all-size preorder conjugation proof or imply generic source algebra structure; the actual D4 physical carrier is unchanged.
