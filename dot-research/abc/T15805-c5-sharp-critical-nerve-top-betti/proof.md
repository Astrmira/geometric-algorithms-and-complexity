# Exact maximal top Betti of finite ordinary sharp-threshold nerves

Status: analytic proof; independently verified prerequisite local absolute model and positive-flat axis theorem. Independently audited before archival. This is an ordinary-ball geometric extremal problem, not the usual unrestricted ambient Čech of point samples or the original H(16,3) finite trace number.

## Theorem

Take an arbitrary nonempty closed A⊂R^d of reach at least τ>0 and n actual closed Euclidean ball labels B(c_i,R_i), each satisfying
 R_i² <= τ²+(τ−dist(c_i,A))².
Let N be the ordinary nerve of their intersections with A (discard empties). Then for every d>=3,
  β_{2d−2}(N;Z) <= binom(floor(n/2)−1,d−1),              (1)
interpreting the RHS as zero whenever floor(n/2)<d. For each n>=2d this is attained by actual distinct ordinary balls on a single sphere. Thus the maximum is exact for every n and d>=3. For n<2d zero is attained trivially.

The bound is an ABSOLUTE nerve top Betti statement; the center-resolved cofiber has the same top-degree bound for d>=3 because that degree is above d.

For d=2 the correct asymptotic leading value differs:
  max β_2(N;Z) = 2n/3 − Θ(sqrt(n)),                     (2)
where the maximum is over the same class. The proof below gives both bounds with actual closed Euclidean balls and compact positive-reach supports. This is an asymptotic statement, not an exact finite planar formula.

## 1. Reduction to real full-dimensional exceptional spheres

The prior absolute model (T15730 (absolute critical nerve filling)) gives N≃U^+ with a local nerve N_z attached at each actual exceptional center z, where U^+ is a compact locally contractible subset of R^d obtained by filling the full contact spheres with actual disks. Its integral homology vanishes in degrees >=d by Alexander duality and the universal coefficient theorem (compact ANR). A center with full-contact span k≤d has local homotopy dimension <=2k−2 (k=1 handles degree0 separately); hence only k=d can contribute to degree 2d−2 for d>=2.

At each contributing full center z, the full Euclidean sphere S(z,τ) lies in A, dist(z,A)=τ, and every active label obeys
 |c_i−z|=e_i=τ−dist(c_i,A)∈[0,τ],
 R_i²=τ²+e_i².
The local hemisphere nerve is conical if any active e_i=0. Otherwise its top Betti, by the earlier positive-flat axis theorem, is the absolute Möbius number of the ordinary vector matroid of its **actual antipodal normal axes**, provided they span R^d, and zero otherwise. In particular a contributing center has m_z>=d distinct such axes. Its rank contribution is bounded by
 B(m_z)=binom(m_z−1,d−1).
Indeed the matroid Whitney broken circuit theorem counts no-broken-circuit bases, and all NBC bases of full rank contain the least element in the chosen ordering, giving at most the displayed number. The uniform vector matroid achieves equality (all d-sets containing the least element are NBC). In rank two the exact rank is m_z−1. For reference, the geometric-lattice/Möbius connection and top-axis reduction were proved in T15615 (positive-flat topology); the NBC count is the classical Whitney broken circuit theorem (the usual alternating coefficient count).

Different contributing full centers have Euclidean distance at least 2τ: if 0<|z−w|<2τ, the point z+τ(w−z)/|w−z| of the full contact sphere at z would lie strictly inside the empty open radius-τ ball at w, contradiction. A ball label active at two such centers must have its center c equal to their midpoint, distance exactly τ from both, and radius sqrt(2)τ. It cannot be active at a third contributing center, because three points on the same radius-τ sphere about c cannot have all pairwise distances >=2τ. Two such centers therefore share at most one distinct physical ball label.

Repeated physically identical balls can be removed without changing nerve homotopy: the map collapsing duplicate vertices is a simplicial homotopy equivalence by contiguity of the lifted identity, since their restricted sets coincide. Thus we may assume distinct physical balls in the upper bound (and increase the bound back to original n by monotonicity).

For each contributing center choose one label in each of the two opposite orientations of each of its m_z axes. These are 2m_z distinct labels at the center. Across centers each selected physical label is used at most twice, and any pair of centers can share at most one label, by the preceding actual geometry.

## 2. Exact upper bound in dimensions d>=3

If there is no contributing center, the upper bound is immediate. Otherwise let M=max m_z, choose one maximizing center z*, reserve its 2M selected labels, and let q=n−2M≥0, r=floor(q/2). The target (1) is B(M+r).

