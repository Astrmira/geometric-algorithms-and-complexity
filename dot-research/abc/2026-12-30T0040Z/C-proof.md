# A2 original C turn: same-count exact local fractional price by a local primary displacement

The former local C deficit under globally affine compression/shear is removed by changing the **first** infinitesimal displacement at 74 actual sites of the original template, not adding a port or merely selecting a favorable tie order. This is compatible with the balanced periodic exterior banks from A2-balanced-shear-interface and the A/B/H local certificates from A2-balanced-three-core-prices.

## Precise local result

In the standard nominal C template of main, let the source patch be every site of maxnorm at most 500 plus its two T bands' sources with longitudinal coordinate in [500,1000). This gives 156 sources. The original historical allocated mandatory price is 276 and the residual price is 21 (base 18 plus six ordinary live marks), total 297. With the balanced periodic exterior and regular outside axial banks, four strict-refinable actual comparison fields attain this **same local dual objective** 297:

| primary axis | arm marking in main C order | local field |
|---|---|---|
| h | (1/3,2/3) | explicit h field 1 |
| h | (2/3,1/3) | explicit h field 2 |
| v | (2/3,1/3) | reflection of field 1 |
| v | (1/3,2/3) | reflection of field 2 |

Two named JSON data files contain the literal 74 point-displacement pairs for each case, its fourth-level vector, and all weighted row supports. No random-generator outcome is needed for verification. Discovery considered locally realized first-order fields; these are the two retained explicit successful fields.

For a nominal point p, let J(p) be its named integer displacement from the data, or zero outside the listed 74 labels (precisely the nominal sites of maxnorm at most 400). Define for a fixed primary axis, shear sigma=+1 and listed vector e:

    W1(p)=-(compressed coordinate of p) e_axis + J(p)
    W2(p)=(p_y,0)
    W3(p)=e ||p||².

The relevant weak key for the candidate p at target t with d=p-t is

    ( ||d||², d dot (W1(p)-W1(t)), dx dy,
      (e dot d)(||p||²-||t||²) ).                       (1)

The keys are actually realized, on any finite stock, by p' = p+epsilon³ W1(p)+epsilon⁴ W2(p)+epsilon⁵ W3(p) for all sufficiently small positive epsilon. Indeed each key after the first is a linear distance correction in its own successive scale and all quadratic interactions start at epsilon⁶. All still-tied competitors are admitted in our lower-bound rows, so a further sufficiently tiny generic perturb can make all unordered pair distances distinct while keeping the certificate. Reflection is as follows.

The standard nominal C template is invariant under R(x,y)=(-y,-x), interchanging its ordered arms. This sends h compression to v, preserves dx dy, changes W2=(y,0) into (0,x) with the same third key, and sends the fourth vector (0,1) to (-1,0). In addition reflecting every named W1 offset and every support row transforms the first local case to the corresponding v case with its arm markings exchanged. At the arms the balanced exterior supports match exactly in their common longitudinal/transverse frame. Thus these are actual reflected coordinate fields, not arbitrary row relabelings.

## Exact independent replay

The companion no-optimizer Python replay reconstructs the C geometry, both inside source regions and exterior banks. It checks the complete set of variable local offsets against the true 74 nominal sites, and independently computes every actual candidate from (1), including remaining equality. It recomputes the old mandatory and live mark allocation, sums support weights, checks all undirected columns with the exterior source load, and checks directional regular-row disjointness for all background sources in the relevant finite neighborhood.

Four cases, total:

- 1,882 supported rows;
- 6,562 candidate occurrences;
- 5,186 loaded undirected columns;
- 1,032 boundary columns and 4,088 exterior row membership checks;
- 3,684 regular-neighbor source disjointness checks, 292 periodic sources.
- Every case has objective exactly 297; the maximum support-coordinate magnitude is 1,200 and maximum edge coordinate span 650.

The first h field uses 468 rows and the second 473. The v copies have exactly the same counts through the explicit reflection.

Replay command:

    python A2-C-primary-field-same-count-replay.py A2-balanced-shear-interface-data.json A2-C-primary-field-same-count-h.json A2-C-primary-field-same-count-v.json

## What this changes

The balanced-bank globally affine C trials had a deficit of at least 1/2 even after many ordinary quadratic shear refinements and changes to the central chain lengths. Those were only method deficits, not geometric counterexamples. The actual local primary field (1) closes the bottleneck in both markings and both axes; the earlier arbitrary-boundary charge concern is checked with the same balanced exterior banks used in the other new packages.

Together the C, A/B/H and shear-interface results give all the necessary *positive local fractional certificates* for a same-count original planar assembly when core neighborhoods and the connecting straight stretches are sufficiently separated. A separate global physical interpolation is still needed to match their affine representatives on one set of coordinates. This note by itself does not assert global fractional price preservation or the original integer optimum.
