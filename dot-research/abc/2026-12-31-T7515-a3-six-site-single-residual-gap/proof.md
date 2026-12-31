# A3: six sites suffice for strict loss with only one optimal residual edge

## Statement

In the all-ordered-demand Euclidean length problem on strictly convex planar sites, six points suffice for C>U even when F is connected and the unique unrestricted optimum has just one nonforced edge. Six is minimal because the main chapter proves C=U on all strictly convex stocks of size at most five. Moreover the supremum of (C−W₀)/(U−W₀) over single-residual optima is at least 2/√3≈1.1547005. The previous √2 repair upper bound still leaves a gap. The actual examples below use nearest-neighbor ties; no tie-free realization is asserted. Strict convexity concerns positions, not distance ties.

## A small integer certificate

In cyclic order 0,…,5 take (16,30), (152,3), (312,27), (336,108), (216,126), (64,123). The complete forced set is F={01,05,14,23,34}, a connected path. At vertex 1 both 0 and 4 are at minimum squared distance 19,225. Every row not already served by F has source 2 or 5. The edge 25 serves all such rows but crosses forced 14. Without 25 each of the two sources needs a separate new edge: rows 2→1 and 5→4 witness this necessity. On the two sources the cheapest eligible separate spokes are 24 and 15 respectively. These spokes and F are plane and serve every row. Exact squared costs give

    U−W₀ = √70720,    C−W₀ = √19017 + √22144.

The latter is strictly greater, by an integer square comparison. Their ratio is 1.07813423628…. The integer verifier independently enumerates all 1,024 subsets of the ten nonforced edges: 904 serve all rows and 16 of these are plane. This differs from the main six-site example whose optimal unrestricted residual set had two edges.

## A full limiting family

Fix 0<t≤1/100, let

    r²=1/3−2t,  h²=1/3−6t+3t²,  r,h>0,  s=r+h.

Use the six sites p=(1,s), u=(t,r), a=(−1,0), q=(−1,−s), v=(−t,−r), b=(1,0) in that cyclic order. Central symmetry swaps p↔q, u↔v, a↔b. Both upper and lower boundaries are x-monotone, stitched by vertical sides. Strict turns at p and a follow from s(1−t)>0 and s(1+t)>0; at u the decisive inequality is (1−t)r>(1+t)h, as the difference of squares is (8/3)t+13t²−2t³−3t⁴>0. The other three turns follow by symmetry.

Let L=2√(t²+r²), m²=(1−t)²+r² and n²=(1+t)²+r². One has s<2r≤L<m<n<2 and m>1: here r²−h²=4t−3t²>0, m²−L²=4t−3t²>0, m²=4/3−4t+t². Directly |pu|=|uv|=|vq|=L since h²=4(t²+r²)−(1−t)², and |pb|=|qa|=s. Both |uq| and |vp| are H=√((1+t)²+(s+r)²)>n. All nearest relations now give precisely F={pb,pu,uv,vq,qa}: p,b have the mutual nearest edge of length s, similarly q,a; u ties p,v at L and v ties u,q at L. Other possible distances at u and v exceed L. At p the other distances are |pa|=√(4+s²), |pq|=2√(1+s²) and H, all greater than s. At b the other possibilities are m,n,2,√(4+s²), all greater than s. Central symmetry covers q,a.

All rows of F∪{ab} are paid. At p, for targets a,v,q take respectively b,u,b (other targets are adjacent). At u, for targets a,b,q take v,p,v respectively. At a, neighbor q handles q and v, and b handles b,p,u (strict progress to u is m<n). Symmetry supplies the rest. F alone does not pay a→u or b→v: the only neighbor of a is q, and |qu|=H>n=|au|. Thus without ab both sources need a new edge. The shortest remaining nonforced spoke at each is av or bu, length m. Their union with F is plane in the displayed cyclic order. For a, v serves u,b,p respectively since L<n, n<2 and H<√(4+s²); the last follows from 2t+t²+2sr+r²<3 using s<2r, r²≤1/3, t≤1/100. The remaining rows still hold by the old helpers or by symmetry. Meanwhile ab crosses uv, so it is forbidden in every plane solution. Hence the unrestricted residual costs exactly 2, uniquely supplied by ab (2m>2), and the planar residual costs exactly 2m. The ratio m tends to 2/√3 as t decreases to zero. The degenerate tuple t=0 is not used as a qualifying input. Neither endpoint of the possible general supremum is settled here.

## Independent exact audit

Besides the exhaustive integer stock, thirteen rational t=1/T inputs ranging from 1/100 to 1/1,000,000 are audited by signs in a quadratic extension. After scaling by √3 T the x entries are integers times √3, and the y entries integer combinations of √(T²−6T) and √(T²−18T+9). Every pairwise squared-distance order and oriented turn is decided by signed integer arithmetic with one positive radical, not floating-point samples near ties. The script checks the complete forced set, the two failed rows without repairs, every row of both true solutions, the cheapest separate spokes and physical crossings.
