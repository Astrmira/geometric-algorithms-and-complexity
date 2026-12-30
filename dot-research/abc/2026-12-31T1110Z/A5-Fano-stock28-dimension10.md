# A5: exact dimension-ten realization of the literal Fano 28-site optimum

The previous A5-Fano-stock28-dimension13.md gave an analytic unit-sphere realization in dimension 13 of the Fano flag shared-site incidence with N=28, K=3, W=14/11, ratio33/14. This note improves the explicit dimension upper bound to **10**, using a small exact normalized-integer coordinate bank for its large-label transverse graph, while retaining the prior analytic four-dimensional trigonometric pair tests. All final signs are exact or certified intervals; the finite coordinate discovery was exploratory numerical optimization, not used as proof.

No dimension lower bound stronger than the prior ≥4 is asserted. The three-dimensional gap is still open and the uniform N28 R³ exclusion unchanged.

## 1. Same literal incidence

Use the same seven Fano points and twenty-one flags (c,L), with lines listed in order
 013,025,046,126,145,234,356.
The flag ordering is lexicographic by this line list and by its three points c in increasing label. Its represented small pair is L\{c}. As proved in the preceding Fano note, small-small cover all, small-large miss exactly represented endpoints, and large-large miss iff flags share their line or removed point. This actual symmetric incidence has every miss degree six, every pair of candidates shares a miss, and three small labels cover all. Uniform x=y=1/22 give exact W=14/11.

## 2. Five-dimensional exact unit vectors for the large transverse graph

For the 21 large flags in the stated order, take the integer rows below and normalize each to unit length; denote the result by w_e∈R⁵. The raw integer row rank is exactly 5.

1. (332639/1, -682686/1, -595432/1, -260754/1, 27545/1)
2. (-400607/1, 37832/1, 373177/1, 519031/1, -655308/1)
3. (-49663/1, 683776/1, 203744/1, -526764/1, 459338/1)
4. (-320161/1, 17778/1, 441487/1, 186720/1, -816949/1)
5. (620645/1, 697713/1, -152318/1, 139394/1, 292172/1)
6. (-441835/1, -605560/1, -442567/1, 47936/1, 489812/1)
7. (-444550/1, 542511/1, -109920/1, 79010/1, 699809/1)
8. (36319/1, -398577/1, -322719/1, -815231/1, -266586/1)
9. (497418/1, -339619/1, 626026/1, 494894/1, -20135/1)
10. (772518/1, -33632/1, -616807/1, -6144/1, -146953/1)
11. (-592495/1, -468882/1, 78901/1, 545930/1, 353319/1)
12. (-341372/1, 380811/1, 343708/1, -746426/1, -251320/1)
13. (-517096/1, -240038/1, 89277/1, -538126/1, 614364/1)
14. (-506356/1, 256783/1, -210596/1, 640284/1, -472602/1)
15. (916666/1, 139679/1, 209715/1, 203774/1, 233901/1)
16. (-112922/1, -208016/1, 31400/1, -895307/1, -376054/1)
17. (-386605/1, 162390/1, -602614/1, 615522/1, -286628/1)
18. (216680/1, 157036/1, 581160/1, 146895/1, 754363/1)
19. (211489/1, -781122/1, 503538/1, 202248/1, 225091/1)
20. (-400746/1, 331995/1, 278866/1, -549899/1, -590785/1)
21. (-108186/1, 87522/1, -915630/1, 357542/1, 120088/1)

Put α=593/736, γ=368/593, s0=465/593; then αγ=1/2 and γ²+s0²=1. Define the transverse cutoff
                   η=(1/2−α²)/(1−α²)≈−0.4251632491.
The standalone exact interval checker compares every normalized inner product w_e·w_f with this rational cutoff (integer dot products divided by square roots of integer norm products). All 42 flag misses are strictly below η, all other 168 distinct flag pairs strictly above. The exact norm/square-root interval comparisons are sufficient; the rounded integer rows, not their preliminary floating discovery coordinates, are the certified transverse vectors.

## 3. Actual unit geometry in dimension ten

Take orthogonal direct sum of an axis e0, the above five-dimensional transverse space, and a fresh four-dimensional trig-moment space. Retain the preceding exact rational circle samples c_i,s_i at parameter i/100, raw X_i=(cos θ_i,sin θ_i,cos2θ_i,sin2θ_i), unit x_i=X_i/√2. For each represented pair use the same negative-only-at-endpoints affine test F_e(θ_i)=C_e+z_e·X_i, constructed by the positive product of 1−cos differences minus half its smallest nonzero sample value. All displayed C_e,z_e parameters are rational.

With ε=1/10000 set
 U_i=γ e0+s0 x_i,
 a_e=α+ε C_e/γ,   y_e=√2 z_e/s0,
 b_e=√(1−a_e²−ε²||y_e||²),
 V_e=a_e e0+b_e w_e+ε y_e.
The same formulas as the d13 construction now live in dimension **1+5+4=10**. The checker establishes b_e²>0 for all flags. Every site is unit by construction. Small-small dot products strictly exceed 1/2, and cross small-large product equals 1/2+εF_e(θ_i), giving exactly the designated misses. Large-large products are
 a_e a_f+b_e b_f (w_e·w_f)+ε² y_e·y_f.
The normalized transverse Gram and the b_e scalars involve only square roots of positive explicitly rational numbers. Rigorous dyadic square-root interval arithmetic directly verifies that each of these final large-large products is strictly on the correct side of cutoff 1/2, and below 1 for distinct flags. Thus all sites are distinct and the literal physical unit-radius coverage matrix is exactly the required 28-label incidence, not a Gram sign approximation.

The replay certifies 210 strict transverse comparisons, 210 final large-large comparisons, 147 exact cross products, 21 exact small-small products, all 378 failed candidate pairs and a covering triple. Smallest cross margin remains 1/505119035668; final large-large margin has a rigorous positive lower bound >0.006 (exact rational interval in the data). Consequently K=3 and W=14/11 hold for all actual shared-role sites with no hidden target restrictions.

## 4. Interpretation

The incidence-only cardinality threshold N≥28 (previous A4 theorem) is now attained by literal Euclidean same-radius geometry in dimension 10. For this specified Fano incidence its minimum realization dimension remains between 4 and 10 (the previous elementary two-set obstruction excludes d≤3). This note is an exact finite coordinate improvement, not a claim that a rank-five transverse realization is optimal or that d4 cannot realize the whole incidence. The prior dimension13 analytic Heawood cycle-space construction is retained as the conceptual existence mechanism.

Files A5-Fano-stock28-dimension10-replay.js and -data.json contain the raw certified integers, exact rational parameters and interval margins.
