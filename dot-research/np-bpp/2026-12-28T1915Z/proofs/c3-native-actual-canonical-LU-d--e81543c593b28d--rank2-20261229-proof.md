# Canonical supplied-dual LU atoms, exact majority cuts and syndrome branchwidth DP on a strict logarithmic-girth ring

**Date:** 2026-12-29. **Scope:** ordinary finite cubic incidence inventories with supplied verified three exact dual row covers \(L,R,U\). This is a mechanical target-free decomposition using actual L/U-connected components, with a conditional deterministic exact solver governed by local affine-chart dimension and cross-R syndrome branchwidth. The strict actual high-girth ring has no nontrivial U-clean cut of size at most three, yet its mechanically acquired atom syndrome cut-rank is at most two on **every** atom partition. We prove no universal small local chart or width. 

The new point is the physical acquisition of indivisible atoms and exact majority graph-cut identity, not a claim to have invented ordinary additive-syndrome dynamic programming. We use the prior finite-field interface algebra and the recent primary exact oracle branchwidth theorem.

## 1. Mechanical canonical atoms and exact minimum U-clean cut

Let the physical material count and row count both be \(N=3W\). Each material has one L, one U and one R owner. Form the actual bipartite graph whose vertices are the L and U rows, whose edges are the material IDs with their corresponding L/U endpoints. Compute its connected components by ordinary graph search. Call their material sets \(E_1,\ldots,E_m\) the **LU atoms**. Every actual L row and U row belongs entirely to one such atom; each atom is cubic bipartite with equal counts of L and U row vertices. Let \(p(e)\) be the atom ID of original material \(e\).

Recall a U-clean cut of the LR graph means that each U triple's material L endpoints lie on the same chosen side. This condition is equivalent to requiring the side assignment of the L vertices to be constant on every LU component: each U vertex forces equality of the side labels of all three adjacent L owners, and these equalities generate exactly connected components of the LU graph. This is an actual owner identity, not an inferred source category.

Fix any atom subset \(S\). It specifies the side of every L row, and thereby every material's L endpoint, regardless of the R-row assignment. For each actual R row \(r\), let \(k_r\in\{0,1,2,3\}\) be the number of its material owners whose atom is in \(S\). Assigning this R vertex to the two sides creates respectively \(3-k_r\) or \(k_r\) crossing LR material edges. The choice minimizing that local number is the majority side. The choices for different R rows are independent because each material edge has only one R endpoint. Thus the exact minimum number of crossing material IDs among LR cuts consistent with this atom partition is

\[
 f(S)=\sum_{r\in R}\min(k_r,3-k_r)
     =|\{r:\text{its material owner atoms meet both sides}\}|.
\tag{1}
\]

This is an equality of cut values, not an approximation using a relaxed owner law. Cuts with connected sides are a further restriction; the equality minimizes over all R assignments, and is still a lower bound on any connected-side cut with those L atom sides.

There is also a useful ordinary graph interpretation. For each actual R triple, add a half-weight edge between every unordered pair of its three material-owner atom labels; retain multiplicity when labels repeat and omit loops. If its owner labels lie on both sides, precisely two of the three pairs cross; otherwise none cross. Hence the weighted graph cut is exactly \(f(S)\). Multiplying all graph weights by two makes them integers. One can find the minimum nontrivial atom partition by ordinary weighted minimum cut. The cut function is symmetric, nonnegative and submodular (also immediate from this graph-cut representation). In particular if all L vertices are in one LU atom, there is no nontrivial U-clean partition of the L owners; we do not assume otherwise.

### Rectangular restoration for any U-clean cut (optional alternative to synthetic square pieces)

