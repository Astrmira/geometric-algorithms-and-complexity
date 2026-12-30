# Exact thin limit and sharp-order convergence for every fixed period-coset budget

Fix a positive integer N. In units minor semiaxis b=1 let σ_N be the infimal physical point density of a stock that is a union of at most N distinct cosets of a full-rank planar lattice and meets every translated and rotated **closed infinite strip of halfwidth one**. Let ρ_N(κ,1) be the same density infimum for every translated and rotated closed ellipse of semiaxes κ,1, κ≥1. Then:

* σ_N is attained by an actual periodic stock. It is the optimum of a finite compact semialgebraic problem with O(N²) required primitive direction tests (each contains the finite circle-phase ordering conditions). Consequently σ_N is algebraic, without a claim of computational efficiency.
* Explicitly, for every κ≥1,

    σ_N / [1−1/(144 N² κ²)] ≤ ρ_N(κ,1)
       ≤ σ_N [1+(64 N⁴/3+2)/κ²].                    (1)

Thus for every fixed N the genuine full-rotation thin limit is exactly σ_N, and its relative finite-aspect premium has sharp order Θ_N(κ⁻²). Both density infima are unchanged if the target sets are open. The statements do not assert uniform convergence over unrestricted N, or any relation to the local all-unipotent-shear optimum. The preceding sharp N=2 value σ_2=1/6 with improved constants is a separate explicit solution of this general model. Also σ_N=Θ(1/N), by the preceding general period-budget row lower and square boundary sample.

## 1. Geometric finite direction reduction

Take a stock P=∪_(i=1)^n (p_i+Λ), n≤N, with distinct cosets. Set covolume D, let e,f be a Euclidean Gauss basis of Λ, sorted and signed so 0≤e·f≤|e|²/2 and |e|≤|f|. For each primitive v=m e+l f with integer gcd(m,l)=1, its rows have period H=D/|v| in the perpendicular coordinate and actual coset row phases

    t_i=det(v,p_i)/D mod 1.

The maximum actual row gap is H times the largest circular gap g_v in these phases. The necessary strip criterion is Dg_v≤2|v|. This criterion for **all** primitive directions is also sufficient for all real directions, because the bounded witness lemma in §3 below applies to each actual unit direction, including irrational ones. No probabilistic or surrogate-independent phase assumption is made.

In particular the shortest primitive vector e has H/n≤2, or |e|≥D/(2n). Since the reduced basis angle is at least 60°, D≥√3|e|²/2 and |f|≤2D/(√3|e|)≤4n/√3. It follows that D≤8n²/√3 and

    √3/(8N) ≤ σ_N ≤ 1/4.

The upper is given by the square period lattice spacing two; its all-primitive row gaps are ≤2. Its all-real strip cover follows directly from §3. If a primitive v has |v|≥D/2, its row period H≤2, so it is automatically valid. Otherwise use the exact integer coefficient formulas:

    |m|=|det(v,f)|/D ≤ |v||f|/D < |f|/2 ≤2n/√3,
    |l|=|det(e,v)|/D ≤ |v||e|/D < |e|/2 ≤2n/√3.

Therefore it suffices to test the finite set of all primitive integer pairs |m|,|l|≤B=2N (a conservative integral bound). There are O(N²) such directions. For v outside this bank, the reverse determinant inequality already forces H≤2. This is a finite exact geometric reduction, not an angle sampling statement.

## 2. Attainment and exact semialgebraic formulation

For the infimum we may restrict to density≤1 since the spacing-two lattice is valid. This gives D≥n and |e|≥1/2, in addition to the bounds of §1. Rotate so e=(a,0), f=(c,h), with h>0, 0≤c≤a/2, |e|≤|f|. The resulting parameter region is compact, with D=ah≥n, e,f bounded, a≥1/2, and h bounded away from zero. Write each coset in lattice coordinates p_i=α_i e+β_i f with 0≤α_i,β_i≤1. This permits duplicate boundary representations harmlessly. For each primitive pair in the finite bank above the phases are exactly mβ_i−lα_i mod1. Select for each a representative in [0,1] by subtracting one of finitely many integers (endpoints 0 and 1 represent the same circle location), and finitely branch on their nondecreasing order. The consecutive gaps include the final cyclic gap. The strip condition is precisely, for each such gap γ,

    D² γ² ≤ 4 |m e+l f|².

All these are polynomial inequalities with rational coefficients; include |f|²≤16n²/3 and D²≤64n⁴/3 in the bounded region. Each branch is compact and there are finitely many. The objective n/D is continuous since D≥n>0. Thus an optimizer exists over the union of the n≤N banks. If some labeled cosets become duplicate at an optimum, deleting duplicate labels gives the same stock and strictly lowers its counted density (unless they were already distinct). The remaining stock belongs to another allowed n-bank and satisfies the same actual row conditions, including that bank's improved period bounds. Hence the global optimum is attained with distinct cosets; alternatively one may directly take a compact limit of near-minimal stocks. This is the actual infinite-strip σ_N because all omitted primitive directions are automatic and §3 establishes sufficiency. The compact semialgebraic expression also yields algebraicity of the optimum by the real-closed-field quantifier elimination theorem (the set of possible objective values is semialgebraic over Q and its finite endpoints are algebraic). We do not claim polynomial complexity or exponentially fewer phase-order cases.

