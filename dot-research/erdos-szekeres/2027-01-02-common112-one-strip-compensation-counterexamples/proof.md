# Why one-strip compensation is insufficient in canonical common-(1,1,2) tables

Status: two scoped negative results, not counterexamples to the canonical count. Retain the proved additive bound and the separate two-sided inversion/rank-pair theorem. The exact canonical upper remains open.

Use the same canonical three-ray parameters A,a,b>=3, K=A+a+b-4, angular sectors L,M,H and composite cap ranks alpha,beta from the preceding common-(1,1,2) proof. Let C be the corner alpha,beta<=1; E={alpha=a or beta=b}. For each alpha i=2,...,a-1 let S_i be the strip alpha=i,beta<=1; for each beta j=2,...,b-1 let T_j be the mirror strip beta=j,alpha<=1. The proved capacities are |S_i|,|T_j|<=A. The canonical count assigns C(A,2)+1 to the residual union C+E after all interior/strip capacities, so its excess must be paid by missing capacity somewhere.

## 1. Cannot require payment from just the last two strips

The tempting inequality
  |C|+|E|+min(|S_{a-1}|,|T_{b-1}|) <= C(A,2)+A+1
is false on actual stocks that attain the known canonical lower exactly.

Construct all canonical even words for the three specified directions using the standard threshold-vector construction in main band.md/graft.md. In that construction, the threshold variables are binary membership indicators; each threshold vector lies strictly between two successive rays, and their directions are all distinct up to sign. Giving thresholds any distinct exponentially separated scale priorities preserves the canonical construction. Indeed for two words the largest differing threshold dominates their difference vector, and its sector and sign are correct by the coordinate difference at that cut. For three distinct words, the largest separating threshold separates one from the other two; the smaller pair is separated by a different threshold, so its direction differs, and sufficiently strong separation preserves the nonzero determinant. Thus general position and all angular inequalities follow from the same standard construction. The angular bounds and chi are also measured independently in the exact integer replay rather than merely assumed.

Randomly permuting threshold priorities deterministically (seed in replay) yields two concrete witnesses:
* A=3,a=4,b=3,K=6, n=19 exactly W. |E|=3, |C|=2, side widths S=(2,3), T=(3). Last two strips both have size3, so the proposed left side is8>7.
* A=3,a=b=4,K=7, n=28 exactly W. |E|=3, |C|=3, side widths S=(1,3), T=(3,3). The left side is9>7.

Both satisfy the true total capacity bound at equality; the compensating strip is NOT the last strip. The replay specifies the concrete canonical rays, all actual integer point coordinates, and all observed counts. It searches 153 deterministic priority assignments before obtaining the second counterexample. There is no assertion that every priority assignment creates a violation.

## 2. Cannot require payment from a single most-empty strip either

Here is an infinite physical family for every A,a>=3 and b>=4 disproving the stronger-in-scope proposed proof step
  |C|+|E|+min(all strip widths) <= C(A,2)+A+1.

Take a left stock P of a points on a strictly concave graph with increasing x and all slopes in L (for example (i,-i^2), 0<=i<a, with threshold l=1). Take a right stock Q of C(A+1,2) points attaining the classical ordinary cup-cap bound with cup maximum A-1 edges and cap maximum two edges. One explicit construction is the standard recursively low-slope join of (u,v-1) and (u-1,v) stocks, starting from a singleton when either parameter is zero: all cross slopes smaller than both children's positive internal slopes, so crossing cups use at most one left vertex and crossing caps at most one right vertex. The result has C(u+v,u) points and exactly the stated bounds (or swap the names by reflection). Apply an affine slope compression putting all Q edges strictly between l=1 and h=2. Translate Q sufficiently far right and downward so all P-Q cross slopes are smaller than every P interior slope. This is an open condition with arbitrary scale margin, and preserves general position after a sufficiently small generic perturbation. The replay's specific integer coordinates actually require no perturbation.

All L-only paths are caps, all M edges are within Q and M caps have at most two edges, no H edges exist. Any cup crossing the two stocks uses at most one point from P because the cross slope is smaller than every P inner slope; hence anchor cup maximum is A. A convex polygon using both stocks has its upper cap meet Q only at the global rightmost endpoint: after a cross L edge, any Q internal edge is M and larger, contradicting cap order. Thus all its Q vertices are on the lower cup, at most A, and it has at most a vertices of P. Therefore chi<=A+a<=K (since b>=4); polygons within one stock also satisfy this bound.

For each Q vertex the composite alpha rank is exactly a: one may use the full P cap (a-1 edges) and the cross L edge (one more); any path continuing in Q would turn from L to M and cease being a cap, and any all-Q cap has at most two edges. The marker for incoming H is absent. Its beta rank is at most2 (M cap only) and its outgoing L marker absent. On P the alpha ranks are 0,1,...,a-1 and beta=0; the outgoing L marker adds at most one. Thus both directional radius bounds a,b and all common bounds hold, with chi as required. Because all Q points have alpha=a, they are precisely E, so
  |E|=C(A+1,2)=C(A,2)+A.
The first two left points are exactly C. No T strip has any member (every low-alpha point is in P and has beta=0). Hence the minimum of all strip widths is zero. The claimed inequality fails by exactly one:
  |C|+|E|+minimum = C(A,2)+A+2.

This shows also that the earlier tentative separate bound |E|<=C(A,2) is false by A, even in actual geometrically valid canonical tables. No restriction in the table requires every prescribed rank bound to be attained, and here the right radius is allowed to be loose; the left and anchor radii attain their bounds. This construction is deliberately sparse in other cells; the **sum** of missing side capacities easily covers this excess. It is not a violation of the full word-count inequality. A proof must allow distributed missing capacities instead of insist one strip alone reimburses every excess.

The all-size family is checked with exact integer arithmetic for A,a=3..8 and b=4..6 (108 concrete stocks, up to 44 points). The replay prints selected complete integer coordinate lists and rank metrics.

## 3. What remains

Both counterexamples invalidate only particular compensation obligations. The valid additive estimate, the exact canonical lower, and the global two-sided rank separator are unaffected. The stronger distributed deficiency inequality (using the sum of all side deficits, possibly also interior deficits) is a natural unresolved target, not claimed here. No broader conclusion about the general Erdős–Szekeres conjecture follows from these failures.
