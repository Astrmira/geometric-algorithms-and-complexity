# C1: fixed-scale deep planar and linear full ball traces have linear strong nets

This is an arbitrary-threshold local result about **full traces**. It does not follow from, and does not replace, the exact rich-circle/line carrier theorem at k >= C N^(1/3): the latter allows other hits, whereas here every hit must lie in one plane or line. The scale and depth hypotheses below are essential for this proof. No unrestricted all-threshold C1 bound is claimed.

## 1. Two exact half-ball inclusions

Let P be a finite set of N distinct points of R^3. We use open query balls B(c,R); the closed-ball analog holds by retaining strict interior margin in the auxiliary local regions.

**Planar depth.** Suppose the affine plane H meets B in an open planar disk with center c_H (orthogonal projection of c) and radius R_H, and c=c_H+h n for a unit normal n. If p is a planar hit whose disk clearance is at least d, i.e. ||p-c_H|| <= R_H-d, then every y=p+u+zn with u tangent, ||y-p|| < d, and hz >= 0 belongs to B. Indeed,

  ||y-c||^2 = h^2 + ||p-c_H||^2 + 2(p-c_H)·u + ||u||^2+z^2 - 2hz
              <= h^2 + (||p-c_H|| + ||y-p||)^2 < h^2+R_H^2 = R^2.

When h=0 the entire small open ball around p qualifies, and one can choose either half. All distances and inequalities are independent of the vertical displacement of c.

**Line chord.** Suppose B contains two distinct points p_-,p_+ on a line, whose midpoint is m and half-separation is a. Write c=m+bu+h, where u is a unit line direction and h is perpendicular to u. Any y=m+tu+z with z perpendicular to u, t^2+||z||^2<a^2 and h·z>=0 belongs to B. Since both endpoints are hits,

  R^2 > ||c-m||^2+a^2+2|b|a.

The squared distance to y is at most the right side: the contributions t^2+||z||^2 are <= a^2, -2bt <= 2|b|a, and -2h·z <= 0. Thus a half of the diametral ball D=B(m,a) lies inside B. Its defining plane H passes through the line, with normal h (arbitrary perpendicular normal if h=0). This is a genuine 3D inclusion even if the original center is arbitrarily far from the line.

## 2. A fixed-scale local-hull net theorem

Fix positive constants a_0,A_0 and a common scale L>0. Consider the family of all balls B with these properties:

1. The full trace B∩P is contained in some affine plane H.
2. There exists a subset Q_B of at least k trace labels of diameter <= A_0 L, each at planar disk clearance >= a_0 L in B∩H.

Then a single strong net of size O_{a_0,A_0}(N/k) hits every such B. This holds for arbitrary orientations, positions, precision, and 1 <= k <= N, without any carrier count bound.

Partition R^3 into half-open Cartesian cubes of side s=a_0 L/8. Cube diameter is sqrt(3) a_0 L/8 < a_0 L/4, so every point of a cube meeting a deep label p is within a_0 L/4 of p (including boundary points of its closure). A set of diameter <= A_0 L has coordinate span at most A_0 L and therefore meets at most C=(ceil(8 A_0/a_0)+2)^3 cubes. Some cube contains at least k/C of Q_B. Let P_X be the entire stock in that cube, and K_X=conv(P_X). Use the preceding half-ball lemma with d=a_0 L at any deep p in this cube. Every point of P_X on the closed center-side of H belongs to B, and since the entire trace is planar, no point of P_X is strictly on that side. Thus H supports K_X, possibly with equality on all K_X. The labels P_X∩H are exactly the stock on the exposed face F=K_X∩H, and F contains the selected deep labels. If K_X is full dimensional this is a proper face (of dimension at most two); if lower dimensional we allow its full hull as an exposed equality face.

For every cube and every nonempty face F of its hull of dimension <=2, including the full hull when its dimension <=2, put a linear-size strong disk net on the labels P_X∩F for absolute threshold t=max(1,ceil(k/C)). Faces of dimension zero or one use singleton or interval nets. Dimension two uses the classical linear-size halfspace epsilon-net theorem in R^3 applied to the paraboloid lift of planar disks. Select nothing when there are fewer than t labels. Absolute-threshold nets have size O(|P_X∩F|/t).

The total face-label incidence is O(|P_X|) even with interior, boundary, or degenerate stock labels. In a full-dimensional 3D polytope each nonvertex boundary label is in either one facet, or one edge and its two incident facets. Interior labels are in no proper face. A vertex contributes its singleton, deg(v) incident edges and deg(v) incident facets (the latter follows from the polygonal vertex link). The sums of these degrees are 2E each, and E<=3V-6 by planarity and Euler. In dimension two, a nonvertex label is either interior and contributes the whole polygon only, or belongs additionally to one boundary edge; vertices contribute two edges, the singleton and the polygon. Segment and point cases are immediate. Consequently the union of all selected nets over the disjoint cubes costs O(N/t)=O(CN/k). The cube and exposed face identified for B contains t or more B hits, so its net hits B by the planar disk/interval/point net property. The hull faces need not have their vertices as stock sample labels alone: every stock label on the face is included in its sampling ground set.

