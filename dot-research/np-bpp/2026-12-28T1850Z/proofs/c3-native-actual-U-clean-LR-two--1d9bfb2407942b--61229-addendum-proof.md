# Exact unrestricted raw-odd leaf DP across mechanical U-clean two-edge cuts

**Date:** 2026-12-29. **Scope:** ordinary supplied-three-dual-cover cubic incidence inventories with a measured U-clean two-edge-cut decomposition and small local binary kernel dimensions. This is a simple but stronger fallback to the earlier anchor-preserving section/table DP: **no anchor projection equality or matching-attainable anchor-profile requirement is needed.** It computes the exact minimum raw odd weight/overload and its multiplicity, not merely the optimum among a specified section's retraction images. It is a standard tree min-sum on actual verified local affine tables, not a universal small-piece theorem. 

## 1. Mechanical restoration geometry

Let \(N=3W\) be the actual physical material count and row count, with verified supplied dual classes \(L,R,U\), each of size \(W\). Material IDs are edges in the cubic bipartite LR graph and each has one U owner. Assume for this statement that the LR graph is connected; the same proof applies componentwise when initial LR components already have separate entire U triples.

Every edge of a cubic bipartite graph is nonbridge: if deleting a bridge isolates a vertex set, the cubic degree balance on its L and R shores would imply \(3(|L_S|-|R_S|)=\pm1\), impossible. A disconnecting pair of edges therefore splits the LR graph into exactly two components, and cubic balance gives one crossing material in each direction, with equally many L and R vertices inside either side. Call such a pair U-clean if all three edge IDs of each U original row have their **L owners** on one side. Keep the material IDs assigned to their L owners, and restore separate cubic bipartite graphs by swapping the two cut materials' R endpoints. This partitions the U rows too, preserving all material IDs and U ownership. In each restored piece the three row counts agree, since both graph shores are balanced and the U rows partition its material IDs into triples. Parallel local material edges, if created by restoration, are retained as distinct physical IDs. The eventual verification uses the original proper incidence inventory.

Every global L/R-odd binary material word has equal bits on the two cut materials, because summing the parity equations on either balanced side leaves exactly those two crossing bits on the left and an even number of row right-hand sides on the right. Swapping the R endpoints of two equal bits leaves both affected actual R counts unchanged, not just their parities. Thus every global full raw odd word restricts to full raw odd words of the two restored pieces with equal connector bits; conversely two such local words glue to an original full raw odd word if their connector bits agree. The same forward/backward assertion holds for L/R perfect matchings by ordinary shore-count balance, and for exact full physical words. L row incidences and U row ownership are never changed by these swaps.

One can mechanically find such pairs without enumerating any matching. For example, for each candidate edge \(e\), temporarily delete it and compute bridges in the remaining graph by the standard DFS low-link algorithm. Any bridge \(f\) then supplies a disconnecting pair \(\{e,f\}\), and every disconnecting pair is found this way. Test its connected sides and the U-clean condition on actual material/row IDs. Recursively restore such a split pair and record the two material labels. Each step strictly reduces the two new nonempty pieces, so there are polynomially many trials and splits (the bridge search per original edge is already polynomial). No completeness of a particular greedy decomposition with respect to some hidden optimal width is asserted.

The recorded pairs form a tree on the final pieces: initially one node; each split replaces a node by two adjacent nodes and distributes all old incident cut endpoints to their current material-labeled child. This preserves connected acyclicity. Every recorded connector pair joins two distinct final pieces. A material reused as a connector in several splits still has a single actual bit at its final leaf, used consistently in all those edge conditions.

## 2. Direct complete local odd tables, without an anchor test

For each resulting piece \(j\), let \(A_j\) be its **entire** restored binary physical incidence matrix, including its own U rows. It is square cubic and the all-one word is odd. Its full local raw odd chart therefore is the affine cube

\[
 \mathcal O_j=1+\ker_{\mathbb F_2} A_j .
\]

Compute its exact binary kernel dimension \(d_j\) and a basis. Enumerate all \(2^{d_j}\) words of \(\mathcal O_j\). For each word \(y_j\), retain the bits at all its recorded connector material IDs (possibly appearing in several cut conditions), the original material word itself, and the nonnegative integer overload count

