# Shared epsilon-nets for overlapping box charts; all-margin local-frame corollary

The standard three-dimensional box sampling argument can be made simultaneous across many overlapping coordinate charts using a single shared sample and the total label multiplicity. This gives a logarithmic cost in the number of frames, or in the overlap depth of a local-anchor family, rather than summing independent nets. We prove the precise multi-chart bound, including exact canonical conflict conditions, and then apply it to the robust cancellation envelope of 232. This is useful for multiscale local frames and varying origin/orientation palettes. It still does not resolve arbitrary cancellation-sensitive ball traces.

## 1. Shared-chart box theorem

Let P be a universe of N physical labels. For each j in an arbitrary finite index set, let S_j be a subset of P and give S_j a fixed assignment of three real coordinates (a chart). The chart need not be affine, need not be globally defined on P, and may even have coincident points. Its query family consists of the labels in S_j satisfying an ordinary axis-parallel box in those three coordinates. Treat these queries as subsets of the common original P. Define

Delta = max(1, (sum_j |S_j|)/N).

This is average label multiplicity over the charts; it can be much smaller than the number of charts or their maximum multiplicity. For integer threshold k, 1<=k<=N, put R=N/k.

**Theorem.** A single common strong net hitting every chart box with at least k labels has size

O( min{N, R[1+ln Delta+ln ln(4R)]} ).                            (1)

All constants absolute. The net is a subset of the original labels, not a tuple of chart-specific selections. If charts are disjoint, Delta=1 up to the harmless constant cap; if every label has at most L chart memberships, Delta<=L; if there are L global charts on P, Delta=L. The charts are fixed before the random sample. Numerical coordinates, ties, separation, affine-map or other complexity of the charts are irrelevant to this abstract result.

This is a shared-sampling extension of the range-tree and anchored-empty-box method of Aronov, Ezra and Sharir, *Small-Size Epsilon-Nets for Axis-Parallel Rectangles and Boxes*, §3, DOI 10.1137/090762968, https://www.math.tau.ac.il/~michas/epsrect.pdf. The three-layer range tree and its static empty orthant count are the core existing ideas. We include an exact stable appearance proof and elementary linear empty-orthant count so summing across overlapping charts causes no hidden independence requirement. No previously known single-chart theorem is claimed new.

## 2. Fixed range-tree decomposition of each chart

Ignore charts of size less than k; they have no heavy box. Break coordinate ties consistently into a fixed total rank order in each coordinate, independently of sampling. Every actual chart box is a product of contiguous rank intervals after this tie resolution, even though some additional rank boxes may have no original metric realization. It is valid to hit the enlarged family. We henceforth use just the ranked labels. For k<=8 take all original labels, already within the claimed cap; assume k>=9 and set h=ceil(k/8)>=2.

For every chart build its balanced binary tree of label ranks in the first coordinate, descending until nodes have fewer than h labels. For each node of this primary tree build its own balanced binary tree over that node's labels in the second coordinate, with the same stopping size. For each node of each secondary tree build the analogous tertiary tree in the third coordinate. All these trees are independent of the random sample. Include as subproblems every final tertiary node's label subset with all eight orientations of a coordinate orthant on that subset (flip rank directions as needed).

A balanced rank tree on a set of m>=h labels stopping at size below h has O(m/h) nodes, depth O(1+ln(m/h)), and total stored label size O(m(1+ln(m/h))). The first assertion follows since every final nonempty child leaf produced from a parent of size >=h has size at least floor(h/2), and the last two follow from balanced splits and disjointness at each depth. Thus for one chart of size n_j, with L=2+ln(4R), the total number of final subproblems (including the constant orientations) is O((n_j/h)L²), and their total label sizes are O(n_j L³). One derives these by summing secondary sizes/nodes over primary nodes, then tertiary over secondary nodes. Across all kept charts the corresponding sums are

O(Delta N L²/h) and O(Delta N L³), respectively.                 (2)

These counts use total multiplicity, not the number of charts and not disjointness between charts.

Every actual chart-box query with at least k labels has an orthant subquery in one final subproblem containing at least h of its labels, and consisting only of labels of the original box. To see this, in the primary tree take the least common ancestor of the minimum and maximum first-coordinate ranks of the actual box-hit labels. They lie in different children (this LCA cannot be a stopped block since the label count is >=k>=h). Choose the child with at least half these hits. On that child's labels the corresponding rank interval condition of the original box has become one-sided: in the left child the original upper cut is redundant (the original box also hit the right child), in the right child the lower cut is redundant. Now within its secondary tree repeat the same LCA choice in the second coordinate using the box hits that survived. It preserves at least half again and makes that coordinate condition one-sided. The first-coordinate one-sided condition stays valid after further subset restrictions. Do the same in the tertiary tree. Before each of the three splits there are enough actual hit labels that the LCA is not a stopped block. The final orthant trace within the chosen tertiary subset is exactly the box trace restricted to that subset: all three conditions are one-sided there. Its size is at least ceil(k/8)=h. This is a constant threshold loss, not a decomposition of a box into logarithmically many small canonical pieces.

