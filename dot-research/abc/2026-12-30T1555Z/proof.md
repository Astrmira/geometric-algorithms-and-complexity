# A4 heterogeneous flat-support allocation: arbitrary planar interior support plus one or two spatial lines

## Main results and scope

Let \(K\) be the integral optimum and \(W\) the fractional optimum of a finite unit-cost halfspace hitting problem on actual sites in \(\mathbb R^3\), including the self-induced single-source navigation inventory after inversion. Normalize the weights of a feasible positive fractional support by their sum \(W\); each demand halfspace then contains normalized mass at least \(1/W\).

The previous cyclic-layer result required each planar layer to be on its own convex boundary. The present heterogeneous allocation permits **arbitrary planar clouds, including all their planar interior points**, and distinct arbitrary spatial lines. In particular:

* If the optimal positive support is contained in the union of one affine plane and one affine line, the gap is at most \(5/2\) for every \(K\), with the sharper \(K=3\) bound \(9/4\).
* If it is contained in the union of one affine plane and two affine lines, the gap is at most **three for every \(K\)**, with \(K=3\le12/5,\ K=4\le14/5\). In particular no \(K=5\) gap above three can occur for this genuinely full-dimensional, possibly highly interior support.
* The same approach gives explicit weighted allocation formulas for arbitrary mixtures of singleton, line, planar-convex-boundary and arbitrary-plane groups, and a margin-strip robustness penalty for perturbations away from those flats.

These are structured-support bounds, not a statement that arbitrary optimal support admits such a decomposition. They extend the scope of the previous planar-convex-layer theorem and do not replace the general A4 fixed-K unresolved problem.

## 1. Heterogeneous local strong-net quotas

Partition the positive support into finitely many disjoint groups of normalized masses \(w_i\), \(\sum w_i=1\). A label lying on several of the geometric sets can be assigned to any one of them. For a group of type \(T\) and integer quota \(t\ge0\), let \(\gamma_T(t)\) be the guaranteed upper fraction of that group's mass in any test missed by the selected at-most-\(t\) original labels. The following are valid bounds:
\[
\begin{array}{c|ccc}
T & t=0 & t=1 & t\ge2\\\hline
\text{singleton}&1&0&0\\
\text{collinear}&1&1/2&0\\
\text{arbitrary planar cloud}&1&1&2/(t+1)\\
\text{planar convex boundary}&1&1&1/t
\end{array}
\tag{1}
\]

