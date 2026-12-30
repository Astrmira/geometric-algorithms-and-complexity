# C2. Precision-free separated height hierarchy, conditional branch entropy, and private terminal markers

## Theorem and relation to the open problem

Use the same actual-ball/strict exclusive-affine-separation setting, common robust disk D(o,δ), marked-label radius L, deletion budget 2h, overlap parameter s, and robust heights T_i as in the companion packet `c2_precision_free_projected_height_comb`. In particular:

* P is a finite stock of N distinct sites. All S_i are sets of distinct genuine marked labels in the actual row B_i, and |S_i∩B_j|≤s for i≠j. At least 2h+1 labels are marked in each row, h≥2s, and every deletion of ≤2h labels leaves a projected convex hull containing D(o,δ).
* All marked projections have distance ≤L from o. Write G=1+L/δ.
* There is a strip halfwidth w>0 and integer u such that every Euclidean planar line strip of halfwidth w contains at most u of each row's original marked labels. This counts labels, not different projections. The estimate need not hold on arbitrary stock labels outside the markers. There is **no common color-position approximation** required for this theorem.

Assume there is a finite binary tree of height-ordered row subsets. Its root is the whole bank, children partition the parent, and the height intervals of the two children are disjoint, with every height in the left child less than every height in the right child. Denote the gap between those intervals by g>0 and their respective widths by Δ_l, Δ_r. Every internal node is of one of the following two types:

1. **Large split:** each child contains at least m₀≥3 rows, and
       e=4G(Δ_l+Δ_r) ≤ min(g/2, w g/(2L)).                  (1)
   Equivalently, the relative gap dominates the total child width at the angular-dispersion scale. The children can have arbitrarily unequal cardinalities and arbitrarily many descendant levels.

2. **Small terminal split:** one child is terminal and contains at most q rows. The other child is called the core. Every row in the terminal child is far from this core in the companion comb theorem: if the core contains ≥3 rows, its distance in T to the core interval is greater than 4G times the core width. If the core contains at most two rows there is no condition on the gap. Geometry (1) is not required at these small splits.

Every leaf contains at most b rows, allowing the terminal small children. Choose any positive integer ℓ satisfying

       ℓ ≤ h−(q+1)s+1.                                    (2)

This is a genuine marker count, not an information-theoretic or weighted fractional marker. Put

       β=(u+4s)/ℓ + 2/m₀.                                  (3)

If β<1, the number M of distinct rows satisfies

       M ≤ (b N/ℓ)^(1/(1−β)).                              (4)

Thus for any ε>0, by choosing m₀ sufficiently large in terms of ε, overlap s and strip occupancy u sufficiently small relative to a positive fraction h of k markers, and q≤m₀−1 fixed, one obtains O_ε((N/k)^(1+ε)) for this entire geometry class. The constant beta can be made arbitrarily small with suitable actual dispersion and overlap assumptions. Neither the depth nor the bit lengths, ratios between remote height scales, or conditioning of the original free ball centers occur in (4).

This is a precision-free extension across arbitrarily unbalanced and deeply separated height trees, not a solution of 102 or 103 for arbitrary-height stocks. The existence of such a decomposition, or of a different adequate one, remains the missing geometric condition for general C2. In particular a large bank of comparable heights need not satisfy (1); it cannot simply be called a terminal bounded-size leaf.

## 1. Real common slabs and a thin-strip restriction at a large split

The companion proof supplies the following facts without any projection color codes. Robust heights are well-defined and distinct. For any ≥3-row cluster J of width Δ, choose its two height endpoints a,b and any middle row e. A separating graph A=A_ae is a reference plane with A(o) in the height interval of J. Every actual stock label p hit by an interior row of J and not hit by either endpoint row, with ||X(p)−o||≤L, satisfies

       |Z(p)−A(X(p))|≤4GΔ.                                 (5)

For a large split, choose A_l,A_r from its two child clusters in this way. Consider an original marker p of an interior row of one child which is an actual hit of any row in the opposite child. If p lies in any of the four endpoint traces it is one of at most 4s such original markers of the row in question, since that row is not itself an endpoint. Otherwise it lies in an interior row on both sides, so both (5) inequalities apply and

       |U(X(p))|≤e,  U=A_r−A_l,  e=4G(Δ_l+Δ_r).            (6)

At o we have U(o)>g by strict separator heights. If the affine function U is constant, there is no label of this type, since e≤g/2. Otherwise, whenever (6) has a marked solution within L of o, its gradient must satisfy

       ||∇U|| ≥ (g−e)/L ≥ g/(2L).

Consequently that label projects to within 2Le/g≤w of the line U=0, by (1). The row's strip-dispersion hypothesis gives at most u such markers. We have proved for every interior row of **each** child:

       |{p∈S_i: p is hit by any row of the opposite child}| ≤ u+4s.     (7)

This is a count of actual common stock labels, including a label which is an unmarked hit in the other row. No interpolation error or count-balance of the two children was used. The endpoints themselves may violate (7), but each child has only two of them.

## 2. Simultaneously choose private reduced markers at all small splits

