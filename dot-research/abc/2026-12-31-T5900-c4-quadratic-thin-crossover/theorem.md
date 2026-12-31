# Quadratic thin-axis upgrade and matching fixed-m order

For a periodic planar stock P with m distinct motif residues and period area A, let G(P)>0 be its true maximal empty-strip width. For every K≥1 define the true squared minor radius required at aspect K by
 R_K(P)² = max_{c, u unit} min_{p∈P} ((n·(p−c))² + (u·(p−c))²/K²),
where n is a perpendicular unit vector. This is precisely the infimum squared minor semiaxis of an ellipse of aspect K whose every translate and every rotation meets P, with strict inequalities used for open queries. The maximum exists by periodic compactness and coercivity. Normalize physical area by uniform scaling as usual. The previously established constants are
 c_m=min_P mG(P)²/(4A),   δ_m(K)/K=inf_P mR_K(P)²/A,
 C_*=lim m c_m.
The second identity also holds for open queries: any radius strictly larger than R_K covers all, so the open-cover and closed-cover density infima coincide.

**Theorem 1 (quadratic upgrade).** For every fixed periodic P there is a finite D(P) such that for all K≥1,
                  G(P)²/4 ≤ R_K(P)² ≤ G(P)²/4 + D(P)²/K².
The upper cover can be made strict with that displayed minor radius by taking D slightly larger. No angular accuracy depending on K is necessary.

**Theorem 2 (uniform simultaneous regime and positive lower).** For every m≥1 and K≥1,
          0≤m δ_m(K)/K−m c_m ≤ 2·1233² (m²/K)².       (1)
For every m≥1 and K≥max(1,m),
          m δ_m(K)/K−m c_m ≥ 1/(720 K²).               (2)
In particular for each fixed m the thin coefficient correction is genuinely Θ_m(K^−2), not merely an upper bound. If m→∞ and m²/K→0, the uniform error tends to zero quadratically in that ratio and mδ_m(K)/K tends to C_*. This substantially strengthens the previous uniform bound O((m²/K)^(2/3)); it does not assert simultaneous convergence outside this regime.

## 1. The sign-directed nearest-row witness

Let the period basis v,w have lengths bounded by B_max and sum bounded by B_sum. Normalize shortest period length one, which preserves all normalized density expressions. For an arbitrary desired tangent u, express u in lattice-basis coordinates. By Dirichlet choose a rational approximation p/q to the ratio of the smaller to the larger coefficient with 1≤q≤Q, |p|≤q, discrepancy |qα−p|≤1/Q. The corresponding primitive period v′, sign-aligned with u, satisfies
           l=|v′|≤B_sum Q,   |det(u,v′)|≤B_max/Q.
The determinant bound follows from the area determinant and the fact that the larger basis-coordinate magnitude times A is at most B_max. Primitive reduction can only improve these bounds. Choose just
                         Q≥2 B_max/G.
This ensures |sin θ| l≤G/2, where θ is the signed angle between the approximating and desired tangent.

For any center c there is an actual supplied motif row parallel to v′ with perpendicular distance at most G/2 by the maximal-gap definition. Along that row, actual supplied sites occur periodically at spacing l (additional sites cannot hurt). Instead of taking the nearest Euclidean site, choose the supplied point p immediately to the left or to the right of the tangent projection of c, using whichever of these bracketing choices makes the induced angular normal component have sign opposite to the original row-normal component. Their tangential distances are both at most l. If either component is zero, choose either sign-compatible point.

Writing d=p−c in the approximating unit tangent/normal basis, the actual desired unit-normal component is the sum of d_normal cosθ and ±d_tangent sinθ. The first has absolute value≤G/2; the second also has absolute value≤|sinθ| l≤G/2. They are of opposite signs (or one is zero), so their sum has absolute value≤G/2, with NO added angular error. Also
                   |d|≤sqrt(l²+G²/4).
Thus D chosen larger than sqrt((B_sum Q)²+G²/4) suffices for strict
  (n·d)²+(u·d)²/K² < G²/4+D²/K²
at every real center and angle. This proves Theorem 1 and is the key improvement over nearest-Euclidean-choice estimates. The actual ellipse axes must be Kb,b, with b²=G²/4+D²/K²; the above verifies its literal strict power. The lower G²/4 follows directly from the centerline of a maximal empty strip.

