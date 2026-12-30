# A shape-dependent thin-limit correction: linear for needle triangles, quadratic for ellipses

Normalize minimum halfwidth b=1. Let σ_N be the exact minimum density of at most N period-coset stocks piercing all closed infinite strips of halfwidth one. Let F(1,κ) be the full class of compact full-dimensional convex planar bodies of minimum width at least two and diameter at least 2κ, and let ρ_N(F(1,κ)) denote the infimal density of one stock piercing every rigid motion of every member. Define a genuine tapered isosceles triangle

    T_L=conv{(0,−B),(0,B),(L,0)},   B=L/sqrt(L²−1),
    L=2κ≥2.

Its minimum width is exactly two and diameter BL≥2κ, so T_L∈F(1,κ). Set M_N=sqrt(64N⁴/3+2). For κ sufficiently large (explicitly κ≥6N and κ>4√2 M_N),

    σ_N/[1−1/(24Nκ)]² ≤ ρ_N(T_(2κ))
       ≤ ρ_N(F(1,κ)) ≤ σ_N/[1−4√2 M_N/κ]².        (1)

Thus for each fixed N both the needle triangle and the entire common-stock convex family have exact thin limit σ_N with strictly positive relative correction of sharp order **Θ_N(κ⁻¹)**. In contrast, the prior fixed-N theorem proves sharp Θ_N(κ⁻²) relative correction for genuine rotating ellipses of aspect κ. The shape-universal leading constant therefore does **not** imply a shape-universal finite-aspect convergence exponent. The lower uses actual tapered triangles, not a formal diameter perturbation; the upper covers all shapes simultaneously. Both open-interior and closed-body density infima satisfy these bounds; arbitrary physical b rescales all densities by b⁻². No sharp constants or exact finite-aspect optimum are claimed.

## 1. Shape geometry and uniform common-stock upper

Each slanted side of T_L has length sqrt(L²+B²)=BL by the definition of B, and the area is BL. The perpendicular altitude to each such side is two. The altitude to the base is L≥2. The minimum width of a triangle equals its smallest altitude: on an angular chamber of fixed supporting vertices width is a positive sinusoid with strictly negative second derivative, so its minimum over the angular interval occurs on the boundary, normal to an edge. Thus T_L has exact minimum width two; its largest side is BL since L≥2, so its diameter is BL. The containment in F(1,κ) is literal.

Now take a minimizing σ_N stock (existence already proved by the exact finite primitive-row characterization). With n≤N cosets it has actual period covolume D≤8n²/√3≤8N²/√3. The bounded-witness strip lemma gives, for any unit axis direction and center, an actual stock point with transverse displacement ≤1 and total Euclidean displacement norm ≤sqrt(D²+2)≤M_N. This used the true nearest row and an actual row progression, not a continuum covering surrogate.

By the shared-convex-family contained-rectangle theorem, every actual K∈F(1,κ), of half-minimum-width B_K≥1, has a full-width perpendicular chord and another actual point at tangent coordinate X≥κ/√2. Convexity puts inside it a rectangle of horizontal length δX/2 and vertical halfwidth (1−δ)B_K, for every 0<δ<1. Choose δ=4√2 M_N/κ. The rectangle's horizontal **half length** is at least δκ/(4√2)=M_N and its vertical halfwidth at least λ=1−δ>0. Contract the actual σ_N stock by factor λ. Its bounded point witness now has transverse displacement ≤λ and total Euclidean displacement norm ≤λ M_N, by applying the original witness to the inversely scaled center. Hence every such rectangle, at every actual position/orientation, is hit by the stock; therefore every K in the class is hit. A slightly smaller contraction gives a strict interior rectangle witness (and thus a strict interior point of K), approaching the same density. The common-stock density is at most σ_N/λ², which proves the upper in (1). For fixed N this is 1+O_N(1/κ) relative to σ_N, with explicit constants. This is a direct rectangle/strip-witness conversion, not the earlier ellipse-inscription loss, which would give a weaker fixed-N rate.

## 2. The finite needle forces a first-order margin in every primitive row gap

Consider any actual periodic stock covering all rigid motions of T_L, n≤N distinct cosets and density ρ. If ρ>1 the claimed lower is trivial in our regime, since σ_N≤1/4 and [1−1/(12NL)]^-2<4. Hence assume ρ≤1, so D≥n. The general minimum-width row lower applied at the actual minimum-width normal of T_L gives shortest primitive length X≥D/(2n)≥1/2. All primitive period vectors v have |v|≥X.

