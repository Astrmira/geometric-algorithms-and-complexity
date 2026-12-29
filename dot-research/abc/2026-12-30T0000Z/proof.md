# A2 same-point-count: three physical core types with balanced exterior banks

This is a follow-up to A2-balanced-shear-interface. It supplies exact, physically compatible local dual supports for the original unexpanded A, B and H cores with the newly balanced periodic boundaries, under either primary compression direction. C remains separate. No entire-assembly or integer-price preservation claim is made.

## Result

Use the standard nominal lattice templates, actual local arm/port frames, and nominal edit coordinates of main \`paper/geometric-transversals/checks/verify_planar_assembly.py\`. Let the local source set U be all sites of maxnorm at most 500 plus each incident T band's sites with longitudinal coordinate in [500,1000). The outside sources use the appropriate balanced periodic bank from A2-balanced-shear-interface; regular background sources have their four half-weight axial rows. The physical weak comparison key in these templates is

    (D², -d_axis², dx dy),

i.e. choose a positive local shear for either axis; final remaining ties may all be granted as candidate improvements. Then all of these ten cases attain the **full old local source-price objective**:

| Core | Primary axis | Arm markings | Objective |
|---|---|---|---:|
| A | h and v | (1/3,2/3) or (2/3,1/3) | 306 |
| B | h and v | (1/3,2/3) or (2/3,1/3) | 304 |
| H | h and v | (1/3,2/3,2/3) in main's arm order | 1999/6 |

For A, full local historical allocation is mandatory 286 + residual 20, where residual is base 17 plus six ordinary live marks grouped into three complementary pairs. For B it is mandatory 284 + residual 20. For H it is mandatory 609/2 + residual 86/3 (base 23 plus eleven ordinary live marks). The replay computes these values directly from the nominal nearest relations and actual arm types rather than assuming the reported objective.

These are actual retained rows and exact weights, not just numerical LP values. The core can be perturbed by a sufficiently small affine axial compression and shear, followed by a generic tiny site perturbation. Every strictly ordered weak-key comparison is physical and all still-tied competitors have already been granted in the certificate, so breaking them cannot enlarge any candidate sets.

## Independent replay

The companion replay reconstructs the nominal templates from the main edit coordinates, including the full local square of OUTER=5300, and uses a simple exact integer bucket structure and Fraction arithmetic. All ten case files retain literal source and target coordinates and rational row weights. The replay:

- recomputes the source set U, the original nearest-edge source allocation (half a reciprocal mandatory edge at each end, all of a one-sided one), and the ordinary marking budget;
- obtains every candidate directly from squared distance and weak lex keys inside a proven sufficient square;
- sums both endpoints' contributions to each undirected column, then checks the source outside U when present using the transformed balanced bank or regular axial rows;
- checks the outside regular background row disjointness for every relevant neighbor and all outside regular sites up to max support plus 500;
- checks exact equality of the selected row total with the old local price.

Independent totals: 5,572 supported rows, 19,930 candidate occurrences, 14,034 literal loaded columns, 3,196 boundary columns, 12,638 exterior-row membership checks, 9,613 regular background source checks and 853 exterior periodic source checks. The maximum support coordinate magnitude is 1,300; maximum edge coordinate span is 850. All pass.

Use:

    python A2-balanced-three-core-prices-replay.py A2-balanced-shear-interface-data.json A2-balanced-three-core-prices-A-h.json A2-balanced-three-core-prices-A-v.json A2-balanced-three-core-prices-B-h.json A2-balanced-three-core-prices-B-v.json A2-balanced-three-core-prices-H-h.json A2-balanced-three-core-prices-H-v.json

All inputs are included in the new evidence except the existing compatible interface data file.

## Boundaries and next problem

The primary compression axis is whichever local axis is induced by a fixed global compression; either case above is now certified. A core can therefore choose its locally positive shear even if this requires a different global shear sign for a rotated/reflected orientation. The preceding local interface theorem permits same-marking sign changes; actual physical connection of local affine representatives still has to be supplied in a global assembly proof.

The earlier unbalanced-bank local surplus is not counted as extra geometric price. Rebalancing makes A/B/H exactly match their historical allocated targets. The C turn template is still the bottleneck: the analogous fixed balanced-bank weak-three-key trials have deficit 1 (positive shear) or 11/12 (negative shear) under both axes. Separate refined local trials are ongoing; neither these deficits nor the earlier fixed atlas obstruction are asserted to be physical global LP counterexamples. This package closes the missing positive bank-aligned certificate for A/B/H only.
