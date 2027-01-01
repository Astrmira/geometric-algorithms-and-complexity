# Independently permutable geometric port-centers, with a universal half-size independent set protected by gap order

This is a new actual S³/ordinary Delaunay addressing mechanism. It shows that the complete macro trig-moment construction can support substantially different local pair-index mappings between groups (not just local vertex-name permutations of one common ordered pair catalogue), but it also identifies a genuine structural obstruction to using this flexibility for the original sublinear independence problem. Every bank in this specific architecture possesses an explicit independent set of exactly half its vertex labels in its selected facet family.

## 1. Global slots and arbitrary local center permutations

Fix k≥3, set eta=4k, let M=100 eta be a positive integer, and let R=M². Use scalar labels d_l=R^(l-k), l=1,...,k, so their ratios are geometric with very large fixed separation. Use r=k(k-1) distinct global macro slots
q=(j,g), 1≤j≤k, 1≤g≤k-1,
at rational parameter values
s_q=j+delta_g,  delta_g=eta/M^g.
These are distinct positive values: within a fixed j the positive offsets are strictly decreasing, and all offsets are at most 1/100, so distinct integer-center blocks are disjoint.

At each group p allow an arbitrary independent permutation sigma_p of the k local labels onto the integer centers 1,...,k. Set the local center of label l to t_{p,l}=sigma_p(l). Its local parametric height function will be
h_{p,l}(s)=-d_l²(s-t_{p,l})².
For each counterpart slot q=(j,g), let b be the local label rank whose center t_{p,b}=j (i.e. b=sigma_p^{-1}(j)). The group p accepts this slot if b>g; in that case assign it the unordered local pair (a,b) with a=b-g. Every possible local pair occurs exactly once among a group's accepted slots, namely at (center of b, b-a). There are binom(k,2)=r/2 accepted slots for each group, irrespective of the permutation. The code-order permutation of centers may differ independently between groups.

## 2. Strict supporting chord for all accepted slots

Fix an accepted pair of ranks a<b, and write a_d=d_a,b_d=d_b so b_d/a_d=R^g=:K≥R. At the global parameter s=j+delta_g with t_b=j, put Delta=s-t_a. Since all other centers are distinct integers and 0<delta_g≤1/100, 1/2<|Delta|≤k+1. The two selected heights are -a_d² Delta² and -b_d² delta_g². The line through these heights has slope -C a_d Delta², where
C=(K² delta_g²/Delta²-1)/(K-1)=(K eta²/Delta²-1)/(K-1).
Here K delta_g²=eta². We have C>2 because eta²/Delta²≥(4k/(k+1))²>2 and K>1. Also
C Delta² ≤ 2 eta²
because K≥2. Its chord function at an arbitrary scalar x is exactly
L(x)=Delta²[(C-1)a_d²-C a_d x].
For any other label l<a, d_l≤a_d/R, hence L(d_l)>0 by C>2 and R>2. The height h_l≤0, so that outsider is strictly lower. For any other label l>a, l≠b, we have d_l≥R a_d and |s-t_l|>1/2 (again its center differs from the integer j). Thus
d_l (s-t_l)² > R a_d/4 > 2 eta² a_d ≥ C Delta² a_d,
as R=(100 eta)². Multiplying by d_l>0 shows
h_l(s)=-d_l²(s-t_l)² < -C a_d Delta² d_l < L(d_l).
These cover all outsiders including adjacent ranks and the largest/smallest ranks. Consequently the prescribed pair is the strict upper supporting pair at every accepted slot, for every permutation, with one universal choice of scalar and slot scales. No fitting of individual center distances is needed.

## 3. Actual spherical macro refinement

Use the trigonometric moment-curve architecture and notation of c6-inscribed-complete-macro-graph-pair-palette. In particular
V(theta)=(alpha cos theta,alpha sin theta,beta cos2theta,beta sin2theta),
alpha=3/5,beta=4/5,
with macro angles theta_p=2 arctan(epsilon s_p/2) for one small positive rational epsilon. Every macro pair of distinct slots has a double-root support normal n_{pq} and positive support constant as proved there. The tangent bases Z_{A,p},Z_{B,p}, scalar functions A(Delta),B(Delta), curvature term, and the four-vector Hermite rank remain unchanged. At group p choose the tangent vector for local label l via modified rational coefficients
lambda=epsilon²/(4r2),
a_{p,l}=-lambda d_l²(s_p-t_{p,l})²,
b_{p,l}=-2(lambda/epsilon) d_l²(s_p-t_{p,l}),
z_{p,l}=a_{p,l} Z_{A,p}+b_{p,l} Z_{B,p}.
Under the unnormalized macro support covector for p,q, the second-order local height
[A(Delta) a_{p,l}+B(Delta)b_{p,l}-(1-cos Delta)d_l²/2]/[A(Delta)lambda]
tends, as epsilon→0, to
-d_l²(s_p-t_{p,l})²-2d_l²(s_p-t_{p,l})(s_q-s_p)-d_l²(s_q-s_p)²
=-d_l²(s_q-t_{p,l})².
Therefore the exact strict supporting-pair margins of Section 2 transfer simultaneously to all needed accepted local contacts by choosing epsilon small. Unlike the earlier common pair ordering, each p has arbitrary independent center permutation, which genuinely changes the correspondence between macro slots and local pairs.

