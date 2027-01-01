# Weak-three coloring survives every primal lexicographic vertex insertion, including Extended Sewing

## Exact new scope

Let P be a full-dimensional simplicial d-polytope (d≥3) with all its vertices affinely in GP, and suppose P already has a weak coloring with K colors where K≥3 (no whole facet monochromatic). Let p be a new extreme point, with all old vertices remaining extreme, the enlarged stock still in affine GP.

Suppose p is an actual primal lexicographic affine insertion on a list of at least two distinct old vertices:
 its homogeneous column is a sufficiently separated small-parameter combination
 p_h = a_{1,h} + ε σ_2 a_{2,h} + ε² σ_3 a_{3,h} + ... + ε^(l−1) σ_l a_{l,h},
 where σ_j∈{+1,−1}, old homogeneous columns are normalized with positive first coordinate, and the final column is divided by its positive first coordinate. More generally assume only the defining strict lexicographic signs on all old facet support forms: the sign at p is the contribution of the first nonzero evaluation of the ordered old labels, with the displayed signs (the first sign positive). The theorem is about actual affine hull geometry with the old labels retained, not a claim about arbitrary nonrealizable oriented matroids.

Then the enlarged polytope admits a weak K-coloring, changing the color of at most ONE old vertex. In particular **every iterative actual primal lexicographic insertion sequence preserving its old convex labels is weakly three-colorable if its seed is**. The first two signs may vary arbitrarily, the lex lists are independent at every step, and prescribed later signs may be arbitrary. No universal tower, common global order, or fixed height architecture is assumed. Starting from a simplex or cyclic seed, the entire final class has α(P)≥ceil(N/3).

This extends the older common-visible-edge sewing method, which covered only the non-recoloring case; the singleton-first negative second-sign case is the essential new step. It directly includes every strict simplicial **Extended Sewing** through a face flag (not just classical universal-edge sewing).

## 1. Two-anchor horizon dichotomy, independent of any lex proof

Write x=a_1, y=a_2. A strict old facet support form is zero at its own vertex labels and positive at every other old label. Thus the definition of a primal lexicographic insertion gives:
* Every visible old facet contains x, since if it did not, its first evaluation at x is positive and dominates.
* If the second sign is positive, a visible old facet must additionally contain y.
* If the second sign is negative, every old facet containing x but not y is visible; equivalently, every beneath old facet containing x must contain y.

These are the only facts needed in the coloring update. They can be taken as a pure geometric two-anchor hypothesis for an arbitrary actual strict insertion, even if it is not literally lexicographic.

Use the exact ordinary horizon rule: retained facets are the beneath old facets, and every new facet is p∪R where R is a ridge of one visible and one beneath old facet. The row rank/strict-support proof of this rule is given in the companion horizon-transversal theorem; it also follows by combining the two incident support forms positively to vanish at p.

### Case A: positive second sign, common-edge visibility

Each horizon ridge removes a single label from a visible old simplex facet which contains x and y. It therefore retains at least one of x,y. Choose the new p-color different from both old colors of x,y. There are at most two forbidden colors and K≥3. Every new facet is nonmonochromatic, all old retained facet colors unchanged. This is precisely the prior gate-two argument.

### Case B: negative second sign, copying and recoloring one anchor

Let c_x and c_y be the original colors of x and y. Give p the original color c_x, then recolor x to any color different from c_x and c_y, using the available K≥3 palette. All other old colors remain unchanged. Verify the four exhaustive facet cases:
1. A retained old facet not containing x is unchanged and remains good.
2. A retained old facet containing x also contains y, by the negative-second-sign property. Their new colors differ.
3. A new facet p∪R with x∈R contains p,x with different colors.
4. A new facet p∪R with x∉R is derived from a visible old facet x∪R: all visible old facets contain x, and R has exactly d−1 labels of the d-label visible facet. The new facet thus has exactly the original color multiset of x∪R, replacing x by p with x's original color. No other old vertex in this facet is recolored. Since the old facet was nonmonochromatic, the new one is too.

This last case explains why merely choosing a fresh p-color with all old colors frozen can fail for singleton-first flags; the permitted one-vertex recoloring resolves it for every step.

Consequently arbitrary sequences satisfying the two-anchor dichotomy preserve a weak coloring of fixed palette K≥3. The argument does not assume that each new horizon ridge has a two-vertex transversal; in negative-sign controls below actual minimum gate numbers 3 and 4 occur.

## 2. Application to arbitrary generalized/Extended Sewing flags

A face flag F_1⊊F_2⊊... determines, in strict flag sewing, the visible set as the alternating nested difference of old facet stars
 T_1 \ (T_2 \ (T_3 \ ...)), where T_j consists of facets containing F_j.
 This is the standard old sewing visibility definition (Shemer; generalized by Padrol). If F_1 has at least two labels, all visible facets contain any chosen x,y∈F_1, giving Case A. If F_1={x} is a singleton and the flag has a second face F_2, choose y∈F_2\{x}. The visible facets all contain x, and any old facet containing x but not y also fails to contain F_2, so belongs to the first visible difference T_1\T_2. Thus every beneath x-facet contains y, giving Case B. A lone singleton flag would put p beyond all old facets containing x, leaving no retained facet through x and no horizon ridge containing x (a beneath facet would then also contain x), so old x ceases to be extreme. Such insertion is outside the retaining-all-labels hypothesis.

