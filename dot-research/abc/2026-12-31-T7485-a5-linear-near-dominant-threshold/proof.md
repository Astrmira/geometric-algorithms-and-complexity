# A5: first saving of one transverse dimension has linear threshold at a fixed near-dominant gap

## Statement

Use the sharp equal-radius multipartite setting of the preceding A5 packets: c ≥ 2 parts of size M, one part of size 3 ≤ K < M, h=M−K, L=2M−1, δ=1/L, a=(M−1)δ and b=Mδ. The rigid dominant span has dimension d₀=1+c(M−1). Always d_min ≤ d₀+K−1. Now:

1. For fixed h, a first saving (dimension ≤ d₀+K−2) requires c≥Ω_h(K) and is possible at c≤O_h(K). In precise terms, if α=c h²/K, a necessary condition for saving is

       max_{0≤θ≤1} [αθ²/8 + √(αh) θ√(1−θ)/4] > 1.

   The explicit, weaker condition α+h≤8 therefore guarantees d_min=d₀+K−1. One can also use the earlier constant-c sufficient condition h(√(c+1)−1)≤4. These sufficient ranges need not coincide.

2. For the first gap h=1 there is a stronger certified uniform lower condition: if c≤(234/25)K then d_min=d₀+K−1. The strengthened step is a finite exact covering certificate of a continuous compact three-variable domain. It is not inferred from sampled parameter data. A hand-calculus lower constant is 7.522915… in place of 234/25=9.36.

3. Write J=2⌊M/2⌋. For any h in this setting a first saving **does** occur whenever

       c ≥ M² / [ J (√(h+2)−√2)² ].

   This is a finite true Euclidean construction with dimension d₀+K−2, not a PSD relaxation. It need not be the minimum dimension when more than one dimension can be saved. For h=1 the coefficient is 5+2√6. Consequently the minimum c that permits one saving, divided by K, has liminf ≥9.36 and limsup ≤5+2√6≈9.89898 as K→∞. The remaining constant gap is open. A limit is not asserted. The construction works for every c beyond the stated bound.

## Why one missing dimension implies a common free point

Write y_i=(√b+s_i)e+Σ_g w_gi+z_i, as in the preceding packet. The s_i are nonnegative, S=Σs_i≤K(√(a+b/K)−√b), and z_i is in the complement of the core. We recall two inequalities, valid for unrestricted choices of the smaller-group vectors:

    z_i·z_j ≤ −δ−√b(s_i+s_j)+(cM−1)s_i s_j  (i≠j),
    ‖z̄‖² ≤ a+b/K−(√b+S/K)² ≤ hδ/K−2√b S/K.

The first follows by summing products of the shifted nonnegative simplex coordinates in each rigid block, as in the dependency. The second follows from the smaller part centroid bound. If the free dimension is ≤K−2 there is a nonzero affine dependence of its K vectors. Thus disjointly supported probability distributions P,N on the labels give the *same* mean z* of the z_i. Let u,v be their weighted means of s_i, with u≤v (rename supports). Both are positive: otherwise the cross inequality on the product of P and N makes ‖z*‖² strictly negative. In particular S>0 and u+v≤S. The same inequality yields ‖z*‖²<cMuv. For any label l use a distribution disjoint from l, taking N on supp P and P elsewhere, in order to bound the cross product z*·z_l.

Let S_P be the unweighted s-mass on supp P. Then the sum of s_l times its selected mean is

    v S_P+u(S−S_P) ≤ v S−v²+uv,

since S_P≤S−v. The latter upper bound is at most S²/2: with p=u/S, q=v/S we have 0≤p≤q, p+q≤1 and q(1−q+p)≤1/2 (for q≤1/2 use p≤q, for q≥1/2 use p≤1−q). The selected means are each at least u. Taking the dot product with z̄, using Cauchy–Schwarz and dropping the negative −√b S/K term, gives

    δ < (cM/K)(vS−v²+uv) −√b u + √(cMuv) √(hδ/K−2√b S/K).

All needed signs here follow from the strict bound cM−1<cM and positive u,v. Define θ=2√b S/(hδ), 0<θ<1. Substitution, using b=Mδ, gives the finer necessary condition

    1 < αθ² q(1−q+p)/4 + (√(αh)/2) θ√(pq(1−θ)) − hθp/2.   (*)

