# A2 same-point-count: balanced periodic banks and a real shear-sign interface

## Result and limit

This supplies new local geometric freedom in the original, unexpanded straight T strip of main's planar strict-navigation stock. The previous joint-atlas obstruction enforced a single global affine/shear order and a particular source allocation. Here we can actually reverse the shear sign along a straight strip while paying exactly the same dual objective for the four-period interface. We also balance the directional horizontal row weights at the boundary so reflection cannot silently change the row charge.

**Precise local theorem.** Take the infinite nominal tooth strip: retain every point of the 100-grid except y=0 and place one tooth at (100j+50,65) for every integer j. The five band types in a period are (0,-200),(0,-100),(0,100),(0,200),(50,65). Fix either a horizontal or vertical primary compression and a marking p=1/3 or 2/3. Either order of opposite shear signs can be used on the two sides of a four-period patch j=-2,-1,0,1. There are actual arbitrarily small coordinate perturbations with the prescribed weak-comparison upper sets for the rows, and nonnegative rational weighted rows with objective 36 in this patch, matching compatible full-price periodic exterior banks at both ends. All columns between two band points have total load at most 1; columns with one band and one regular outside point have band load at most 1/2, leaving the other endpoint its directional regular-background allowance.

The result covers all 8 combinations (two compression axes, two sign-reversal directions, two equal end markings). It does not assert full same-count price preservation for the entire assembly or arbitrary mismatched p at the two ends. Integer preservation remains separate from a fractional dual lower bound.

## 1. Balanced periodic bank

Earlier periodic banks assigned one horizontal row of weight 1 toward one of the adjacent horizontal lattice directions at each of the three types y=-200,-100,200 under horizontal compression. At an interface, reflecting this bank reverses those three rows even though a similarly optimal period bank could have used the other orientation. Confusing these produces an apparent boundary surplus or deficit.

The new banks replace each of those unit horizontal row weights by 1/2 on the left-neighbor target and 1/2 on the right-neighbor target. All other rows remain as in the earlier atlas. Under vertical primary compression the banks already have that symmetric directional allocation. Exact verification shows all 12 banks (h+/h-/v+/v-, p=1/3,1/2,2/3) retain their five source totals

    2, 3/2+p, 2, 3/2, 2-p,

hence objective 9 per period. Each minus bank is now exactly the reflection of the corresponding plus bank, including the directional row weights.

For the periodic verification, every candidate edge is translated so the lexicographically leftmost endpoint has x in [0,100). Contributions from the two distinct source endpoints both count in this same undirected edge orbit. No nonzero horizontal translation can interchange the two endpoints of a fixed finite edge, so one representative source per type suffices. Caps 1 and 1/2 are checked against the exact candidate sets, including all remaining equalities as possible improvements.

## 2. Actual piecewise perturbation

In local coordinates write d=a-b for a candidate-to-target displacement. The signed field for reversal order sigma in {+1,-1} is

    U(x,y) = (sigma * y, 0) for x<0,
             (-sigma * y, 0) for x>=0.

For a horizontal (vertical) primary compression, use a small diagonal L compressing x (y). For the two residual deficient cases, also use V(x,y)=(0,x²+y²); all other cases use V=0.

On any finite portion of the nominal strip this is a genuine coordinate perturbation: set

    F(a) = L a + eta L^{-T} U(a) + zeta L^{-T} V(a),

with compression first, eta sufficiently smaller, and eta² << zeta << eta when V is used. If V=0 the last term is omitted. In comparing two squared distances at the same target b, the lexicographic order through the four required levels is therefore

    ( ||d||², -d_axis², d_x (U_x(a)-U_x(b)),
      (e dot d)(||a||²-||b||²) ),                       (1)

where e=(0,1) when V is used, e=(0,0) otherwise, and axis is the compressed coordinate. Indeed the primary squared difference uses the exact factor (1-delta)²; the cross terms linear in eta and zeta are respectively 2eta d dot (U(a)-U(b)) and 2zeta d dot (V(a)-V(b)), because of the L^{-T} compensation. The remaining terms are quadratic in eta,zeta. For example choose eta after a sufficiently small nonzero delta, and zeta=eta^(3/2) when comparing fourth keys. Finitely many strict signs in (1) persist. When the keys still tie, grant **all** such candidates as improvements, making our row lower certificates valid under every further sufficiently tiny generic perturbation. Thus all unordered distances can finally be made distinct without adding points. The field can be discontinuous between the sampled sites; there is no assumption of a continuous global deformation in this local claim.