Fix any primitive v, and consider all T_L rigid motions with its long/base-to-tip axis parallel to v, using the actual oriented perpendicular coordinate as the transverse coordinate. True projection rows have period H=D/|v|. If H<1, their maximum gap Δ≤H<1 already has more than enough margin. If H≥1, take the actual transverse base-center coordinate midway in a largest consecutive row gap Δ. Every stock row then lies at transverse distance at least Δ/2 from that coordinate. Only rows at distance ≤B can possibly intersect the triangle. Since L≥2, B≤2/√3<3/2, so the eligible closed normal interval has length2B<3. Every coset has true row spacing H≥1, hence contributes at most three such rows, and there are at most 3n≤3N eligible row classes. The case of no eligible row would itself be an empty triangle, impossible under the cover assumption.

Each eligible row contains a genuine arithmetic progression of period v, so the union of their axial labels gives at most 3n distinct circular phases modulo |v|. Some circular gap between these phases has length at least |v|/(3n). The transverse center phase is fixed, but axial translation of the base is arbitrary. Every actual point of the triangle must have axial coordinate x from its broad base in [0,L], and hence true transverse absolute displacement ≤B(1−x/L). At the chosen normal gap, any possible stock hit must therefore have

    0≤x≤W := L(1−Δ/(2B)).

If W<|v|/(3n), place the broad-base axial coordinate so this entire closed interval of possible x lies strictly inside the actual largest axial-label gap. Then no point on any eligible true row can hit; all other rows are outside the triangle width. This is an actual rigid motion of the tapered triangle with no stock point, contradiction. Thus finite triangle coverage (even closed) requires

    W≥|v|/(3n)≥1/(6N),
    Δ≤2B(1−1/(6NL)).                              (2)

Both normal and axial coordinates in this obstruction are chosen jointly for the same actual stock; they are not independent row surrogates.

For L≥2 write x=1/L²≤1/4. Since (1+x)²(1−x)=1+x−x²−x³≥1, we have B=(1−L⁻²)^(-1/2)≤1+L⁻². If L≥12N, (2) implies

    Δ ≤ 2(1+L⁻²)(1−1/(6NL))
       ≤ 2(1−1/(6NL)+1/L²)
       ≤ 2(1−1/(12NL)).

This stronger gap bound also holds in the H<1 branch above. Therefore expand the entire stock by factor β^-1, β=1−1/(12NL)>0: every actual primitive row gap is now at most two. By the prior bounded-witness lemma this is a true all-real closed strip cover. Its density is β²ρ, which must be ≥σ_N. Thus ρ≥σ_N/[1−1/(12NL)]², with L=2κ precisely the left bound in (1). Taking infima preserves it for both boundary conventions. The triangle lies in the full family so the middle inequality follows. Since ((1−x)^{-2}≥1+2x) for 0<x<1, the relative lower excess is Ω_N(1/κ). The upper similarly gives O_N(1/κ). This proves the sharp-order correction and its contrast with the prior ellipse theorem.

## 3. Flat-boundary comparison: eventually no finite correction at all

For a rectangle with semiaxes κ,1, any cover also pierces all width-two strips of matching orientation, so its density is at least σ_N. Conversely the original minimizing σ_N periodic stock's true bounded witnesses have transverse displacement ≤1 and norm ≤M_N. If κ≥M_N these points already hit every translated/rotated closed rectangle, without any contraction. For open rectangles, an arbitrarily slight contraction gives strict transverse and axial inequalities, approaching the same density. Thus the density infimum for either convention is **exactly σ_N for every κ≥M_N**. The same holds for any body of minimum width two containing a full-width rectangular core of semilength≥M_N (lower uses its own minimum-width strip, upper uses the core). This illustrates three distinct fixed-budget regimes with the same leading σ_N: sufficiently long flat-core bodies exact, ellipses Θ(κ⁻²) premium, and the tapered needle triangles Θ(κ⁻¹) premium.

## 4. Independent concrete controls

The exact rational replay checks literal isosceles side/altitude/diameter identities of T_L. It then constructs joint transverse/axial gap centers for actual periodic rectangular and oblique multi-coset stocks, counts eligible real rows, and independently enumerates all actual candidate points of selected finite empty tapered triangles via exact inequality (avoiding irrational length comparisons by squaring with sign checks). It also constructs true bounded witnesses of the two-coset strip optimizer in rational-direction banks, applies the common rectangle contraction, and verifies those actual points inside true finite tapered triangles. These controls illustrate the geometric obstruction and conversion; the universal primitive-phase and width-taper proof is analytic, not a finite orientation search.
