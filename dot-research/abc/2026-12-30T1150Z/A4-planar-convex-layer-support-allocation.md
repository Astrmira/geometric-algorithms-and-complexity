# A4: exact weighted allocation across planar convex-boundary layers, including globally interior support

## The geometric conclusion

Consider the usual finite unit-cost halfspace hitting model for the inverted single-source Euclidean navigation inventory. Let the fractional solution have total weight \(W\), normalized positive support weight \(\pi\) summing to 1, and suppose the integer optimum is \(K\ge2\). Every actual demand halfspace has normalized support mass at least \(1/W\). We give a structured-support theorem that does not require every point to be on the boundary of the *global* support hull.

Suppose the positive support is partitioned into \(m\) groups, each lying on the boundary of its own planar convex polygon; these polygons' affine planes need not be parallel or distinct. Their total normalized masses are \(w_i>0\), \(\sum w_i=1\). Let \(s=K-1\) and for integer \(t\ge0\) write \(\psi(t)=1/\max(1,t)\). Then

\[
\boxed{\frac K W\le K\,F_s(w),\qquad
F_s(w):=\min_{\substack{t_i\in\mathbb Z_{\ge0}\\\sum_i t_i\le s}}
       \sum_{i=1}^m w_i\psi(t_i).}
\tag{1}
\]

This holds even with arbitrarily many actual three-dimensional interior sites in the global hull. In particular two planar convex-boundary layers imply **every** gap is at most \(8/3<3\), and the important scoped bounds are

\[
\begin{array}{c|ccccc}
 K&2&3&4&5,6&K\ge7\\\hline
K/W\text{ upper}&2&9/4&8/3&5/2&2+1/\lfloor(K-1)/2\rfloor .
\end{array}
\tag{2}
\]

The statement is not a claim about arbitrary interior support, nor about a union of arbitrary planar point clouds. In each planar component it is the convex-boundary cyclic ordering that gives the local sharp bound.

## 1. Weighted cyclic quantile lemma

Let the sites \(p_1,\ldots,p_n\) of one group be arranged in their cyclic boundary order, allowing any number of collinear points along boundary edges. Give them strictly positive masses \(a_j\) summing to \(w>0\). Write \(c_0=0\), \(c_j=\sum_{\ell\le j}a_\ell\). Identify label \(j\) with the half-open arc \([c_{j-1},c_j)\) on a circle of circumference \(w\).

For integer \(t\ge1\), place the \(t\) equally spaced marks \(0,w/t,\ldots,(t-1)w/t\) on this auxiliary circle. Choose precisely those original labels whose half-open arcs contain at least one mark. Multiple marks in the same label incur one choice, so there are at most \(t\) choices. Every cyclic consecutive sequence of *unchosen* labels has total mass at most \(w/t\), because its union of label arcs is a connected circular arc having no mark. The half-open convention resolves equality without ambiguity.

A planar open halfplane intersects the boundary of a convex polygon in one cyclic interval, all of it, or none. To see this, a line through the polygon interior divides its boundary at exactly two crossing locations and the strict side is a single arc. A supporting line can instead have a whole boundary edge of equal points; deleting that closed supporting segment leaves one cyclic interval. The same holds when the halfplane restriction is constant, including when a three-dimensional halfspace's boundary plane contains the whole affine plane of the group. The corresponding statement for a convex segment also follows from its natural linear order, if such an additional degenerate group is desired.

Therefore any actual open halfspace in three dimensions that misses the selected original labels contains group mass at most \(w/t\). For \(t=0\) the trivial missed mass bound is \(w\). All these choices are made before seeing the demand halfspace. No requirement that the different groups' planes have common orientations, or that their cyclic arcs be independently geometrically realizable, is made.

Apply the construction to each group with a quota vector \(t_i\). The union of chosen labels has at most \(s=K-1\) elements, so by the definition of integer optimum some demand halfspace necessarily misses it. That actual demand's mass is at most \(\sum_i w_i\psi(t_i)\), by adding the individual missed-mass bounds, and is at least \(1/W\), by feasibility of the fractional solution. This proves (1) for any feasible fractional support, in particular any optimum. Using original admissible labels instead of arbitrary new points is crucial.

