# Full-domain degree-zero affine retraction on a connected logarithmic-girth family, versus growing original syndrome filter degree

**Date:** 2026-12-29. **Scope:** ordinary finite 3-uniform, 3-regular incidence inventories and bipartite matching. This extends the preceding strict short-girth U-clean anchor-retraction cube chain to a genuine connected logarithmic-Berge-girth family. It is an existence/constructive structural separation on a specific YES family, not a general NP solver or lower bound on all algorithms. We use and rederive the relevant special case of the already archived exact binary rank-preserving lift theorem, with a new independent actual finite control. No fixed-gap NO or approximate-solution transfer is inferred.

## 1. Fixed base and two actual anchors

Use the actual cube from the previous full-domain proof. There are four rows in each class \(L,R,U\), twelve materials, and edges \(e=3l+c\), \(0\le l<4\), \(0\le c<3\), with R endpoint \(r=l+c+1\bmod4\). The four U rows are

\[
(0,3,6),\quad(1,4,9),\quad(2,7,10),\quad(5,8,11).
\]

Each material belongs to one row of each class. The complete incidence inventory is square, cubic, connected and proper; its incidence graph has ordinary girth 6, i.e. Berge girth 3. The true target material masks in hexadecimal are \(891,462,30c\), mutually disjoint and partitioning the twelve material IDs. Its full physical binary kernel has basis \(76e,b9d\) and dimension 2. These two directions project to the two independent coordinate axes on \(e_0,e_1\), which are distinct edges of the same left row 0; both facts are independently verified in the companion control. The two masks \(30c\) and \(48c\) are L/R perfect matchings, have both these anchor material bits zero, and have respective original U parity syndromes \(0,a\) in hexadecimal.

We write incidence girth for the ordinary bipartite row-material graph girth, and Berge girth for half that number. The rank-preserving lift works at the incidence graph level.

## 2. Exact binary rank-preserving lift premise, with independent special-case derivation

The prior proof

**c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md** (archived T0255 batch)

established deterministic cyclic 3-power lifts of arbitrary connected proper cubic row-material incidences with all nontrivial binary Fourier blocks invertible, full raw binary kernel exactly fiber-constant, and successive incidence girth at least doubled, with one-stage sheet count bounded by \(\exp(O(g))\) for current incidence girth \(g\). The parent independently reopened the exact theorem and its induction: for any chosen increasing threshold \(G\), successive pre-threshold girths sum to \(O(G)\), so the size grows at most exponentially in \(G\), and the final incidence girth is \(\Omega(\log n_{\rm final})\). This permits a fixed-base infinite exact-repeat sequence. The following self-contained derivation reproduces the relevant mechanism and verifies it for this base, rather than relying on an unverified analogy with a random cover.

### 2.1 Cyclic lifts and primitive Fourier blocks

For a square cubic incidence table \(A\), regard every row-material incidence as an individual edge \((r,e)\) oriented row to material. A cyclic \(3^k\)-sheet lift assigns a voltage \(v_{re}\in\mathbb Z/3^k\) and makes row copy \((r,t)\) incident to material copy \((e,t+v_{re})\). Every original incident edge type has a bijection of its fibers; degrees and distinct original material types at each row are retained. All three supplied dual row-color classes lift by base type, so each material copy still has one row in each color class.

Since \(3^k\) is odd, the Fourier transform of the cyclic regular representation is diagonalizable over the algebraic closure of \(\mathbb F_2\). Indeed the roots of \(z^{3^k}-1\) are distinct (derivative nonzero at every root). Evaluating the lifted matrix on each character gives the original square matrix with nonzero-entry weights \(z^{v_{re}}\), one block \(A(z)\) for each \(3^k\)-th root of unity. The sign convention \(z^{-v_{re}}\) instead would only permute the blocks. The trivial block is the original incidence \(A\). If all nontrivial blocks are invertible, the entire kernel of the lifted matrix over the algebraic closure is exactly the trivial-character kernel. A base binary kernel vector lifts fiber-constantly, and these lifted vectors are linearly independent over \(\mathbb F_2\). Rank over a field is unchanged by field extension, so the full binary kernel is also exactly those fiber-constant lifts. In particular the raw nullity does not increase.

