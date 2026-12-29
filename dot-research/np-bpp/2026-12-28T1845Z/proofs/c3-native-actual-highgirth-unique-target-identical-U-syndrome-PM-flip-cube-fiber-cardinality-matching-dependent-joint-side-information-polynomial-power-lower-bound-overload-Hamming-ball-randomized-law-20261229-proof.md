# High-girth same-syndrome matching cube: a joint side-information lower bound even for matching-dependent correction laws

**Date:** 2026-12-29. **Scope:** ordinary finite cubic incidence, matching, and exact binary chart geometry. This strengthens the preceding same-syndrome/complement-pair obstruction from two inputs to an exponentially large set of actual perfect matchings with identical original U syndrome. It permits arbitrary matching-dependent side information, but bounds the number of its **joint distinguishable states** if the correction is otherwise chosen from the syndrome and that state alone. This is not a computational time lower bound, a statement about all matching-dependent algorithms, or a lower bound on physical legal defect.

There is a genuine connected logarithmic-Berge-girth supplied-three-dual-cover YES family, with a unique physical exact word, where a particular matching fiber of one nonzero syndrome contains \(2^m\) inputs. For any fixed \(b>0\), its exponent \(m\) can be a polynomial power \(N^{b/(b+1)}\) of the full physical size. To map every input of this fiber to an exact word requires at least \(2^m\) different joint correction states (at least \(m\) binary side-information bits); a similar bound for raw overload allows a small Hamming ball of local odd modes. This restriction allows a polynomial-time algorithm to carry \(m\) bits, factorized local guards or distributed state. It is not a barrier to such implementations.

## 1. Fixed unique-target base with a same-syndrome pair

Use the cube L/R graph with four vertices per shore, edge index \(e=3l+c\), \(c=0,1,2\), R endpoint \(r=l+c+1\bmod4\). Take the four actual U triples

\[
 (0,3,6),\quad(1,5,10),\quad(2,8,9),\quad(4,7,11).
\]

This is the lexicographically first unique-target carrier in the fixed complete 56-cube proper U-partition census from the earlier structural work. It has twelve materials, and four rows in each of its supplied dual classes. Its physical incidence graph is proper, connected, cubic, with ordinary bipartite incidence girth 6. The raw binary kernel has dimension two, with hexadecimal basis masks \(145,a36\). The nine actual L/R perfect matchings have **exactly one** physical exact word, \(T=48c\).

Two actual L/R perfect matching masks

\[
P=249,\qquad Q=30c
\]

both have the **same nonzero** original U syndrome, hexadecimal \(a\) in both cases. They both select material 3 at L row 1, as does the unique exact \(T\). Thus their material bits at \(e_4,e_5\), the two other competing edges of this same L row, are both zero, also equal to the target's bits. These are the two protected connector IDs. All these facts are independently verified by literal enumeration of the complete local matching table, not an assumed abstract mode catalog. The two matchings differ by the kernel direction \(145\), which vanishes on both connectors. The full raw odd affine chart has four possible material words, exactly one of them physically exact.

The fact that the duplicate-syndrome pair shares even these two connector bits is essential: the same-L two-bit anchor that separated every complementary-factorization pair in the earlier complement-cut theorem does **not** separate this new pair. These are not the two matchings in a factorization complementary to \(T\); they instead share a selected target material.

## 2. Exact rank-preserving lifts of this actual base

Apply the already proved deterministic digitwise \(3^k\) cyclic rank-preserving incidence lift (archived T0255 theorem and the recent high-girth full-domain cube-chain proof, which rederives its field and edge-local halving argument). Its hypotheses hold for this base: ordinary proper cubic bipartite row-material incidence, connected, square, a Hall perfect matching, distinct material labels in each row. The theorem constructs a sequence with full GF2 kernel exactly fiberconstant, each stage doubling the incidence girth, lift size at most exponential in the stage girth, and overall output girth logarithmic in its size when the target girth threshold is increased.

For clarity, all three row colors are retained by base type in these typed covers, so every material copy still belongs to exactly one L, R and U row. The full raw binary nullity remains two and the binary odd chart is **exactly** the four repeated base odd words, because the all-one word is odd and the whole kernel is the repeated base kernel. In particular the lifted block has exactly one physical target, the repeated \(T\). Its incidence graph is connected; even without the more general lift connectivity pin, exact nullity two implies this directly in the supplied-three-cover chart. Each nonempty component has two independent left-kernel directions obtained by adding its L and R row indicators and its L and U row indicators; the classes are nonempty and their sums give the component material indicator. Disjoint components give independent directions. A square table of total nullity two permits only one component.

