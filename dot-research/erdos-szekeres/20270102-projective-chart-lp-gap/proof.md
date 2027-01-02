# A genuine projective chart-cover integrality and incompatible-packing gap at nine points

Consider the actual integer planar stock

    (18,61), (-49,69), (-36,8), (-17,-23), (-30,61),
    (41,40), (-64,3), (74,38), (-9,-47).

For a represented projective stock in general position, an affine chart sign region is specified by signs of a nonvanishing linear functional on all homogeneous representatives, modulo simultaneous sign reversal. Of the nine points above all 84 triple determinants are nonzero. Such a stock has exactly (9^2-9+2)/2=37 sign regions, since the functional directions' sphere arrangement of nine great circles is simple; each strict sign region is convex on the sphere and opposite regions are paired. Each reported region has an explicit rational/integer linear functional from the sweep enumerator projective.py, and the checker verifies every functional value has precisely the specified sign.

For each five-label subset W, its chart-cover cylinder C(W) is the set of those charts in which W becomes a genuine convex pentagon. Any five distinct projective points with no three collinear lie on a nondegenerate real conic, so are convexifiable in some chart. The checker here does not rely solely on this general fact: for each of the 37 actual charts it explicitly computes the complete transformed rational coordinate stock, then independently checks the planar convex hull of every one of the 126 five-subsets. These 4,662 actual hull tests also match the exact quartet-parity formula: the product of four triple-orientation signs on a quartet is positive iff the actual affine quartet is convex, and under changing to chart mask s it is multiplied by the product of the four selected point signs. Each five-set is convex iff every quartet is convex. All 126 cylinders are nonempty and distinct, and their union is all 37 actual charts.

Define K to be the minimum cardinality of a family of five-subsets with chart cylinders covering all actual charts. Define F as the fractional cover optimum: nonnegative weights x_W, with sum_{W:j∈C(W)} x_W>=1 for every actual chart j, minimizing sum_W x_W. Define P as the maximum number of actual charts which are pairwise incompatible, meaning no one five-subset is convex in two of them (equivalently each cylinder contains at most one member of that chart family).

**Theorem.** For this explicit real stock,

    P=6,    F=13/2,    K=7.

All three quantities are strictly separated. In particular chart-cover fractional relaxation and pairwise incompatible packing need not coincide with an actual smallest chart-cover certificate, even in the planar projective rank-three class at the exact ES(5) threshold of nine points.

## Integer upper and exact fractional optimum

The seven actual five-subsets in gap.json (listed as witnesses) cover all 37 charts, establishing K<=7. The same file gives a feasible nonnegative fractional primal assignment using 11 nonzero rational weights, each 1 or 1/2, of total 13/2. Every chart's incident weight sum is at least 1, checked individually and exactly. Thus F<=13/2.

For the lower bound, assign nonnegative dual weight to ten chart indices (charts ordered by canonical negative-label bit masks as in gap.json). The positive weights are

    chart index : weight
      2 : 1
      5 : 1/2
     11 : 1/2
     12 : 1/2
     18 : 1/2
     19 : 1/2
     27 : 1/2
     29 : 1
     30 : 1/2
     36 : 1.

Their sum is 13/2. For each one of the 126 possible five-subsets the total weight of actual charts in its cylinder is at most 1, checked exactly from the independent actual transformed convex hull data. Therefore for any feasible fractional cover x,

    13/2 = sum_j y_j <= sum_j y_j sum_{W:j∈C(W)} x_W
         = sum_W x_W sum_{j∈C(W)} y_j <= sum_W x_W.

This proves F>=13/2 and hence equality; since an integer cover has integer mass, K>=ceil(13/2)=7. Together with the explicit seven cover, K=7. No numerical LP solver is a premise; the stored rational primal and dual certificates alone suffice.

## Exact incompatible packing

The six chart indices 0,2,18,29,30,36 form an explicit pairwise incompatible family. For every five-subset its chart cylinder contains at most one of these six indices, as checked across all 126 cylinders from actual rational hulls. Thus P>=6. Conversely every pairwise incompatible chart family J has each cylinder covering at most one member. Sum the coverage constraints of the feasible fractional primal over J: |J|<=sum_W x_W |J∩C(W)|<=sum_W x_W=13/2. So P<=floor(13/2)=6. This proves equality without exhaustive clique optimization.

All chart indices and weights refer to the exact integer mask list (canonical label0 positive) in gap.json, not arbitrary abstract signs. Every chart individually already has at least one real convex pentagon, as expected from ES(5). The gap concerns compression of the full set of projective chart witnesses into one cover, not failure of the classical ES existence theorem, and not evidence against fractional methods in general. It specifically prevents an unconditional equality between one-per-chart integer covers, their fractional relaxation, and disjoint-chart packing lower bounds. It also shows the previously observed exact packing-cover equality for the Kgomo33 fixture was genuinely special.

`python verify.py` replays the entire result using standard-library exact rational geometry and exact certificate arithmetic. The original discovery used an LP solver to locate the weights and exact finite search for candidate covers, but the frozen proof uses no solver or floating calculation.
