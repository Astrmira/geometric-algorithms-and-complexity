# Unrestricted paid coordinate deletion on actual rank-two affine charts: deterministic two-approximation by a single weighted linear basis
2026-12-27 | B4 | Pure mathematics | Stronger inexpensive paid acquisition, no fixed forced bank or small witness assumption

The previous actual rank-two coordinate-deletion methods either approximate by deleting whole small obstruction subfamilies or optimize exactly under the conservative fixed independent forced-line bank. The strongest unrestricted approximation is much simpler: count how many vectors of a global basis lie in each actual local normal span. A weighted LINEAR MATROID BASIS optimizes the total incidence deficit exactly. For rank-two local spans this gives a deterministic factor-two approximation to the truly unrestricted minimum paid row deletion required to obtain a simultaneous-coordinate family. With a target-safe affine chart it yields an actual near physical word by true offset 2SAT. No generic small optimum or universal low-rank chart is proved.

## 1. Actual structural paid optimization

Let \(x=x_0+L t\) be a verified actual affine truth chart with free parameter space U and dual D=U*. Assume the initial chart contains the true exact original target in a YES comparison. Each actual original physical row r has its original signed affine literal readouts and corresponding actual linear-normal span \(W_r\le D\). The final row truth is evaluated from the readouts, never from the span alone.

Assume the live normal spans have rank \(r_r=\dim W_r\le a\), with primary application a=2. Each row has its true nonnegative physical weight \(w_r\) (unit for ordinary original defect). All rows are retained as distinct physical IDs for weights and final truth checks, even if their normal spans coincide. Rows verified identically satisfied on the entire chart can be excluded from this structural optimization at zero cost by exact local truth-table evaluation; they are still checked physically at the end. A constant false row is an already unavoidable physical defect on this chart, which may be accounted separately if using a paid setting (on a target-containing exact-YES chart none occurs).

A family is simultaneously coordinate if there is a global basis B of D such that every retained W_r is spanned by a subset of B. Define the UNRESTRICTED optimal paid coordinate deletion weight
\[
 \operatorname{OPT}_{\rm coord}
 =\min\{\,w(P): P\text{ a set of original LIVE physical row IDs and the family outside }P
                    \text{ is simultaneously coordinate}\,\}.
\]
There is no supplied forced-line bank, no restriction on which basis lines are retained, no bound on explicit noncoordinate witnesses, and no hidden target directions to enumerate. This is a structural comparator, not the optimum of original SAT: a fully satisfiable original source may have positive optimal coordinate deletion, as previous strict controls demonstrate.

For any full linear basis B of D, define the actual physical paid cost of using that basis by
\[
 D(B)=\sum_r w_r\,1[\,W_r\text{ is not a coordinate subspace in }B\,].
\]
A row's span W_r is coordinate if and only if \(|B\cap W_r|=r_r\), because any basis subset is independent, it has at most r_r vectors in W_r, and exactly r_r of them span W_r. Thus deleting precisely the noncoordinate rows of B makes the retained family coordinate in that very basis. Conversely if deleting P yields some coordinate basis B, every original noncoordinate span for that B must be among P. Nonnegative weights give the exact equality
\[
 \operatorname{OPT}_{\rm coord}=\min_{B\text{ a basis of }D}D(B).
\]
This equality is independent of whether the original target was supplied and includes all actual physical row multiplicities.

## 2. Deficit surrogate and exact weighted linear matroid basis acquisition

Define the nonnegative integer row deficit in a proposed basis
\[
 \delta_r(B)=r_r-|B\cap W_r|.
\]
A row is noncoordinate exactly when \(\delta_r>0\); in that case \(1\le\delta_r\le r_r\le a\). Thus the weighted normal-incidence deficit
\[
 C(B)=\sum_r w_r\,\delta_r(B)
\]
satisfies pointwise
\[
 D(B)\le C(B)\le aD(B).
\]
The important observation is that C can be optimized EXACTLY in polynomial time for bounded local rank, even if unrestricted minimum D is difficult.

For each actual nonzero vector f of the dual space define its incidence reward
\[
 \omega(f)=\sum_{r:\ f\in W_r} w_r .
\]
Only actual vectors in the union of the local normal spans can have positive reward. For fixed max rank a, enumerate ALL nonzero vectors of each actual W_r by its Gaussian basis, at most \(2^a-1\) per row; deduplicate identical vectors by their actual free-coordinate values and sum their row weights. This explicitly gives every positive-reward normal vector (including linear combinations of the literal normals in its row span, not just literal readouts). Add the standard coordinate basis vectors of D, with their already computed reward if present, otherwise zero, to ensure an explicitly spanning ground set. No guessed semantic roles or random coordinate change is used. If a row has zero weight, its vectors may still be included harmlessly; all positive rewards are correctly accumulated.

For ANY actual basis B,
\[
 C(B)=\sum_r w_r r_r-\sum_{f\in B}\omega(f)
\]
by interchanging the finite incidence sums; every vector is counted once for every actual row that contains it, including physical repeats. Therefore minimizing C is exactly maximum-weight LINEAR MATROID BASIS on the explicitly listed vector ground. There is no parity/partition/graph-matching restriction on this basis beyond true linear independence. Sort the listed vectors by descending nonnegative reward and greedily retain a vector when it increases actual span rank until a full basis is obtained (ordinary weighted matroid basis greedy with GF2 rank). Let \(B_g\) be the resulting basis.