For any other contributing center, at most one of its selected labels is reserved, so 2m_z<=q+1 and m_z<=m:=min(M,floor((q+1)/2)). In particular if m<d no other center contributes, and B(M)<=B(M+r) suffices. Suppose m>=d. Write T=sum_{z≠z*} m_z and t for the number of other contributing centers. The selected labels of these centers have total multiplicity 2T. Each of q unreserved labels can occur at most twice, and each such center uses at most one reserved label. Therefore
 2T <= 2q+t <=2q+T/d,
so T<=a q with a=2d/(2d−1).

For integers x>=d the ratio B(x)/x is nondecreasing: for all x>=d,
 [B(x+1)/(x+1)]/[B(x)/x]=x²/[(x+1)(x−d+1)]>=1,
because x²−(x+1)(x−d+1)=(d−2)x+d−1>0. Hence the entire contribution of the other centers is at most a q B(m)/m.

For d>=4, q<=2r+1 and m>=d imply r>=d−1. Thus
 a q/r <= a(2+1/(d−1)) = 2d/(d−1) <= d−1.
By telescoping Pascal's identity,
 B(M+r)−B(M) >= r binom(M−1,d−2)
 = r(d−1)/(M−d+1) B(M)
 >= r(d−1) B(M)/M
 >= a q B(m)/m.
Adding the contribution B(M) of z* proves (1).

For d=3, B(m)=(m−1)(m−2)/2, so a q B(m)/m <= (3/5)q(m−2). Here m>=3 implies r>=2, q<=2r+1<=(5/2)r, and M>=m, r>=m−1. The required gap is
 B(M+r)−B(M) = r(2M+r−3)/2 >= r(3m−4)/2,
which is at least (3/2)r(m−2), bounding the other centers' contribution. This completes all d>=3. If n<2d there could not be any contributing center in the first place.

## 3. Exact sharp realization

Let A=S(0,τ) be the whole radius-τ sphere in R^d. Its reach is τ. Choose m=floor(n/2)>=d real lines through 0 in uniform matroid position (e.g. normalized Vandermonde vectors (1,t,...,t^{d−1}) at m distinct t), both directions u on each line, and a fixed e∈(0,τ]. For each selected unit u take the physical closed ball centered at −e u with radius sqrt(τ²+e²). Its distance to A is τ−e, so it meets the sharp threshold exactly. On A the restricted intersection is precisely the closed hemisphere <p,u><=0. Thus the actual ordinary nerve is the ample antipodal big constellation complex and has top rank B(m), by the prior geometric-lattice theorem. All physical balls are distinct. If n odd, add one more actual physical ball in the same selected direction but different e∈(0,τ], whose restricted set is identical; adding a duplicate restricted vertex leaves the nerve homotopy type unchanged. For n<2d one may choose any n distinct sufficiently small ordinary balls meeting a convex A, and the maximum is zero by the upper bound.

## 4. Planar upper bound

Now d=2, and t denotes the number of contributing full circular centers. If t=0 the top rank is zero. At each center it is exactly m_z−1 with m_z>=2; write M=sum m_z, so the entire top rank is β=M−t.

Choose one label for each oriented selected axis as in §1. Between contributing centers make a straight contact edge whenever a chosen physical label is shared. This is a simple subgraph of the planar penny graph of mutually interior-disjoint congruent radius-τ disks, with e edges, one per reused label. The graph is planar in the actual center placement: two crossing length-2τ edges would give endpoints of different edges whose distance is strictly less than 2τ (choose the shorter of the two arms to the crossing on each edge), contrary to center separation. Collinear proper overlap likewise forces endpoint distance <2τ unless the edge is identical. Edge segments cannot pass through another center. For a degree-one isolated edge this convention is harmless.

The number of distinct selected balls is exactly 2M−e<=n, and e<=M by bounded multiplicity. Thus β<=n−t and β<=n/2+e/2−t.

We use a self-contained perimeter correction e<=3t−sqrt(t), sufficient here. For a connected component with t_j>=2 vertices let b_j be the length (number of edges, counting repeated traversals) of its outer boundary walk. Euler and all bounded face lengths >=3 give e_j<=3t_j−3−b_j. Indeed a connected plane simple graph has sum of face degrees=2e_j, and a bounded face of degree below 3 would require a loop or a parallel edge, or only a doubled bridge which cannot bound a face; bridges on face boundaries may increase degrees but not lower below 3. Also the outer walk contains all convex hull extremes, so its Euclidean length 2τ b_j is at least twice the diameter of the center set: choose extreme diameter endpoints, both visited by the closed walk, with each intervening path at least their distance. Hence the center set is in a disk of radius τ b_j about any of its centers. The t_j disjoint open radius-τ disks lie in a disk of radius τ(b_j+1), so t_j<= (b_j+1)^2. Consequently e_j<=3t_j−2−sqrt(t_j). This inequality also holds for a singleton, where both sides are zero. Summing and using sum sqrt(t_j)>=sqrt(t) gives the claimed weaker bound.