Using q(1−q+p)≤1/2, pq≤1/4 and omitting the negative term yields the one-dimensional necessary condition in the statement. Taking θ²≤1−(1−θ), θ√(1−θ)≤√(1−θ) and completing the square with v=√(1−θ) bounds its right side by (α+h)/8. For a hand-calculus improvement set v=√(1−θ); the necessary lower threshold for α is the minimum, over 0≤v<1, of [(√(hv²+8)−√h v)/(1−v²)]². Its single interior minimizer has v² the positive root of 3h(v²)²+(32+2h)v²−h=0 (by logarithmic differentiation; the endpoints do not improve it). For h=1 this gives 7.5229152679….

## Exact 9.36 certificate for h=1

The right side of (*) increases with α at each fixed θ,p,q. It therefore suffices to prove its strict maximum is below 1 at α=A/B=234/25. The independent verifier encloses the full box θ∈[0,1], p∈[0,1/2], q∈[0,1], skipping boxes disjoint from p≤q and p+q≤1; no interior point is discarded. Use integer grid denominator N=65536. In any remaining closed box with scaled endpoints θ∈[t,T]/N, p∈[p,P]/N, q∈[q,Q]/N, define

    V = 4BN⁴ + 2BtpN² − A T² Q(N−q+P).

If V>0 and V²>4AB T² P Q (N−t) N³, the full box has right side <1. To verify this test, bound the first term independently by its positive factor maxima, the negative term by −tp/(2N²), and square the bound on the remaining single positive square root after checking its sign. Otherwise bisect the longest interval. Every split partitions a closed parent into two closed children; the routine throws on any unchecked leaf. It visits 272,995 boxes, closes 103,901 by strict bound and 32,597 outside the domain; the other 136,497 are internal nodes. Maximum split depth is 40. The input, loop and BigInt inequalities fully reproduce the certificate; the continuum claim is not a floating-point optimization.

## Explicit construction saving one dimension

Use two special labels, with common height t=√b+s. Give their old contrast components opposite values ±w with ‖w‖²=b/2, using a balanced ±1 array on J coordinates in each of the c core blocks (zero on any leftover coordinate), normalized to this norm. Each row of w sums to zero in its block. Both special labels use the *same* free component ℓ e′, where ℓ²=1−t²−b/2. Their pair dot equals 1−2‖w‖²=a, and they are individually unit. The worst cross-core dot for a special is at least b+√b s−b/√(2cJ).

The K−2 ordinary labels have old component √b e and free component −g e′+v_i, where

    g²=(h+2)δ/(K−2),   ‖v_i‖²=a−g².

The v_i form a centered regular (K−2)-vertex simplex orthogonal to e′. If K=3 there is only one ordinary label, with g²=a and v_1=0. If K≥4 then a−g²>0. Direct calculation shows every ordinary vector is unit and, for K≥4, each distinct ordinary pair has dot b+g²−(a−g²)/(K−3)=a. Core-to-ordinary dots equal b, and a mixed pair dot is b+√b s−ℓg. The free span is exactly 1+(K−3)=K−2.

Choose ζ=√((h+2)/2)−1>0 and √b s=δζ. The upper hypothesis is exactly δζ≥b/√(2cJ), so the core constraints hold. Here ℓ²=δ[M/2−1−2ζ−ζ²/M]. The condition ℓg≥δ(1+ζ) reduces to

    (h+2)[M/2−1−2ζ−ζ²/M] ≥ (K−2)(1+ζ)².

The left minus right equals (h+2)ζ²(1−1/M)>0 because (1+ζ)²=(h+2)/2 and h=4ζ+2ζ². This also proves ℓ²>0. All mixed-pair constraints thus hold. Distinctness follows from strict contrast differences or differing heights; ordinary labels and core vertices, both at height √b, differ in their free coordinates (g>0). This constructs every claimed actual vector at the stated maximal angular margin.

## Independent controls

The integer box audit is separate from the physical construction. The physical verifier uses twelve actual parameter banks, direct coordinate patterns and rational choices for ζ just below the limiting value, proving the associated finite sufficient inequalities by integer comparisons with nonnegative square roots. It checks 23,754 core-small entries, 271 distinct small-small entries and the free rank; 173,565 independent integer support-mass cases test the aggregation estimates. For K=3,…,120 the program separately scans 26,609 candidate first-gap thresholds, checking the exact integer upper criterion and the 9.36 lower range never overlap. For example M=101,K=100 is full-extra through c=936 and can save from c=1010. None of the samples substitutes for the universal proof.
