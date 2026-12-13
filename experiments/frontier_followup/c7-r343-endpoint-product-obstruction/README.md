# C7: 324 mandatory endpoint choices defeat independently rotated orthogonal product grids

For the literal 135-site, 621-minimal-triple R(3,4,3) incidence problem of notes 29 and 132, a simultaneous realization by bounded open balls in R³ cannot place both endpoint layers as orthogonal Cartesian 3×3×3 grids. This holds with arbitrary separate rotations, translations, positive spacings, and label orders. The other 81 sites may be arbitrary. At least 91 of the 621 prescribed triples are then missing. A complementary nine-site subinstance rules out paired parallel endpoint fibers without an assumption on the other sites. Neither result excludes all arbitrary placements.

## Actual labelled incidence

Re-index each query as A=(0,A₁,A₂,A₃,A₄), B=(B₀,B₁,B₂,B₃,0), reversing the y-prefix word. The query hits layer k iff A_k=B_k. Its internal 3-digit vertex label then uses A_i for internal i≤k and B_i for i>k. This is the repository's equal-final-digit prefix definition under a re-indexing. Each layer has 27 labels.

Set B₀=A₄=0. For any two endpoint labels b=(B₁,B₂,B₃) and a=(A₁,A₂,A₃) agreeing exactly at internal position j, that query has precisely three hits:

    (0,b), (j, A[1..j] B[j+1..3]), (4,a).

Such a triple is necessarily minimal because the heavy threshold is 3. There are 27·3·2²=324 distinct endpoint choices of this kind, each fixing its unique middle site. The independent full reconstruction also finds these to be exactly all 324 endpoint triples among 621, with 108 in each middle layer. The lower bound of 324 suffices for the obstruction. We never assume that queries hitting four layers can realize any desired subtriple.

## Grid obstruction

A ball realizing one of those triples needs its center to have the designated site as the unique nearest site in each endpoint layer. Otherwise a closer or tied unselected site in that layer is also inside. For a Cartesian grid with orthogonal directions and arbitrary three distinct scalars per direction, squared distance separates into three independent scalar distances; the nearest label changes only across two adjacent-midpoint planes per direction. Independent rotations and origins for the two grids therefore give six parallel classes of two planes each. On a plane at least one nearest choice is tied; away from all planes each full-dimensional region supports at most one ordered endpoint pair.

The arrangement has at most 1+12+60+160=233 regions in R³. Adding a parallel class gives F(m,D)≤F(m−1,D)+2F(m−1,D−1): each new plane creates at most the regions of the old classes restricted to it, and its parallel partner has no subdivision on that plane. Starting from F(0,D)=F(m,0)=1 gives the binomial upper sum, including degeneracies. Since 324>233, at least 91 of the prescribed endpoint triples must be absent, for at most 530 of the original 621. This excludes independently rotated or aligned orthogonal product grids but not arbitrary endpoint point sets. More generally c scalar levels, d−1 internal digits and threshold 3 give (d−1)c^(d−1)(c−1)^(d−2) mandatory endpoint pairs; in ambient dimension D the arrangement upper bound for two such orthogonal products is the sum over 0≤i≤D of C(2(d−1),i)(c−1)^i.

## Nine-site parallel-fiber obstruction

Fix matched middle layer j=2, A₂=B₂=0, A₃=0, B₃=1, and vary A₁=a and B₁=b over all six a≠b. The six literal triples have vertices

    L_b=(0,(b,0,1)),  M_a=(2,(a,0,1)),  R_a=(4,(a,0,0)).

If the three L sites lie on one affine line and the three R sites lie on a parallel affine line, the nearest labels in both triples depend on the same scalar projection of the ball center. The two breakpoint lists have total four breaks, hence at most five nearest-label pairs away from ties. Six different pairs are required. This fails even with arbitrary order/spacings of the endpoint fiber sites, arbitrary line offsets and completely unrestricted middle sites. Neither obstruction assumes anything about the number of additional ball traces.

Replay: python -B check.py | diff - CHECK.json. The checker is standard-library only and verifies the complete incidence, literal six-edge pattern, and exact arrangement arithmetic. It does not search point configurations or settle unrestricted realizability.