It follows that
 β <= min(n−t, n/2+t/2−sqrt(t)/2).
For large n, put a0=1/(4sqrt(6)). If t>=n/3+a0 sqrt(n), the first bound gives deficit at least a0 sqrt(n) from 2n/3. If t<=n/6, the second gives β<=7n/12, a linear deficit. Otherwise n/6<t<n/3+a0 sqrt(n); the second gives deficit at least (1/(2sqrt(6))−a0/2)sqrt(n)>=a0 sqrt(n). This proves the upper half of (2), with an explicit positive constant.

## 5. Planar lower bound by actual triangular-lattice cavities

Fix τ=1 by scaling. In the triangular lattice with nearest-neighbor distance 2 take the regular hexagonal patch of integer axial radius s≥1:
  L_s={(i,j)∈Z²: max(|i|,|j|,|i+j|)<=s},
  z_{ij}=(2i+j,sqrt(3)j).
There are t=3s(s+1)+1 sites. The tangent nearest-neighbor edges use steps (1,0),(0,1),(1,−1) and negatives. In each of the three unoriented directions there are 2s+1 parallel rows, each a nonempty interval of equally spaced sites, so the number of edges in that direction is t−(2s+1). Thus e=3t−3(2s+1)=9s²+3s.

Let A be a closed disk containing all radius-one site disks strictly in its interior, with every site's open unit disk removed. This compact set has reach at least 1: inside any removed open disk there is a unique radial nearest point on its boundary except at its center (distance 1), because no other A point is closer than that boundary; different removed open disks have disjoint interiors and each entire boundary lies in A. Outside the enclosing disk radial projection to its complete boundary is unique. Points of A project uniquely to themselves. Thus all points of ambient distance <1 have unique projection, with actual equality at site centers. Tangential meetings of cavity boundaries cause no failure of this argument.

At every site choose both orientations of each of the three nearest-neighbor axes. For each oriented unit vector u along such an axis, use the actual ordinary ball centered at z+u with radius sqrt(2). Its center lies on A. If z+2u is another site, the same ball is chosen by that neighbor in the opposite direction, so count it only once. Otherwise it is unshared. Coincident choices between distinct sites can occur only at a common unit sphere boundary point, forcing tangent site distance 2 and the above neighbor relation. Consequently n_s=6t−e=9s²+15s+6 distinct physical balls. Each obeys the sharp center-distance threshold exactly, since dist(c,A)=0.

At any site z its six chosen ball sections on the entire contact circle S(z,1) are exactly the six hemispheres with the three antipodal normal axes. The opposite pair intersects in two actual antipodal contact points (directly: add the two squared inequalities centered ±u to force |p−z|²<=1; points of A have |p−z|>=1), establishing the site as an exceptional center of the absolute model. Every active label at z has its center exactly distance 1 from z by the equality relation in §1, hence is either one of its own six or selected by a tangent neighbor at that same midpoint. There are no extra active normals. Its local top Betti is exactly 3−1=2. Other exceptional centers if present cannot decrease absolute top homology. Hence β₂>=2t and
 2n_s/3−2t =4s+2.
For any sufficiently large integer n choose maximum s with n_s<=n; the gaps n_{s+1}−n_s=18s+24 are O(s), so β₂>=2n/3−O(sqrt(n)). Pad with distinct ordinary tiny balls whose restricted sets are singletons or add extra distinct small balls sufficiently far away by placing them around a separate compact convex component at large distance, if distinct additional labels are required. More directly, choose any point on the enclosing outer circle far from all previous physical balls, and n−n_s tiny distinct concentric balls there: their new restricted intersections are nested contractible caps entirely disjoint from previous U by choosing enclosing radius initially large enough. They form a separate simplex with no effect on top rank, each satisfies R_i<=1. This yields the asserted lower half and final asymptotic extremum.

## Scope

The proof uses the sharp closed weighted reach threshold and exact absolute geometric filling model. It is not the usual ordinary Čech complex of unconstrained point stocks in R^d, whose homotopy dimension is very different. All physical balls and supports in the sharpness constructions are genuine Euclidean ones. No new unrestricted H(16,3) closure is claimed.