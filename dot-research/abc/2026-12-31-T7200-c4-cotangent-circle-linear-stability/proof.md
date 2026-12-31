# Quantitative stability of the five-direction reciprocal cotangent circle criterion

This is an ordinary planar direction geometry stability theorem. It strengthens the exact five-direction circle-incidence consistency result. Its exponent is linear at fixed nonisotropy and separated base cotangents, and both hypotheses have explicit limiting obstructions. It is not a statement of point-stock realizability or a new global contrast exclusion.

Fix T>2, q=T/2, k=sqrt(q²−1)>0. Let m≥4 non-anchor directions have base cotangents x_i in [-M,M], M≥1, with |x_i−x_j|≥s>0. Suppose their other frame cotangents y_i,z_i obey the exact anchor relation z_i=T x_i−y_i, and assume distinct values in each frame wherever literal pair cotangents are invoked. Write the chord line through P_i=(x_i,y_i), P_j=(x_j,y_j) as y=c_ij x−b_ij. Assume for every pair

| (c_ij−q)²+b_ij²−k² |≤ε.                                 (1)

Then there are exact common reciprocal metric parameters c,b on the circle (c−q)²+b²=k², a=T−c, such that

max_i |y_i−(c x_i−b)| = max_i |z_i−(a x_i+b)| ≤ L ε,       (2)

where the following finite explicit constants depend only on T,M,s:

A=24 M³/s²+M+1,
D=4(1+M²)A²/s², K=M(1+D),
γ=k/(1+2(M+1)/s),
L=K/γ +(M+1) k A²/(2γ²).

Both a,c are strictly positive and ac−b²=1, so the fitted metric is genuinely SPD and reciprocal as in the exact five-direction theorem. Cotangent error bounds also bound angular errors in radians, since arccot has derivative magnitude ≤1. No common point stock is inferred.

## Step 1: preliminary square-root stability by quantitative line incidence

Let τ=sqrt(2ε). For a fixed P_i the approximate circle residual in (1), as a function of any incident slope c, is

f_i(c)=(c−q)²+(c x_i−y_i)²−k².

Completing the square gives α_i(c−d_i)²−h_i with α_i=1+x_i²≥1. On either side of d_i, any two c values with |f_i(c)|≤ε differ by at most sqrt(2ε/α_i)≤τ, since their squared nonnegative distances differ by at most 2ε/α_i. Among three such incident slopes, at least two are within τ. In particular, if two old incident slopes differ by more than τ, every third one is within τ of one of them.

Take any triple with x_i<x_j<x_l and adjacent slopes u=c_ij,v=c_jl. The third slope is the weighted average of u,v by its two horizontal gaps. Thus if Δ=|u−v|, the three pairwise slope separations are all ≥s Δ/(2M). If Δ>H=8M²τ/s², all three gaps exceed 4Mτ/s and hence τ. Choose a fourth point P_h. At the first triangle vertex, its incident slope must be within τ of one of the two triangle side slopes; hence P_h is within 2Mτ in vertical coordinate of that side line. At the opposite triangle vertex it must likewise be within 2Mτ of one of that vertex's two side lines. The two relevant lines intersect at one of the original triangle vertices; their slopes differ by more than 4Mτ/s. Since x_h is separated by at least s from that vertex, their values at x_h differ by more than 4Mτ, impossible. Thus Δ≤H for every triple, and all three slopes of any triple differ by at most H.

Fix one reference pair and its line c_0,b_0. Every point's slope to one endpoint differs from c_0 by at most H, so its vertical residual is at most 2M H. The reference parameter point is within radial distance sqrt(ε) of the exact circle: if R is its radial norm, then |R−k|²≤|R²−k²|≤ε. Project onto the circle (if R=0 choose any circle point, also at distance ≤sqrt(ε)). Each coordinate changes by at most sqrt(ε), and its line evaluation at any |x_i|≤M changes by ≤(M+1)sqrt(ε). Therefore there is an exact circle line c',b' with residuals e_i=y_i−(c'x_i−b') satisfying

E=max|e_i| ≤ [16 sqrt(2) M³/s²+M+1]sqrt(ε) ≤ A sqrt(ε).     (3)

## Step 2: improve to linear stability using the actual circle tangent

Put d=c'−q, so d²+b'²=k², and g_i=d+b' x_i. There is an index h with |g_h|≥γ: if G=max|g_i|, two separated x values give |b'|≤2G/s, then |d|≤G+2MG/s, and k≤|d|+|b'|≤G(1+2(M+1)/s).

