# Nine sites must leave any one plane or sphere to realize 550 C7 traces

For the same 135-site, 621-target R(3,4,3) word roster, let an outlier mean a site strictly off a given single plane, or strictly off a given single sphere. A placement with at most eight outliers realizes **at most 549** traces, independent of ball centers and radii. Thus every 550-trace placement has at least **nine** sites outside every fixed plane, and outside every fixed sphere. We do not assert that nine outliers suffice, nor a global upper on fully three-dimensional placements. This extends the prior exact 513 bound when there are no outliers.

## Project the same planar certificate, rather than losing all outlier-incident traces

On inliers retain the previous planar support graph: the convex-hull graph on sphere sites, or one planar Delaunay graph on generically perturbed planar inliers (all finitely many induced strict trace witnesses survive). Every strict inlier induced trace is connected, even when the ball includes some outliers. In particular a realized triple with exactly one outlier forces the **unique edge** between its two inliers. A triple with two or three outliers merely contributes the trivial bound y_T≤1.

Use the previously certified 10-row table of quarter multipliers for triples without outliers, use 4(y_T−x_e)≤0 for one outlier, and use 4y_T≤4 when at least two are out. Truncate each K3,3 block to its retained edges: its upper edge count is min(11, 12−d), where d is the number of lost edges; its quarter multiplier w_n is 4,2,4 for transition n=0,1,2. Each global bipartite budget becomes 2(135−k)−4. Against the original numerator 2054 their change is −8k minus Σ_B w_B max(0,d_B−1).

The residual coefficient R_e of each old planar edge is nonnegative, and the exact roster has **R_e>0 only on edges belonging to one triple**. Therefore when replacing one-outlier inequalities, remaining negative residuals can be accounted additively over targets. For triple T, let a_{Ti} be the nonnegative new excess if its only outlier is its i-th site, after its surviving edge's old residual. The target charge is 0, a_{Ti}, or 4 for respectively zero, one, or at least two outsiders. As a polynomial in ternary-triple binary outlier flags z:
```
Σ_i a_i z_i + Σ_{i<j}(4−a_i−a_j)z_i z_j + (Σ_i a_i−8)z_1 z_2 z_3 .
```
All cubic coefficients are nonpositive exactly. Sum the linear terms jointly with the −8k and the singleton truncation losses; this gives per-label charges 16,−2,−22,−2,16 across layers 0..4.

## The exact pair charges and a genuine cubic cancellation

The only positive quadratic pair charges are:
- +22 at a same-word endpoint/inner identity link, layers 0–1 or 3–4;
- +6 for same-word 1–2 or 2–3, or one differing word digit 0–2 (first digit) or 2–4 (last digit);
- +2 for 1–3 with exactly the middle word digit different.

Let e,m,c count outliers in outer layers 0/4, inner layers 1/3, and central layer 2. Call an inner outlier paired if its same-word outer neighbor is also selected, and let p be their number. For any selected +2 middle-cross edge that touches a paired inner outlier, that edge and its actual paired endpoint induce a distinct 013 or 134 target with cubic charge −4. Thus the +2 is fully paid. The remaining middle-cross edges occur among the m−p unpaired inner outliers; they have maximum degree two, hence weight at most 2(m−p). The −2m singleton and +22p identity contribution, together with these crosses, is at most 20p≤20min(e,m).

The +6 outer/center connection has degree ≤4 at a center and ≤2 at an outer label; the number of possible such edges is at most min(4c,2e,ec). The analogous central/inner identity count is ≤min(2c,m). This proves that before possible K3,3 nonlinear deficits the quarter increment is bounded above by
```
16e+20 min(e,m)−22c +6 min(4c,2e,ec) +6 min(2c,m).
```

## Truncation can only hurt at an induced local cyclic block

For each K3,3 subdivision B meeting outlier set O, the difference between its true truncation loss and the sum of losses charged for its outliers one at a time is exactly
```
w_B (|O∩V(B)|−1−|E(B[O])|).
```
Its negative part is bounded by w_B times the cycle rank of B[O]. Every such B has girth at least 5 (delete the three diagonal paths and get a 6-cycle), and different B share at most 2 sites by their distinct varying coordinates or disjoint fixed words. An induced cyclic block uses at least five outliers. If k≤7 at most one cyclic block exists; it has rank at most two, giving at most 8 adverse quarters. For k=8 there can be at most two such blocks (three would require ≥9 distinct sites). If two exist they each have exactly five selected vertices and rank at most one, costing ≤8 quarters. Otherwise one rank is at most three and costs ≤12. These local rank bounds are independently checked over each nine-site graph.

There are sharper zero-deficit cases: if c=0 and m≤5, the two outer K3,3 families are acyclic identity matchings after all central sites are gone, and the middle family has only its six-cycle among inner sites. If c=1 and m≤3, the outer families cannot cycle because each has at most one branch vertex from the central layer; a cycle in a subdivided K3,3 uses at least two branch vertices from each shore. The middle family similarly needs ≥4 inner branch vertices. Thus both count regimes have no adverse quarters.

## Replay and scope

Enumerating only counts (e,m,c), e+m+c≤8, gives the largest certified increment 144 quarters at k=8; dividing 2054+144 by four gives 549.5, hence 549 integer realizations. The checker reconstructs all 621 targets, applies the original quarter dual, verifies per-edge residual uniqueness and the exact cubic payments, checks rank/overlap of each local subdivided K3,3, and enumerates the small count chart. Run python -B check.py | diff - CHECK.txt. No floating point, layout optimizer or global packing is used. The proof is about the minimum number of sites off **one** plane or sphere, not arbitrary surfaces or configurations.
