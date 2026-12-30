# Quadrilateral cone of four one-sided rays: 30 safe fives in generic first-order near-prime perturbations

## Statement

Use directions $d_0=(1,1,1),d_1=(1,-1,-1),d_2=(-1,1,-1),d_3=(-1,-1,1)$ and sixteen sites $t_{ij}d_i$ with parameter lists $(-7,-5,-3,-2),(-19,-17,-13,-11),(23,29,31,37),(41,43,47,53)$. Their occupied rays are $r_i=-d_i$ for $i=0,1$, $r_i=d_i$ for $i=2,3$. They span a pointed quadrilateral cone with exposed ray pairs $(0,2),(0,3),(1,2),(1,3)$. Any three are independent and all same-ray pair products $q_i|t_{ia}t_{ib}|$ ($q_i=\|r_i\|^2$) are distinct, since all sixteen absolute parameters are distinct primes.

For independently differentiable perturbations $p_\ell(\epsilon)=p_\ell+\epsilon v_\ell+o(\epsilon)$ as $\epsilon\downarrow0^+$, under the finite generic first-order height conditions below, the actual perturbed ordinary-ball stock has **at least 30 safe five-subsets** for all sufficiently small positive $\epsilon$. This also holds for a sufficiently small relative neighborhood of these radial base parameters within the quadrilateral cone family, followed by generic first-order off-ray perturbations. Neither neighborhood radius is asserted uniform or quantified. Nongeneric first-order paths and the unrestricted $H(16,3)$ problem remain open.

## Weak limits and exposed planes

The exact base strict ordinary-ball catalogue has 105 triples and 1050 safe five-masks. The exact finite weak-sphere catalogue is the same 105 triples, and weak planes of nonzero threshold have no extra. The through-origin weak-plane catalogue enlarges the union to 257 triples. The replay recomputes these facts via the exact concurrent-line interval reduction, including literal positive rational ball witnesses and negative positive-multiplier physical contradictions for the strict catalogue, and inclusive interval checks for weak finite spheres and normalized planes.

Normalize the actual ball score $\beta+u\cdot p-\gamma\|p\|^2$ ($\gamma>0$) to coefficient norm one. Compactness gives a weak limiting partition for any fixed strict triple realized along a sequence tending to the base. The catalogue classification implies that any weak-only new triple must have $\beta=\gamma=0$, $u\ne0$, in its limiting separator. Every occupied positive-slope ray would force all four of its labels selected, impossible. Therefore any selected label must lie on a zero-slope ray. A new triple using two rays has both in the zero plane; by any-three independence the other two rays have strictly negative slope. Hence its normal is a positive multiple of the unique outward normal of one of the four exposed pairs. A one-ray weak-only triple can have additional possible limiting normals; we deliberately permit all eight such extras without testing them.

## Exact circuit model on each exposed plane

For an exposed ray pair $r_i,r_j$, choose an outward normal $n$ strictly negative on the other two rays, and positive magnitudes $t$ on its two rays. Define $h_\ell=n\cdot v_\ell$ on their eight labels. The local rows for variables $(b,a_i,a_j,\eta)$ are
\[
(1,t,0,-q_i t^2),\quad(1,0,t,-q_j t^2).
\]
Append a ninth virtual row $(0,0,0,1)$ with zero height to impose $\eta>0$. The eight actual scores are $h_\ell+r_\ell^{\rm row}\cdot(b,a_i,a_j,\eta)$. The weighted local strict catalogue selects exactly three actual labels while imposing a strict positive virtual score.

Enumerate the minimal linear dependences of the nine rank-four rows, of support size at most five, by alternating maximal minors on column choices. Keep a full-support cofactor vector only if it annihilates all four columns; its nonzero maximal minor proves rank one less than support size and hence minimality. Normalize by gcd and first positive coefficient. Exactly 94 circuits occur per plane.

