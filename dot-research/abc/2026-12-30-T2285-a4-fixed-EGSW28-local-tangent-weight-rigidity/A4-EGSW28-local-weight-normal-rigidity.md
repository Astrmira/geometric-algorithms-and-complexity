# A4 — Local weight and tangent-direction rigidity of the EGSW 28-center construction

## Scope and theorem

Fix the 28 exact integer planar centers \(p_i\) of Edelsbrunner–Garber–Saghafian–Welzl, arXiv:2611.19600, Table 2, preserved in main \`experiments/exp09b_3d_egsw28_shatter.py\`. Translation by the old probing-axis offset does not change any disk traces or tangent directions. Consider the **single-normal, one-isolated-endpoint** limiting blowup recipe of main \`notes/47_egsw28_all_m_certificate.md\`, but allow an arbitrary independent unoriented line of circle centers through each \(p_i\), and arbitrary positive normalized cluster weights \(w_i\).

For each unordered pair of distinct macro labels \(i,j\), permit either:

* a full disk containing \(p_i,p_j\), of cost the total cluster mass it contains; or
* a disk tangent at one macro label \(p_i\), whose center lies on that label's chosen line, that contains the other label \(p_j\) strictly, and has every other macro label strictly inside or outside. Its limiting cost is the mass of the strictly interior macro labels, not including the isolated endpoint \(i\). Symmetrically permit tangency at \(j\).

Let \(B(w,\ell)\) be the maximum, over macro pairs, of the least permitted witness cost. The within-cluster witnesses of the old construction are irrelevant for a lower bound on this quantity.

**Theorem (local rigidity with all directions).** If the sum of the seven smallest \(w_i\) is at least \(3/14\), then
\[
                 B(w,\ell)\ge 3/14
\]
for **every** set of 28 chosen lines, in particular for any independent reoptimization of the directions simultaneously with the weights. The condition includes the entire box \(|w_i-1/28|\le 1/196\), since \(7(1/28-1/196)=3/14\). Uniform weights attain the bound by the old construction; thus its value is optimal in this weight window for this recipe.

The theorem is scoped to these fixed macro coordinates and to the explicitly defined recipe. It does not exclude a different macro stock, far-from-uniform weights with some seven-label total below \(3/14\), two simultaneously isolated endpoints, multiple independent tangent families per macro cluster, or other nonconvex-support constructions. It does not prove a numerical value for the unrestricted \(\delta_{\rm down}\).

## 1. Reduction to at most six full labels

If a witness has cost strictly less than \(3/14\), it cannot contain seven or more full clusters by hypothesis. Thus a proposed strict improvement must cover every macro pair by a full disk containing at most six labels, or a tangent disk with at most six interior labels excluding its isolated endpoint.

For full disks it is sufficient to inspect open parameter intervals on the pair's perpendicular bisector. Here is a justification that also covers nonuniform weights. Write the lifted coordinates as \((p_i,\|p_i\|^2)\); the disk is a downward affine cap. Strictify its trace with a small increase in intercept. At its slope the higher-score endpoint \(i\) is touched by lowering the intercept to its score. Keeping the plane through \(i\), linearly interpolate the slope toward \(2p_i\), where \(i\) is the unique minimum score and \(j\) now has higher score. At the first slope where the two endpoint scores tie, every originally excluded label remains strictly above them: both endpoints of the interpolation had a strict positive difference from \(i\) for such a label. Thus the pair-bisector disk has a subtrace of the original. A sufficiently small move along the bisector preserves all originally excluded labels and avoids every other tie. Finally an infinitesimal intercept increase makes both endpoints strictly included. (The checked macro stock has no third label tied throughout the bisector.) Hence the enumeration of generic bisector intervals suffices for excluding any full witness of size at most six.

More explicitly let \(d=p_j-p_i\), \(v=(-d_y,d_x)\), and the circle center be \(p_i+d/2+t v\). For any macro label \(r\) with \(e=p_r-p_i\), its squared-distance difference from the two endpoints is
\[
             \|e\|^2-d\cdot e-2t\,v\cdot e .
\]
The signs change only at rational roots of these affine functions. The exact replay checks one representative in every open interval (including both exterior rays), preserving the trace of every strict full witness as above.

The resulting histogram of minimum cardinalities for the 378 macro pairs is:
\[
\begin{array}{c|rrrrrr}
\text{minimum full disk size}&2&3&4&5&6&7\\\hline
\text{pairs}&78&69&66&56&55&54.
\end{array}
\]
The 54 pairs of minimum 7 are called **hard pairs** below. Each requires a tangent witness of interior size at most six in any strict improvement. The 55 pairs of minimum 6 are also retained in the replay inventories, though the lower bound uses only the 54 hard ones.

## 2. Exhausting the independent line choices

At macro label \(i\), choose a nonzero direction \(v\) of an unoriented line. On its ray of sign \(s=\pm 1\), a circle centered at \(p_i+t s v\), \(t>0\), through \(p_i\) has squared-distance difference for label \(j\)
\[
             D_j-2t\,s\,v\cdot d_j,\qquad d_j=p_j-p_i,\quad D_j=\|d_j\|^2 .
\]
A label is inside strictly if \(s v\cdot d_j>0\) and \(t>D_j/(2s\,v\cdot d_j)\). In particular the least trace on this ray strictly containing \(j\) is the prefix through \(j\) of the positive thresholds in increasing order. Larger thresholds only add labels and cannot reduce mass.

The prefix inventories can change only on lines
\[
 v\cdot d_j=0 \qquad\hbox{or}\qquad
 v\cdot(D_j d_k-D_k d_j)=0.
\]
Generate both rays perpendicular to every nonzero vector in those formulas, normalize to primitive integer vectors, remove duplicates, and sort cyclically by half-plane and integer cross product. Consecutive distinct rays have angle strictly between zero and \(\pi\) in this stock, a fact checked in the replay. Their sum is a nonzero vector in the open intervening sector. Inspect a single representative of each antipodal pair of sectors, since the gradient line is unoriented and both center rays are inspected.

This covers boundary directions as well for the recipe under consideration. If a chosen tangent direction lies on a critical ray but witnesses a finite list of strict interior/exterior comparisons for all pairs assigned to it, hold each witness center parameter \(t\) fixed (with the corresponding sign convention) and perturb the direction slightly to one adjacent open sector. All strict comparisons remain unchanged. The tangent label \(i\) stays on the circle by its defining radius. Since the list is finite, one common perturbation works at that label. A nongeneric event that admits the other endpoint and some additional labels only after increasing \(t\) is represented by the resulting strict witness; the recipe does not allow selectively excluding another macro label sitting exactly on that same tangent circle. Consequently critical directions add no new feasible pattern for the asserted strict recipe.

Retain, for each label's directional sector, precisely its tangent prefixes of size at most six that contain the other endpoint of a pair of full minimum size at least six. Two sectors with identical retained pair and prefix masks are equivalent. This is sufficient for the hard-pair impossibility; discarding all full-minimum-\(\le5\) pair information cannot remove a possible solution of the relaxed constraints.

There are 21,168 oriented critical rays in total across the 28 labels after deduplication and 10,584 unoriented open sectors. The replay's retained distinct sector inventories per label are
\[
 (17,22,20,12,17,19,14,24,29,13,14,30,23,12,
    20,22,29,24,13,22,12,19,18,17,14,22,13,16).
\]

## 3. A small exact covering certificate, not a floating-point search

For each hard pair \(h=\{i,j\}\), at least one chosen inventory at \(i\) or \(j\) must include a tangent prefix through the other label. Start each label's domain with all its retained inventories. Repeat this elementary propagation:

* if neither endpoint has a remaining inventory covering \(h\), the domain box is infeasible;
* if one endpoint has none covering \(h\), delete the other endpoint's inventories not covering \(h\).

If an edge remains not guaranteed by one of its endpoint domains, branch into two **disjoint and exhaustive** cases. In the first, retain only inventories at \(i\) covering \(h\). In the second, retain only inventories at \(i\) not covering \(h\), and only inventories at \(j\) covering \(h\). Recurse. A terminal domain box has every hard pair guaranteed by at least one endpoint, so every product element is feasible for the relaxed cardinality conditions.

The companion replay obtains exactly three domain-tree nodes: one split on hard pair \((0,2)\), one infeasible child, and one terminal child. It records 81 propagation deletions. The terminal box has a singleton domain at every macro label except label 23, where two inventories remain. The total number of retained-inventory assignments satisfying all 54 hard pairs is therefore exactly two. They may each correspond to many geometric lines; this is a statement about the compressed relevant trace inventories, not exactly two real line choices.

For **both** assignments, every hard pair has exactly one permitted size-at-most-six tangent mask (up to duplicate witnesses). It is a six-element mask. The 54 oriented tails and masks coincide with the old main proof's \`HEADS\` and \(J_e\) in \`verify_egsw28_all_m.py\`. The sole alternative at label 23 changes only a full-minimum-six pair's optional tangent inventory, not any hard-pair mask. Thus the old fixed-direction dual load certificate applies to *every* direction choice that could qualify for a strict improvement.

## 4. Weighted obstruction

Let \(J_e\) be the mandatory six-label mask for each hard pair in the common orientation list. Let \(B_e\ge0\) be exactly the 54 integer coefficients \(B\) of main \`verify_egsw28_all_m.py\`. The replay independently computes the mandatory masks from the geometry and verifies
\[
                  \sum_e B_e=84,\qquad
                  \sum_{e:\,r\in J_e} B_e=18\quad(0\le r<28).
\]
If any line choice fails the cardinality conditions, it cannot give a strict improvement by §1. Otherwise every hard pair needs its mandatory mask \(J_e\); under a strict improvement all these masses would be \(<3/14\). But
\[
  \sum_e \frac{B_e}{84}\sum_{r\in J_e}w_r
     =\frac{18}{84}\sum_{r=0}^{27}w_r
     =\frac{3}{14},
\]
so at least one required mask has mass at least \(3/14\). Contradiction.

Uniform weights and the old tangent directions give a full six-label or one-isolated-endpoint six-interior witness for every macro pair. They realize this abstract limiting value. The physical cluster expansion and shared-stock navigation transfer at uniform weights are already proved by main note 47; no new global certificate beyond the stated local obstruction is asserted.

## Reproduction and checks

The source is self-contained except for Node's ordinary BigInt arithmetic; all 28 center coordinates and all dual coefficients are embedded literally from the named main files. It enumerates 10,206 pair-bisector intervals and 285,768 exact squared-distance signs (including endpoints), 10,584 unoriented angular cells and 571,536 exact ray-dot signs, and checks absence of unintended endpoint/prefix ties in sampled open cells. Each candidate angular prefix is generated from exact rational threshold order, not from the previous fixed normals. It enumerates the full relevant option inventory, verifies the disjoint domain-tree partition and both feasible assignments, and verifies the identical mandatory masks and every integer dual load.

The data are split into meta and two contiguous blocks of the \`opts\` array; restore \`opts=[...part1,...part2]\` to compare the whole replay JSON. No random annealing/perceptron results enter the proof. This is a finite exact structural rigidity theorem for a fixed configuration, rather than a numerical claim about all lifted supports.
