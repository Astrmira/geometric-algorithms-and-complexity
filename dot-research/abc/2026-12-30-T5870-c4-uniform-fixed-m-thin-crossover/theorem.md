# Uniform thin-ellipse crossover when the period motif count grows slowly with aspect

Let δ_m(K) be the infimum normalized density sρ of all periodic stocks with exactly m distinct motif residues, meeting all translates and all rotations of the area-πs ellipse of aspect K. Here a period representation need not be minimal. Let
              c_m = min_P m G(P)²/(4 A(P))
be the maximal-empty-strip coefficient from the preceding lifting theorem, whose actual minimizer exists. We previously proved for each fixed m, δ_m(K)/K→c_m as K→∞, and the genuine motif efficiency limit
              C_* = lim_{m→∞} m c_m = inf_{r≥2} r c_r.
Those results alone do not justify coupling m and K.

Here is an explicit **uniform** quantitative bound. For every integer m≥1 and K≥24000 m²,
       0 ≤ m δ_m(K)/K − m c_m
                    ≤ 34 · 24000^(2/3) (m²/K)^(2/3).     (1)
In particular for any sequence with m=m(K)→∞ and m²/K→0,
                  m δ_m(K)/K → C_*.
The regime is genuinely simultaneous (m may grow with K); we do not extrapolate (1) to m comparable to K or assert the unrestricted all-stock density. The constant C_* has the previously established interval √3/8≤C_*≤1550979479803223799/4736158311380000000≈0.3274763. The large numerical constant in (1) is deliberately conservative to be uniform over arbitrary optimizing motifs.

The proof applies a uniform geometric compactness bound on the minimizing period shape, followed by an effective Dirichlet row witness with explicit angular error and tangential distance. It does not assume a nested family of minimizers or exchange limits without quantitative estimates.

## 1. A uniform bound on the shape and largest strip gap of every minimizing motif

For any m find the largest power of two n with 2n−1≤m. Then n>(m+1)/4. On the unit square torus use the motif of horizontal points (j/n,0) and vertical points (0,j/n), j=0,...,n−1, with their origin counted once. For every primitive direction (p,q), at least one coefficient is odd (since gcd(p,q)=1), hence relatively prime to n. The appropriate horizontal or vertical motif projection is therefore a whole n-point uniform grid modulo1, so the largest fractional gap is≤1/n. Every square-lattice primitive period vector has length≥1 and fundamental area one; its physical strip width is thus at most1/n. The two axes attain this before adding sites. Fill any unused m−(2n−1) residues by arbitrary distinct new points, which can only decrease strip gaps. This gives
                 c_m ≤ m/(4n²),     m c_m ≤ 4 m²/(m+1)² <4.
No number-theoretic prime-gap estimate is needed for this crude uniform bound.

Now take an actual minimizing m-motif (which exists by the reduced-period compactness proof in the preceding lift packet). Normalize its shortest period to one, and use a reduced period basis v,w with v=(1,0), w=(u,h), 0≤u≤1/2, h≥sqrt3/2. Its physical period area is h. The shortest direction has gap at least h/m, so
      G≥h/m,  c_m=m G²/(4h)≥h/(4m).
The uniform bound just proved implies
          sqrt3/2≤h<16,        h/m≤G<16/m.
In particular the period basis vectors have lengths ≤17 and their sum of lengths is <18, uniformly for all m and all minimizing motifs. This bound prevents optimizing periods from becoming infinitely elongated as m grows. The actual projection gap G is also uniformly of order 1/m. No uniform number of critical directions needs to be preselected in the next argument.

## 2. Uniform true finite-axis upgrade with explicit errors

