# Exact unequal-area two-ellipse baseline threshold through the first resonance gap, and degree-six reduction for all contrasts

Consider all translations of a unit circle and all translations of one ellipse defined by
             x^T Q x ≤ r²,    Q=diag(k²,k^(−2)),    k≥1, r≥1.
The smaller area is π (the circle); the second area is πr². Write ρ0=2/(3sqrt3) for the single-circle optimal point density. Our previous attained-smallest-area rigidity theorem for arbitrary locally finite supplies (packet c4_unequal_area_palette, Section 1) proves that the infimal density equals ρ0 **if and only if** one equilateral triangular lattice of circumradius one, with suitable physical rotation, covers the second ellipse as well. Otherwise there is a strict positive density gap. The criterion is for arbitrary locally finite point stocks, not just lattices. The same iff applies to the open-query infimum, using an arbitrarily small lattice shrink at equality.

Let
             T(k)= min_θ R_Q(R_θ Λ)²
where Λ has side sqrt3 and circle covering radius one, and R_Q denotes the genuine metric covering radius of the lattice. Then the density baseline criterion is exactly r²≥T(k). We compute this threshold analytically over the first resonance gap and its subsequent increasing branch:
             write K=k²;
 for 1≤k≤sqrt3:
       T(k) = min{ (3K²+1)²/(16K³),   3(K²+3)²/(16K³) };
 for sqrt3≤k≤sqrt(2+sqrt7):
       T(k) = (3(K/3)²+1)²/(16(K/3)³) = 3(K²+3)²/(16K³).
The first branch switches from the first to the second expression at
             k⁴ = 1+4sqrt3/3.
This is strictly beyond the geometric midpoint 3^(1/4). In particular the same second rational expression remains exact through the entire interval between this switch and sqrt(2+sqrt7). At the endpoints k=1,sqrt3 the threshold is exactly one. These are actual density phase boundaries for unrestricted supplies, not merely same-primitive upper witnesses. We do not compute the strictly larger optimum density when r²<T(k).

For every algebraic contrast k, the exact T(k) additionally has a finite reduction to univariate polynomials of degree at most six (with real algebraic coefficients); it requires no multivariate quantifier elimination. The enumeration need not be efficient.

## 1. Actual primitive triangles and covering-radius product

Let B have columns (1,0),(1/2,sqrt3/2), so the physical reference lattice is sqrt3 B Z². For each determinant-one SPD metric W define
     Φ(W)= W11 [(W11+3W22)²−12W12²]/16.
It is the squared circumradius in W of the reference physical triangle, since the three unit edge directions are at angles 0,π/3,2π/3, and its physical area is A0=3sqrt3/4. If W has eigenvalues s,s^(−1), s≥1, high axis angle α, then
    Φ(W) = (1+cos6α)/2 P_+(s) + (1−cos6α)/2 P_-(s),
    P_+(s)=(s²+3)²/(16s),   P_-(s)=(3s²+1)²/(16s³).
This follows by multiplying the three edge forms. The two expressions are increasing for s≥1 (strict except at the endpoint derivative), and P_+(s)−P_-(s)=(s²−1)³/(16s³)≥0 by expansion. In particular Φ(W)≥P_-(s)≥9s/16.

