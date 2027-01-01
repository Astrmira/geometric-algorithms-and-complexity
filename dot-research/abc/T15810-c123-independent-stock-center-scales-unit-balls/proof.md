# Decouple stock diameter and unit-ball center concentration in the 3D tangent-line hard table

## Statement

For every integer k>=1, integer K>=1 and rational 0<sigma<=1/4 (in particular dyadic), the full aligned binary rectangle incidence table of main note49 has a strict realization by ordinary unit balls in R³ with these simultaneous geometric properties:

- all query unit spheres tangent to the same first coordinate axis;
- all query centers within distance <1/(3K) of q=(0,1,0), which is a common interior point;
- point stock contained in 0<=x<=2 sigma, 0<y<=sigma²/2, |z|<=sigma²/(7K); eligible even-block stock diameter between c sigma and C sigma for absolute c,C;
- table point labels distinct, all strict power margins as below, rational coordinates with a common denominator of bit length O(k(k+log(2K)) + bitlen(sigma)).

In particular for the usual eligible even-block stock m=(k+3)2^k/4, strong nets at epsilon=2^(-k) need at least m/2 points, by the existing binary path partition. Thus full log factor can occur even when query center variation is arbitrarily small relative to data diameter or its parabolic normal thickness (choose K independently much larger than 1/sigma). At fixed k one may even hold sigma fixed while taking arbitrarily large K; the stock of course changes with K. This is an additional geometric parameter freedom, not a new asymptotic strong-net lower bound, not short-bit O(log N) improvement, and not a same-stock all-polynomial-threshold construction.

Ordinary unit balls with common tangent line, clustered centers, and common interior q were already proved in **main notes/49_congruent_balls_tangent_to_a_line.md** (and Lean notes/51). Our modification concerns only decoupling relative data and query spatial scales. We checked main notes49,51,84,91,93; those already establish their stated transfer and clustering results, and no priority beyond this explicit parameter refinement claimed.

## 1. Base addresses and known angular separation

Use exactly main49 directions. Let D=K8^k, B=4096D². Let A_s read binary digits of s in base B, 0<=s<2^k. For t with k digits, define unit 2D real vector v_t by multiplying rational unit complex numbers zeta_j=(u_j²−1+2u_j i)/(u_j²+1), u_j=K8^j, for its one bits. Common denominator H=product_j(u_j²+1). If query t belongs to dyadic vertical block with start w and prefix length i, put h=1/(K8^i). By main49's exact angle argument,
   1−v_t·v_w <= 2h²/49 when matched, >9h²/8 otherwise.
Also ||v_t−(1,0)||<=2/(7K), so |v_{t,2}|<=2/(7K), v_{t,1}>0. Distinct directions proved there by first-differing-digit gap. Horizontal matching uses width 2^i block starting u. With U=B^i, original note49's normalized coordinate x_norm=16(A_s−A_u)/B^i has
   0<=x_norm<16/(B−1)<1/(128D²) when matched,
   |x_norm|>15 otherwise.
These facts do not require the old choice of common radius scaling.

## 2. Independent stock scale and exact radius

Set
   a_s=16 sigma A_s/B^k,
   theta_i=sigma B^(i−k).
Then (a_s−a_u)/theta_i=x_norm exactly, and 0<theta_i<=sigma. For block R of level i with starts u,w and h=1/(K8^i), set baseline m=1−h²/4. Choose m' rational satisfying
   0 <= sqrt(m²−theta_i²/4) − m' <= h²/128.                          (1)