Write B=[v w]. Fix 0<ε≤1 and b=G/2+ε. For an arbitrary desired unit tangent direction u_*, express B^(−1)u_* in the period basis. Pick its larger absolute component and approximate the ratio of the other to it in [−1,1] by p/q with 1≤q≤Q and |q α−p|≤1/Q, using the elementary Dirichlet pigeonhole inequality. For Q≥2, |p|≤q. The corresponding actual integer period vector, reduced to primitive, has length l satisfying 1≤l<18Q, and transverse discrepancy from the desired tangent direction |det(u_*,v′)|<17/Q. Choose its sign consistently. If n,n′ are the desired and approximating unit normals, the angle inequality gives
                        l ||n−n′|| < sqrt2·17/Q.

For any physical center c, by the definition of G some actual motif row perpendicular to n′ has normal distance at most G/2 from c. Along that very row choose a supplied site at tangential distance≤l/2 by adding integer multiples of the actual period vector v′. Thus the selected real physical p∈P satisfies
  ||p−c||≤sqrt(l²/4+G²/4)≤ l sqrt(1/4+64) <9 l,
  ||p−c|| < sqrt(81Q²+64) ≤sqrt145 Q<13Q.
It follows that the actual desired normal distance is bounded strictly by
         |n·(p−c)| ≤G/2+ ||n−n′|| ||p−c|| <G/2+230/Q.
These estimates use the true periodic motif row and an actual supplied point; no nearest-line substitute is made.

Take Q=ceil(460/ε)≥2, so Q≤461/ε. The normal distance is less than r=G/2+ε/2 and the total displacement less than D=13Q. With major semiaxis a=K b, the actual ellipse power is at most r²/b²+D²/(K² b²), strictly less than one whenever
           K>D/sqrt(b²−r²).
Using G≥h/m>1/(2m), we have
           b²−r² = G ε/2+3 ε²/4 > ε/(4m).
Thus it suffices to impose
                    K>11986 sqrt(m) ε^(−3/2),           (2)
since 2·13·461=11986. This uniform effective condition covers every physical center and rotation, including open queries, with the one literal periodic motif of interest. Uniformly scaling stock and ellipse if necessary makes the physical area πs, preserving δ/K.

## 3. The coupled asymptotic estimate

For K≥24000 m² choose
                     ε=(24000 sqrt(m)/K)^(2/3).
Then 0<ε≤1/m≤1, and (2) holds strictly because its right side becomes (11986/24000)K<K. The minimizing strip motif of Section 1 is therefore itself a genuine finite-aspect ellipse cover with minor axis b=G/2+ε after the common normalization. Its normalized density rate satisfies
    δ_m(K)/K ≤ m b²/h
           = c_m + m G ε/h + m ε²/h
           ≤ c_m +32 ε+2m ε²
           ≤ c_m +34 ε,
where h>1/2, mG<16 and ε≤1/m. The opposite inequality δ_m(K)/K≥c_m is the universal strip obstruction for every periodic motif (strict for each actual cover, nonstrict for the infimum). Multiplying by m gives (1), since mε=24000^(2/3)(m²/K)^(2/3).

For any sequence m(K)→∞ with m(K)²/K→0, the right-hand error tends to zero uniformly; m c_m tends to C_* by the lifting result. This rigorously establishes the coupled thin regime. It does not compare with the unrelated constant-density single-aspect constructions using m of order K.

## 4. Independent actual controls

The replay constructs the square power-of-two cross motifs establishing the uniform c_m bound; checks the actual residue gaps in every sufficiently short primitive direction (the coefficient parity proves the others); and tests the exact explicit constants on physical square cross motifs and a rational seven-motif period from the lifting packet. It uses integer choices K=24000 m² L³ and ε=1/(m L²) for selected L, which exactly match the analytic choice without numerical fractional powers. For actual rational angular directions including ratios with large continued-fraction denominators, and rational physical centers, it uses a continued-fraction Dirichlet approximant q≤Q (or an exact lower-denominator rational direction), constructs the primitive lattice basis and an actual nearest projected motif row plus tangential point, and verifies the exact original strict ellipse powers. It also verifies the density excess estimate on these physical motif controls. The analytic proof above applies to the true minimizing motif without needing its coordinates; the finite verification does not stand in for the universal argument.
