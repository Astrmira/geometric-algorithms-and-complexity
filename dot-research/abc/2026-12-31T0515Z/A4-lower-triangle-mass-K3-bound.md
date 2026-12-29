# A4: quantitative K3 upper bound by mass above one lower projected triangle

Use the same inversion chart p=(Y/X,Z/X,1/X) for positive LP support in a common open hemisphere X>0, but **do not** assume these sites are lower-hull vertices. Let μ be their probability distribution normalized by total fractional cover W. Fix any triangulation of the lower convex hull of the chart cloud using its lower vertices, whose projections triangulate the projected convex hull (full 2D projection). For a projected open triangle Δ of that triangulation define B_Δ=μ({p:proj(p)∈int Δ}), B=max B_Δ. Let θ be the total probability weight of chart sites that are not lower-hull vertices. Then B≤θ and whenever K≥3,
                          3/W≤2+B≤2+θ.
In particular for K=3 this is an upper bound on the true ratio under the given feasible LP support. The statement depends on the geometry of support and the selected projection; it does not solve the unrestricted fixed-K3 extremum.

Proof: if W≥3/2 the inequality is automatic. Otherwise any three actual target rows in the chart have a common positive support point, because each row excludes at most absolute weight W−1. All these rows are downward halfspaces. The argument of A4-planar-projection-lower-hull-K3-sharp-two (sections 1–2) finds a point common to all rows on a lower-hull triangle. If the common point is on a triangulation edge (or if projection has dimension≤1), then two support sites cover all rows, contrary to K≥3. Thus it is strictly inside a lower triangle. For each pair of its vertices choose an actual row missed by both. Their three affine evaluation rows form a matrix with diagonal positive, offdiagonal nonpositive, and the positive barycentric vector mapped strictly positive. Scaling its columns by that barycentric vector gives a strictly diagonally dominant M-matrix, whose inverse is nonnegative with positive diagonal. The joint intersection of these three rows with the actual positive support has absolute weight at least W−3(W−1)=3−2W. For every included support p, downward projection to the lower triangle's plane only increases all three row scores; multiplying these strictly positive plane scores by the M-matrix inverse shows that the plane point has all three barycentric coordinates positive. Hence every such support p projects strictly inside that one Δ. We get B W≥3−2W, or 3/W≤2+B.

For B≤θ, if a support point projects in int Δ and is on the lower graph, it lies in the strict interior of a convex combination of the vertices of this triangle, hence is not a convex hull vertex. A point above the lower graph is also not a lower vertex. This proves the inclusion. The result holds for every such triangulation and every hemisphere chart, so one may take the infimum of B over these choices. For projected dimension≤1, whenever W<3/2 the two-vertex argument shows K≤2 outright; our stated bound remains valid with B=0 under K≥3.

## Exact mass control on the earlier four-cluster family
An independent replay constructs that family's actual rational support and chart; it enumerates every projected noncollinear triple and validates supporting-lower-plane orientation with BigInt 4×4 determinants, plus strict projected-interior membership by 3×3 determinants. It checks all actual coverage signs as well. In banks m=1,2,3,4,5,8,12 there is exactly one lower supporting triangle (hence no triangulation ambiguity), and its projected interior contains all but its three core vertices, with B=(4m−3)/(4m). Observed exact lower-face values and mass certificates:
[
 {
  "m": 1,
  "lowerMass": {
   "faces": 1,
   "comparisons": 4,
   "best": 1,
   "tri": [
    0,
    1,
    2
   ],
   "cert": [
    3
   ],
   "normalized": "1/4",
   "required": "-1/2"
  }
 },
 {
  "m": 2,
  "lowerMass": {
   "faces": 1,
   "comparisons": 78,
   "best": 5,
   "tri": [
    1,
    3,
    5
   ],
   "cert": [
    0,
    2,
    4,
    6,
    7
   ],
   "normalized": "5/8",
   "required": "-1/8"
  }
 },
 {
  "m": 3,
  "lowerMass": {
   "faces": 1,
   "comparisons": 360,
   "best": 9,
   "tri": [
    2,
    5,
    8
   ],
   "cert": [
    0,
    1,
    3,
    4,
    6,
    7,
    9,
    10,
    11
   ],
   "normalized": "3/4",
   "required": "0/1"
  }
 },
 {
  "m": 4,
  "lowerMass": {
   "faces": 1,
   "comparisons": 1040,
   "best": 13,
   "tri": [
    3,
    7,
    11
   ],
   "cert": [
    0,
    1,
    2,
    4,
    5,
    6,
    8,
    9,
    10,
    12,
    13,
    14,
    15
   ],
   "normalized": "13/16",
   "required": "1/16"
  }
 },
 {
  "m": 5,
  "lowerMass": {
   "faces": 1,
   "comparisons": 2360,
   "best": 17,
   "tri": [
    4,
    9,
    14
   ],
   "cert": [
    0,
    1,
    2,
    3,
    5,
    6,
    7,
    8,
    10,
    11,
    12,
    13,
    15,
    16,
    17,
    18,
    19
   ],
   "normalized": "17/20",
   "required": "1/10"
  }
 },
 {
  "m": 8,
  "lowerMass": {
   "faces": 1,
   "comparisons": 13360,
   "best": 29,
   "tri": [
    7,
    15,
    23
   ],
   "cert": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31
   ],
   "normalized": "29/32",
   "required": "5/32"
  }
 },
 {
  "m": 12,
  "lowerMass": {
   "faces": 1,
   "comparisons": 60768,
   "best": 45,
   "tri": [
    11,
    23,
    35
   ],
   "cert": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47
   ],
   "normalized": "15/16",
   "required": "3/16"
  }
 }
].
For m≥4 these banks have >2 ratio; the mass bound correctly permits it, but is far from tight there. This is a control of the structural parameter, not an assertion that the known construction saturates the quantitative strengthening. Sharpness at B=0 was independently proved by the modified three-cluster family.
