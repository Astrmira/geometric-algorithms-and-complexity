# Actual thirteen-label all-pairs four-cap witness and exact deletion profile of the old 18-stock

This is a small genuinely physical auxiliary inventory, not a bound below the current unrestricted downward-depth constant. With uniform weights, the maximum downward pair cap cardinality of the explicit thirteen-point stock here is exactly four. Its ratio 4/13 is larger than the known global upper 3/14. It is useful as a true finite macro step for attempted k=4 and single-isolate paid-three constructions.

Start with the earlier 18 actual integer-height labels from the X9 double-clone construction, archived in A4-downward-exact-insertion-corridor. Enumerate all strict downward cap traces of the 18 points using planes through triples and every subset of their tied labels. No three projected labels are collinear and no four ambient labels are coplanar. For one triple, signs of all other labels are exact integer determinant residuals. The noncollinear triple permits arbitrary small affine perturbation assigning its three tied signs independently. Conversely every strict trace has a pointed closed parameter cell in the three-dimensional affine-plane arrangement, with a vertex through a triple, so the enumeration is complete.

For any retained subset S, the traces of S are exactly the intersections with S of the original strict traces. One direction is restriction; conversely a strict cap on S can be perturbed slightly to make the deleted old labels strict too without changing the signs on S. Thus no new unconstrained geometry search is needed for this exact fixed-stock deletion test.

For each retained size m enumerate every subset and count pairs not co-contained in any cap of cardinality at most four. The results are:
|m|number of subsets|minimum uncovered pairs|number attaining minimum|
|---:|---:|---:|---:|
|13|8568|0|384|
|14|3060|2|96|
|15|816|6|8|
|16|153|13|12|
|17|18|22|6|
|18|1|33|1|

An explicit winning 13-stock consists of original indices (0,1,2,3,4,6,8,9,10,11,12,14,16), equivalently bitmask 89951. The companion replay reconstructs its direct independent triple-plane catalogue after deletion, then finds an actual strict cap of cardinality <=4 for each of its 78 pairs. Twenty pairs have no cap of cardinality <=3 in that direct catalogue, proving maximum exactly four. The JSON gives its actual integer coordinates and the three defining labels, strict below mask, selected tied subset, and final strict trace for every one of the 78 pair certificates. In particular numerical near-complete searches are not being mistaken for a physical witness.

The replay executes 12,240 exact macro comparison signs in the base stock, 2,860 in the fresh 13-stock, and exhaustive deletion histograms. It does not assert nonexistence of arbitrary 14- or 15-point all-four-cap stocks; the negative results concern only retained subsets of these fixed 18 coordinates. Nor does the existence of an all-four-cap stock by itself supply tangent directions for an improved weighted asymptotic construction.