Consequently hitting all h-heavy orthant subqueries in the fixed final subproblems suffices.

## 3. Canonical maximal empty orthants: appearance iff and linear count

Consider any one final subproblem Q and its given orthant orientation; reflect ranks to make orthants downwards in all three coordinates. Ranks of labels in each individual coordinate are distinct. Let S be its sampled subset. Consider open downward boxes of labels

{x_1<u_1, x_2<u_2, x_3<u_3}

with each upper threshold either a sample coordinate or a fixed sentinel beyond all ranks in Q. Take the inclusion-coordinate maximal ones that are empty of S. Every S-empty downward orthant trace (with any cuts) is contained in one such maximal empty box: increase cuts up to sample coordinate boundaries or the sentinel without adding sample labels, then take a maximal choice in the finite product. Containment and emptiness are preserved. Discrete weak interval conventions in the original box can be represented with cuts between distinct ranks, so the open convention here loses nothing.

Every nonsentinel face of a maximal S-empty box must be supported by the unique sampled label p whose rank coordinate equals that face threshold and whose other two coordinates are strictly less than their thresholds. Otherwise the upper cut can move out to the next possible sample coordinate or sentinel, still empty. Conversely the existence of such a face support at every nonsentinel face prevents any coordinate from increasing (even simultaneously), ensuring maximality.

For a potential such record T, fix its triple of thresholds and the actual face-support labels determined by the distinct ranks of Q. Let D_T be these labels (at most three), C_T the set of all original Q labels satisfying its strict interior orthant inequalities. Considering only geometrically possible records, D_T and C_T are disjoint. Then the exact appearance condition on any sample S is

T is a maximal S-empty record iff D_T subset S and S intersect C_T is empty. (3)

Sufficiency follows from face supports and emptiness, and necessity from the above. Fixed sentinel faces need no labels. The definitions may be taken over the finite universe of all records that occur for at least one sample; validity of (3) is then exact. Supports are independent of sample choices once the thresholds are recorded.

The number of maximal S-empty downward orthants in three dimensions is O(|S|+1). Here is an elementary proof to avoid any hidden high-dimensional box complexity claim. Sweep in increasing order of the third rank coordinate of S. Just before the next label p is inserted, maintain the maximal empty downward rectangles for projections of labels inserted so far onto the first two coordinates. Their upper thresholds similarly use sample ranks and sentinels. They are described by the consecutive gaps of the two-dimensional lower Pareto-minimal skyline, whose points in increasing first coordinate have decreasing second coordinates, including two endpoint gaps. An empty initial sample gives the single unconstrained rectangle.

As a new projected point is inserted, if dominated it destroys no empty rectangles. If not dominated, it removes a consecutive run of the skyline that it dominates and is inserted in the resulting position. At most two new consecutive skyline gaps are created. Each previously maximal empty rectangle which is still empty after insertion remains maximal because its old face-support labels are still present. Thus any disappearing old rectangle is killed by containing the new point strictly. The total number of killed rectangles over the sweep plus the final remaining rectangles is at most the initial one plus two per insertion.

A maximal empty three-dimensional orthant with finite third threshold equal to p's third coordinate corresponds to a maximal empty two-dimensional rectangle just before insertion of p, whose strict interior contains p's projection and which is therefore killed by p. In fact each nonsentinel x/y face must have its support among the previously swept labels, since its z coordinate must be strictly below the third threshold; this proves the maximal projected rectangle property. Those with sentinel third threshold are final remaining rectangles. Hence the desired total is at most 2|S|+1. This is the special linear count crucial in dimension three, not a bound for arbitrary higher-dimensional maximal empty boxes.

## 4. Shared sample and conflict repairs

Draw one Bernoulli sample of the original labels P, sharing every sampled-label decision across every chart and every subproblem. A given subproblem sample is its restriction. No independence between subproblems or charts is needed in the expectation analysis.

For a desired scale B>=4 set

p=1-exp(-B/h),       p'=p/(B+1),

and compare the Bernoulli sample of probability p with another hypothetical sample of probability p'. For a fixed potential record, (3) gives its exact occurrence probability p^|D| (1-p)^|C|. Hence

