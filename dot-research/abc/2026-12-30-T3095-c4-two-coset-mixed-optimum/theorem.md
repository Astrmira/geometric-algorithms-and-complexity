# Exact two-coset mixed-strip optimum and missing-angle finite-ellipse transition

For H≥1, let M_2(H) be the minimum density of at most two distinct cosets of a full-rank planar lattice piercing all translated infinite strips of halfwidth one in all **nonhorizontal** directions, and halfwidth H in the single horizontal direction. Then

    **M_2(H) = (9H²−1)/(48H³).**                   (1)

An actual attaining two-coset stock uses a purely rectangular period with horizontal and vertical lengths

    s=24H²/(9H²−1),      t=4H,

and actual lattice-coordinate offset (a,1/2) with a=1−2/s. Its determinant is D_*=96 H³/(9H²−1), and every actual primitive row condition is verified below. At H=1 this recovers the exact 3×4 plus (1,2) two-coset strip optimizer. The previously proved actual mixed-strip transition theorem gives, for fixed two-coset budget and deleted horizontal angle arc with κβ→c∈[0,∞), H=sqrt(1+c²), the exact real finite-ellipse density limit (1). Thus the full 1/aspect missing-angle transition is explicit for N=1 and now N=2. This does not claim all mixed optimizers are unique for H>1, or solve N≥3. Open and closed density infima agree under contraction.

The geometric determinant bound is different across the three possible relative placements of the relaxed horizontal vector in a true Gauss triangle; the proof below treats all of them, including nonrectangular period lattices. Numerical shape exploration was not used as a certificate.

## 1. Actual phase/row inequalities

Consider two actual distinct cosets Λ and u+Λ with period determinant D. For any primitive v define its circular phase distance d_v=dist(det(v,u)/D,Z)∈[0,1/2] and maximum gap g_v=1−d_v≥1/2. Its true physical row gap is D g_v/|v|. It is at most 2 in nonhorizontal directions and at most 2H in the horizontal direction.

Take a Euclidean Gauss basis e,f with |e|≤|f| and 0≤e·f≤|e|²/2. Then the actual triangle of sides X=|e|≤Y=|f|≤Z=|f−e| is nonobtuse. The fourth period w=e+f is primitive with length W=|e+f|≥Z. For any two circle phases a,b the sum of the three shortest circular distances between 0,a,b is ≤1 (order the three points around the unit circle; each shortest distance is no larger than its corresponding forward circular gap). Replacing b by −b gives both inequalities

    g_e+g_f+g_(f−e) ≥2,
    g_e+g_f+g_(e+f) ≥2.                           (3)

If none of the three Gauss triangle sides is horizontal, their unrelaxed row bounds and the previous exact two-coset triangle inequality give D≤12≤D_*. For completeness that earlier bound used normalized sides p≤q≤r each ≥1/4 and perimeter≥1; nonobtuse Heron gives area≥1/24, hence D≤12. We rederive its relevant weighted variant below. Thus it suffices to handle the case where a horizontal primitive direction is one of these three sides. There is only one horizontal primitive direction up to sign in any period lattice, so at most one of them is relaxed. If there is any shortest horizontal vector, we may choose it as e; otherwise e is nonhorizontal.

## 2. Horizontal shortest side: weighted Heron optimization

Suppose e is horizontal. Divide all triangle side lengths by D and write p=X/D≤q=Y/D≤r=Z/D. Its normalized area A equals 1/(2D). By the individual row bounds and (3),

    p≥1/(4H), q,r≥1/4,    H p+q+r≥1.

Set S=q+r, so S≥max(1−Hp,1/2,2p). Nonobtuseness gives |q−r|≤p²/S, since |q²−r²|≤p². Heron's formula implies

    A²=(S²−p²)(p²−(q−r)²)/16
       ≥ p²(S²−p²)²/(16S²),
    A≥ (p/4)(S−p²/S).

This last expression increases with S, so we may substitute the maximum of the three displayed lower bounds on S. We prove

    A≥A_* := (9H²−1)/(192H³) = 1/(2D_*).