For each \(1\le j\le k\), it suffices to check one primitive root \(z_j\) of order \(3^j\). The reason is the elementary identity

\[
\operatorname{ord}_{3^j}(2)=2\cdot3^{j-1}.
\]

For completeness, the order modulo 3 is two, and for \(x\equiv1\pmod3\), \(v_3(x^3-1)=v_3(x-1)+1\), since \(x^2+x+1\) has 3-adic valuation one. Starting at \(4=2^2\) gives \(v_3(4^{3^t}-1)=t+1\). The possible orders divide \(2\cdot3^{j-1}\) and are even; the displayed valuation proves the claimed order. Therefore all primitive \(3^j\)-th roots are Frobenius conjugates in characteristic two. Equivalently the cyclotomic polynomial

\[
\Phi_{3^j}(z)=z^{2\cdot3^{j-1}}+z^{3^{j-1}}+1
\]

is irreducible over \(\mathbb F_2\). Work explicitly in its quotient field, whose dimension is \(2\cdot3^{j-1}\); the class of \(z\) is such a primitive root.

### 2.2 Digitwise nonzero determinants and edge-local cycle halving

Assign digits of every voltage in base three. With earlier digits fixed, the new digit \(d_{re}\in\{0,1,2\}\) changes the primitive-\(3^j\) block entry to

\[
z_j^{v^{\rm old}_{re}}\omega^{d_{re}},\qquad
\omega=z_j^{3^{j-1}},
\]

where \(\omega\) has order 3. Changing this digit leaves all lower-order Fourier blocks unchanged.