Write \(L\) for the total number of sheets of a block, so it has \(12L\) materials, \(4L\) rows of each dual class and incidence girth \(\Omega(\log L)\) along the sequence. The L/R graph is also connected, by the prior exact gain rank identity \(r=W-d_2+c\) with \(W=4L,d_2=2\) and \(c\) its component count. Every LR even mask has even material weight and hence even total U syndrome weight parity, so \(r\le W-1\), and \(c\le1\).

The repeated \(P,Q\) are genuine LR perfect matching modes in each lift: selection by base type makes exactly one actual selected material at every lifted L/R row. Their original U syndromes remain identical, namely the repeated nonzero base syndrome \(a\), since each U row has bijections of all its incident material types. At one actual copy of L row 1, protect its two incident material copies of base \(e_4,e_5\). The sheet numbers of these two materials need not coincide. Both bits of each lifted mode \(P,Q\) and of the unique lifted target are zero at these anchors.

Exact rank preservation is used for the complete repeated odd chart and uniqueness of the target, not to infer a transfer of an approximate gap. All near-overload statements below are direct counts in the actual repeated raw odd word chart. 

## 3. Connected chain, unchanged syndrome fiber and unique target

Take \(m\) copies of one such lifted block. As in the previous high-girth chain proof, join consecutive blocks by swapping the R endpoints of their same-type protected anchor material copies, alternating the two anchor types at successive interfaces. Their old L/R factor colors agree across each such swap. Each internal block uses both anchors once, and both anchor coordinates remain protected when restoring its local chart.

The literal switches preserve all cubic degrees, each material's L and U owners, each dual row color and distinct row materials. They are switches of one incidence edge in each of two currently different cubic bipartite incidence graph components. Such an edge is nonbridge by the cubic degree-balance argument. The switch therefore connects the components. A new simple cycle crossing between them must use both cross edges and has an old detour between the endpoints of each removed edge of length at least the prior incidence girth minus one. Thus no switch decreases the minimum incidence girth. Consequently the global inventory is proper, connected, has \(N=12Lm\) materials and retains the logarithmic-Berge-girth property when \(m\) is a fixed polynomial in \(L\).

Every such interface gives one cross L/R material edge in each direction across a balanced prefix. Every original global LR perfect matching uses the two crossing materials together or neither, by shore-count balance. More generally every global raw odd word has equal bits on the two crossing material IDs, by summing its L/R parity equations over the balanced prefix. When restoring the original R endpoints of equal bits, actual row counts at their R owners are unchanged. Thus every global raw odd word restores to a tuple of local full odd words, and every global exact target restores to local exact targets. The unique exact target of the full connected chain is therefore the tuple of repeated \(T\)'s: it survives gluing since all switched anchor bits are zero, and no alternative is possible.

Now choose independently \(P\) or \(Q\) (each repeated over its block) in every block. All \(2^m\) choices are **genuine distinct global LR perfect matchings**: their connector bits are all zero, so LR matching validity survives every switch. Their actual original U syndromes coincide exactly, namely the repeated \(a\) in each block, supported on that block's actual U rows. The U incidences never changed in the switches. This gives an explicit cube

\[
\mathcal D=\{M_z:z\in\{0,1\}^m\}
\]

of \(2^m\) different original matching inputs in one and the same nonzero syndrome fiber. The exact target is not in this fiber.

## 4. Arbitrary joint side-information bound

Consider any correction law using as input the original syndrome \(s(M)=1+A_U1_M\) and a joint matching readout \(q(M)\). Its correction is a material mask \(c(s,q)\in C=\ker A_{LR}\) with \(A_Uc(s,q)=s\). It may be computed by arbitrary nonlinear operations, and the readout \(q\) may be any function of the full matching, with no restriction on how much work is used to compute it. The corrected word is \(y(M)=1_M+c(s(M),q(M))\), so its full physical parity is odd. Let \(K\) be an upper bound on the number of **different joint side states** that \(q\) takes on the fixed same-syndrome cube \(\mathcal D\). A \(b\)-bit joint readout has \(K\le 2^b\).

All these inputs have the same original syndrome \(s_*\). For any fixed side state \(a\), the correction \(c(s_*,a)\) is one fixed material vector. Adding one fixed vector is an injective map of the \(M\)'s in that state class into full physical odd words. Since the entire inventory has only one exact physical target, at most one input per side state can map to an exact word. Thus

\[
 \#\{M\in\mathcal D:y(M)\text{ exact}\}\le K,
 \qquad
 \Pr_{\text{uniform }\mathcal D}(y(M)\text{ exact})\le K/2^m .
\tag{1}
\]