The square root is real: m>=3/4 and theta_i<=1/4 imply radicand>=9/16−1/64=35/64. Hence m'>0.7, m'<=1. For a common dyadic grid with mesh delta<=h_min²/128, h_min=1/D, choose largest nonnegative grid point whose square <=radicand using exact rational comparison (ties okay). Then (1) holds, and
   0 <= m²−(m'^2+theta_i²/4) <= h²/64.                               (2)
This is the compensating horizontal shift, independent of sigma's relation to K.

Take actual point and center
   p_R=(a_u+theta_i m', (theta_i²/2) v_w),
   c_{s,t}=(a_s, v_t),
with radius exactly 1. Center distance to first axis exactly1; tangent line property. Expand exact power margin:
  F=(1−||p_R−c_{s,t}||²)/theta_i²
    =v_t·v_w −(m'−x_norm)^2−theta_i²/4.                              (3)

If horizontal block mismatch, |x_norm|>15 and 0<m'<=1, thus |m'−x_norm|>14 and F<−1. If matched, 0<=x_norm<1/(128D²), m'<=1, h>=1/D, so |2m' x_norm−x_norm²|<h²/32.
Moreover main49 estimate 7h²/16<=1−m²<=h²/2. From (2) the new base constant 1−(m'^2+theta_i²/4) lies between 7h²/16 and h²/2+h²/64.
Hence if both match,
   F >= h²(7/16−2/49−1/32)>h²/3.
If horizontal matched but vertical not,
   F < h²(1/2+1/64+1/32−9/8)<−h²/3.
All label-query signs preserved, strict. For horizontal mismatch F<−1 also implies F<−h²/3 since h<=1. Squared-distance margin absolute at least theta_i² h²/3. Every block label identified by its distinct query incidence subset, hence actual label points distinct.

This proof only changes horizontal position of each block point by a compensating amount so the larger radial norm term exactly cancels to the required error. No anisotropic transform is assumed to preserve ordinary spheres; the construction uses true equal Euclidean unit radius explicitly.

## 3. Physical scale and bits

As A_s<= (B^k−1)/(B−1), we have 0<=a_s<16sigma/(B−1). Thus centers satisfy
 ||c_{s,t}−q|| <=16sigma/(B−1)+2/(7K)
                  <=4/(B−1)+2/(7K)<1/(3K),
using B=4096K²64^k and k>=1. All balls share interior q because this distance<1. Points x=a_u+theta_i m'<=16sigma/(B−1)+sigma<2sigma. Radial second coordinate y=(theta_i²/2)v_{w,1} is positive and <=sigma²/2. Third coordinate z=(theta_i²/2)v_{w,2} bounded sigma²/(7K).

The eligible even-block stock has a level-k horizontal start u=0 label whose x>=0.7sigma and a level-0 label with u=0 and x<=sigma/B^k. Hence its Euclidean diameter ≥0.7sigma−sigma/B^k≥0.69sigma (B huge). Trivial bounding box gives diameter <=3sigma. This lower applies to the full eligible table; arbitrary small cropped substock need not retain both endpoints and is not claimed diameter-comparable.

Choose denominator for m' a power of two with exponent O(log D) (take mesh <=1/(128D²)). Its numerator same order since m'≤1. Other denominators in a_s and theta_i are B^k times denominator of rational sigma, with integer bit bounds O(k log B + bitlen(sigma))=O(k(k+log K)+bitlen(sigma)). Direction denominator H has log H=O(k(k+log K)). Products theta_i² and v_w and m' admit one common denominator dividing product of these denominators at fixed powers, so same asymptotic bit length including all center coordinates. Signed numerators within same bound since point norm <=3sigma and center norm near1. All powers exact rational and after common clearing denominators get integer points/centers and identical integer radius. No need rational square roots.

## 4. Known hard incidence counting

There are m=(k+3)2^k/4 eligible labels with both block indices even in the full table. Main note45 §2, using Pach–Tardos path partition, states for any H selected labels there are 2^(k−1) query paths avoiding H which partition all unselected eligible labels. If |H|<m/2, some avoiding query contains >m/2^k labels. By (3) all such queries are now actual strict unit balls with exactly these table traces. So epsilon=2^(−k) strong net size >=m/2, full Theta((1/epsilon)ln(1/epsilon)), already known incidence theorem. Actual radii, tangency, common q, and independent sigma/K hold simultaneously with it.

## 5. Consequence and limits

For any fixed stock diameter order sigma, query centers may concentrate independently to an arbitrarily small scale as K increases and the geometry shrinks in z. For example sigma=1/K gives comparable upper data diameter and center-cluster scale, with data normal thickness O(1/K²) and z spread O(1/K³). For a fixed sigma and very large K, center spread even far smaller than data normal thickness, showing that no linear strong-net theorem on arbitrary 3D stocks can follow merely from choosing all true unit-ball centers within an arbitrarily thin neighborhood relative to stock diameter. The hard family uses extremely thin degenerating geometry with layer-specific positional compensation; no contradiction to smooth generic fixed-law or nondegenerate stability theorems. This addresses a meaningful local near-tangent regime but does not produce new universal C2 precision improvement or C1 full-scale closure.

Potential constructive direction: extra center magnitude/radius and compensated radial label positions may allow a genuinely coupled degenerate prefix coordinate at each layer. No actual such three-factor product sign transfer proved here, and 336's architecture obstacles remain.