For one group this cyclic lemma is sharp among all arbitrary weighted circular interval stocks, in the limiting sense for uniform dense boundary labels: any \(t\) choices leave a consecutive unselected interval of weight at least \(1/t-O(t/n)\). On a strictly convex polygon every consecutive label arc can indeed be cut by an open halfplane (separate using a chord with endpoints in the two adjacent polygon edges). Across multiple layers, a single spatial halfspace need not realize all independent worst arcs; thus the following allocation result is a sharp statement about the guarantee furnished by independent per-layer quantiles, not an asserted sharpness construction for the spatial navigation gap itself.

## 2. Exact worst weight vector and integer allocation

The function \(F_s(w)\) in (1) is the minimum of finitely many linear functions of \(w\), hence concave, and is invariant under permutations of the groups. Averaging over all permutations shows

\[
F_s(w)\le F_s(1/m,\ldots,1/m).
\tag{3}
\]

An exact evaluation of the right side follows from a simple integer exchange. If \(s=0,1\), it is 1. For \(s\ge2\), set

\[
a=\min(m,\lfloor s/2\rfloor),\qquad
t=\lfloor s/a\rfloor,\quad b=s-at.
\]
Then
\[
\boxed{F_s(1/m,\ldots,1/m)
 =\frac{m-a+(a-b)/t+b/(t+1)}{m}.}
\tag{4}
\]

For completeness, a group with quota 1 has the identical cost to one with quota 0, so its token can be left unused. Every genuinely active group uses at least 2. If an optimal uniform allocation had \(a'<a\) active groups, then \(s\ge2a'+2\) and one can create an additional active group. First use spare tokens if at least two are unused. If exactly one spare token is available, some active quota is at least three; take one from it. The cost increase is at most \(1/2-1/3=1/6\), while the new group improves by \(1/2\). If no spare token is available, there are at least two tokens in excess of the baseline two per active group. Either one active quota is at least four, and reducing it by two increases cost by at most \(1/2-1/4=1/4\), or two active quotas are each at least three and reducing each by one increases total cost by at most \(1/3\). The new active group again improves by \(1/2\). All cases contradict optimality. Unused tokens can always be added to any active group to strictly improve the objective, and for fixed \(a\), active quotas must differ by at most one: moving one from a larger quota \(u\ge v+2\) to a smaller quota \(v\) improves since \(1/[v(v+1)]>1/[(u-1)u]\). This proves (4), with existence by choosing those balanced quotas.

For general weights (1) can be evaluated exactly by a finite dynamic program \(D_{i,j}=\min_{0\le t\le j}\{D_{i-1,j-t}+w_i\psi(t)\}\), \(D_{0,0}=0\), with inaccessible \(D_{0,j>0}=+\infty\); take the minimum for \(j\le s\). Having more quota cannot harm, so one may use exactly \(s\) with no loss. This is only arithmetic for allocating a fixed count of geometric representatives.

For two groups, let \(w=\max(w_1,w_2)\ge1/2\). The explicit small-quota costs are

\[
\begin{array}{c|l}
 K&F_{K-1}(w,1-w)\\\hline
3&1-w/2\\
4&1-2w/3\\
5&\min(1-3w/4,\ 1/2)\\
6&\min(1-4w/5,\ 1/2-w/6).
\end{array}
\]
For all larger \(K\) formula (3)-(4) gives the balanced upper bound in (2). Indeed for odd \(K=2u+1\) the two quotas are \(u,u\), and for even \(K=2u+2\) they are \(u,u+1\). Multiplying the uniform objective by \(K\) gives \(2+1/u\) in both cases. The only larger values at smaller \(K\) are \(9/4\) and \(8/3\) as stated; \(K=1\) has ratio at most 1 from \(W\ge1\).

A useful partial-support corollary requires no geometry on the remaining support (treat it as a group with quota zero). For \(K=5\), one planar convex-boundary layer of mass at least \(8/15\) already excludes gap \(>3\) by selecting four quantiles therein. Alternatively any two such disjoint layers whose combined mass is at least \(4/5\) exclude gap \(>3\) by selecting two in each. A collinear portion of mass at least \(2/5\) suffices as well by choosing its two extreme labels: a halfspace missing them misses every label in their segment. These are simple geometric mass-concentration conditions, not assumptions that an arbitrary optimum must admit such layers.

## 3. Near-layer robustness with an explicit margin budget