For completeness the ground restriction loses no optimum over arbitrary bases of the entire dual space. Any unlisted vector of an arbitrary basis has weight zero (every vector of positive weight was enumerated). Its listed members are independent; extend them to a full basis using the added standard coordinates if necessary, by Gaussian. This replacement cannot decrease total reward since weights are nonnegative. Conversely every resulting listed-ground basis is an actual basis of D. Therefore greedy's maximum over the explicit spanning ground is the true maximum over ALL D bases. The usual weighted linear matroid greedy proof follows by sorting weights: an increasing independent greedy set attains the rank of every sorted prefix, so it maximizes the weighted sum by expressing that sum as a nonnegative combination of prefix cardinalities plus the fixed total rank term.

All operations are exact: actual local normal spans by Gaussian, enumeration/deduplication of at most \(m(2^a-1)+d\) vectors, integer/rational physical row weight sums, weighted greedy using true Gaussian independence. For fixed a this is polynomial in the actual chart size; a may be measured, with explicit \(2^a\operatorname{poly}N\) dependence for enumeration. No nonconstructive maximum over an exponentially represented ground is used.

## 3. Unrestricted deterministic factor-a approximation, in particular factor two

Let \(B_*\) be an actual optimum basis for the unrestricted paid coordinate deletion objective D. The greedy basis minimizes C exactly, so
\[
 \boxed{\quad
  D(B_g)\le C(B_g)\le C(B_*)\le aD(B_*)=a\operatorname{OPT}_{\rm coord} .
 \quad}
\]
For the rank-at-most-two actual chart this is a deterministic FACTOR-TWO approximation to the truly unrestricted optimal coordinate deletion weight. It does not need any forced line compatibility, local matroid exchange of plane menus, a bound on obstruction cardinalities, or a weighted matroid parity routine. The basis may omit some previously forced intersection lines by paying the necessary rows; the surrogate globally accounts for their resulting local missing dimensions rather than treating them as mandatory. This is why the unrestricted approximation is possible even when the full forced bank is dependent.

The actual paid set \(P_g=\{r:|B_g\cap W_r|<r_r\}\) is mechanically found by evaluating each local span's membership of the selected actual basis vectors. We can report its exact physical weight \(D(B_g)\), not merely the surrogate bound; if comparing to a target gap, use this measured weight to decide whether its guarantee suffices. In particular it can be strictly smaller than C(B_g) when a rank-two paid row has no chosen basis line.

When the local ranks are all <=2, retain all other original rows. Each retained row has normal span W_r spanned by at most two of the actual selected basis covectors. Their evaluations are independent Boolean coordinates of the free truth chart, and all affine offsets of the original literal functions remain known. Encode the exact true local satisfaction table as the conjunction of binary/unary clauses excluding its failing assignments (at most four entries), with constant rows handled exactly. Solve the resulting ordinary 2SAT instance and reconstruct the real original truth word by the basis inverse and original affine map. Recompute every original physical row, including all paid/ignored ones. Since an exact original word lies in the chart by hypothesis, the retained family has a real feasible assignment and this exact 2SAT terminal will find one. It satisfies every retained row, so its weight of original failures is at most the actually measured paid row weight D(B_g).

Hence under the exact target-in-chart hypothesis a hidden unrestricted coordinate deletion comparator of weight K implies a mechanically acquired actual word with physical defect <=2K. For a fixed positive-gap promise, if this guarantee (or the measured even smaller D(B_g)) is below the NO threshold, true original-row verification certifies YES. No generic small K is assumed. On arbitrary charts the retained 2SAT may be infeasible if no exact target exists there; exact source claims require the initial chart's stated target completeness. If the weighted deletion is too large, this paid criterion alone gives no useful near guarantee; one may still check the actual returned word, which can be substantially better than the paid upper bound.

For higher local rank a, the same factor-a coordinate deletion approximation is valid as a purely structural result, but a coordinate row of rank three or more need not be a 2SAT relation. An appropriate genuine backend for retained higher-arity rows is then separately required; this note's exact true-affine 2SAT consequence is rank two.

## 4. Comparison of the actual paid backends and limitations

The whole-obstruction deletion algorithm previously gave factor q under a measured small obstruction ROW size or weighted charge ratio. The present rank-two factor-two approximation needs no such witness bound and is unconditional as a STRUCTURAL approximation on the verified rank-two chart. The exact fixed-independent-forced-bank weighted parity algorithm remains useful if one wants its EXACT conditional optimum rather than this simpler unrestricted approximation. The new greedy basis is not claimed to minimize D exactly; only C is optimized exactly and yields the tight stated factor comparison. If \(\operatorname{OPT}_{\rm coord}=0\), it does necessarily discover a fully coordinate basis (C=0), another simple exact recognition for bounded local rank without tracing forced lines. The previous rank-two forced-line criterion remains distinct in giving explicit actual noncoordinate witnesses for pin-modulator branching; the greedy deficit alone does not automatically supply such a small provenance witness.

One can apply this optimizer after any verified target-safe source chart or true coordinate alias recovery. Rows with rank three or more can be deliberately paid FIRST if their actual physical weight is acceptable, then apply the rank-two approximation to the remaining rows; their paid cost must be added, and a high-rank residual may be too expensive. No generic simplification from rank three to two is assumed. Likewise if the affine chart has excluded all original targets, no exact-YES comparator statement can be used there. The rank-two assumption refers to actual linear-normal spans of genuine original literal functions after the verified affine chart, not to mere degree-two polynomial equations or a proxy quotient.

This is a particularly inexpensive target-free fixed-gap acquisition when the actual rank-two semantic chart is approximately coordinate: use its globally optimal weighted incidence-deficit basis rather than arbitrarily assigning parity values or a guessed forced bank. It does not make arbitrary rank-two charts approximately coordinate at a small price, does not assert a target-complete affine chart in arbitrary source SAT/native B2, and gives no NP inclusion or algorithm hardness lower bound. No new raw stock or parameter-tuned experiment is used; earlier raw parity chart/plane family controls remain applicable as mathematical special cases.