For completeness the literal restriction/gluing lemma does not need the earlier virtual square-cubic restoration. Across any U-clean partition with arbitrary crossing count, assign material IDs to their L owners' pieces (each U row remains wholly with those IDs). Keep all original rows on their respective sides. Each crossing material's R-side piece receives a separate copy of the material bit to occupy its original R row slot. In the owner piece an outgoing material may have no local R incidence, and in the receiver piece the incoming copy may have only its R incidence. The pieces are now rectangular row systems rather than artificial cubic squares, but every original row still has exactly its three material variables and the all-one local assignment is odd. Gluing requires literal bit equality of each source material and its R-side copy. This is an exact bijection of compatible local odd words with original raw odd words and preserves all original selected row counts. Count only original L row overloads; discard synthetic material copies in the global word. If a recursive use requires a tree with bundled connector coordinates, keep every existing interface bundle together in a child (a separately verified constraint); arbitrary splitting of old bundles does not automatically preserve a tree.

The atom method below avoids creating such rectangular boundary copies altogether. It retains cross R row parity contributions as finite-field additive states, exploiting that the objective involves only L overloads.

## 2. Actual atom charts and affine syndrome coupling

For atom \(i\), build its actual local parity chart on precisely the material IDs \(E_i\). Include all of its L and U rows. Include also every R row whose three material owners lie in atom \(i\) (an **internal** R row). Let \(A_i\) be this local (possibly rectangular) row matrix, \(K_i=\ker_{\mathbb F_2} A_i\), \(d_i=\dim K_i\). Since every retained original row has three materials, the local full odd chart is nonempty; it is \(x_i^0+K_i\), for instance take \(x_i^0=\boldsymbol1_{E_i}\).

Let \(R_{\rm cross}\) consist of all noninternal R rows, each retained as a separate original row ID, and use its binary coordinate space \(Z=\mathbb F_2^{R_{\rm cross}}\). Define the actual linear map \(B_i:\mathbb F_2^{E_i}\to Z\) taking partial R parities on these rows. Rows with no material in the given atom have entry zero. Its image on the local direction space is the subspace

\[
 V_i=B_i(K_i).
\]

The remaining original constraints are exactly

\[
 \sum_i B_i x_i=1_{R_{\rm cross}}.
\]

Writing \(x_i=x_i^0+k_i\), obtain the sum constraint

\[
 \sum_i v_i=b,\qquad
 v_i=B_i k_i\in V_i,\qquad
 b=1_{R_{\rm cross}}+\sum_i B_ix_i^0 .
\tag{2}
\]

With the all-one local bases, \(b=0\), since the three original material incidences sum to one in every R row. We retain the general offset notation for other affine bases. Because the global all-one word is odd, (2) is always feasible as a condition on the local charts (though their exact-one subset may not be).

The coordinate supports of the different local material charts are disjoint. Therefore tuples of local odd words satisfying (2) are in literal bijection with the entire original full raw odd chart. In each atom enumerate its \(2^{d_i}\) words; give each its actual number of count-three original L rows, and record its contribution \(v_i\). For identical contribution vectors, keep the minimum cost, a representative material word, and the multiplicity of local words attaining that cost. Such compression is exact: outside that atom its only remaining constraints are its contribution to (2).

## 3. Mechanical rank-width acquisition and exact min/count DP

For a subset of atoms \(S\), put \(V_S=\sum_{i\in S}V_i\) and define

\[
 \lambda(S)=\dim(V_S\cap V_{\bar S})
           =\dim V_S+\dim V_{\bar S}-\dim V_{\rm all}.
\tag{3}
\]

Every \(V_i\) is mechanically obtained by binary Gaussian elimination on the actual local matrices and owner maps. The rank of the sum on a selected set of components is a submodular set function: \(V_{S\cap T}\subseteq V_S\cap V_T\), \(V_{S\cup T}=V_S+V_T\), and the dimension identity gives the inequality. Its complement rank is also submodular. Therefore (3) is a normalized symmetric integer submodular connectivity function. Moreover \(V_S\cap V_{\bar S}\) is supported only on those cross R rows having actual materials on both atom sides, so

\[
 \lambda(S)\le f(S).
\tag{4}
\]