The theorem can be used for literal inventories that are not exactly planar. Suppose each positive support label \(p\) in group \(i\) is assigned a reference position \(\tilde p\) on a planar convex-boundary cycle and satisfies \(\|p-\tilde p\|\le \eta_i\) in a fixed chosen norm on three-space. The reference positions preserve the original weights and label identities; repetitions may be put consecutively in the cycle. For a demand halfspace \(H=\{x:u\cdot x>b\}\), define its weighted thin-strip mass

\[
\zeta(H)=\sum_i\pi\{p\text{ in group }i:
                  0<u\cdot p-b\le2\eta_i\|u\|_*\},
\qquad \zeta=\sup_H\zeta(H),
\]
where \(\|\cdot\|_*\) is the dual norm and the supremum is over the actual finite set of demand tests.

Choose original labels by the cyclic quantiles at the reference positions. The per-group shrunken reference halfspace \(\tilde H_i=\{x:u\cdot x>b+\eta_i\|u\|_*\}\) contains a reference label only if the original label belongs to \(H\). Conversely every original member of \(H\) with margin larger than \(2\eta_i\|u\|_*\) lies in its group's shrunken reference halfspace after projection. Thus, if the chosen original labels miss \(H\), each \(\tilde H_i\) misses that group's selected reference labels and

\[
\pi(H)\le\sum_i \pi_i(\tilde H_i)+\zeta(H)
        \le\sum_i w_i\psi(t_i)+\zeta.
\]

Apply this to the missed demand to prove the robust version

\[
\boxed{K/W\le K\,(F_{K-1}(w)+\zeta).}
\tag{5}
\]
In particular for two near-cycles and \(K=5\), it excludes gap \(>3\) whenever every actual demand's inward boundary strip carries at most \(1/10\) normalized support mass. For \(K=6\), the analogous margin budget is \(1/12\); for \(K=4\), it is \(1/12\) as well. When all actual incidences survive the projection directly, the exact bound (1) holds without a strip penalty. These assumptions concern the specific fixed halfspace tests after inversion, not merely Euclidean proximity of the unlabeled inventories.

## 4. Literal globally interior geometry and exact controls

The two-cycle condition strictly enlarges globally convex-boundary supports. For example take the first cycle with vertices \((\pm6,0,0),(0,\pm6,0)\) in the xy plane. Take the second cycle \((\pm1,0,0),(0,0,\pm3)\) in the xz plane. Both are convex planar diamonds. The total hull is the full-dimensional octahedron

\[
|x|+|y|+2|z|\le6.
\]

The two inner horizontal vertices strictly satisfy its hull inequality; they are genuine three-dimensional interior support points. The number of strict interior cycle labels can be made arbitrarily large by putting rational distinct points of a strictly convex ellipse near those inner horizontal vertices, still within the same strict global-hull margin, keeping the axis poles. The theorem does not depend on global exposed labels. This is a geometric support example, not asserted to be a particular optimal single-source LP solution.

The standalone exact arithmetic replay independently checks:
* 810 weighted cyclic stocks and 8,880 allocations, all 2,903,160 consecutive wrapped arcs (including empty and full ones);
* 410 exact uniform portfolio formulas, 900 nonuniform weight portfolios against the uniform upper bound, and 43,380 complete brute allocation patterns independently cross-checking the dynamic program;
* 40 literal spatial inventories of planar strictly convex parabola-chain cycles with varied affine planes and integer weights, sampling 128,513 actual strict halfspace traces and 492,258 per-layer cyclic-interval membership checks. All 22,268 missed actual traces satisfy the allocation bound;
* independent one-unit coordinate perturbations of the literal labels in \(\ell_\infty\), using the exact dual buffer \(\|u\|_1\), with 4,299,500 integer containment checks and 20,410 missed-trace robust inequalities of (5). The physical traces tested are rational, not rounded synthetic rank tables; the proof handles all halfspaces.
* the explicit inner-label octahedral control above.

Run: node A4-planar-convex-layer-support-allocation-replay.js.

## Relationship to prior work

This is a support-structured complement to the convex-boundary cap-shadow Euler identity and the previously established weighted convex-hull bound. It does not prove the latter bound for arbitrary globally interior support. The cyclic proof is self-contained; standard general planar halfplane strong-net bounds are weaker for arbitrary interior planar samples (see Ashok, Azmi and Govindarajan, "Small Strong Epsilon Nets", arXiv:1208.2785 and Computational Geometry 47(9), 2014, https://arxiv.org/abs/1208.2785). In particular the planar convex-boundary condition should not be silently removed.