In particular a correction law mapping every matching of this cube to an exact word requires \(K\ge2^m\), or \(b\ge m\). A constant success probability on the uniform cube still needs \(b\ge m-O(1)\). This argument is independent of whether the designated target must be fixed on its own input: uniqueness of the output target alone gives the bound.

The conclusion is about a restriction on the number of joint response states, not the complexity of computing or storing their bits. For example, an algorithm can maintain \(O(m)\) distributed local bits in polynomial time; the number of their possible joint configurations may be exponential. Such a method is not excluded. Indeed on this constructed block family, the local small raw kernel chart is readily solvable once the pieces are given, so this is not an example of general hard computation.

## 5. Near-overload counting in the full actual odd chart

We can allow a specified number of overloaded L rows rather than insist on an exact word. In a lifted block, every full odd word is a repeated base odd word; if it is not the repeated unique exact target, it has at least one count-three L row **at base scale**. To see this, odd row counts are either one or three. If all L rows have count one, the word has exactly the number of L rows many selected IDs. Since R and U each have that same number of odd rows, all of their row counts must be one, making the word exact, a contradiction. Repetition multiplies the count-three number by the number \(L\) of sheets, so every nonexact local odd word has at least \(L\) count-three actual L rows.

Every global odd word restores to local odd words, and L row counts were never changed by the R-endpoint switches. Consequently a global odd word of L overload count \(a\le jL\) differs from the unique local target in at most \(j\) blocks. There are only four possible raw odd local modes, exactly one exact and at most three incorrect modes. Ignoring constraints on the connector bit agreements can only enlarge the following upper count:

\[
 A_j=\sum_{i=0}^j\binom mi3^i .
\tag{2}
\]

There are at most \(A_j\) actual global full odd words with L count-three overload at most \(jL\). This is a literal material-word count, not a moment or coefficient norm.

By the same injective translation argument within each joint side state, the number of successful corrected inputs among \(\mathcal D\) with raw L overload at most \(jL\) is at most \(K A_j\). Therefore

\[
 \boxed{\Pr_{\text{uniform }\mathcal D}(a(y(M))\le jL)
        \ \le\ \min\{1,K A_j/2^m\}.}
\tag{3}
\]

For \(0<\delta<1/2\), \(j=\lfloor\delta m\rfloor\), the elementary entropy bound gives

\[
 A_j\le (m+1)2^{m(h_2(\delta)+\delta\log_2 3)} .
\]

For example \(\delta=1/100\) has \(h_2(\delta)+\delta\log_2 3<1/4\) (use \(\log_2 100<7\) and \(-\log(1-\delta)\le\delta/(1-\delta)\), with \(\log2>1/2\)). Thus even allowing actual L overload up to \(\delta mL=N/1200\), the probability on the explicit uniform same-syndrome cube is exponentially small in \(m\) if \(\log_2 K\le m/2\), bounded by \((m+1)2^{-m/4}\).

This is a bound on the **section's raw count-three outputs**, not on the best defect of an eventual legal-word trim. The actual unique physical target exists; a different algorithm can produce it. We also do not claim exponential rarity under the uniform measure on the entire LR perfect matching domain; the exhibited same-syndrome cube may be small relative to that domain.

### Randomized response law

The same bounds hold if the correction has a random conditional distribution depending only on \((s,q)\). Conditional on a side state, couple the corrections of all inputs in that state by one common random draw for the analysis. Each realization is the same injective translation, so at most \(A_j\) inputs in that state succeed (for exactness use \(A_0=1\)); averaging preserves the bound. This does not require the implementation to use correlated randomness across calls.

More generally if the joint readout \(q\) itself is randomized with at most \(K\) possible values on this cube, and the following correction's conditional law given \(s,q\) is independent of which matching in the cube produced it, let \(p(a\mid M)\) be the side-state probabilities and \(\mu_a\) its correction law at the common syndrome. The uniform success probability is

\[
 2^{-m}\sum_M\sum_a p(a\mid M)
             \mathbb E_{\mu_a}\mathbf1[\text{good}(M+c)].
\]

Using \(p(a\mid M)\le1\) and the deterministic injective-translation bound for each sampled correction gives at most \(K A_j/2^m\) again. Any residual dependence on the original matching beyond its conditional side state is outside this assumption; it is precisely information the state count has not captured.

## 6. Logarithmic-girth polynomial-power extent

For any fixed \(b>0\), take \(m=\lfloor L^b\rfloor\) copies of one block along the infinite exact-repeat loggirth sequence. The final inventory has