For every actual metric lattice, covering-radius squared equals the minimum squared circumradius over all its primitive lattice triangles. One inequality follows because any primitive triangle and its central negative, together with their lattice translates, tile the plane, and every point of a triangle lies within its circumradius of some vertex (barycentric squared-distance identity). For the reverse choose an actual maximum covering-radius Voronoi vertex and three distinct nearest lattice sites on its empty circle. They are noncollinear, and this triangle has no additional lattice site inside or on an edge: points inside the triangle and on open edge segments lie strictly within the circle. Thus it is primitive (Pick's theorem in lattice coordinates). This works also for circle degeneracies with more than three nearest sites. Its circumradius is the covering radius. This avoids assuming one reference primitive triangle remains Delaunay under the other metric.

Every oriented primitive triangle is a translate of the triangle from A^(−1)Λ for an actual lattice automorphism A=B C B^(−1), C∈SL(2,Z), allowing reordering its vertices to positive orientation. For a rotated reference lattice FΛ (F a physical rotation), set W=(Q^(1/2) F A^(−1))^T(Q^(1/2) F A^(−1)). Then W SPD det1, and
             tr(A^T W A)= tr(F^T Q F) = K+1/K.
Conversely for every W SPD det1 and such A satisfying this trace equality, the SPD matrix A^T W A has eigenvalues K,K^(−1), so is F^T Q F for some orientation-preserving orthogonal F. Thus that W is the actual radius product of a primitive triangle of the rotated base lattice in the second metric. Taking all possibilities proves
             T(k)= min_A min_{W: det W=1, W≻0,
                         tr(W A A^T)=K+1/K} Φ(W).                (1)
The minimum is an attained true lattice optimum (covering radius continuous in physical rotation; or the finite bound below). Note it keeps different primitive triangles when they are required by metric contrast.

Let λ(A)≥1 be the largest singular value of A. If W has largest eigenvalue s, singular-value or SPD order bounds under congruence show
             s ≥ max{ (k/λ(A))², (λ(A)/k)² }.
Indeed λ(A)²/s≤ maximum eigenvalue(A^T W A)=K≤λ(A)² s. Hence every candidate at a given λ satisfies
       Φ(W)≥P_-( max{(k/λ)²,(λ/k)²} ).                        (2)
The aligned trial W in the high left coordinate frame of A can attain exactly this radial eigenvalue s, and always gives Φ(W)≤P_+(s). This also provides finite upper bounds.

## 2. The first singular-value resonances and their physical relative axes

Identify the lattice, before the irrelevant global sqrt3 scale, with Z[ω], ω=e^(iπ/3). Write A(z)=u z+v conjugate(z), and δ=ω−conjugate(ω)=i sqrt3. Then
   U=δu=A(ω)−conjugate(ω) A(1),   V=δv=ω A(1)−A(ω)
are Eisenstein integers. The determinant-one identity |u|²−|v|²=1 gives |U|²=N+3, |V|²=N for an integer N≥0. Its largest singular value is
             λ_N = (sqrt(N+3)+sqrt N)/sqrt3.
This is strictly increasing in N. Eisenstein norms a²+ab+b² cannot equal 2 by reduction modulo3, and cannot equal 6 since an even norm forces both a,b even by reduction modulo2. Thus the first possible nonzero N=1 is followed by N=4 or higher. Both N=1 and N=4 occur: the lattice basis automorphism C=[[1,n],[0,1]] has physical shear A=[[1,2n/sqrt3],[0,1]], giving N=n². The actual first resonance has λ1=sqrt3 and next λ4=(2+sqrt7)/sqrt3. λ0=1 consists of rotations.

At the first resonance N=1, V is a unit and U is twice a unit (norm4 forces even coefficients). Write U=2ω^i,V=ω^j. Because U+V=δ A(1), their residues modulo δ sum to zero; in this characteristic-three quotient ω≡−1 and 2≡−1, so i,j have the same parity. The physical high left singular direction α_L is (arg u+arg v)/2 modulo π, because the two complex terms align for the maximizing input direction. Therefore
               cos 6α_L = −(−1)^(i+j)=−1.
All high left axes are perpendicular to actual reference lattice edges. By a rotation by a multiple of π/3 (which preserves Φ) every such candidate can be evaluated with its high left axis vertical. For a concrete actual automorphism C'=[[0,-1],[1,2]], one has A'=B C' B^(-1) and A' A'^T=diag(1/3,3). Thus the needed phase exists and all first-resonance maps yield the same optimization.

## 3. Analytic first-gap solution

Write W=[[x,z],[z,y]] in the original physical frame with a reference edge horizontal. At λ1=sqrt3 we may align the high left axis vertically by the symmetry just proved. The trace equality and determinant imply
       y=(K+1/K)/3−x/9,  z²=xy−1≥0,
       x∈[3/K,3K].
Set H=K+1/K. Substitution into Φ yields the exact univariate cubic
            Φ(W)= x[(4x/3−H)²+12]/16.
Its derivative multiplied by16 is
      (16/3)(x−H/2)² +12−H²/3.
Thus whenever H<6 the objective is strictly increasing on its whole feasible interval, and the minimum occurs at x=3/K, y=K/3,z=0. This condition holds throughout 1≤k≤sqrt(2+sqrt7), since K≤2+sqrt7<5, H≤5+1/5<6 (H increasing for K≥1). This actual first-resonance minimum is
       P_+(3/K) for K≤3, and P_-(K/3) for K≥3,
both equal algebraically to 3(K²+3)²/(16K³). In particular even the previously open decreasing-side alignment is an exact full scalar minimization when one base lattice is required to remain perfectly triangular, not merely a local asymptotic claim.

For the zeroth resonance λ0=1, W eigenvalues are K,1/K and its orientation is free. Minimum Φ=P_-(K), attained by vertical high axis.

For 1≤k≤sqrt3, every higher resonance λ≥λ4 has, by (2) and P_-(s)≥9s/16,
       Φ ≥ (9/16)(λ4/sqrt3)² = (11+4sqrt7)/16 >169/128.
The two candidates just found have minimum≤169/128 across this whole interval: if K≤2 use the zeroth candidate P_-(K)≤P_-(2)=169/128; if K≥2 use the first candidate P_+(3/K)≤P_+(3/2)=147/128. Thus no higher actual primitive can improve the minimum, establishing the first-gap formula globally. Subtract the two expressions with their common denominator 16K³; the numerator difference is
       (3K²+1)²−3(K²+3)² = 2(3K⁴−6K²−13).
The only root in K≥1 satisfies K²=1+4sqrt3/3, giving the stated strict switch; it exceeds3 as required to be above the geometric midpoint.

For sqrt3≤k≤sqrt(2+sqrt7), λ1 is a nearest resonance in logarithmic contrast, since the upper endpoint is sqrt(λ1 λ4). Every resonance then has the lower bound Φ≥P_-(K/3) by (2). The aligned objective at λ1 attains this lower bound, proving the second exact full interval. No other large-contrast branches are asserted here.

Together with the previously proved arbitrary-stock baseline rigidity, these statements yield the exact phase threshold r²=T(k) for the actual ordinary weak piercing problem. For example unequal-area slack can restore baseline at a contrast strictly between two equal-area resonance points, and the switching rule is not simply nearest-resonance contrast distance.

## 4. Exact finite univariate reduction for every algebraic k

Take an upper bound U0=P_-(K) from the zeroth resonance. Any optimizer of (1) has s≤16U0/9=:S0, and hence k/sqrt(S0)≤λ(A)≤k sqrt(S0) by the SPD order argument. So only finitely many actual lattice automorphisms matter: in lattice basis C, ||C||≤cond(B)||A||=sqrt3 λ(A), thus |C_ij|≤ceil(2k sqrt(S0)) suffices. All entries and bound comparisons are algebraic for algebraic k. It is harmless to enumerate a larger certified integer box.

For each automorphism choose an orthogonal high-left coordinate frame L (eigenvectors of A A^T) with its first axis the high direction. Set w=L^T W L=[[x,z],[z,y]]. The trace condition gives
        y=λ² H−λ⁴ x,    z²=D(x):=xy−1,
        x∈[1/(λ² K), K/λ²].
The y coordinate is positive on this interval. For k>1 the quadratic D is positive in its interior, with two different simple endpoint zeros. For k=1 simply evaluate the one possible endpoint for each A. The polynomial Φ(L w L^T) has degree three in x,y,z, and after using y linear and z²=D reduces to
             u(x)+z v(x)
where u degree≤3, v degree≤2, with algebraic coefficients (the physical L entries can be chosen algebraic). On each of the two signs z=±sqrt D, in addition to the endpoints any interior extremum must satisfy the degree-at-most-six equation
             4D (u')² − (D'v+2D v')² =0.                  (3)
Evaluate both actual branches at its real interval roots (extra roots from squaring are feasible points and cannot reduce below the true minimum). If this polynomial is identically zero and k>1, the distinct simple factors of D imply u'=0: otherwise a simple root of D has odd valuation on the left and even on the right. Then D'v+2Dv'=0, so (D v²)'=0; since D vanishes at endpoints, v=0 as a polynomial. Thus both branches are constant and endpoints suffice. This handles all degeneracies without an assumption about isolated stationary points. Comparing the finite algebraic values across the finitely many matrices is an exact method. This is a small-degree reduction of the physical triangle-orientation threshold rather than a complexity claim about the whole lattice enumeration.

## 5. Controls and limitations

The companion replay uses actual rational physical forms in axial coordinates for all chosen contrasts. In each candidate it computes the metric covering radius independently by exact Voronoi clipping (not by a same-primitive formula), verifies its equality to the proposed actual threshold, and tests a large family of additional physical rotations against that lower bound. The nontrivial resonance constructions use the actual C' automorphism and corresponding different primitive triangle. It also verifies the exact cubic identity/monotonicity on genuine rotation shapes in its feasible interval. Thirteen rational K stocks give 325 actual clipped Voronoi controls, 1950 real cell vertices, 6564 tested cuts, 299 actual transformed cubic checks, and 308 integer automorphisms including all 18 first-resonance physical phase controls within the certified small enumeration. The controls test the actual lattices, but the arbitrary-stock threshold theorem relies on the rigorous baseline rigidity and all-primitive exclusions, not on testing angles numerically.

The source results used here are the previously frozen unequal-area baseline theorem and the actual primitive-lattice radius product; all additional resonance exclusions, first-gap optimization, finite polynomial reduction, and its necessary degeneracy handling are established above. For r²<T(k) we obtain strictly more than baseline, not its exact value except where earlier nearby-shape results independently apply. The smallest area is an actual circle in this setup; we make no inference for palettes whose area infimum is not attained in the SPD closure.
