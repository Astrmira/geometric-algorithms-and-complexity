# Direct selected-normal-span branching and rank-captured packing near solver on actual odd charts

C3/C7/C4, 2026-12-28. Pure analytic structural result and boundaries, no data. Complement to the universal affine anchor-template theorem: exploit the unrestricted raw odd all-one reference to acquire a rank-small TRUE selected mask directly, without synthesizing a response on multiple template modes. A promise-gap version searches for a rank-small packing mask covering most physical rows. This is distinct from branching on low absolute signed-character mass: no signed objective approximation or legal trim is used. C7/C4 confirmed no identical selected-span search of theirs; prior actual normal closure, C7 complement graph and owner activation tools credited, as is the earlier C3 conditional randomized rank-mass branch analysis.

## 1. Exact target masks are closed on their selected span

Work on the actual full unrestricted odd affine chart of a square proper cubic incidence matrix A, with all-one reference, as in the anchor-template proof:

    x_i(h)=1+h(a_i) in GF(2),    h∈V*,
    V=(ker_GF2 A)*.

The material normal labels a_i span V. The labels may be repeated or zero; all actual material and owner IDs are kept. Any exact target has integer row sums one and is odd, so has such a phase h. Its actual selected material set is

    X={i : h(a_i)=0}.

Put U_X=span{a_i : i∈X}. Since U_X lies in the kernel of the linear functional h,

    X = {i : a_i∈U_X}.

Indeed every selected label belongs to its span by definition, and any label in that span is annihilated by h and therefore selected. This includes all materials with zero normal (which are selected on every full odd phase). Repeated labels are necessarily all selected or all unselected in this chart. The equality is a property of the full raw all-one reference; if one reparameterizes a restricted affine chart using distinct fixed offsets it need not hold unchanged.

This selected-span rank is a measured target-dependent parameter, not the ambient homogeneous dimension. We seek a target for which dim U_X≤k.

## 2. Exact deterministic 3^k branching with no response-map premise

For any current normal subspace S, define its actual marked material mask

    M_S = {i : a_i∈S}.

Membership is checked by exact Gaussian operations. For each ACTUAL row count its marked material IDs (not distinct labels). Start at S=0, so all zero normals are marked. Perform the following search.

* If some actual row has at least two marked materials, prune this branch.
* If every actual row has exactly one marked material, output the physical binary word 1[M_S]. Its exact row sums, and therefore binary odd consistency and degree-counted weight N/3, are directly verified. It is immaterial whether we inferred a phase for the mask before checking the rows.
* Otherwise take one actual row with no marked material. Branch by adding to S each of its (at most three distinct) normal labels. All those labels lie outside S, or their materials would already be marked. Each addition raises the rank by one. Stop at the specified rank cap k if the mask has not solved the problem.

If a true target X with dim U_X≤k exists, inductively maintain S⊂U_X along some branch. Its mask M_S is a subset of X by the closure equality in §1, so no row is overfull. If an actual row is uncovered by M_S, the unique target-selected material in that row has a label in U_X outside S; choosing it maintains the induction. Each step increases rank, so after at most dim U_X such additions we arrive at U_X or have already output an exact target. Conversely every returned word has exactly verified integer row sums, and its selected normal span is at most the final S rank. Thus this is an exact decision of existence of a target with selected normal span rank≤k, and a constructive solver for it. The tree has at most sum_(j=0)^k 3^j nodes, giving deterministic 3^{O(k)} poly(N) time, polynomial when k=O(log N). Failure at budget k does not prove general exact infeasibility.

Unlike the full-cube universal affine response property, this search needs only one target. As observed in the companion anchor-template proof, on the unrestricted raw odd chart, a covered full-cube template response at its zero mode gives exactly the template mask (all template bits one, each outside anchored guard zero). Hence any such rank-k universally responding cube provides a witness to this weaker mask criterion. No response bank, affine behavior on other modes, or anchor coverage proof is necessary for the present exact selected-mask solver. Conversely a mask target need not extend universally across its entire template cube. The general affine-subcube response proof remains useful for other templates; do not conflate the two witness properties.