## 3. Uniform bounded real witnesses, forward conversion

Recall the self-contained geometric lemma (used in the exact N=2 result). If every primitive direction of a periodic stock of covolume D has maximum true row gap ≤2, then for every actual Euclidean unit vector u and center c there is an actual stock point p with

    |det(u,p−c)|≤1,     |p−c|²≤D²+2.                (2)

Proof: the closed rectangle {|u·v|≤D, |det(u,v)|≤1} contains a nonzero lattice vector by the elementary Minkowski area argument. Enlarge it slightly, whose half-rectangle has area>D and thus two points of the same period residue by fundamental-cell overlap; their difference supplies a vector in the enlarged rectangle. Let enlargement decrease to zero using discreteness; divide the integer coefficients by their gcd to make v primitive. The nearest actual v-parallel row lies at signed v-normal distance z, |z|≤1. Its actual arithmetic progression of step v lets us choose the v-axis displacement s in either interval [0,|v|] or [−|v|,0]. Choose its sign so the two contributions to u-normal displacement, z cosθ and s sinθ (with consistent sign convention), oppose. Each has magnitude ≤1 because |v sinθ|=|det(u,v)|≤1. Then the resulting transverse displacement ≤1, and |p−c|²=z²+s²≤1+|v|²≤D²+2. This proves (2), not merely existence of a point somewhere along an infinite strip.

Take a minimizing σ_N stock, whose D≤8N²/√3. Its ellipse power with axes κ,1 is at most 1+(D²+2)/κ² by (2). Contract the actual periodic stock by factor [1+(D²+2)/κ²]^(−1/2); for each c apply (2) before contraction at c divided by this factor. This gives a closed physical ellipse cover and multiplies density by 1+(D²+2)/κ², proving the right side of (1). A slight additional contraction gives an open cover approaching the same bound.

## 4. Reverse conversion requires a uniform finite-aspect premium

Let an actual ellipse cover have n≤N distinct cosets, normalized physical density ρ≤1, so D≥n and shortest vector |e|≥D/(2n)≥1/2. Fix **any** primitive v with row period H=D/|v|. If H<1, its maximum actual gap is <1, which is already more than enough. If H≥1, choose the transverse center coordinate midway in a maximum gap Δ. Every stock row is at transverse distance at least Δ/2 from this center. Among the rows at transverse distance ≤1 there are at most three per coset, because each coset projects to an arithmetic progression of spacing H≥1 and the allowed interval has closed length two. Thus the actual points on these rows give at most 3n axial phases modulo |v|. (The eligible rows cannot be empty for an actual ellipse cover; row phase coincidences only reduce the count.) Each row consists of a true progression along v. Place the axial center at the midpoint of the largest circular gap in all these axial phases. The gap is at least |v|/(3n), so every actual point on any eligible row has axial displacement ≥|v|/(6n)≥1/(12N); all other rows fail the width constraint. Full ellipse coverage along v therefore implies

    (Δ/2)² + 1/(144N² κ²) ≤1.

This uses one actual jointly chosen center (normal midpoint and axial midpoint in the true row phases). It is not a bound on independent continuous row points. Define β=sqrt(1−1/(144N² κ²))>1/2. We have shown Δ≤2β for *all* primitive v with H≥1; the H<1 directions also obey this by their original period bound. Expanding the stock by factor 1/β therefore yields a periodic stock whose true maximum row gaps in every primitive direction are ≤2. By §3 this is an all-real closed-strip cover with physical density β²ρ. Hence ρ≥σ_N/β². For ρ>1 this inequality holds trivially since σ_N≤1/4 and β²≥143/144. This proves the left side of (1) for every actual finite aspect cover. It shows that the relative correction is positive of order κ⁻² for each fixed N.

For any closed periodic strip or ellipse cover, contracting by any factor less than one converts it to an open cover of the same target shape: scale each query center inversely and use the closed witness, whose displacement after contraction has strict margin. Let the factor tend to one. Thus the density infima for the two boundary conventions coincide. Restoring arbitrary b multiplies densities by b⁻² throughout. The theorem is deliberately restricted to the period-coset budget N; it cannot be used to conclude convergence for N=Θ(κ) with bounded normalized density, since the coefficients in (1) depend on N.

## 5. Independent replay

The exact rational replay independently builds actual lattice/coset banks, checks the finite primitive cutoff by determinant bounds against much larger slope lists, verifies row phase gaps (including ties/coincident projections), and constructs the physical two-dimensional center with both normal and axial gap midpoints on genuine rows. Direct real ellipse power enumeration checks the exclusion condition for finite aspect, not just a formal projection surrogate. Additional actual square-boundary stocks and the two-coset optimizer are included. The prior N=2 replay separately checks actual bounded-witness conversion for hundreds of rational directions. No finite direction experiment substitutes for the analytic all-angle proof.
