# A3: a gap-free hexagon tessellation gives a uniform Euclidean noncrossing coefficient below 41

**Result.** For a finite planar set in strictly convex position, let U be the unrestricted undirected total Euclidean length optimum and C its straight-line noncrossing counterpart. All ordered strict decreasing-distance demands are required. Write W0 for the sum of all distinct forced nearest-neighbor edge lengths, including ties. Then
\[
 C-W_0<40.979(U-W_0)\quad\text{if }U>W_0;
\]
if U=W0 then C=W0. A deterministic algorithm on rational coordinates constructs a plane solution of residual length at most 40.986(U-W0) in polynomial bit time. This improves the archived 41.64 existence / 42 construction of [R19CL](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/19-length.tex). It does not determine the optimal coefficient.

## 1. From scales to cost
Use the chapter's proved insertion and two-spoke lemmas. Assign each demand not already paid by W0 to an incident helper in an optimum, augment each nonempty group (s,u) with target u and write lambda=|su|. The sum of the lambda's is at most 2(U-W0). At successive diameter scales L=beta^(j+theta), beta=11/6 and log phase theta uniform on [0,1), tile the whole plane by closed regular hexagons of diameter L; boundaries are avoided with probability one. Translate the tiling uniformly on its fundamental parallelogram and independently choose its orientation uniformly among 4,096 equally spaced orientations modulo pi/3. Choices at different scales are independent. A group is marked at the first scale putting s,u into the same tile.

Delaunay triangulations of the point subsets in these convex tiles form a plane graph; no crossing between distinct tiles is possible. They serve every newly marked row including external targets, by the Voronoi halfplane test in R19CL. Maximum edge length in the new graph is L. If the previous maximum is B, insertion bounds the new maximum by B+2L, hence by 2 beta L/(beta-1) summing the geometric series. Keeping at most two spokes per group, one improving u with length <2 lambda, charges at most 2 beta L/(beta-1)+2 lambda. Finally add back forced edges without crossing. Thus if E[L]/lambda <= K universally, the residual coefficient is at most 4 + (4 beta/(beta-1))K. Independence between different groups is not assumed.

## 2. Exact pair-capture geometry
Scale L to 1. For the regular hexagon H with one vertex (1/2,0), area 3 sqrt(3)/8, the probability of capturing a segment with displacement v under uniform translation is area(H intersect (H+v))/area(H). This follows by reducing one endpoint modulo the tiling lattice. By symmetry, for the continuous rotation average it suffices to take the angle theta in [0,pi/6], with density 6/pi. Put r=|v| and t=tan(theta/2), x=(1-t^2)/(1+t^2), y=2t/((1+t^2)sqrt(3)).

In coordinates U=2X+2Y/sqrt(3), V=2X-2Y/sqrt(3), H is |U|,|V|,|U-V|<=1. After centering the intersection at v/2 its three half-widths are
\[
 a=1-r(x+y),\quad b=1-r(x-y),\quad c=1-2ry.
\]
If a width is nonpositive, the intersection area is zero. Otherwise the normalized capture probability is
\[
 P(a,b,c)=\frac{4ab-(a+b-c)_+^2+(a-b-c)_+^2+(b-a-c)_+^2}{3}.
\]
Indeed the UV rectangle has area 4ab and the two portions cut off by the diagonal strip are triangles with possible truncation at the opposite sides. Equivalently integrate the length of the interval [-a,a] intersect [V-c,V+c] over -b<=V<=b. The area is monotone in each half-width by set inclusion.

For 4,096 orientations, quantize a uniform continuous lattice orientation to its nearest discrete one. The displacement error is at most r pi/(6*4096). Translating a convex region of diameter one by d changes the one-sided lost area by at most |d|: slice on lines parallel to d and integrate over the projected width. Consequently the change of the intersection area with fixed H in either direction is at most |d| (not the symmetric-difference bound 2|d|). Dividing by area(H) gives a miss-probability increase <=0.0002r. This bound is uniform in the original segment's direction. Thus continuous rotation is only used for a rigorous envelope, not needed in the constructive algorithm.

## 3. Certified upper sums
The companion dependency-free Node program uses outward integer rounding (10^9 fixed units for geometric bounds), 8,192 radial mesh cells, 512 directional intervals and 2,048 log-phase integral subintervals. For 0<=r<=1 round r upwards to the radial grid; capture is nonincreasing in r by the shrinking strips, including each discrete orientation. For directional integration use 0<=t<=2679491/10000000 < 2-sqrt(3); omit the remaining mass as no capture. On each interval use x at the left for an upper bound, y at the two ends enclosed by 577350/10^6<1/sqrt(3)<577351/10^6, then round all three half-widths down. The mass is bounded below by integrating 12/[pi(1+t^2)] using pi<355/113 and the right endpoint for the denominator. Add the 0.0002r discrete-orientation error to the average miss. The resulting tabulated rational envelope q is verified nondecreasing.

For first eligible diameter t lambda with 1<=t<beta (now t denotes scale, not half angle), its density is 1/(t log beta). Telescoping successive miss events gives the upper bound
\[
  K\le {1\over\log\beta}\int_1^\beta\!\!
    \left[1+(\beta-1)\sum_{k\ge1}\beta^{k-1}
      \prod_{i=0}^{k-1}q(1/(t\beta^i))\right]dt.
\]
Take left endpoints in t; the integrand is nonincreasing. Keep k<=25. Since q(beta^-4)<1/4, at k=26 at least 22 factors are <=1/4, and later tail ratio is at most beta/4. The tail bound added in every subinterval is (beta-1) beta^25 4^-22/(1-beta/4). For log beta use its first six positive odd atanh terms at (beta-1)/(beta+1). The exact integer computation certifies K<4.202157 and total coefficient <40.979; the unrounded heuristic is not used. All comparisons in the certificate are integer inequalities; decimal output is informational only.

## 4. Deterministic bit-time construction
Use the monograph's separate suffix interval covers (one per source) with Euclidean lengths upper-rounded to within factor 1.00001. Their sum of true lengths is at most 2.00002(U-W0). Use 4,096 phases: replacing a continuously chosen phase by the next grid phase with the cyclic index shift multiplies matched diameters by at most beta^(1/4096)<1.00016, and cannot increase the miss envelope at matched levels. Earlier eligibility only helps. Start below the minimum pair distance and terminate with the whole set as a single Delaunay group at the first scale reaching its diameter; truncating in this way only improves the bound. Levels are polynomial in the coordinate bit lengths.

For each phase compute the conditional expected-cost envelopes backwards as in [the construction appendix](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/19-length-check.tex) using the exact rational q table above, select the least sum over phases, and at each level minimize the weighted penalty for misses over the 4,096 orientations and one translated hexagon tiling. For each fixed orientation the tile-boundary segments form a fixed-period arrangement; reducing every site modulo the basis leaves only a constant number of relevant translates of tile sides per site. Enumerate the open cells of this finite line-segment arrangement in the fundamental parallelogram. Point-on-boundary translations can be avoided. The least cell cost is no more than its averaged bound; independence between groups is not needed. The sampled orientations use a fixed cyclotomic extension, and beta^(1/4096) and sqrt(3) have fixed degree independent of the instance; all cell operations and dyadic upper length approximations have polynomial bit complexity. Tabular q values are exact; allowing an extra 0.00001 of the residual comparison factor inside the rounding budget still yields, by the accompanying integer inequality,
\[
  1.00001\left(4+{4\beta\over\beta-1}\,1.00016 K +0.00001\right)<40.986.
\]
The number of phases and orientations is a fixed and potentially large constant; this is a bit-complexity bound, not a practical speed claim.