For a local target, include the virtual label as selected. An aligned circuit has either its positive or its negative support selected exactly on that circuit. Orient it so that the positive support is selected. The corresponding height sum must be strictly positive. All such strict inequalities are necessary and sufficient for the local strict system. To prove sufficiency, the strict linear alternative gives a nonzero nonnegative combination of signed rows with zero linear coefficients and nonpositive signed height sum if the system fails. The cone of aligned dependences is pointed; every extreme ray has minimal support, since any nonproportional dependence within that support permits a two-sided small perturbation preserving signs. Its rays are exactly aligned circuits. Positive residual on every such ray contradicts any nonpositive height combination. This proves the equivalence.

Genericity means every circuit height residual in each of the four planes is nonzero. These are proper linear exceptional subspaces in velocity space: each actual site's velocity has two independent outward normal projections (on its two adjacent exposed planes), so these prescribed height values can be independently assigned.

**Necessity for the real perturbation:** for a cross-ray weak-only triple, take its normalized limiting separator, with $\beta=\gamma=0$ and limiting $u=\lambda n$, $\lambda>0$. Multiply actual signed strict ball inequalities by the aligned circuit coefficients, including the virtual $\gamma>0$ term where present. The signed sum is positive. The zeroth base-row contributions cancel exactly for all values of the actual parameters because the circuit annihilates the coefficient rows including the virtual row. The remaining expression is
\[
\sum_\ell c_\ell\left[u(\epsilon)\cdot(p_\ell(\epsilon)-p_\ell)
-\gamma(\epsilon)(\|p_\ell(\epsilon)\|^2-\|p_\ell\|^2)\right]>0.
\]
Divide by $\epsilon$ and take the limit. It is $\lambda\sum_\ell c_\ell h_\ell\ge0$. Nonzero generic residual makes it strictly positive. Thus the triple necessarily satisfies the local strict catalogue conditions. No bound on the fitted center parameters after division by the perturbation size is used.

**Sufficiency as a physical construction:** if the local strict system is feasible with $\eta>0$, choose a vector $a$ with $a\cdot r_i=a_i,a\cdot r_j=a_j$. The actual ball score
\[
\epsilon b+(n+\epsilon a)\cdot p-\epsilon\eta\|p\|^2
\]
has the chosen strict first-order inequalities within the exposed plane and excludes the other rays by their fixed negative outward-normal gap. Its curvature coefficient is strictly positive and a nonempty trace forces positive squared radius. This realizes the target for sufficiently small $\epsilon$. Heights can be independently assigned on all four planes, by solving the two independent normal projection equations of each actual velocity. Original strict traces persist simultaneously. Necessity above concerns cross-ray weak-only triples, not necessarily single-ray extras at intermediate normals.

## Thirty disjoint finite conflict cores

Enlarge the actual catalogue by including all 105 strict base traces and all eight weak-only single-ray traces for free. The remaining 144 possible new variables are cross-ray triples, each assigned to its unique exposed plane. Two local target variables conflict if their aligned circuit conditions require opposite signs on a common height residual. A feasible generic local height cannot realize both. This yields 368 exact incompatible pairs; all other geometric feasibility constraints are deliberately ignored, enlarging the possible catalogue.

The enlarged base leaves 979 candidate five-masks, grouped by the exposed planes able to cover them. There are four groups (two adjacent planes each) with sizes 265,232,259,223. The supplied cores.json contains 30 **pairwise disjoint** families of five-masks from those groups (respectively 9,7,7,7), of sizes 4 to 10, using 183 distinct five-masks. Every family is impossible to cover completely by even a conflict-free subset of its allowed new variables.

The exact verification is exhaustive: maintain available variables and uncovered masks; choose a still-uncovered mask having the fewest available covering variables. If it has none, this branch contradicts a full cover. Otherwise branch over each covering variable; selecting it covers all masks containing that triple and removes every conflicting variable. Any full cover must make one of these choices. A branch with no uncovered masks would succeed and is never rejected. Both forward and reverse variable/row branch orders are run independently; neither finds a cover for any core. Total exact branch nodes are 572. Each core thus retains at least one safe five, and disjointness gives at least 30, independent of choices in other cores. No height-search failure is assumed.