At the beginning of a digit level, obtain a full choice of digits with nonzero determinant in this primitive block. The original cubic bipartite incidence graph has a perfect matching by Hall (three times a set of row vertices' size is at most three times its neighbor count). Initially keep only the nonzero weights on one such matching; its determinant is nonzero. Add each other edge weight in turn, choosing one of its three permitted nonzero values for which the determinant remains nonzero. This exists because, with all other entries fixed, determinant is affine in this one edge weight, and it was nonzero when that entry was zero. At most one candidate value is forbidden. This gives a full nonzero completion.

Now fix one total order on all original incidence edges. With current full nonzero completion, process the edges in that order to select the actual digits. At each edge, evaluate the determinant with the other edges' current completion digits fixed for each of the three possible new digits. At most one choice destroys the nonzero determinant, so at least two choices remain, and any chosen one preserves a full completion for the next edge. Thus no symbolic determinant factorization or uncontrolled rank claim is necessary.

Let the current graph incidence girth be at least \(g\). Enumerate all simple cycles of length less than \(2g\), normalize one direction for each, and group every such cycle by its **last** edge in the fixed processing order. A simple cycle's lift voltage is the ordinary signed sum along that traversal. Its last-edge coefficient is \(+1\) or \(-1\) (each edge occurs once). At a given digit level, only cycles whose previous voltage is zero modulo \(3^{j-1}\) still need elimination. When processing the last edge of one of these cycles, all its other digits at this level are already fixed. Exactly one of that edge's three possible digits makes the new voltage zero modulo \(3^j\). Among the at least two determinant-preserving digits, choose one minimizing the number of still-zero cycles in its last-edge group. Since the survivor sets of distinct candidate digits are disjoint, the minimum survivor count is at most half the number formerly zero in that group. Subsequent edges are not in those cycles. Previously nonzero lower residues cannot revert to zero by adding this digit.

A cubic graph has at most \(2^{O(g)}\) simple cycles of length less than \(2g\) containing a specified edge: count nonbacktracking continuations, at most two choices per added step, and sum over allowed lengths. Thus after \(k=O(g)\) digit levels every last-edge group is empty, and all the original short simple cycles have nonzero cyclic voltage. One may stop earlier when all groups are empty. The lift factor is \(3^k=\exp(O(g))\); all primitive blocks at every digit level have nonzero determinant, and their lower-order values were preserved. This is the prior rank-preserving lift mechanism, explicitly using ordinary graph incidences only.

### 2.3 Girth, connectivity and iterative growth

A simple cycle of the lifted incidence graph projects to a cyclically nonbacktracking closed walk in the original graph, by the local neighbor bijection of a graph cover. If such a walk has length less than \(2g\), it must itself be simple (except the required start/end repetition). Indeed if a vertex occurs at two distinct positions strictly splitting the cyclic walk, cut at this repeated vertex into two nonempty closed walks; each has no internal immediate reversal, because the original walk was cyclically nonbacktracking, including its original join. Each of the two closed walks contains a simple cycle: if its traversed subgraph were acyclic, root that tree at its starting vertex and choose an occurrence of maximal positive distance from the root. Its predecessor and successor have to be the unique preceding tree neighbor, an internal immediate reversal, a contradiction. Thus both segment lengths are at least the original girth \(g\), impossible when their sum is below \(2g\). This proves the simple-cycle claim without assuming a projected lift cycle is automatically simple.

The projected simple cycle of length less than \(2g\) was eliminated by the nonzero voltage condition; it cannot return to its original sheet after one traversal. So the lifted incidence graph has girth at least \(2g\).

For this particular base, connectivity also follows directly from exact rank preservation, even without an additional nonzero-mod-three connectivity pin. Every nonempty component of any typed lift inherits the three actual row-color classes and each material has exactly one owner in each. Within that component, summing all L rows gives the material indicator of the component, and the R and U sums give the same indicator. The two binary left-kernel directions obtained by adding L and R row indicators, and L and U row indicators, are independent (all three classes nonempty). Across different components their supports are disjoint. The lifted table is square, and its full binary nullity is exactly two, so its left kernel has dimension two. This permits only one component. Thus every lift in this fixed-base sequence is connected. (The more general archived theorem also has a direct connectivity pin; it is unnecessary in this special case.)

We can repeat the one-stage construction to any desired girth threshold \(G\to\infty\). The pre-threshold girths grow by at least a factor of two; their sum is at most \(2G\) by a reverse geometric-series bound. The one-stage lift factor is at most exponential in the current girth, so

\[
\log N_{\rm block}\le \log 12+O(G),\qquad
g_{\rm incidence,block}\ge G.
\]

In particular we obtain an infinite family of connected proper cubic blocks of size \(12L\), with \(L\to\infty\), incidence girth \(\Omega(\log L)\) (and hence Berge girth \(\Omega(\log L)\)). The size must grow unbounded because the girth of a finite cubic graph is at most logarithmic in its vertex count by the elementary Moore counting bound. The construction can be implemented deterministically with polynomial work in its output size: at each stage enumerate the relevant simple cycles by bounded cubic branching, the current girth is logarithmic in the current size, and all field dimensions and exact determinant operations are polynomial in the material count and lift factor. The full binary nullity remains two at every stage, and the kernel is exactly the base-fiberconstant kernel by iteration.

Every raw odd word is the all-one material vector plus a binary kernel vector. Thus **every raw odd word in the lifted block** is exactly a repeated raw odd base word, not only the repeated solutions known to survive. No claim about near oddness or arbitrary near legal-word gap follows from exact rank preservation.

## 3. Full-domain retraction on a lifted block

Fix one block of size \(12L\) in the sequence. Its L/R graph has \(W=4L\) vertices on each shore, degree 3, one edge per physical material. It is connected as well: let \(C=\ker A_{LR}\), \(H=A_U(C)\), \(c\) the L/R component count. The exact earlier dual rank identity is \(\dim H=W-d_2+c=W-2+c\), since the full physical binary nullity is two. Every ordinary even L/R mask has even material weight (sum its L-row parity equations), so its U gain has even total bit parity (each material has one U owner). Hence \(H\) is contained in the even binary subspace of dimension \(W-1\), implying \(c\le1\). Since the graph is nonempty, \(c=1\).

At one actual lifted L copy of base row 0, choose the two material copies of \(e_0,e_1\) incident to it as the anchors \(f_0,f_1\); their sheet numbers need not coincide in general. They lie in different U base-row classes and have distinct old L/R factor colors. Both anchor coordinates are in the same actual left row. The full lifted kernel is exactly repeated, and the base two-coordinate projection was bijective. Thus its projection to \(f_0,f_1\) is again a bijection onto \(\mathbb F_2^2\), regardless of those material sheet numbers. The corresponding projection of the ordinary L/R cycle space is also all of \(\mathbb F_2^2\), since the physical kernel is a subspace of it.

As in the preceding anchor theorem, the gain map on the local cycle subspace avoiding both anchors is a linear isomorphism onto the entire U gain space:

\[
A_U:C\cap\{c_{f_0}=c_{f_1}=0\}\ \xrightarrow{\sim}\ H .
\]

Surjectivity follows by adjusting an ordinary cycle vector with a physical kernel vector matching its two anchor bits; injectivity follows because a physical kernel vector zero on the two anchors is zero everywhere. This section is mechanically constructed by Gaussian elimination on actual row/material coordinates, or by a cycle bank in the graph with both anchor edges forbidden. Its gain rank is \(W-1=4L-1\).

Take **any actual L/R perfect matching**, not necessarily a repeated base matching. It uses at most one of the two anchors, because they are on its same actual L row. Its anchor profile therefore belongs to \(00,01,10\). Apply the unconditional gain correction, which preserves both bits and yields a full raw physical odd word. The entire raw odd chart has exactly one word for each two-anchor profile: it is a repeated base odd chart of dimension two, with injective two-anchor projection. The three matching-compatible profiles correspond exactly to the three repeated base target masks \(30c,462,891\); each of these is a verified actual physical target because every base target repeats under a typed lift.

Consequently **every L/R matching on the lifted block retracts to an exact physical word**. This is a target-independent affine correction in the matching input, not sampling a repeated matching or restricting its phase. The dimension of the full U gain image grows linearly with the block size, but this does not prevent the unconditional correction's exact feature vector from vanishing identically.

## 4. Connecting many lifted blocks without losing girth or section

Take \(m\) disjoint copies of one lifted block. Connect consecutive blocks exactly as in the short-girth chain: at even-numbered interfaces swap the R endpoints of their two copies of anchor \(f_0\), and at odd-numbered interfaces swap the R endpoints of their two copies of \(f_1\). Both materials at any one interface have the same inherited factor color. Every internal block uses distinct anchors for its two adjacent interfaces. All materials keep their original L and U row IDs, and both anchors remain protected coordinates for their blockwise section (including unused anchors at endpoint blocks).

### 4.1 Original incidence graph connectivity and high girth

Each interface is a switch of two original row-material incidence edges, one in each of two currently disconnected components, namely the two R incidences. Every edge of a finite cubic bipartite graph is nonbridge: degree balance on a purported bridge-separated side would give \(3(|L|-|R|)=\pm1\), impossible, with the two bipartite shores here being incidence rows versus materials. Thus removing one edge from each component leaves those components connected; the two cross edges join them. In the sequential chain construction the next block was fresh, and after each previous switch the joined incidence graph is still cubic bipartite. Consequently this reasoning applies at every interface.

Let the starting block incidence girth be \(g\). Any new simple cycle using the new cross edges must cross between the two old components an even number of times, hence uses **both** cross edges (only two exist). It then contains an old-component path between the endpoints of each removed original edge. Such a path has length at least \(g-1\), because adding that old edge forms a simple cycle of the old graph. Thus a new crossing cycle has length at least \(2+2(g-1)=2g\). Cycles entirely internal to an old component cannot be shorter than before. By induction, no chain switch decreases the minimum incidence girth. All material incidence degrees and row triples are preserved; high girth also excludes a repeated pair of material IDs in two rows. The entire resulting inventory is connected, proper, cubic, and retains the supplied three-cover row partition.

### 4.2 L/R restoration and global physical section

In the L/R graph, each interface is a balanced two-edge cut with one material edge in each cross direction, counted by their actual L owners. The pieces can be restored in reverse construction order. Internally a block stays connected if desired: deleting both anchors cannot disconnect its connected cubic L/R graph. It has no bridges, and a new disconnecting pair of edges sharing one left endpoint would be a two-edge cut with both cross edges in the same direction, contradicting the cubic degree-balance identity \(3(|L_S|-|R_S|)=b_{L_S\to R_T}-b_{L_T\to R_S}\). This connectivity fact is not needed for the connector-bit algebra but ensures the intended connected piece structure.

Every original global L/R perfect matching uses both materials of each crossing pair or neither, by shore-count balance of the prefix side. Likewise every global L/R-odd word has equal bits on the two materials of each pair, by summing parity equations over the balanced prefix vertices. Thus restoring the original R endpoints of the two equal bits gives actual local L/R matchings or odd words, respectively, with all U rows and material IDs unchanged.

Each local gain-bank cycle avoids both anchors, hence all edges whose R incidence is switched. Such a cycle remains an ordinary valid cycle of the final original global L/R graph. The entire global U gain image is the direct sum of the local gain images: containment in the sum follows by restoring arbitrary global L/R-odd words, and the opposite inclusion follows from the actual local cycles avoiding switched edges. The union of the local independent gain bases is independent because the U row supports of different blocks are disjoint, and it spans the global gain image. This is a valid unconditional affine parity retraction section of the final graph.

Apply local corrections to **any original global L/R matching** after restoration. By Section 3, each local word becomes its unique exact lifted physical target preserving the two anchor bits, which remain equal across every interface. Gluing back swaps only equal material bits, so the actual original physical row counts stay one on all rows. No fixed approximation, target face or random success event is used. The global count-three feature vector is identically zero on its whole matching domain.

With the measured cut decomposition supplied by the construction, the section is mechanically verified by literal row incidences, kernel ranks, anchor projections and local target words. A global L/R matching is computable in deterministic polynomial time, and applying this verified section gives a genuine exact target. No assertion is made that an arbitrary greedy decomposition of an unrelated input finds this structure.

## 5. Strict unmodified-syndrome exact-filter lower bound on logarithmic-girth inventories

Within each independently lifted block, use the repeated base perfect matching masks \(30c\) or \(48c\). Both have anchor bits zero because both base connector bits are zero; the first is an actual exact repeated target and the second has the nonzero syndrome \(a\) repeated on the U row fibers. They are actual LR matchings throughout the lift, since choosing by base material type makes precisely one selected incident material at every lifted L/R row of that type.

Choose these two modes independently across all \(m\) connected blocks. Because the switched anchor bits are always zero, the resulting \(2^m\) words are literal global L/R perfect matchings. Their original, unmodified U parity syndromes are exactly

\[
s(z)=\sum_{i=1}^m z_i d^{(i)},\qquad z\in\{0,1\}^m,
\]

where each \(d^{(i)}\) is the repeated nonzero syndrome of that block, supported on its own U row IDs. Thus every actual original syndrome bit is either zero or one of the individual flip variables \(z_i\); the block supports are disjoint. Only the all-zero choice is an original exact target among these matchings.

Any polynomial in the original syndrome coordinate bits, normalized to value one at zero and vanishing on every nonzero syndrome realized by an original L/R matching, restricts to the Boolean delta at zero on this flip cube. Over **any** field, its reduced squarefree representation is uniquely \(\prod_i(1-z_i)\): the evaluation matrix for squarefree monomials on all binary inputs is triangular with diagonal one when ordered by inclusion. Its degree is \(m\), because the top coefficient \((-1)^m\) is nonzero over every field, including characteristic two. Since the original syndrome coordinates on this restricted cube are zero or individual flip bits, restriction and multilinear reduction cannot increase degree.

Thus the original syndrome **exact-isolator degree is at least \(m\)**, whereas the acquired nonlinear unconditional retraction has every L count-three feature identically zero and admits \(P=1\) of degree zero on the entire original matching domain. This is an exact method separation, not just an empirical gain or a favorable restricted-face construction.

For any fixed \(b>0\), choose \(m=\lfloor L^b\rfloor\) copies along the rank-preserving lifted-block sequence. The final physical size is \(N=12Lm\), and

\[
g_{\rm Berge}=\Omega(\log L)=\Omega_b(\log N),\qquad
m=\Omega_b(N^{b/(b+1)}).
\]

In particular the degree separation persists at a polynomial power of the full physical size in genuine connected logarithmic-Berge-girth instances. Taking any large **fixed** \(b\) gives any desired exponent strictly below one, with the logarithmic-girth constant allowed to depend on that choice. This does not contradict earlier filter barriers on other families: the feature map itself is different and is a verified structure-specific nonlinear readout. It makes no statement about approximate filters on arbitrary families, arbitrary high-girth inputs, NP containment, or fixed-gap NO preservation by the lift.

## 6. New independent finite actual construction and replay

The companion fixed JavaScript replay constructs the entire instance from the above literal base formula. It does not read raw data or an earlier stored lifted inventory. It independently implements the primitive cyclotomic field arithmetic, digitwise determinant-preserving completion, edge-local halving, actual typed lift, full binary rank check, actual girth check, anchor selection, complete gain section and inter-copy switches.

On base \(N=12\) and incidence girth 6, literal DFS enumerates 154 undirected simple cycles of length less than 12 (16 of length 6, 42 of length 8, 96 of length 10). Each is normalized once by its material-incidence edge set; simple cycles have a unique edge set. The maximum last-edge group has size 37. The deterministic digit procedure stops after three levels with the following exact independently verified outcomes:

| Digit level | Sheet count | Primitive field dimension | Zero-voltage short cycles before | After | Max remaining last-edge group |
|---:|---:|---:|---:|---:|---:|
|1|3|2|154|38|10|
|2|9|6|38|7|3|
|3|27|18|7|0|0|

There are 406 directly checked primitive determinant evaluations (including initialization and each permitted-digit test). Each surviving cycle group obeyed the required half bound, and a separate direct signed voltage calculation of every original short cycle agreed with the maintained zero list. The final actual voltage list is preserved in the JSON. The resulting typed lift has \(L=27\), **324** actual material IDs/rows, actual incidence girth **12** (ordinary physical incidence BFS check), full binary rank **322** by direct bitset elimination, with the two independent repeated base kernel directions verified against every actual row. The projected anchors are material IDs 0 and 27 at one actual lifted L row. Their kernel projection rank is two. The three repeated physical targets and both repeated local flip-mode matchings were each directly verified.

The replay then constructs the \(m=1,2,3\) actual inter-copy chains, checks actual full raw GF2 rank, actual incidence girth, complete independent gain rank of the anchor-avoiding bank, and each repeated flipped-mode matching on the independent cube. An elementary Gaussian cycle basis is used for the finite gain section, not a replay of the recent logarithmic graph basis algorithm. To test the retraction outside the repeated-mode family, an ordinary augmenting-path matching algorithm with sixteen fixed edge-order seeds finds sixteen distinct LR matching inputs on each chain. All of those inputs are originally non-targets, and every one retracts to a literal exact physical word.

| Blocks | Physical size | Actual incidence girth | Raw GF2 nullity | Complete gain rank | Measured bank overlap | Independently found PMs all originally non-target & retracted exact | Flip cube |
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|324|12|2|107|12|16|2|
|2|648|12|3|214|12|16|4|
|3|972|12|4|321|12|16|8|

These are finite actual generated controls, not an experimental proof of the asymptotic lift theorem. The all-matching-domain result follows from exact rank preservation and the two-anchor projection argument, not from the 48 seeded matching examples. The infinite logarithmic-girth conclusion uses the rigorously justified iterative size bound, not the single finite girth measurement.

**Credit:** T0255 prior exact cyclic rank-preserving lift theorem and its digitwise field argument, verified again by the parent and rederived for this application; earlier exact dual gain-rank identity; earlier U-clean two-edge-cut anchor retraction and nonlinear feature-degree separation proof. The new application preserves a full-domain physical correction and independent original-syndrome flip cube simultaneously at logarithmic girth. No fixed-gap NO transfer or universal structural guarantee is implied.