## 3. A gap-facing randomized rank-captured PACKING solver

The previous exact search has a near variant under a weaker measured structural witness. Suppose there exists some normal subspace U of rank at most k with actual mask M_U which is a genuine **packing**: every row contains at most one marked material. Suppose the number of uncovered actual rows in this mask is at most εN. This witness does not need to be a complete odd phase; indeed an underweight packing is usually not odd. It can arise, for example, by choosing a rank-k subspace U inside a true target's selected-normal span and capturing at least a (1−ε) fraction of its selected material weight (each selected material covers exactly three rows), but the algorithm only needs the stated physical packing and coverage property. All quantities count actual physical material and row multiplicities.

Choose a desired defect threshold δ with 0≤ε<δ (typically δ<the fixed-gap NO separation). Start S=0, as before. If any actual row has at least two marked materials, fail this trial. If the number of uncovered rows is at most δN, output the mask; otherwise choose an uncovered actual row uniformly and choose one of its three material positions uniformly. Adjoin the chosen normal to S, increasing rank. Cap at k additions; solve-check also at the final rank. Run independent trials.

**Good-path probability.** On a path with S⊂U, the mark set is a subset of the witness packing and no row is overfull. When the trial continues, there are more than δN currently uncovered rows. Among them at most εN are also uncovered by U, because U misses at most that many overall. Thus conditional on the full current history along the good path, the chance a uniformly chosen uncovered row is covered by U is at least

    1−ε/δ > 0.

Such a row has exactly one U-marked physical material; because it is currently uncovered its normal lies outside S. Conditional on a good row, choosing that position occurs with probability 1/3. The resulting increased S remains in U. Therefore with ideal uniform choices the conditional probability of a good increase at each unsolved good state is at least p=(1−ε/δ)/3. Within at most k such increases we reach U (if its rank is attained) or an earlier acceptable cover. A simple induction on remaining increase budget, treating already accepted states as success, gives per-trial success probability at least p^k. This bound holds with adaptive uncovered row sets; no independence of the row choices conditional on success is needed.

For a worst-case finite-bit randomized algorithm, sample a candidate uncovered-row index using ceil(log2 m) fair bits for the actual m uncovered rows; abort the trial if the index is out of range. This yields a successful sample uniform on the rows and probability at least 1/2 that it is in range (for m=1 no bits needed). Choose the position with two fair bits and abort on the fourth value. The unconditional probability of a good row and its one correct position at a good state is then at least p_0=(1−ε/δ)/8. The same induction gives p_0^k success with bounded work per trial. Repeating ceil(p_0^(−k) log(1/β)) independent trials makes the failure probability at most β (use (1−q)^r≤e^(−qr)). For constant separation ε/δ<1 and k=O(log N), this is randomized polynomial time. No false near output can arise, since every output is actually verified.

**Exact physical legality and defect.** A packing mark mask of weight W has 3W distinct covered actual rows, by cubic degree counting and the at-most-one condition. Thus it is legal (W≤N/3; with the integer floor if needed) and its number of uncovered rows is N−3W. Its parity-residual defect relative to the desired odd count-one condition is exactly that uncovered count, because rows have integer counts 0 or 1 only. This is also its count-one row defect, no parity-vs-allword ambiguity and no trim. Therefore returned words have D≤δN. On the promised fixed-gap NO class with every legal D≥δ_0 N and δ<δ_0, no such output exists. If the rank-k packing witness property holds on a considered true YES class, the algorithm is an RP promise distinguisher on that class. Without the YES premise, exhausting randomized trials is UNKNOWN, not arbitrary exact or fixed-gap NO.

A deterministic N^{O(k)} exact search for the same witness can enumerate all uncovered row and position choices at every step (or all spans generated by at most k actual labels). Along a true U path, if more than δN rows are uncovered then some such row is U-covered since ε<δ, so this search succeeds at the relaxed threshold. For the direct enumeration approach, any U may be replaced by the span of the actual labels it contains, with no change of mask and no rank increase. At the requested separation it can directly test rank-k packing mask existence with deficit≤εN, or use the relaxed δ threshold. Quasipolynomial time results when k=O(log N). The randomized theorem is a conditional polynomial alternative that does not assume general existence of a low-rank packing.