This inequality can be very strict; the ring below has \(\lambda(S)\le2\) for all \(S\) even while an alternating atom partition has \(f(S)=2m\).

For acquisition use the primary theorem of **Tuukka Korhonen and Sang-il Oum, Branch-width of connectivity functions is fixed-parameter tractable**, arXiv:2601.04756v2, [full text and main theorem](https://arxiv.org/html/2601.04756v2). As verified from its primary statement, an integer normalized symmetric submodular connectivity function given by an oracle taking time \(\gamma\) admits an algorithm that either finds a branch decomposition of width at most \(k\) or confirms that its branchwidth is larger, in time

\[
 2^{O(k)}\gamma m^6\log m+2^{O(k^2)}\gamma m .
\]

It applies here directly because (3) has been proven to be such an oracle with polynomial evaluation time. The case of zero or one atom is handled directly. We are not invoking an approximation or assuming a tree supplied without acquisition.

Root a branch decomposition by subdividing one tree edge. For a subtree \(S\), use its partial cross-R contribution as the interface state. Only retain vectors in the affine coset

\[
 \mathcal I_S=V_S\cap(b+V_{\bar S}).
\tag{5}
\]

If nonempty this is a translate of \(V_S\cap V_{\bar S}\), hence there are exactly \(2^{\lambda(S)}\) possible vectors; if empty no compatible states are possible. Testing membership in (5) is exact Gaussian elimination. Every actual complete feasible tuple necessarily has its subtree state in (5). These span tests may permit contributions with no actual realization; they are only necessary filters, and the local finite tables retain actual realizing words.

At a leaf, take the compressed actual local chart table. Merge two child tables by adding their contribution vectors, keeping only the resulting states in (5), and adding their costs. Minimize over pairs with identical parent state, store a representative and sum the products of the counts over tied minima. At the root, \(\bar S\) is empty and the required state is exactly \(b\). Thus every retained completed root tuple is genuinely compatible on all original cross R rows, and all actual global odd words were eligible for the DP. This proves that the root minimum is the exact global minimum number \(a_*\) of original L count-three rows in the full physical raw odd chart, and the root count is the exact number of original material words attaining that minimum. Disjoint material supports ensure no overcount. 

The original raw odd minimum weight is \(W+2a_*\). It has \(a_*=0\) iff the actual physical inventory has an exact onehot target: then all L rows count one and the weight W forces every other odd physical row to count one. Positive \(a_*\) certifies exact NO, not fixed-gap NO. The usual original-L trim of two selected materials in each count-three L row gives a literal legal weight-W witness of defect at most \(4a_*\), verified on all original row IDs.

Once the measured width-k decomposition is available, state sizes are at most \(2^k\), and naive binary merges use at most \(2^{2k}\) pairs; the leaf chart enumeration costs \(2^{O(d_{\max})}\operatorname{poly}(N)\). Together with the cited acquisition algorithm the complete conditional deterministic time is

\[
 2^{O(k^2+d_{\max})}\operatorname{poly}(N),
 \qquad d_{\max}=\max_i d_i.
\]

Thus \(k=O(\log N)\) and \(d_{\max}=O(\log^2N)\) suffice for quasipolynomial time, and \(k=O(\sqrt{\log N})\), \(d_{\max}=O(\log N)\) for polynomial time. There are three choices of which pair of the supplied dual colors defines the atoms; one can test all three. These are measured sufficient conditions, not constraints proved to hold in every actual input. In particular a connected high-girth LU graph may form one enormous atom, with large local kernel dimension; the method need not help in that case.

## 4. Strict genuine high-girth ring with no nontrivial U-clean cut of size at most three

Use the preceding unique-target cube2 base, whose literal U triples are

\[
 (0,3,6),\ (1,5,10),\ (2,8,9),\ (4,7,11)
\]

on the LR cube edges \(e=3l+c\), \(r=l+c+1\bmod4\). It has a unique physical target \(T=48c\) (hexadecimal), and raw binary kernel basis \(145,a36\), dimension two. The material types \(e_4,e_5\) are not selected by the designated target; in the raw kernel their coordinate evaluations are equal (both zero in the first basis vector and both one in the second).

Use the already verified deterministic T0255 exact rank-preserving typed lifts, or the self-contained rederivation in the preceding high-girth same-syndrome carrier. The hypotheses hold for this connected proper cubic base. Along that sequence, a block has sheet factor \(L\to\infty\), physical size \(12L\), incidence girth \(\Omega(\log L)\), full physical raw binary dimension exactly two and all raw odd words exactly base-fiberconstant. The repeated unique physical target exists, and every dual class is preserved by row type.

Importantly the **L/U graph** of this block is connected (not just the full physical incidence graph). Apply the earlier exact dual gain-rank identity with L/U as the two graph shores and R as the remaining color class: if the LU graph has \(c\) components, its full ordinary cycle gain rank is \(W-d_2+c=W-2+c\). All even masks have even weight, so their R gain belongs to the even subspace of dimension \(W-1\). Hence \(c=1\). This same argument applies to any pair of dual colors.

### 4.1 Far connector incidences and ring switches

Select one copy of base material type \(e_4\), and a copy of type \(e_5\) so that the two corresponding **R incidence edges** in the physical incidence graph have both endpoint pairs far apart. This is possible at large \(L\): there are L copies of each type; the \(O(2^{g'})\) vertices in the union of balls of radius \(g'-1\) about the first edge's endpoints exclude only \(O(2^{g'})\) incidence edges. Choose
\[
 g'=\min(g_{\rm incidence,block}-1,\lfloor(\log_2 L)/20\rfloor).
\]
Then \(g'=\Omega(\log L)\) along the sequence and the excluded count is \(o(L)\). Pick a copy of \(e_5\) with both endpoints outside these balls. The two incidences have distinct material/row endpoints (the two base R endpoint types are also distinct). The two designated material bits are zero in the repeated exact target.

Take an even number \(m\ge4\) of copies of this lifted block in a ring. At every neighboring interface, switch one pair of R incidence endpoints connecting its two blocks; use the same designated \(e_4\) connector type on even interfaces and the same \(e_5\) connector type on odd interfaces. Each block uses both of its chosen distinct edges exactly once. The old factor colors are preserved. Every material keeps all its L/U incidences, and the previously selected exact target bits at switched materials are zero on both sides. The repeated-target tuple is therefore still physically exact in the ring.

The resulting inventory is connected: each block's LU graph is unchanged and connected, all its original R vertices retain at least two local incidences (its two switched incidences were at distinct R vertices), and the cross links join the blocks in a ring. It still has the supplied three dual classes and cubic distinct material degrees.

We verify incidence girth after these simultaneous switches without assuming the single-interface switching proof automatically applies to a ring. A new simple cycle not contained within an old block uses cross-block incidence edges. Break it into its maximal internal old-block paths between switched incidence endpoints. Every such path connects endpoints of two different cross edges in that block: each switched endpoint has only one cross edge, and the two designated original incidence edges had disjoint endpoints. If its endpoints are the two old endpoints of one removed incidence edge, the path has length at least the old incidence girth minus one (otherwise it and the old edge give a shorter cycle). If they belong to the two distinct removed incidences in that block, their old distance was at least \(g'\). In either case the internal path has length at least \(g'\). There is at least one such internal path for a crossing cycle. Thus no new simple cycle has length below \(g'\). Internal cycles also have girth at least the old threshold. The entire actual incidence graph therefore has girth \(\Omega(\log L)\), so also physical properness, and Berge girth of the same order.

For any fixed \(a>0\), choose an even \(m=2\lfloor L^a/2\rfloor\) (at least four as \(L\to\infty\)). Its physical size is \(N=12Lm\) and its Berge girth is \(\Omega_a(\log N)\). This is a genuine connected logarithmic-girth YES family with known designated exact target. No fixed-gap transfer or arbitrary-input conclusion follows from the lift.

### 4.2 Mechanical atom cut obstruction and small local chart

The canonical LU atom algorithm finds exactly the original lifted blocks: the switches changed only R incidences, and each block's LU graph was independently shown connected. At any interface, exactly two original R rows become mixed-owner rows, one in each neighboring block. All their other two materials remain local; the two moved R incidences in any block were at distinct rows. There are therefore exactly \(2m\) cross R rows and the mixed-owner hypergraph consists of two rows for each adjacent atom pair in the ring.

For any nonempty proper subset \(S\) of these atoms, at least two ring interfaces cross, so
\[
 f(S)=2\,|\{\text{crossing ring interfaces}\}|\ge4.
\]

By the exact minimum cut identity (1), **no U-clean LR cut partitioning the L owners nontrivially can have size at most three**. In particular none of the earlier U-clean two/three-edge split rules with original L/R vertices on both sides can divide this ring. This is not a statement about cuts that separate only R vertices from all L owners.

Nevertheless each mechanically acquired local atom chart has small dimension. Its L/U rows and its internal R rows are exactly the original lifted block's L/U rows and original R rows except its two R rows at the switched incidences. The full original block raw dimension was two. Deleting the two R equations can increase that dimension by **at most one**, not two: the XOR of all original R rows equals the XOR of all original L rows as actual material coefficient vectors. Thus the sum of the two missing R row functionals is in the span of the retained R and L rows. We conclude \(d_i\le3\).

A contiguous interval decomposition around the atom ring has at most two crossing interfaces, hence f-width at most 4 and by (4) lambda-width at most 4. We can acquire a ring order directly from the mixed R owner pairs; the primary branchwidth oracle also applies without knowing that order. In fact this particular instance has a stronger low-rank property independent of that order.

### 4.3 Every atom partition has syndrome cut-rank at most two

Work with local raw **kernel variations** in the atom chart; the affine base can be all-one as before. In a component let \(t_0,t_1\) be the variations of its two removed original R parity equations (using their original internal material IDs). They are equal, say \(t\), by the sum-of-R/sum-of-L relation. Let \(a_0,a_1\) be its two designated outgoing-material variation bits at the two anchor types \(e_4,e_5\). On the full original raw kernel these two bits are equal, as checked in the base and preserved by exact repetition in the lift.

Because the local chart's \(t=0\) direction subspace is exactly the full original block kernel, the functional \(a_0+a_1\) vanishes on \(\ker t\). Hence there is a fixed \(\beta\in\mathbb F_2\) such that
\[
 a_0+a_1=\beta t .
\]
If \(t\) is identically zero take \(\beta=0\). The same value applies to every block because they are identical copies, with the same chosen material types and switched row IDs. Each atom's cross R contribution vector is determined entirely by these bits: at its own mixed R row of type \(j\), the two retained local material variations sum to \(t+a_j\); at the neighboring mixed R row its sent material contributes \(a_j\).

Consider an arbitrary tuple of local contribution vectors with total cross-R variation zero. Across a ring interface of type \(j\) between \(i\) and \(i+1\), the two actual mixed row parity conditions are
\[
 t_i+a_{i,j}+a_{i+1,j}=0,\qquad
 t_{i+1}+a_{i+1,j}+a_{i,j}=0.
\]
Thus \(t\) is common to all blocks, and \(a_{i,j}+a_{i+1,j}=t\). For type 0 this directly relates the \(a_0\) bits. For type 1, substitute \(a_{i,1}=a_{i,0}+\beta t\) and the identical relation in the neighbor; the two \(\beta t\) terms cancel, giving the same recurrence \(a_{i,0}+a_{i+1,0}=t\). Hence every atom's cross contribution vector in any globally compatible zero tuple is determined by only **two binary values**, the common \(t\) and one initial \(a_0\). Some choices may be unavailable; in any event the full vector space of such zero-sum tuples has dimension at most two. (The ring is even, so the recurrence itself does not force \(t=0\).)

For any atom subset \(S\), every vector in \(V_S\cap V_{\bar S}\) is the sum of a left tuple and equally the sum of a right tuple of actual local variation vectors. Combining both gives a globally zero-sum tuple. Conversely the left sum of any zero-sum tuple lies in this intersection. Therefore the intersection is the image of the at-most-two-dimensional global zero-tuple space under that left-sum map. We have established
\[
 \boxed{\lambda(S)\le2\quad\text{for every atom subset }S.}
\]

For the alternating atom partition of the even ring, every interface crosses, so \(f(S)=2m\), a linearly large physical boundary count in the atom inventory, even though \(\lambda(S)\le2\). This is an actual rank compression of the cross-R parity dependency, not a choice of only especially favorable geometric cuts. The branchwidth backend solves the measured atom chart of this family in deterministic polynomial time with local dimension at most three. It acquires the atoms and their exact parity variation spaces from original incidence, not supplied strip labels or a target witness. The high-girth family is a specific example, not a typical-input or universal width statement.

## 5. Fixed actual finite replay

The independent JavaScript replay reconstructs the earlier actual 27-sheet unique-cube rank-preserving lift from its explicitly recorded 36 voltage entries and the literal cube2 formula. It verifies the actual lifted block binary rank again, and measures actual incidence girth 12. At \(L=27\), \(N_{\rm block}=324\), choose the first actual \(e_4\) material ID 108 and a material of type \(e_5\) maximizing the minimum distance of the two R-incidence endpoint pairs. This picks ID 151 with measured incidence distance 9. The general asymptotic separation argument above does not rely on this finite distance measurement.

Construct rings with the fixed even sizes \(m=4,6,8\), using the same-type R switches on alternate interfaces. Verify actual proper cubic incidence and actual incidence girth, mechanically compute LU components by graph connectivity, classify cross R row IDs, assemble local affine charts with exact Gaussian elimination, and compute rank and cut values for **every nontrivial atom subset** in these finite rings. Independently compare the physical majority crossing cost with the explicit pair-weighted graph cut. Determine ring order from the actual mixed-owner adjacency graph (not source block labels), and run the exact parity-sum min/count DP with compatible affine state pruning. The finite replay uses that acquired simple order rather than implementing the external Korhonen–Oum algorithm. Independently enumerate the full original global raw odd chart for these modest finite binary dimensions and compare exact minima/multiplicities.

| Atoms \(m\) | Actual N | Incidence girth | Mixed R rows | Local raw dim | Original raw dim | Min nontrivial f | Max \(\lambda\) over all cuts | DP states | Exact targets |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|4|1296|12|8|3 each|6|4|2|25|1|
|6|1944|12|12|3 each|8|4|2|41|1|
|8|2592|12|16|3 each|10|4|2|57|1|

All actual nontrivial atom subsets (14, 62, and 254 respectively) satisfy the literal cut equality and rank inequality. The chosen finite decompositions have f-width 4 and lambda-width 2. Full raw original chart enumeration independently checks respectively 64, 256 and 1,024 odd material words; the min L overload is zero with exact multiplicity one in each ring, and the original physical legal word has defect zero. The observed local dimension is three, as bounded theoretically; no assertion that it equals three for every larger lift is needed. The actual finite incidence girth remains 12, stronger than the distance-nine segment lower bound; the infinite loggirth conclusion relies on the proved far-connector argument rather than this single observation.

**Credit:** prior C3 U-clean cut restoration and full raw odd leaf tables; prior B4/C3/NAV additive syndrome interface DP and symmetric rank functions; primary Korhonen–Oum exact oracle branchwidth theorem; prior T0255 exact-repeat lifts and actual independently constructed cube2 lift. The new part here is canonical LU atom acquisition/majority-cut equality and its exact rank-coupled application to a real high-girth ring that evades the earlier small clean-cut decomposition. No arbitrary input low-width theorem, universal favorable leaf dimension, or fixed-gap NO transfer is asserted.