**Branch S_min=1−Hp.** Put z=Hp. Then z∈[1/4, min{1/2,H/(H+2)}]. The area bound is

    (1/(4H)) [z(1−z)−z³/(H²(1−z))].

The bracket is concave on this interval: z(1−z) is concave, while z³/(1−z) is convex (write it as 1/(1−z)−1−z−z²). Its minimum is at an endpoint. At z=1/4 it is exactly A_* with the prefactor. If H≥2 the other endpoint is z=1/2; difference from the candidate is (3H²−11)/(192H³)≥0. If 1≤H≤2 the endpoint is z=H/(H+2), giving area lower 3/[8(H+2)²]. It is at least A_* by

    72H³−(9H²−1)(H+2)² = −(H−1)(3H−2)(3H²−7H−2) ≥0,

since the last quadratic is negative on [1,2].

**Branch S_min=1/2.** Then 1/(2H)≤p≤1/4, possible only H≥2. The area bound p/8−p³/2 is increasing for p≤1/4, so minimized at p=1/(2H), exactly the z=1/2 endpoint already checked.

**Branch S_min=2p.** Then p≥max(1/4,1/(H+2)), and A≥3p²/8. If H≤2 the preceding endpoint comparison applies. If H≥2 the bound is at least 3/128>A_*(2)=35/1536≥A_*(H), since A_*(H) decreases for H≥1.

Thus every horizontal-shortest case has D≤D_*. This includes all H≥1 and the endpoint ties, without assuming the third vertex is centered or the axes perpendicular.

## 3. Reduction when the shortest side is nonhorizontal

If e is nonhorizontal, its row cap with g_e≥1/2 yields D≤4X. Together with Gauss area D≥√3 X²/2 this gives D≤32/√3. The function D_*(H)=96H³/(9H²−1) is increasing for H≥1 and D_*(5/3)=500/27>32/√3 (square positive numbers). Hence for H≥5/3 there is nothing else to prove in this branch.

Restrict to 1≤H≤5/3. Rotate/normalize the Gauss basis by its shortest length X, obtaining e/X=(1,0), f/X=(c,h), where 0≤c≤1/2, h≥sqrt(1−c²)≥h_min=√3/2. Here c is the nonnegative Gauss projection coordinate, independent of which actual vector is horizontal. Write

    r=sqrt(c²+h²), q=sqrt((1−c)²+h²), l=sqrt((1+c)²+h²).

Thus Y=Xr, Z=Xq, W=Xl and D=X²h. The unrelaxed e cap gives Xh≤4 and D≤16/h. Put

    h_0=16/D_*=(9H²−1)/(6H³) ≤4/3.

If h≥h_0 then D≤D_* already. Otherwise only h∈[h_min,h_0] matters (empty interval if h_0<h_min), and we bound the weighted perimeter expressions by their endpoint values after the following reductions.

## 4. Middle Gauss side f is horizontal

From the first of (3) and the corresponding row caps we get

    Xh ≤1+H r+q.

This is convex as a function of c∈[0,1/2], so bounded by max{F_0(h),F_1(h)}, where

    F_0(h)=1+Hh+sqrt(1+h²),
    F_1(h)=1+(H+1)sqrt(h²+1/4).

For either function F, the expression F²/h has derivative sign 2hF'−F. For F_0 this is Hh+(h²−1)/sqrt(1+h²)−1, and for F_1 it is (H+1)(h²−1/4)/sqrt(h²+1/4)−1. Each is increasing in h>0, since each (h²−a)/sqrt(h²+a) increases for a>0. Hence F²/h decreases then increases (or is monotone), with maximum on [h_min,h_0] at an endpoint.