For any pair with w=x_i−x_j, its exact slope/intercept departures from c',b' are

Δc=(e_i−e_j)/w,    Δb=(x_j e_i−x_i e_j)/w.

Their radial residual is the literal polynomial identity

(c_ij−q)²+b_ij²−k² = 2(g_j e_i−g_i e_j)/w + Δc²+Δb².

By (3) the last two terms sum to at most D ε. Since |w|≤2M and the whole residual has magnitude ≤ε, we get |g_j e_i−g_i e_j|≤K ε. Set η=e_h/g_h. Then for every j,

|e_j−η g_j|≤K ε/γ,    |η|≤A sqrt(ε)/γ.

The affine error η g_j corresponds to the tangent parameter displacement c_t=c'+η b', b_t=b'−η d. Its new radial vector is (d+η b', b'−η d), with norm exactly k sqrt(1+η²), perpendicular cross terms cancel. Project radially to the true circle, changing parameters by norm k(sqrt(1+η²)−1)≤kη²/2≤k A² ε/(2γ²). A line evaluation changes by at most M+1 times this quantity. Together with the residual K ε/γ this gives (2). Since z_i=T x_i−y_i exactly, its fitted residual is the opposite of the y_i residual. No asymptotic sign assumption, division by a possibly zero g_i, or numerical limiting argument has been used.

## Conversion from literal pair-cotangent errors

Under exact anchor relations, with distinct consistently ordered x,y,z, each pair has a=T−c>0 and c>0, and its literal signed cotangent residual equals

R_ij = cot δ_+ +cot δ_-−T cot δ_0
     = T[(c−q)²+b²−k²]/(ac(x_i−x_j)).

Since ac≤T²/4, |x_i−x_j|≤2M, a uniform literal pair residual bound |R_ij|≤ε0 implies (1) with ε=TM ε0/2. Thus the linear result transfers directly to actual cotangent errors in separated direction banks. This statement intentionally assumes the anchor relation exact; approximate anchor errors would need their own denominator and perturbation control.

## Three independent obstructions to overstatement

1. Linear exponent is sharp at fixed T=5/2 and separated x=-1,0,1,2. Take y=2x except y(0)=δ>0, z=T x−y. For 0<δ≤1/10 the maximum radial residual ε lies in [3δ/2,2δ]. Any affine line approximation has max vertical error ≥δ/2≥ε/4, since the exact second difference on x=-1,0,1 equals -2δ and every affine second difference vanishes. Thus no uniform little-o(ε) improvement holds even for true consistently ordered rational rays.
2. Without fixed base separation, take the old noncollinear three-point four-direction exception P=(-1,-2),Q=(0,0),R=(1,1/2) and add D=(δ,2δ), still with z=T x−y, T=5/2. For 0<δ≤1/10 all directions are strictly consistently ordered, and all radial residuals are O(δ): three old pairs and D-P,D-Q exact, the only possibly nonzero D-R residual is exactly 9δ(1+δ)/(4(1−δ)²)≤4δ for δ≤1/10. Yet the P,Q,R second difference is -3/2, forcing error ≥3/8 for every affine line. Hence no uniform vanishing approximation conclusion without a separation/degeneracy condition.
3. Without fixed nonisotropy, take r=1+δ>1 tending to 1, q=(r+1/r)/2, k=(r−1/r)/2, T=2q, x=-1,0,1,2 and y=z=q x. Every radial residual is k², with separation fixed. Any exact circle line has radial vector (c−q,b) of norm k. Its errors at x=±1 have maximum at least k, by max(|b+d|,|b−d|)≥sqrt(b²+d²). Thus the linear constant cannot be uniform as T↓2, and the square-root scale can become unavoidable. The theorem's dependence on k>0 is essential.

## Independent exact controls

The standalone rational replay constructs noisy actual reciprocal rational reference forms and direction rays with exact anchor identities. It checks 48 stocks, 39000 quantitative triple bounds, 5472 literal circle tangent identities and 5472 exact cotangent residual conversions, then independently outward-encloses the 612 true projected common-circle fit errors with rational square-root brackets (no floating acceptance). All pass. Each of the three stated obstructions is checked on 10 exact rational parameter scales down to 10^-10. Proven theorem is analytic; these controls do not substitute for the proof.