\[
 N=12Lm,\qquad
 g_{\rm Berge}=\Omega(\log L)=\Omega_b(\log N),\qquad
 m=\Omega_b(N^{b/(b+1)}).
\]

Thus the joint side-state information lower bound is of polynomial-power order in the full physical size even on actual connected logarithmic-Berge-girth YES inventories. An arbitrarily near-linear (but strictly smaller than one) exponent is available by choosing a large fixed \(b\), with the girth constant allowed to depend on \(b\). It is not inferred from the finite measured sizes.

The lower bound illustrates why merely separating one target-complement pair with two actual material bits cannot fix every syndrome fiber: a different family can contain an entire independent product of same-syndrome matching modes requiring many distinct joint corrections to retarget. An actual conditional local-state algorithm may encode or process these states factorwise; the proof deliberately does not attach a computational cost to the resulting readout or to how corrections are generated.

## 7. Independent actual finite controls

The deterministic companion replay constructs the precise cube2 base just described. It enumerates the complete 56 proper cube partitions independently, verifies that the 24 unique-target cubes each have exactly one pair of distinct non-target LR matchings of equal nonzero syndrome both sharing a selected target material at some L row, and uses the fixed lexicographic first such carrier. The abstract base's full kernel rank and masks \(145,a36\), unique target \(48c\), two PM masks \(249,30c\), original syndrome \(a\) and anchor-zero bits are all checked literally.

A second distinct actual one-stage cyclic lift is independently constructed from this cube, using the earlier digitwise determinant-preserving algorithm:

* base incidence girth 6, 154 simple short cycles of length below 12, maximum last-edge cycle group 38;
* primitive digit levels \(j=1,2,3\), extension field dimensions 2,6,18, surviving zero-voltage cycle counts \(154\to40\to9\to0\);
* 405 literal primitive field determinant evaluations, every cycle-group halving and final voltage sum checked;
* actual total sheet count \(L=27\), \(N_{\rm block}=324\), exact binary rank 322 by independent bitset elimination, actual incidence girth 12 by BFS, lifted anchor IDs 108,135 at the same L row;
* actual local full odd modes exactly four, with count-three L row counts \(108,54,27,0\), respectively, unique target the repeated \(48c\). Both repeated \(249,30c\) are actual L/R matchings, identical full repeated nonzero U syndrome and anchor bits zero.

The replay then directly constructs the actual \(m=1,2,3,4\) high-girth connected chains and checks every global raw odd word by explicit binary kernel enumeration (small finite dimensions only), its restoration to repeated local modes, actual count-three overload, unique exact target, and the stated Hamming-ball upper count. All independent same-syndrome matching cube words are literal LR matchings with the same nonzero original syndrome.

| Blocks \(m\) | Actual N | Incidence girth | Actual raw GF2 nullity | Global odd modes | Same-syndrome PM cube |
|---:|---:|---:|---:|---:|---:|
|1|324|12|2|4|2|
|2|648|12|3|8|4|
|3|972|12|4|16|8|
|4|1296|12|5|32|16|

The 60 enumerated actual global odd modes all satisfied the local-block and overload bound. For example, on \(m=4\) the actual numbers of odd outputs with overload at most \(jL\), \(j=0,\ldots,4\), are \(1,5,11,15,16\), respectively, each below the stated conservative upper count \(1,13,67,175,256\).

Furthermore, for the one common cube syndrome the replay enumerates every valid ordinary cycle correction by adding each global full kernel vector to one particular correction. This gives **680** literal corrected output checks across the four cubes. Each corrected output was an actual member of the independently enumerated odd chart. To exercise the joint guard bound, partition each finite cube by a fixed side-state code with \(2^b\) equal-sized classes, for \(0\le b\le m\). Within each class independently optimize over all possible correction masks for the common syndrome, for each threshold \(jL\). All **54** guard/threshold upper-bound checks pass; the optimum exact output count is identically \(2^b\) (one input per side state, attainable by choosing the translation mapping one member to the unique target). This is a finite control of the information law, not an enumeration algorithm for the asymptotic instance.

**Credit and scope:** T0255 exact binary rank-preserving cyclic lift theorem, the earlier C3 high-girth full-domain section carrier and U-clean connector restoration, the preceding complement pair and static syndrome-only obstruction, and fixed cube control enumeration. The new strict carrier and bound are on the joint side-information cardinality of a syndrome-plus-state translation response. No fixed-gap NO transfer, near-legal-word impossibility, time lower bound, or broad claim about all matching algorithms is made.