## 3. Full four-period interfaces

For each case, all patch support rows (source, literal target, rational weight) are retained in the companion data. Only patch source periods -2,-1,0,1 are changed from the periodic bank; every exterior source uses the appropriate balanced bank. The stated patch objective is 36 for every case. The following two cases need the fourth key in (1):

    horizontal primary, sigma=-1, p=2/3;
    vertical primary,   sigma=-1, p=2/3.

That is, a negative-to-positive shear reversal at the larger marking. In the original weak three-key local finite search with fixed balanced exterior banks, both yielded only 215/6 (deficit 1/6); the actual fourth-order positive-y quadratic field closes it. The other six cases already use the weak three-key comparison at full price. No general impossibility is inferred from a failed restricted row search.

The independent replay reconstructs every candidate from the actual infinite strip geometry. For a row (s,t), a weak competitor u has ||u-t||<=||s-t|| and hence ||u-s||<=2||s-t||; an exact integer square box suffices. For the exterior periodic rows the maximum source-target radius is below 224. Exterior rows whose candidates might be affected by the shear step have sources within twice this radius of the step and all their candidates within four times this radius. The retained patch rows have a checked coordinate candidate span at most 400. Thus periods -12 through 11 suffice to verify all columns at the actual interface, including outside-to-outside pairs. Farther exterior edges have both endpoints, and all relevant row-target coordinates, on one affine side and revert to the periodic weak bound; any extra fourth level only removes tied candidates. Every patch column touching an exterior band endpoint has its *entire* exterior source period checked. There is no missing far competitor.

Every regular outside source (y-grid magnitude at least 300) uses weight 1/2 on the four axial neighbor targets. Under the primary compression, the two rows in that axis can only use same-axis forward/backward points respectively; the other two rows have strictly positive/negative displacement in their own axis respectively. These four candidate sets are disjoint, even if remaining ties are granted. Teeth at y=65 cannot create a candidate within the 100-unit target radius from these regular background sources (their nearest such target is y=200, distance at least 135). Thus each regular endpoint contributes at most 1/2 to any incident column, exactly the allowance reserved in the band certificates. The fact that the primary compression has not changed direction anywhere is important.

The four-period patch has 20 band sources. No particular original row-allocation vector is imposed at these interior sources; only the total objective and all actual columns are preserved. This extra local freedom distinguishes the present result from the earlier fixed-period joint-atlas LP.

## 4. Independent replay totals

The companion Python replay uses only exact integers and Fraction arithmetic; no numerical optimizer, repository files, or precomputed candidate memberships. It checks:

- 12 balanced uniform banks, 220 weighted rows, 792 candidate occurrences, 556 orbit column capacities, and exact equality between each minus bank and the corresponding reflected plus bank.
- 8 same-marking interfaces, 507 supported local rows, 2,007 local candidate occurrences, 10,600 exterior candidate occurrences, 8,968 literal undirected column capacities; all eight have total patch objective 36.
- Maximum periodic and patch coordinate spans 365 and 400 respectively, and direct finite support bounds for the infinite nominal strip.

The data records all literal rows; the stats file records the independent replay result. Support discovery used a finite local LP followed by exact rational reconstruction; the retained proof is entirely the positive rational dual support and exact candidate/capacity check.

## 5. Next genuine open issue

Rebalancing the banks changes local core-boundary allocations, so earlier surplus results using one-directional horizontal banks cannot simply be added to these full interfaces. The full assembly still needs a common geometric perturbation across all core neighborhoods, exact core supports under the **balanced** banks, and checked local-to-global boundary capacity (including actual frame/reflection and marking parity). If one uses differing affine representatives of the same second-order shear sign, they must be physically connected, not merely assigned to local rows. The present theorem discharges the same-marking sign-reversal interface in local strip coordinates; it is not a claim that every possible composition or the global integer optimum has been solved.