For a line, a weighted median is an original point; any open halfspace avoiding it meets at most one ray on the line, of group mass at most \(1/2\). Two extreme labels cover all possible nonempty halfspace traces (by convexity of the complement), so the missed mass is zero. The singleton and cyclic convex-boundary rules were proved directly in the companion \`A4-planar-convex-layer-support-allocation.md\`.

For arbitrary planar point sets the unweighted strong halfplane \(\epsilon\)-net bound \(\epsilon_t\le2/(t+1)\) for \(t\ge2\) is classical; see Ashok, Azmi and Govindarajan, *Small Strong Epsilon Nets*, Lemma 15, [arXiv:1208.2785](https://arxiv.org/abs/1208.2785) (the lemma cites the earlier halfplane result of Pach and Woeginger). This is a theorem for planar arbitrary point sets, not merely hull points. We use it only on a finite inherited family of actual halfplane tests and need a weighted form. The following reduction supplies it, without changing the physical labels selected.

Suppose no at-most-\(t\) original labels hit every planar test of normalized group mass strictly greater than \(2/(t+1)\). For every at-most-\(t\)-subset of original labels choose one missed test with such strictly larger mass. These are finitely many witnesses, so there is a common strictly positive slack in their mass thresholds. Shift their boundaries slightly to preserve all original finite label incidences with strict signs. Approximate the group weights by positive rational weights with a common denominator \(N\), preserving the finite mass inequalities, and replace each label by the corresponding number of distinct sufficiently nearby rational copies in the same plane. The strict planar signs persist for every copy; the unweighted theorem gives at most \(t\) copies hitting every witness test because each contains more than \(2N/(t+1)\) copies. Map selected copies back to their original labels. They hit every witness test, contradicting the witness assigned to that original label subset. Thus the weighted bound in (1) is exact, not just asymptotic. If a test's restriction to that affine plane is empty or full, it obeys the same guarantee trivially. All chosen labels are original candidates.

Apply these local choices before the missed demand is known. For any feasible integer quota vector with \(\sum_i t_i\le K-1\), their union misses at least one actual demand by the definition of \(K\). Its normalized mass is at least \(1/W\) and at most the weighted sum of local guarantees, since groups are disjoint. Thus
\[
\boxed{K/W\le
K\min_{\substack{t_i\ge0\ \mathrm{integers}\\\sum_i t_i\le K-1}}
             \sum_i w_i\gamma_{T_i}(t_i).}
\tag{2}
\]
The bound is computable by a simple finite quota dynamic program and allows stronger per-group geometric estimates whenever available. There is no presumption of independently realizable physical halfspaces across groups; a single actual missed halfspace is bounded in every group.

## 2. One arbitrary plane plus a line: universal gap at most 5/2

Let the planar group mass be \(p\), the line mass \(1-p\). The plane may contain arbitrary interior clouds. If it and the line intersect, assign their common candidate labels disjointly. For \(K=1,2\) the general bound \(K/W\le K\) from \(W\ge1\) suffices.

For \(K=3\), select either the line's two endpoints (missed mass at most \(p\)), or two planar representatives (missed mass at most \(1-p/3\)). Their minimum is at most \(3/4\), so \(K/W\le9/4\).

For \(K=4\), select line endpoints (missed mass \(p\)), two planar representatives and one line median (missed mass \(1/2+p/6\)), or three planar representatives (missed mass \(1-p/2\)). The minimum is bounded above by \(5/8\): the increasing middle expression meets the decreasing last expression at \(p=3/4\), and either of them bounds the minimum elsewhere. Thus \(K/W\le5/2\).

For \(K\ge5\), compare two quotas:
* use one line median and \(K-2\) planar representatives, missed mass at most \(1/2+p(2/(K-1)-1/2)\);
* use the two line endpoints and \(K-3\) planar representatives, missed mass at most \(2p/(K-2)\).

The first expression is nonincreasing in \(p\), the second increasing, so their minimum is at most their value at the intersection
\[
 p_*=\frac{(K-2)(K-1)}{(K-2)(K-1)+4}.
\]
Consequently
\[
 K/W\le\frac{2K(K-1)}{(K-2)(K-1)+4}\le\frac52 .
\tag{3}
\]
The final inequality is exactly \((K-5)(K-6)\ge0\) for integers \(K\ge5\). The resulting bound is \(5/2\) at \(K=5,6\) and decreases toward two. This bound is not asserted sharp as an actual spatial integrality gap.

## 3. One arbitrary plane plus two lines: universal gap at most three

Let the planar mass again be \(p\), and order the line masses \(w_1\ge w_2\), \(w_1+w_2=1-p\). Use (1)-(2). For \(K=1,2\), the trivial bound suffices.

**K=3.** Taking the endpoints of the heavier line leaves missed mass at most \((1+p)/2\); taking two planar representatives leaves missed mass at most \(1-p/3\). Their intersection is \(p=3/5\), giving upper \(4/5\) on the missed mass and ratio \(12/5\).

**K=4.** Take endpoints of the heavier line and a median of the lighter, giving missed mass \(p+w_2/2\le1/4+3p/4\). Alternatively take three planar representatives, giving \(1-p/2\). Their intersection is \(p=3/5\), missed mass \(7/10\), ratio \(14/5\).

**K=5.** This is the main scoped exclusion. If \(p\le3/5\), the four endpoints of both lines leave missed mass at most \(p\le3/5\). If \(p\ge3/5\), three arbitrary-planar representatives and a median of the heavier line leave missed mass at most
\[
   \frac p2+w_1/2+w_2
       \le \frac p2+\frac34(1-p)=\frac34-\frac p4\le\frac35.
\]
Therefore \(1/W\le3/5\), i.e. \(W\ge5/3\), giving \(K/W\le3\).

**K=6.** Three planar representatives and one median on each line miss at most \(p/2+(1-p)/2=1/2\). Again the gap is at most three.

**K=7.** For \(p\le5/7\), use three planar representatives, two endpoints of the heavier line, and one median of the lighter line. The missed mass is at most \(p/2+(1-p)/4\le3/7\). If \(p\ge5/7\), use four planar representatives and two line medians, yielding \((2/5)p+(1-p)/2\le3/7\).

**K=8.** The quota allocations \((4,2,1)\) or \((5,1,1)\) for plane, heavier line, lighter line give respectively bounds \(1/4+3p/20\) and \(1/2-p/6\). The former is at most \(3/8\) when \(p\le5/6\), the latter at most \(3/8\) when \(p\ge3/4\); their ranges cover all \(p\).

**K=9,10,11.** Use \(K-4\) planar representatives, the heavier line endpoints and the lighter median. The missed mass is at most 
\[
             2p/(K-3)+(1-p)/4.
\]
Its maximum on \([0,1]\) is respectively \(1/3,\,2/7,\,1/4\); each is at most \(3/K\).

**K\(\ge12\).** Use both line endpoints (four labels) and \(K-5\) planar representatives. The missed mass is at most \(2p/(K-4)\le2/(K-4)\le3/K\).

This covers every integer \(K\) and proves the universal gap bound three on this structured support class.

The hypothesis genuinely permits globally interior sites, even with arbitrary interior planar clouds. For example an arbitrary point stock in a planar square, together with points on its vertical center axis above and below the plane, gives a full-dimensional bipyramidal hull. Strictly interior planar points of the square are strict three-dimensional interior points of the bipyramid. A second skew line can also carry arbitrarily many genuinely interior labels. The argument imposes no restrictions on their count, their positive weights, or the relative orientations/location of the three flats. It does not assert such a structure exists for every LP optimum.

## 4. Near-flat robustness, maintaining true geometric test incidences

The previous reference-layer margin argument extends verbatim with the local guarantees (1). For each label in group \(i\), choose a reference position \(\tilde p\) in its designated flat (and on the convex boundary if that group type is used); assume \(\|p-\tilde p\|\le\eta_i\) in a chosen norm. For a true test \(H=\{x:u\cdot x>b\}\), let
\[
   \zeta(H)=\sum_i\pi\{p\text{ in group }i:
          0<u\cdot p-b\le2\eta_i\|u\|_*\},\qquad
   \zeta=\max_{\text{actual } H}\zeta(H).
\]
For each group apply its local strong-net theorem to the finite family of shrunken reference tests \(\tilde H_i=\{x:u\cdot x>b+\eta_i\|u\|_*\}\). Reference membership implies actual membership; conversely every actual member of margin more than twice the buffer belongs to the reference shrunken test. Pick their original labels, not moved candidates. For any missed actual demand, all those shrunken reference tests miss their corresponding choices, and one gets the exact inequality
\[
          K/W\le K\left(\min_{\sum t_i\le K-1}
                 \sum_i w_i\gamma_{T_i}(t_i)+\zeta\right).
\tag{4}
\]
For example in the one-plane/one-line \(K=5\) case, \(\zeta\le1/10\) still excludes gap \(>3\), by (3). The one-plane/two-line \(K=5\) bound is already at three in its least favorable mass split and therefore makes no generic positive-margin robustness claim there. If the finite true incidences can be preserved under the reference projection without any strip loss, use the exact unperturbed bound.

## 5. Exact quota and physical geometry controls

The standalone independent replay uses BigInt rational quotas to check 3,131 weighted plane/line allocations for \(K\le32\) and 7,961 weighted plane/two-line allocations for \(K\le24\) against the closed-form general bounds and the indicated \(K\)-cases. This is only a finite arithmetic control; the preceding case analysis proves all weights and \(K\).

It additionally constructs 45 actual rational three-dimensional inventories combining arbitrary weighted integer planar clouds and one or two spatial lines. The plane's complete finite halfplane trace stock is independently enumerated by all ordered pair-line normals and tiny rational normal perturbations to either side of every event: integer projection signs of untied points persist and tied pairs are resolved, so all direction-order cells and their prefix traces are included. There are 2,720 distinct planar traces, 704 line traces, and 2,785 exhaustive local subset selection checks. The locally optimal original labels for the computed quotas satisfy the weighted net bounds on all local traces. Actual three-dimensional test normals/thresholds produce 71,709 literal strict halfspace traces, of which 9,371 miss the selected union; all those true missed masses obey the summed quota guarantee. The geometry controls use actual coordinates and weights, not abstract independent incidence patterns. The data records every bank's weights, group types, selected quotas and actual trace counts.

Run: node A4-heterogeneous-plane-line-support-allocation-replay.js.