\[
 a_j(y_j)=|\{v\in L_j:\text{selected count in row }v\text{ is }3\}|.
\]

All row parity and material incidence is literal on the restored inventory. No anchor set is needed, no equality of projected cycle and full physical-kernel spans is checked, and no requirement is imposed that each local profile arise from the recourse image of an LR matching. We enumerate the entire raw odd chart. This is crucial when a particular anchor-preserving section cannot exist.

On the tree of pieces, require equality of the two connector material bits on each recorded cut pair. Section 1 establishes a bijection between

* global actual raw odd material words, and
* all tuples of these local raw odd words satisfying every recorded connector equality.

To prove it inductively, apply the restoration lemma at each split for the forward direction, and glue pieces in reverse split order for the converse. Both operations keep all actual material IDs; swapping equal bits restores literal R counts and leaves L counts and U parity unchanged. Thus the global L overload count of a tuple is exactly \(\sum_j a_j(y_j)\).

## 3. Exact min-sum, exact multiplicity, physical solution

Root the tree. For every table word at a node and for each child edge, minimize the child's subtree cost over its table words with the compatible connector bit, taking infeasible if none. Add these independent minima to the node's local cost. Store a minimizing word and child backpointers. Because the all-one global word is odd, the combined problem is feasible; a conditional subtree table entry may of course be infeasible. This is standard finite tree dynamic programming. The exact sum cost and one realizing word at the root compute

\[
 a_*=\min_{x:\,Ax=1\ (\mathbb F_2)}
        |\{v\in L:\operatorname{count}_v(x)=3\}|.
\]

The corresponding raw odd minimum weight is precisely \(W+2a_*\), by summing selected incidences on the W odd L rows. No approximation to the global raw odd objective has been made.

This dynamic program can also compute the **exact integer multiplicity** of minimizing central material words. Store the number of minimizing completions for each conditional state. At a child minimum, sum counts across child states attaining that same minimum; multiply across independent compatible child subtrees; at the root sum over all minimum-cost root words. Different tuples identify different material words by the preceding bijection, so there is no overcounting. Count integers have at most \(N+1\) bits.

An odd word has every physical row count one or three. Its L overload cost is zero iff its total selected weight is W, and then every row on R and U must also have count one by equal row count and odd parity. Thus

\[
 a_*=0\quad\Longleftrightarrow\quad
 \text{an actual exact physical onehot target exists}.
\]

In that event the multiplicity is exactly the number of actual exact targets. If \(a_*>0\), the algorithm certifies absence of an exact target (not fixed-gap NO). Its minimizing raw odd word still supplies a literal near word. Delete two selected material IDs from each count-three original L row. Those row material sets are disjoint, so the resulting weight is exactly W; all L rows become count one. Each deletion changes at most one R and one U row parity. Since initially all those rows were odd,

\[
 D_{\rm legal}\le4a_* .
\]

The physical verifier checks this legal weight and all original row parities. If \(4a_*<\delta N\), the near output excludes the fixed-gap NO promise with legal defect at least \(\delta N\). Conversely a positive or even large \(a_*\) alone does not prove such a fixed-gap lower bound for all legal words; this is exact minimization in the raw odd chart, not in the entire legal defect objective.

The algorithm uses \(2^{O(d_{\max})}\operatorname{poly}(N)\) time, where \(d_{\max}=\max_j d_j\) across the mechanically verified final leaves, even if the global raw kernel dimension is large. Enumerating each local chart costs a polynomial factor times its table size; quadratic work per adjacent pair of tables suffices for the min-sum and counts, and all exact arithmetic and cut searches are polynomial overhead. Thus measured \(d_{\max}=O(\log N)\) yields a deterministic polynomial exact solver and \(d_{\max}=O(\log^2 N)\) a quasipolynomial one. This is conditional on the actual U-clean decomposition and small leaf ranks. It does not establish either condition universally.

## 4. Factorized matching-dependent correction versus a joint side-state bound

The preceding high-girth same-syndrome-cube proof exhibited unique-target YES instances requiring exponentially many **joint** side-information states for a translation response to map every member of a particular same-syndrome matching cube to the target. The present decomposed solver illustrates exactly why that is not a computational lower bound.