For each row in a terminal small child, apply the companion private-label theorem to the entire parent node, not just the opposite core. Its far condition and overlap bound guarantee at least h−(q+1)s+1 original marked labels in no other actual row of that parent. Choose any ℓ of these as its reduced marker set S_i'.

A small child is terminal, so no row is required to make such a private choice a second time, and these choices can all be made at once at the end of the tree construction. For every other row choose any ℓ of its original S_i. All S_i' are genuine subsets and have exactly ℓ distinct labels. There is no multilevel marker depletion: a row which repeatedly follows a core and eventually enters a small terminal child makes exactly one private choice, while a row reaching an ordinary leaf need not make any.

At every small split, the union of reduced markers on the terminal side is disjoint from the union of reduced markers of the core side. Indeed every selected terminal marker is outside all other actual traces of the parent, so in particular outside all markers of any retained core row regardless of how its own smaller descendants choose them later.

At large splits, (7) holds for the original markers and hence gives the same absolute bound u+4s for every nonendpoint reduced marker set. It is here that retaining a fixed positive fraction of the original marks (2) preserves the small relative error; no repeated subset restriction is made down large branches.

## 3. Conditional entropy scaled by the actual branch entropy

All logarithms in the proof are in base 2. Draw a row I uniformly from M, then choose a stock label P uniformly from its reduced S_I'. This gives

       H(I)=log₂ M,   H(P|I)=log₂ ℓ,   H(P)≤log₂ N.          (8)

At any internal node, condition on I lying in that node. Let C be its branch (left/right). Its probabilities π and 1−π are exactly the two child row-count fractions. Let E be the event that P occurs among reduced markers in both children. E depends only on P and this node. When E fails the label determines the branch.

At a large split, conditional on a specified branch, I is uniform over that child's rows, and every row selects uniformly among ℓ labels. Each of its two endpoint rows may have arbitrary conditional shared probability, but their proportion is at most 2/m₀. Every interior row has shared probability at most (u+4s)/ℓ by (7). Hence

       Pr(E | C=left) ≤ β,  Pr(E | C=right) ≤ β.             (9)

This two-sided estimate is crucial: an estimate only on Pr(E) could pay information per tree depth rather than per branch entropy, which is insufficient in a comb.

Write a=Pr(C=left,E), d=Pr(C=right,E). Since E is determined by P and C is determined when E fails,

       H(C|P,node) ≤ (a+d) h₂(a/(a+d)).

The function F(a,d) on the nonnegative quadrant in the right side is coordinatewise nondecreasing: for positive arguments its partial derivatives are log₂((a+d)/a) and log₂((a+d)/d), both nonnegative; zero arguments follow by continuity. It is positively homogeneous. By (9),

       F(a,d) ≤ F(βπ,β(1−π))=β h₂(π).

We therefore obtain the bound specific to the actual branch probabilities,

       H(C|P,node) ≤ β H(C|node).                            (10)

At a small split, the reduced-marker separation in section 2 gives H(C|P,node)=0. This is stronger than (10), whatever the split's imbalance.

The chain rule on a variable-depth binary decision tree gives the total conditional entropy of its leaf as the sum, over internal nodes, of Pr(I is in node) times their conditional branch entropies. This follows by expanding the finite tree recursively (the child node membership specifies the preceding path). The analogous unconditional sum is the entropy of the leaf index, which is at most log₂ M. At each leaf the remaining row choice has entropy at most log₂ b. Summing (10) and the zero-cost small splits,

       H(I|P) ≤ β log₂ M + log₂ b.                           (11)

Finally, the joint entropy identity and (8) give

       log₂ M = H(P)−H(P|I)+H(I|P)
              ≤ log₂(N/ℓ)+β log₂ M+log₂ b.

Rearranging proves (4). The information term is normalized by the true chosen marker count ℓ, not by an upper bound on the depth or a coordinate encoding.

## 4. Optional dense-leaf hybrid (separate conditional statement)

The preceding proof can also leave some ordinary leaf banks unbounded in cardinality if an independently justified conditional row entropy bound is available within each such leaf. In general just replace log₂ b in (11) by the upper bound for the conditional row-choice entropy inside every ordinary leaf (and keep log₂ q for the terminal small leaves).

For clarity, there is a direct hybrid with main note 102 under its **own** common-color projection hypotheses on the original markers inside a particular dense leaf. Suppose these original lists have K distinct marks, all rows use the same K color indices, and the uniform-row/uniform-original-color distribution has the estimate H(I|P,C_color)≤E from 102. Let F be the event that the drawn original color is in the selected ℓ reduced marks. F is determined by I,C_color; Pr(F|I)=ℓ/K is constant, so conditioning on F preserves the uniform row distribution and yields exactly the reduced-marker experiment. The chain rule implies

       (ℓ/K) H(I|P,C_color,F=1) ≤ H(I|P,C_color) ≤ E.

Thus

       H_reduced(I|P) ≤ log₂ K + (K/ℓ) E.                    (12)