## 2. Uniform upper bound for growing m

The previous fixed-m minimizer and power-of-two cross motif proof showed that c_m is attained and m c_m<4. Normalize an actual minimizing period with v=(1,0), w=(u,h), 0≤u≤1/2, h≥sqrt3/2. The average-gap inequality yields
  G≥h/m,  c_m≥h/(4m),
so h<16 and G<16/m. Hence B_max<17 and B_sum<18 (and G>1/(2m)). Choose the single integer Q=68m. Then B_max/Q<1/(4m)<G/2, so Section 1 holds. Its actual displacement is at most
  sqrt((18 Q)²+G²/4) < 1224m+8/m ≤1232m<1233m.
Take D=1233m. The literal minimizing stock with this finite-aspect minor radius is itself an actual strict cover, and
   m δ_m(K)/K ≤ m² [G²/4 + (1233m)²/K²]/h
              = m c_m + (1233²/h) m⁴/K²
              ≤ m c_m + 2·1233² (m²/K)².
This needs no compactness in K or summation over infinitely many period directions, and works for every K≥1. The crude constant is deliberate; the improvement in the rate is the substance.

## 3. Universal positive quadratic correction for fixed motif count

Take any periodic stock with m distinct motif residues, shortest period length1 and reduced period height h≥sqrt3/2. A maximal strip gap G is attained in a primitive period direction v′ of length l: indeed a shortest-direction gap gives G≥h/m, and all primitive vectors of length>m already have full row spacing less than h/m, so only finitely many can attain G; dense directions cannot. Put s=h/l for its full row spacing. Then 1≤l≤m and G≤s.

Place the center on the midline of one such maximal gap, and allow its tangent coordinate to vary modulo l. No supplied site has normal distance less than G/2. Consider the band of sites with normal distance≤G/2+s/2 from that midline. Each motif contributes at most three actual rows in the band, since its individual rows are spaced s and the band has total width G+s≤2s. For each of at most 3m rows, its tangent phase modulo l determines a periodic progression of sites; even if rows or phases repeat, the union has at most 3m distinct phases. Some complementary gap has length≥l/(3m). Choose its midpoint as the center's tangent coordinate. Then for every supplied site in this band the absolute tangent distance is at least l/(6m), and thus its true required minor square is at least
                       G²/4+l²/(36m²K²).
For every site outside the band the normal square alone is greater than (G/2+s/2)²≥G²/4+s²/4. This latter bound is at least the required expression whenever
               K≥ l/(3m s)=l²/(3m h),
which follows from K≥m since l≤m and 3h>1. We have exhibited one honest physical center and angle for which no site can improve on the expression. It follows that
    m² R_K(P)²/h ≥ m c(P) + l²/(36 h K²).             (3)

To make this lower uniform over all (including very elongated) period shapes, if h≤20 use l≥1 to bound the increment by 1/(720K²). If h>20 instead use m c(P)≥h/4>5, whereas m c_m<4. Its excess already exceeds one, which is more than 1/(720K²). Therefore (3) and the strip obstruction yield (2) after taking the infimum over the entire class. No assumption about a finite K optimizer or continuity of nearest rows in the optimizing process is required.

The two bounds imply the exact order of convergence for fixed m and the strengthened uniform coupled limit. The factor in (2) is not claimed sharp; the next theorem will address exact second-order coefficients for a fixed physical stock, distinct from optimization over stock.

## 4. Control design

The independent replay reconstructs real periodic motif stocks (square power-of-two crosses and a rational seven-residue period), computes their true maximum strip gap by bounded primitive-vector enumeration using the average lower h/m, and checks the sign-directed row witness on rational unit directions and centers. Unlike the previous upgrade, its Dirichlet Q is independent of K; exact signed normal decomposition and actual ellipse powers are checked at several K scales. It also explicitly constructs the midline lower control by enumerating actual nearby motif rows and their tangent phases, chooses the actual largest phase-gap midpoint, and checks the exact original lower power for every nearby row (and the analytic outside-band bound). This finite bank checks the new proof mechanism, not an exhaustive approximation of arbitrary geometries.