This is a distinct objective criterion from the weighted signed-active-normal mass-capture theorem. Here rank controls how many target-selected label directions must be adjoined; coverage itself is the true physical packing utility with no negative coefficients and no independent phase guesses.

## 4. Exact relation to the complement components, and method boundaries

For a true exact target X, let T be its unselected materials, |T|=2N/3. Form the ordinary graph G_T on T by one edge for each actual row between that row's two T materials. The graph is cubic as a multigraph, with the row IDs distinct even for parallel endpoint pairs. The prior C7 complement graph/odd activation viewpoint is credited. There is a simple exact parameter interpretation:

    dim V − dim U_X = number of connected components of G_T.

Proof: the annihilator of U_X in the homogeneous kernel consists exactly of those homogeneous directions vanishing on all selected materials X. Every actual row then has its selected homogeneous coordinate zero, so its homogeneous equation is equality of the two remaining T bits. The solutions are exactly arbitrary independent constant bits on the connected components of G_T, with all X bits fixed zero. There are no further original rows. Hence the annihilator dimension is precisely the component count, and normal-space rank-nullity gives the identity. This is stronger than simply saying each component contributes a possible flip: the components exhaust all such homogeneous directions. It is an exact parameter identity, not a computational characterization of an unknown target.

For high incidence girth g>4, G_T is a simple cubic graph, because parallel endpoint pairs would yield an incidence cycle of length four. Every graph cycle of length ell gives an actual alternating incidence cycle of length 2ell (edge owners and vertices are distinct along a simple cycle). Thus its girth is at least g/2. The usual elementary tree-ball bound in a cubic graph gives each component at least 2^{g/4−O(1)} vertices (take a nonbacktracking breadth-first tree to radius strictly less than half its graph girth). In particular the number of components is at most (2N/3)/2^{g/4−O(1)}. This need not bound the selected rank above; on the contrary it may force it close to the measured binary chart dimension. No universal small selected rank follows from high girth.

A strict already established analytic positive family demonstrates the obstruction. In the prior connected bounded-degree bipartite proper-three-color source, each vertex has an independent rank-two phase block with three nonzero color normals. Every true logical exact target selects exactly one color at every vertex, and therefore its selected normal dictionary includes one nonzero label in each of the n independent vertex blocks. These n labels are independent. Under the actual 21× occurrence cloud compiler, clone synchronization forces exactly those logical selected colors in every true physical target; the full unpinned odd chart projects onto the independent logical phase space (private splits are additional coordinates), and the corresponding clone normal labels remain independent. Thus EVERY true target has selected normal-span rank at least n in that physical family, not just one chosen target. N_0=Θ(n) at bounded source degree. Under the previously proved attached exact-repeat polynomial logarithmic-girth lift, all binary phase normal dependencies repeat, so the same lower bound persists and grows polynomially in final N. All-true-target rank can therefore be large even on an easy positive source with full true logical affine hull and other simple nonlinear recourse. This is a method boundary, not a general algorithm lower bound.

In the opposite direction, the rank-one anchor equality-cloud carrier in the companion universal-template proof supplies an explicit actual growing positive family where selecting all synchronized anchors gives a rank-one exact mask. Its full binary/real nullity grows linearly in the base. The direct 3^k branch finds a target without reconstructing the entire solution space. It too transfers on an accepted exact-repeat lift. Neither strict example implies a favorable parameter on arbitrary inputs.

## 5. Scope

All searches use the actual full raw odd-reference normal dictionary and actual owner multiplicities. Exact selected masks and near packing masks are checked on the original physical rows, not merely on quotient labels. The small selected-span or rank-packing coverage witness is an extra structural property, not a consequence of simple cubic high girth, bounded real nullity, or a target's existence. The exact and near algorithms above give structural conditional polynomial/QP results; neither an unrestricted fixed-gap B2 solver nor the desired general NP containment is established.