This does not apply a theorem requiring uniform colors directly to the changed nonuniform color supports; it first conditions the genuinely uniform original experiment. A dense leaf satisfying the original 102 geometry and bit assumptions may therefore use its stated entropy bound in (12).

The 102 entropy proof itself can replace its bit-length hypothesis by a **local height-aspect bound** when its other hypotheses hold. The only use of the bit bound in that proof is to bound how many random shifted dyadic cuts are needed to separate the ordered robust heights; a local ratio of height span to minimum pair height gap at most Q provides O(1+log₂ Q) cuts directly, even with arbitrary real data and arbitrary offset. The common-color localization, approximate strip, separator, random cut, and per-layer error estimates in main note 102 do not require rational inputs. Therefore under those same projection hypotheses it gives E=O(h₂(20η)(1+log₂ Q))+O_η(1) with the constants of that proof. If Q≤N^A in every such dense leaf, this local cost is O(A h₂(20η) log₂ N), independent of all inter-leaf scale separations. Equations (11)–(12) combine it with arbitrary-depth separated clusters at the upper levels. This is a conditional use of the published 102 argument, not a new claim that dense leaves automatically have such a relative height bound.

## 5. Independent rational nonparallel physical control

The replay does not just use parallel disjoint layers. It builds two clusters of true free balls on externally tangent base spheres, with different equatorial planes. Their middle rows have one **actual shared point** not in any of the two endpoints of either cluster. In addition there are two genuine small terminal cuts exercising the private-marker construction.

The base spheres have centers c_l=(-1,0,-1), c_r=(1,0,1), and radius squared 2, tangent at p=0. The left equatorial plane is x+y−z=0 with normal n_l=(1,1,-1), the right x−y−z=0 with normal n_r=(1,-1,-1). Their projected equators overlap around o=(0,-1/8) with heights -1/8 and +1/8 respectively. The rational points on the left circle come from the direction (a,b,a+b) through p=0:

       p(a,b)=−(2a+b)/(a²+b²+ab) · (a,b,a+b).

The three anchor parameters b/a=0,-19/10,-3 give a projected triangle containing D(o,1/64) with strict extra margin 1/1000. Each anchor is replaced by 33 rational nearby samples, and the right circle is its reflection (x,y,z)↦(-x,y,-z). Exact tests certify the projected perturbation distance ≤1/1000 even after the row shifts below. Deleting any 30 marked labels leaves at least one site in each anchor group, whose projected triangle still contains D(o,1/64). Thus h=15, L=4, G=257 work uniformly.

The actual row centers are c_i=c_l+t_i n_l or c_r+t_i n_r. Each base ring stock is translated by the same t_i n. Both clusters contain nine core shifts t_i=(-4,...,4)/T with T=2^300, and one or two additional shifts near 2^100/T. The actual squared radii are 2+3/(16T²). Within a cluster distinct private rings strictly miss every other row. Across clusters all private rings strictly miss the other cluster as well, as directly verified using integer powers. The common actual p=0 hits exactly the t_i=0 middle row of each cluster. The true robust heights are -1/8-3t_i and +1/8-3t_i. Each cluster's outlier part satisfies the far terminal condition relative to its nine-row core, while the two whole clusters satisfy (1).

To certify strip dispersion, the replay checks the exact determinant of every triple of the 99 projected private ring sites, obtaining strictly positive minimum absolute determinant d_min. The translated and reflected projected rings have the same d_min. Three points within a planar strip of halfwidth w and projected distance L of o have determinant magnitude at most 8Lw, by resolving the two edge vectors into tangent and normal coordinates. The replay uses w=d_min/128, L=4, so at most two private ring sites fit any such strip, plus at most the one common p, hence u=3. All length/area comparisons are carried out on common-denominator integer coordinates; no curved-boundary approximation is used.

The exact replay gives 21 actual queries, 2,080 distinct actual sites, 43,680 strict true-ball signs, 2,079 projected anchor/planarity controls, 156,849 strictly noncollinear triple determinant checks, 210 exact actual pair-overlap checks, 1,685 actual interior point/affine slab brackets, and two true nonendpoint cross-incidences (the same p in the two middle rows). It checks both small-cut gaps and all three private reduced-marker selections. In the final two reduced child-marker unions, exactly one shared stock label remains. For the displayed finite constants h=15,s=1,q=2,m₀=8,ℓ=13,u=3, β=7/13+1/4<1. The additional floating entropy printout is only a diagnostic of the exact event counts; inequality (10) is proved analytically for all real branch probabilities.

The controls show the large-split strip is a real physical phenomenon even for differently sloped clusters, not merely an artificial combinatorial matrix or a disjoint-label example.

## Remaining gap

Unrestricted low-overlap free balls have not been shown to admit the required common robust disk, uniform per-row angular strip dispersion, and this separated-height tree (or adequate dense leaves). The theorem addresses a difficult source of precision dependence in 102: long, possibly unbalanced sequences of separated scales, with true cross-incidences, no fixed marker depletion, and no dependence on hierarchy depth. It does not by itself provide the missing geometry in 103, or solve all-scale C1/C3.