## 3. Collinear full traces, fixed chord scale and central depth

A useful specialization does not assume a disk-clearance measurement on the original query. Suppose each full trace B∩P lies in a line and contains two extreme hits p_-,p_+, and within their diametral ball D it has a set Q_B of at least k labels at distance >= a_0 L from the boundary of D and diameter <= A_0 L. This is enough for the same O_{a_0,A_0}(N/k) result: pick the same cube and use the line-chord half-ball inclusion from Section 1. Its center-side plane H contains the line. Every stock point of the cube in the closed center-side lies in D and B, since its distance from a deep label is less than a_0 L. Because the full trace is collinear, none is strictly on that side, and all equality-face stock lies on the query line. Thus the exposed face has dimension at most one (possibly the whole degenerate hull). The same face-label counting argument applies; only interval/point nets are actually needed.

In particular, for constants 0<eta<1/2 and fixed L>0, assume the extreme hit separation is between L and 2L and at least k hits lie in the geometric central segment [p_-+eta(p_+-p_-),p_+-eta(p_+-p_-)]. Taking a_0=eta and A_0=2 proves the result (a collinear point's clearance inside D equals its distance to the nearer endpoint). More generally a chord need not be in that length band if the specified deep set has the above diameter and clearance. For a fixed finite number of scale/depth classes, taking the union multiplies the bound by their count. Arbitrarily many ill-conditioned scales or traces clustered at both endpoints are not controlled by this theorem.

## 4. Independent exact replay and attribution

The companion replay uses rational arithmetic and independently recomputes original ball powers, half-ball membership, actual finite-stock strict traces, local cube containment and exposed supporting-plane inequalities. It also checks lower-dimensional hull examples and label incidences. It is a finite arithmetic control of the geometric mechanism, not a substitute for the proof.

The only imported general fact is the standard O(1/epsilon) strong epsilon-net theorem for halfspaces in R^3 (Matousek, Seidel and Welzl, *How to net a lot with little: small epsilon-nets for disks and halfspaces*, 1990), also used in the monograph's prior planar/spherical net reductions. No claim of solving the free three-dimensional all-scales problem, or of controlling arbitrary planar carriers when other points of the ball's actual trace are off-plane, follows.

## 5. Exact subordinate-ball transfer (no depth or scale condition)

There is a separate hereditary geometric observation, useful for future endpoint and scale handling.

**Interior disk transfer.** Given any affine plane H meeting B(c,R) in a disk of radius r>0 and center p, and any open subdisk D' with center p' and radius r' satisfying ||p'-p||+r' <= r, let t=r'/r in (0,1]. When t<1, the point y=(p'-tp)/(1-t) lies in the closure of the large disk. Dilate the original ball by factor t centered at y to obtain B' with center c'=tc+(1-t)y and radius tR. Then B'⊆B and B'∩H=D'. Indeed, ||c'-c|| <= (1-t)R, and H is preserved by the homothety. For t=1 the subdisk must be identical and B'=B. In particular, if a ball's full trace lies in H, every contained planar subdisk trace is also a true 3D ball trace with no additional off-plane hits. Strict containment of the closed subdisk in B∩H yields strict containment of the closed subordinate ball in B.

**Two-contact transfer.** For any two distinct points p,q strictly inside B, there is a closed subball strictly inside B whose sphere contains both. Let M be their perpendicular bisector plane. If c is on M, take center c and radius ||c-p||. Otherwise pick the farther of p,q, say q, lying on the opposite side of M from c, and intersect the segment [c,q] with M at c'. Then ||c'-q||=||c'-p||=r' and ||c-c'||+r'=||c-q||<R. This is an exact Euclidean construction; it needs neither a general-position assumption nor a quantitative margin. For a full collinear trace, choose consecutive trace labels along its line. Their subordinate ball intersects that line in the closed segment between them (equidistance forces the center's projection to be their midpoint). The segment has no other stock labels, because the original open ball is convex and any intervening stock label would itself be an original hit. The subordinate closed ball contains no other stock labels by full collinearity. Thus every successive pair of a full collinear trace is an actual empty two-contact edge of the ordinary 3D Delaunay complex. This statement is valid even at arbitrary precision, including for highly endpoint-clustered traces. It does not imply a sparse global edge graph in R^3, or a net for all such paths.

The arithmetic replay also checks exact homothetic subsection equality and the two-contact construction for rational centers/endpoints. Squared power comparisons are used directly, avoiding floating-point square roots by verifying the relevant vectors are proportional and checking the farther endpoint's power.