## Open relative radial family

The local rank-four maximal minor signs are stable when the order of positive magnitudes on each ray and strict relative order of every pair product $q t_at_b$ are preserved. Four actual rows on one ray give determinant zero. For three on one ray and one on the other, expand using the latter's unique slope column, obtaining a three-row quadratic Vandermonde with sign fixed by positive $q$ and order. With two rows of magnitudes $t_1,t_2$ on ray $i$ and two of $s_1,s_2$ on ray $j$ in that row order, elementary row elimination gives determinant
\[
(t_2-t_1)(s_2-s_1)(q_i t_1t_2-q_j s_1s_2).
\]
For a maximal minor containing the virtual curvature row, expansion in its column leaves either three same-ray rows (zero) or a two/one slope block with sign fixed by nonzero magnitudes and order. Thus all maximal minor signs, including zeros, persist. The signed minimal dependences persist as well: extend a basis of any dependent support to full rank by additional rows, then alternating cofactors for its support plus these fixed additional rows recover its dependence signs from the maximal minors. Hence every local lock and conflict certificate is invariant in this open radial parameter cell.

All original strict traces persist by openness. A triple absent even from the original weak catalogue remains weak-infeasible sufficiently nearby, directly by compactness of the normalized separator coefficients. For the original weak-only triples on adjacent exposed rays, local strict feasibility at any radial base uses scores $b+a_i t-\eta q_i t^2$ with $\eta>0$ (and independent slopes on the two rays). Divide by the radius parameter and positive magnitudes: selection is prefix in the threshold ordering with crossings determined exactly by $b/\eta=-q_i t_at_b$. The complete order sequence is unchanged by the preserved product ordering. Any local strict pattern of cardinality three can be realized as a full ordinary-ball trace by adding a sufficiently large outward support-normal component to the score, which excludes the other two rays without altering the boundary-ray scores. Thus the old strict catalogue includes every such local strict choice; original weak-only targets cannot be local strict choices in a nearby radial configuration.

A finite weak sphere on these two rays gives only weak prefixes in this order. Since the product crossings are all distinct, at most one threshold pair ties at a shared parameter; any weak choice can be strictly achieved at an adjacent order with independent slopes, resolving the tie if needed. A weak plane with nonzero threshold has an innermost or outermost prefix on each ray, likewise a local strict pattern at the extreme parameter intervals. Thus old weak-only cross-ray targets, impossible as local strict choices, cannot gain those types of weak separation in a nearby radial base. They still require a limiting through-origin exposed plane. Single-ray extras remain free in the upper relaxation. Preserve the quadrilateral cone type and any-three independence in a sufficiently small radial neighborhood, so the same plane assignments, locks, and 30 disjoint cores prove the same generic off-ray perturbation theorem throughout that relative-open family.

## Literal joint construction control

A floating exploratory local-catalogue search over independent height vectors supplied four integer height vectors in heights.json, whose genericity is checked exactly. For each of the sixteen sites solve the two independent adjacent normal equations for a rational velocity by a nonsingular two-coordinate minor, with the remaining coordinate zero. At $\epsilon=2^{-80}$ the resulting common-denominator rational physical stock is genuine.

The strict first-order construction predicts 173 true triples and 180 safe five-masks. The replay verifies that every predicted triple occurs, using all 6188 actual uniform lifted determinant signs; independently enumerate ordinary four-contact spheres and all 21840 physical noncontact power signs by exact Cramer's determinants. The entire actual triple catalogue agrees, with 173 true triples and 180 safe fives. This confirms the joint physical constructive direction of the local model; it is not asserted optimal and is not needed by the 30-core exclusion.