At h_min, F_0>F_1: their difference H(h_min−1)+sqrt7/2−1 is positive for H≤5/3, h_min>17/20 and sqrt7>13/5. At H=1, F_0(h_min)²/h_min<12: use sqrt3<26/15, sqrt7<53/20 giving F_0<383/120, while 12h_min>51/5 and (383/120)²<51/5. As H grows through [1,5/3], derivative of F_0(h_min)²/h_min is 2F_0(h_min)<8 (use h_min<7/8, sqrt7/2<4/3), whereas D_*'(H)≥9. The latter follows by direct differentiation, reducing the sign to (H²−1)(15H²+1)≥0. Thus at h_min both endpoint bounds are ≤D_*.

At h_0, both F_i≤4. For F_0 the desired sqrt(1+h_0²)≤3−Hh_0=(9H²+1)/(6H²) has positive right side, and squaring after multiplying through gives

    H²(9H²+1)²−36H⁶−(9H²−1)²
      =(H−1)(H+1)(3H²−1)(15H²−1)≥0.

For F_1, the function (H+1)h_0 decreases for H≥1 (its derivative has numerator −9H²+2H+3<0). Hence (H+1)h_0≤8/3, and (H+1)/2≤4/3 since H≤5/3. Therefore (H+1)²(h_0²+1/4)≤80/9<9, proving F_1<4. Thus F_i(h_0)²/h_0≤16/h_0=D_*. The endpoint argument proves D≤D_* throughout the middle-horizontal branch.

## 5. Longest Gauss side f−e is horizontal: the fourth direction is essential

Here both inequalities (3) are needed. The row gaps for e,f and e+f are unrelaxed, while only f−e is relaxed. Thus

    Xh ≤ G(c,h):=1+r+min(Hq,l).

For fixed h, 1+r+Hq decreases on c∈[0,1/2]: its derivative c/r−H(1−c)/q≤0 by monotonicity of x/sqrt(x²+h²). Meanwhile 1+r+l increases. Thus the maximum of G over c occurs at their crossing, or at c=1/2 if no crossing before it (at H=1 the crossing is c=0). There is a maximizing c_* with l≤Hq, where G is the latter increasing expression. Put η=(H²−1)/(H²+1). Squaring l≤Hq yields

    2c_* ≤ η(1+c_*²+h²) ≤ η(5/4+h²).

The increasing expression 1+r+l is convex in c, so the chord between c=0 and c=1/2 bounds it. Their difference is at most

    1/(8h) + 5/(8 sqrt(1+h²)),

using sqrt(h²+1/4)−h=(1/4)/(sqrt(h²+1/4)+h) and sqrt(h²+9/4)−sqrt(h²+1)=(5/4)/(sqrt(h²+9/4)+sqrt(h²+1)). Hence for all c,

    G(c,h) ≤ 1+h+sqrt(1+h²)+η C(h),
    C(h)=(h²+5/4)[1/(8h)+5/(8sqrt(1+h²))].

On h_min≤h≤4/3 we have the simple affine bound

    C(h) ≤ 5/4+(h−h_min)/2.

Indeed C(h_min)=1/(2√3)+5/(2√7)<5/4 (use √3>17/10, √7>66/25). Its derivative is

    (1−5/(4h²))/8 + (5/8)·h(h²+3/4)/(1+h²)^(3/2).

The first part ≤19/512; the second ≤(5/8)(4/5)(91/100) because h≤4/3, so the derivative is strictly <1/2. Thus

    G(c,h) ≤ F(h):=1+h+sqrt(1+h²)+η[5/4+(h−h_min)/2].

The derivative sign 2hF'−F again increases in h (a positive linear term plus (h²−1)/sqrt(1+h²) minus a constant), so F²/h has maximum at h_min or h_0. We now check both endpoints by exact inequalities.

At h_0, the coefficient in square brackets is ≤3/2. Let T=3−(3/2)η=3(H²+3)/(2(H²+1))>1. The desired F(h_0)≤4 follows from h_0+sqrt(1+h_0²)≤T, equivalent to T²−1−2T h_0≥0. Multiplying the latter by 4H³(H²+1)² gives the exact polynomial

    (H−1)(5H⁶−13H⁵+33H⁴−37H³+40H²−6H−6).