After tree DP obtains one desired raw odd word \(y\), take any original LR perfect matching \(M\) and form the actual material correction \(c=1_M+y\) over \(\mathbb F_2\). Since both are LR odd, it is in the ordinary global cycle space, and its U gain is exactly \(s(M)=1+A_U1_M\). It can be assembled in restored pieces: each local matching bit word and each local desired odd word is LR odd, so their XOR is even; across each interface both matching bits agree with the corresponding other side's matching bit, and desired word bits agree with the corresponding desired bit, hence their XOR connector bits agree. Restoring the switches yields precisely the claimed actual global even correction. This response may change originally selected cut bits and need not have an anchor-preserving section or a single gain section depending only on the syndrome.

If one chooses to parametrize local matching information by its local syndrome and coordinates on a basis-distinguishing subset of the local full-kernel material readouts, the matching is uniquely determined by them: differences of matchings with the same local syndrome lie in the full local kernel, and the latter's coordinate projection is injective. Each leaf of dimension \(d_j\) needs at most \(d_j\) such binary side coordinates to distinguish its possible local fibers. Joint side information can therefore have exponentially many global combinations while the actual computation is separate polynomial local chart enumeration and tree glue for small leaves. The previous lower bound on the number of joint states is entirely compatible with this.

In particular, the connected logarithmic-girth unique-target chain constructed by independently rank-preserving lifts has certified local raw odd chart dimension **two**. On its intended U-clean decomposition the direct unrestricted DP is polynomial despite the global side-state bit lower bound \(m\). The new finite replay additionally tests mechanical acquisition of those cuts (rather than supplying them).

## 5. Independent exact controls, including prior anchor failures

The companion fixed JavaScript replay mechanically finds U-clean disconnecting edge pairs using bridge searches after each single-edge removal, restores both pieces, builds their full binary odd charts, and runs the unrestricted tree min-sum/count. It independently enumerates the full original raw odd chart on the finite controls and checks the minimum and multiplicity, together with every resulting physical word, the legal trim, and one matching-dependent correction (full global LR evenness, U gain, and connector-bit equalities). No raw stock is read.

* All 56 proper cube U partitions: exact unrestricted raw minimum and multiplicity agree with direct original-chart enumeration. There are 32 actual YES controls (minimum zero) and 24 exact NO controls, with literal near words verified. 
* The earlier hard-pair chain \(p=1,2,3,4\) with \(N=24p\): the mechanical split finds respectively 2,4,6,8 size-12 leaves, each raw binary kernel dimension two. The original global raw kernel dimensions are 3,6,9,12. Every one has minimum overload zero and multiplicity one, with actual defect zero. In particular the \(N=48\) and \(N=72\) controls that returned UNKNOWN in the anchor-projection constrained backend now give verified **exact YES**, without trying a different affine section. The new \(N=96\) chain also passes.
* Reconstruct the previously recorded analytic \(27\)-sheet rank-preserving lift of the unique-target cube (size 324, incidence girth 12 as separately verified in the prior actual lift control), and form its \(m=1,2,3,4\) same-syndrome chains. The current replay verifies the base physical rank and reconstructs the literal material incidence edges from the recorded 36 voltages, not a raw data source. Mechanical cut search finds exactly \(m\) leaves of size 324, each raw kernel dimension two. The whole charts have dimensions 2,3,4,5 respectively and the unrestricted DP finds the unique physical exact word on every chain. This is an explicit distributed computation on the same actual finite carriers that exhibited joint side-information lower bounds.

Across **64** analytic actual banks, there are **368** local leaf word enumerations and **4,988** independently enumerated original global raw odd words; all 64 true minima and counts agree, with 40 verified exact YES and 24 exact NO outcomes. All 64 matching-dependent correction checks pass. Complete tree cut IDs, leaf dimensions, minima, exact minimizing counts, and actual legal defect results are in the replay JSON.

**Credit and scope:** this is the direct unrestricted extension of the earlier U-clean two-edge-cut restoration and standard finite-profile tree min-sum DP. The preceding anchor-preserving recourse result remains useful when one wants a verified affine section on the whole matching domain; the new unrestricted DP instead gives the exact global raw odd optimum even when that stronger structural requirement fails. No generic shallow decomposition or low local kernel rank, and no all-NP decision claim, is proved.