Use the same actual rational spherical fine vertices defined by shifting along the macro trig curve at first order tau d_l and taking an exact rational stereographic tangent displacement of tau² z_{p,l}. For each distinct macro group pair p,q mark a tetra if and only if p accepts q and q accepts p, selecting their respective local accepted pairs. The earlier complete-macro-graph proof applies verbatim to these selected contacts: four actual vertex rows have invertible Hermite limit after subtracting within each group and dividing by tau(d_b-d_a), the normalized support covector tends to the strict double-root macro support, every unselected same-group label is strictly excluded by the local affine-interpolation second-order chord test, and every other group is excluded by the limiting macro support. One common small positive rational tau ensures all selected facets are true strict actual facets. All vertices lie on the unit sphere exactly and are distinct for small tau, independent of whether a given local label appears in a selected tetra.

The pole Pi=V(0) is different from all positive macro angles and strictly outside every selected cap for small tau, by the same macro double-root product. A rational Householder transform and stereographic projection thus give true ordinary Euclidean empty spheres with four affinely independent selected contact sites. Generic rational perturbation as in the previous packets preserves all marked tetra. All marked tetra form a linear family: for any group, the local pair assignment on accepted slots is injective; different macro edges share at most one group, where their different selected pairs share at most one vertex. The exact construction supports all these marked mutual-acceptance facets simultaneously, with arbitrary independent center permutations.

## 4. Dense geometric marked families from random center permutations, but exact large independent set

There are N=rk labels. If center permutations are chosen independently uniformly at each group, the probability of accepting q=(j,g) in another fixed group is (k-g)/k, because the local inverse-center rank is uniform. For distinct p,q the two acceptance events are independent (different center permutations). With w_p=(k-g_p)/k, the expected number of marked mutual-acceptance macro edges is exactly
1/2[(sum_p w_p)²-sum_p w_p²].
Each g occurs k times, so sum_p w_p=r/2 and sum_p w_p²≤r. The expectation is at least r²/8-r/2=Omega(k^4), proving existence of genuine inscribed and ordinary-Delaunay linear families of Omega(N^(4/3)) facets using independently variable local center permutations. This expectation refers to exact permitted structural geometry for every permutation assignment, not random abstract pair permutations assumed to be realizable.

However choose in EVERY group p=(j_p,g_p) precisely the local labels of ranks 1,...,g_p. This is an independent set of the selected tetra family for all choices of center permutations. If a marked macro pair p,q had both its selected local pairs within these subsets, then the selected pair in p has ranks (b-g_q,b) with b≤g_p, so g_q≤b-1<g_p. Symmetrically the chosen pair in q would imply g_p<g_q, impossible. The size is exactly
sum_p g_p = k sum_{g=1}^{k-1} g = k²(k-1)/2 = N/2.
It is an actual universal obstruction from the common gap order; varying centers independently does not break it. No assertion of a weak two-coloring of this selected family using that complement is made. Additional unmarked actual facets may change the independence number of the full hull, and this result does not infer it.

This addressing mechanism is not the abstract arbitrary independent pair-bijection model of c6-abstract-random-pair-bijections-geometric-target. It proves genuine per-group variation, but only with a structured scalar-rank-gap rule. Any attempt to obtain the original C6 polynomial vanishing independent fraction from these cross contacts must break this shared gap order or add genuinely different geometric constraints, rather than treating arbitrary local center randomness alone as sufficient.

## 5. Exact controls

The checker tests every accepted local strict rational chord at the global slot parameters for deterministic independently permuted center banks, then the exact macro trig second-order chord tests, rational sphere support and pole checks, every selected true Euclidean Delaunay outsider determinant, global pair uniqueness, actual distinct labels, and the displayed N/2 independent set. Run node check.js and compare control.json. Finite exact controls do not substitute for the all-permutation analytic construction.