The second factor, expanded in z=H−1≥0, is

    5z⁶+17z⁵+43z⁴+65z³+72z²+60z+16,

which is strictly positive. Thus F(h_0)²/h_0≤D_*.

At h_min write F_{00}=1+h_min+sqrt7/2, so the endpoint bound is W(H)=(F_{00}+(5/4)η)^2/h_min. We use a simple derivative comparison with explicit rational slack. The constants satisfy F_{00}<319/100 and h_min>173/200 (e.g. square the bounds 173/100<√3<1733/1000 and √7<2646/1000). Thus D_*(1)−W(1)>4078/17300>1/6. Also η' =4H/(H²+1)² and η''=4(1−3H²)/(H²+1)³. The product (F_{00}+(5/4)η)η' is decreasing for H≥1: its derivative sign is negative by

    5H² < (F_{00}+(5/4)η)(3H²−1)(H²+1),

since F_{00}>3 and (3H²−1)(H²+1)≥4H² for H≥1. Hence derivative W'(H) is at most its value at H=1, bounded above by (5/2)(319/100)/(173/200)=1595/173<37/4. Since D_*'≥9, the difference D_*−W decreases by at most (H−1)/4≤1/6 on [1,5/3]. Its strictly larger initial gap stays positive. This establishes F(h_min)²/h_min<D_* and completes the longest-horizontal case. The fourth primitive direction was used explicitly; the three-side weighted relaxation alone would not suffice at some intermediate H.

Together §§1–5 prove the global determinant bound D≤D_* for every actual two-distinct-coset mixed cover, including all orientations of the period lattice and all phase placements.

## 6. Actual attaining stock, every primitive direction

Take e=(s,0), f=(0,t), with t=4H, s=24H²/(9H²−1), so 8/3<s≤3, and offset in lattice coordinates (a,1/2), a=1−2/s∈[1/4,1/3]. Its horizontal rows have normalized gap 1/2 and true physical gap t/2=2H. For primitive v=m e+l f with l≠0, the actual phase residue is m/2−l a mod1. If |l|≥2, its period row gap is at most D/|v|≤s/2≤3/2<2 regardless of phase. If l=±1 and m is even, its phase maximum gap is 1−a=2/s; since |v|≥t, physical gap≤2. If l=±1 and m odd, maximum phase gap is 1/2+a=3/2−2/s; also |v|≥sqrt(s²+t²). The exact defining relation

    3s/4−1 = sqrt(1+s²/t²)

holds by squaring positive sides using the displayed s,t. Thus physical gap is at most st/sqrt(s²+t²)·(3/2−2/s)=2. This verifies actual all-primitive nonhorizontal row gaps with no missing coefficient classes. Nonperiod-direction strips follow from dense projections. It is a genuine mixed strip cover of density 2/(st)=2/D_*.

An at-most-two-coset stock using only one coset cannot improve it: the prior exact M_1(H)=sqrt(4H²−1)/(8H²) is strictly greater than (9H²−1)/(48H³) for H≥1, by squaring the positive equivalent inequality (9H²−1)/(6H)<sqrt(4H²−1), since 63H⁴−18H²−1>0. Thus the bound applies to the at-most-two model and the infimum is attained by the displayed mixed closed stock. Open infimum equals it by contraction. Formula (1) follows, and the existing mixed-strip transition theorem supplies the actual finite-ellipse limit at the missing arc scale.

## 7. Independent controls

The replay verifies exact phase and real row conditions of actual rational rectangular mixed two-coset stocks for many H and large primitive coefficient banks, and actual finite ellipse near-missing-axis witnesses after contraction. Independent rational nonobtuse triangle banks test the weighted shortest-side area law, and exact polynomial factorizations and endpoint constants are replayed using symbolic rational arithmetic. Further rational Gauss-shape banks verify the middle/longest geometric inequalities with certified square-root enclosures. The full analytic proof, rather than these finite banks or numerical exploration, closes the period shape domain.