Pr_p(T)/Pr_(p')(T)
   <= (B+1)^3 exp(-(B-2)|C_T|/h).                               (4)

Indeed 1-p=exp(-B/h), and -ln(1-p')<=p'/(1-p')<=p/B<=1/h; the stated weaker exponent is safe. Degenerate zero-size supports and empty-sample records are included.

For every maximal empty record of the actual p sample whose conflict list C has |C|>=h, add a standard strong VC net on C at threshold h, for the original orthant range family of that subproblem restricted to C. Its size is O((|C|/h)(1+ln(|C|/h))) by the ordinary bounded-VC epsilon-net theorem (orthants have bounded VC dimension). It uses only original labels in C and is independent of any other chart. Union all these repair nets with the initial sample. If an original k-heavy chart box was not hit by the sample, its h-heavy orthant piece in §2 is sample-empty and lies in some maximal conflict box C. Its actual h-heavy labels entirely in C are an orthant trace there, so that repair hits them. Thus the union hits all required chart boxes.

For x=|C|/h>=1, x(1+ln x) exp(-(B-2)x)<=C exp(-B) for B>=4, by exponential decay in x. From (4) the expected total repair size is at most a constant times

(B+1)^3 exp(-B) * E_(p')[total empty records over all subproblems].

The linear bound of §3 and (2) give

E_(p')[total records]
   = O(Delta (p' N L³ + (N/h)L²)).

In particular chart overlap is handled by linearity of expectation and the total multiplicity bound; there is no product of sample probabilities across charts. Choose

B = ln(2+Delta) + 4 ln L +
    8 ln(2+ln(2+Delta)+ln L) + B_0

with a sufficiently large absolute B_0. Then Delta L³ (B+1)^3 exp(-B)=O(1), so the expected total repair size is O(p'N+N/h)=O(R). The initial sample expectation is pN<=BN/h, and

B=O(1+ln Delta+ln ln(4R)).

All realized union sizes are bounded by the sum of sample and repair sizes, so at least one outcome has at most this expectation. Taking the entire original stock if smaller proves (1).

## 5. Consequence for overlapping local-origin and orientation frames

Packets 231 and 232 yield an adaptive robust-positive code cover in a fixed finite chart family for any fixed polynomial/signomial dictionary of d<=3 variables. In particular for physical ordinary balls relative to any fixed local origin o (and fixed orthonormal orientation if desired), put

rho_(q,o)(p)=g_q(p)/S_(q,o)(p)

on true positive labels, where the denominator is the absolute sum of the seven expanded sphere-power terms in those local coordinates, and put rho=0 for closed-boundary labels. For a chosen frame's stock subset S_j define its margin envelope as

Lambda_(q,j) = max_(0<gamma<=1)
    gamma² * #{p in q intersect S_j : rho_(q,frame_j)(p)>=gamma}.

For any query and any gamma, 231 covers all its gamma-robust positives in that frame's subset by at most C gamma^(-2) safe box pieces in finitely many fixed chart maps of its sign/zero strata. Each piece consists only of actual ball-hit labels in that subset. Therefore if Lambda_(q,j)>=h0 for some frame j, one such piece has at least ceil(h0/C) labels, at some gamma chosen freely per query and frame.

Apply the shared-chart theorem to the label subsets and fixed log/polytope charts of all these frames, using threshold ceil(h0/C). Each frame has only a constant number of charts per disjoint sign group, independent of gamma, orientation, origin, query center or radius. Their total label multiplicity is at most an absolute constant times sum_j |S_j|. We obtain **one common net** of size

O( min{N, (N/h0)[1+ln Delta+ln ln(4N/h0)]} )                     (5)

hitting every true ball with Lambda_(q,j)>=h0 in at least one frame. If h0<1 the whole stock is enough, and if h0>N the condition is vacuous. The frame subsets may overlap in absolutely arbitrary ways; in particular:

- A finite palette of A origins and/or orientations each applied to the full stock costs only ln A additive in the bracket, rather than a factor A.
- Disjoint stock blocks with one different origin each have Delta=1, recovering 232.
- A fixed hierarchical family of local-anchor blocks in which each point belongs to at most L frames has Delta<=L. For example L polynomial in log N gives only O(log log N) added overhead, even if the total number of spatial blocks is huge or their metric scales are unbounded.

There is no choice of a frame based on a new sample; all S_j and chart transformations are determined in advance, but each query can exploit any member of the resulting palette and any margin gamma. Fixed real rotations or origins within each frame are permitted, since the robust code dictionary in its own local coordinates remains identical.

A simultaneous cancellation residual follows. For a k-heavy actual ball family needing cR lnR original labels, choose such a family of overlapping frames with ln Delta=o(ln R), let

L_R=1+ln Delta+ln ln(4R),

and choose h0/k=t_R tending to zero but much larger than L_R/ln R (for example a slowly diverging factor times L_R/ln R). Since k>=c ln R for such full-log hardness, h0->infinity under this choice. Formula (5) costs o(R ln R) when the factor is chosen appropriately. All remaining unhit heavy balls still need cR ln R-o(R ln R) labels, and satisfy for **every frame and every gamma simultaneously**

#{p in q intersect S_j : rho_(q,frame_j)(p)>=gamma} < h0 gamma^(-2).

In particular the physical origins/frames can themselves provide a rich finite local diagnostic family without any union-bound penalty linear in its number of uses. This is stronger than handling one fixed global origin, though it does not guarantee that any arbitrary hard ball admits a useful robust frame or concentrates enough labels in one frame. The severely cancelling residual and free C1/C2 remain unresolved.

## 6. Native control

The accompanying exact rank-based control enumerates all sample subsets of small 3D stocks, independently computes maximal empty anchored orthants, verifies linear count, defining face uniqueness and the iff stable occurrence for every possible record/sample combination. It also checks the constant 1/8-threshold range-tree/LCA reduction on diverse fixed charts. The counting and shared-sample proof is analytic; the finite replay does not implement a full production net generator or assert a measured asymptotic constant.