This proves weak-three coloring for every strict actual generalized flag sewing sequence from a weak-three seed, arbitrary flags and dimensions (d≥3), not merely classical universal edge flags. In particular Arnau Padrol, *Many neighborly polytopes and oriented matroids*, Discrete & Computational Geometry, DOI https://doi.org/10.1007/s00454-013-9544-7 , arXiv https://arxiv.org/abs/1202.2810 , §3.4 and Extended Sewing Theorem 3.15, constructs new neighborly polytopes by such flags containing a universal subflag; his lexicographic characterization yields exactly the above two-anchor property. Since all old labels are retained there, this entire actual iterative Extended Sewing family is covered. No theorem on realizability of arbitrary oriented matroid extensions is asserted.

The earlier archived T12990 common-edge criterion and same-order lifting theorem already imply the classical 4D sewing statement. The separate earlier T5145 result covers the full four-dimensional Gale-sewn family by a distinct dual construction, with the stronger linear bound α≥ceil((N−2)/3)+2. The present theorem does not claim Gale Sewing (dual lex extensions of rising primal dimension) as an immediate consequence of the primal recoloring argument, nor claim closure under arbitrary omissions. In dimension four those Gale-sewn/omission classes have their separate earlier proof (Padrol's Corollary 5.4 places Extended Sewing and Omitting inside G). The present new scope is arbitrary primal signed lex lists/extended flags in any fixed dimension, including singleton-first steps whose genuine horizon gate exceeds two.

## 3. Quantitative exceptional-insertion corollary

If an actual convex insertion sequence starts from a weak-three-colorable seed and all but b steps satisfy either two-anchor property, a weak coloring with at most 3+b colors always exists: at each unrestricted exceptional insertion, assign its new vertex a fresh color never used before; every new facet contains that vertex and at least one old vertex, so it is good. Retained facets are unchanged. At ordinary two-anchor steps use the same K≥3 recoloring update with the currently available palette, which does not require all colors to appear. Thus for the final N labels,
                   α(P)≥ceil(N/(3+b)).
 This is weaker than the gate-only excluded-label bound in the companion packet, because recoloring an anchor that was excluded can invalidate an attempted sparse exceptional-set coloring. We deliberately do not extrapolate the linear-exceptions bound to all negative-second-sign insertions.

In particular achieving α(P)=O(N^(1−δ)) through a nearly primal lexicographic sequence requires at least Ω(N^δ) genuinely uncontrolled steps (up to constant parameters), unless the seed itself already has large coloring complexity. The all-lex class has no route to any sublinear independence.

## 4. Independent actual finite controls

check.js constructs real rational homogeneous point banks, not abstract sign configurations. At each insertion it forms a lexicographic combination with exact signed descending powers. It enumerates every old d-subset determinant normal and chooses a common sufficiently separated rational base by comparing each exact first nonzero lex sign with the actual candidate's sign. It enumerates all true old and new hull facets using the complete exact support test, checks the independent horizon update, verifies all old/new labels remain vertices, checks the literal two-anchor visibility pattern, and then tests the color update on every actual facet.

Three Extended Sewing banks are constructed: two four-dimensional eight-step banks using different universal flags, alternately adding optional singleton and triangle split faces, plus one six-dimensional four-step bank. Every prefix is independently checked for actual neighborliness. In each 4D bank the full facet counts are 9,14,20,27,35,44,54,65; genuine horizon minimum gate numbers in one bank are 2,2,2,2,3,3,2,4 and the other 2,2,3,2,2,4,2,3. Five of the eight steps in each need the singleton-first one-old-anchor recoloring. The exact color invariant holds for all, including the gate-four cases outside the previous fixed gate-two theorem. The 6D bank independently verifies mixed flag sewing in another actual dimension.

Two further entirely arbitrary primal lex sign-list banks (not chosen to preserve neighborliness, though all vertices remain extreme) use eight insertions in dimension four and six in dimension three, with alternating second signs and arbitrary later signs. These also include real gate 3/4 steps and pass the full facet recoloring check. Complete coordinate rows, exact chosen flags/sign lists, all visibility counts, literal minimal gate witnesses, seed/final colors and insertion recolor data are in control.json.

Run node check.js > replay.json. Exact compact JSON must match control.json. No numerical sign or realization assumption enters the controls.

## Scope

This is an architecture obstruction for all strict actual repeated primal lexicographic additions/flag sewing retaining the existing vertices; the negative-second-sign recoloring is also a general geometric update principle for any insertion satisfying the stated two-anchor visibility condition. It neither covers arbitrary independent-order coordinate lifts unrelated to this pattern nor proves every actual convex polytope is lex-built. Non-simplicial old facets and degeneracies where one horizon ridge removes several old facet vertices require separate study. Original C6 polynomial-scale independence suppression remains open.
