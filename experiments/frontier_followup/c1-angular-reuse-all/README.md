# Almost repeated angular columns, unrestricted balls

This removes the **query-center** cutoff in [the bounded-center result](../c1-angular-reuse-robust/README.md) at the price of a **data** nonresonance hypothesis. In particular it covers arbitrarily directed infinitesimal perturbations within shells of a finite roster with one site per occupied column-shell and every three nominal rays linearly independent. A second version permits unlimited within-shell multiplicity under a pair-direction condition.

Use the same weights W, radii 0<r₁<⋯<r_m=R, m≥2, gap Δ, column diameter ≤δ in angular chord distance, w_{i,a}, V=m Σ_a max_i w_{i,a}, L=1+floor(log₂m) and missing-run parameter G as there. Take δ>0; exact rays are treated in [the base result](../c1-angular-reuse/README.md). Let

    κ=R³/(r₁Δ²),     ε=κδ ≤ 1/100.

Choose one direction v_a from each column. Let B≥1 bound the number of columns with |n·v_a|≤4ε for any one unit n. Let M be the largest number of distinct sites in any one column. For unrestricted open balls and 0<k≤W, actual sites suffice at cost

    O(( min{V(1+log₂(mW/V))³, W(L²+G)} + B W log(2M) )/k).         (1)

The log(2M) in (1) may be replaced by log(2m), even for M arbitrarily large, under the following extra condition. In each column, project onto the plane perpendicular to v_a. For each two distinct directions u,w on one shell take the projected difference of u,w. For any two such differences coming from **different shells of the same column**, require the absolute sine of their projected angle to exceed 40εδ. No test compares two pairs on the same shell. The condition is vacuous when each column has ≤1 distinct site per shell.

With m=Θ(log N), unit weights and ≤1 site per column-shell, B=o(log N/loglog N), a full logarithm Ω((N/k)log N) forces Ω(N) columns, since M≤m and V=mn for n columns. Under the extra condition with arbitrary multiplicity the same lower bound instead requires Σ_a max_i w_{i,a}=Ω(N). These hold even for one threshold. For independent nominal triples, B≤2 for all sufficiently small angular perturbations by compactness over n and finiteness of the roster. For the multiplicity version, choosing generic first-order angular offsets within each column gives limiting projected differences with pairwise nonparallel directions across shells, satisfying the extra condition at sufficiently small amplitude. No uniform amplitude independent of the roster is asserted. If many columns lie near one great circle, (1) need not improve on separate shell nets or the usual VC bound.

More explicitly, let nominal unit rays have least absolute triple determinant η>0 and perturb each by chord distance ≤δ/2, using one actual ray per column as v_a. Each determinant changes by ≤3δ/2 by telescoping. Three actual rays in the same strip would have determinant ≤12ε by expansion along n. Thus (12κ+3/2)δ<η together with κδ≤1/100 suffices for B≤2; for fewer than three columns this is automatic. This quantifies the dependence on shell spacing as well as on nominal geometry.

## 1. Escape to infinity localizes the strong-net problem

Write D=||c||, Q=D²−ρ², f_i=(r_i+Q/r_i)/2. A site r_i u hits iff c·u>f_i. The bounded-center purchases work when Dδ≤Δ²/R. For larger D consider

    |Q| ≥ 4Dδ R³/Δ².

Then |Q|>4R². The f_i are monotone and consecutive differences have magnitude at least

    (Δ/2)(|Q|/R²−1) > (3/2)Dδ R/Δ > Dδ.

Thus the **same** bounded-center purchases work: they are query-independent and the sole required gain was ≥Dδ for inward steps at distance at least two from the peak. This covers both signs.

For the remaining tests n=c/D satisfies

    |f_i|/D ≤ R/(2D) + |Q|/(2Dr₁) < (5/2)ε.

All columns with n·v_a>4ε are wholly hit; columns with n·v_a<−4ε wholly miss. On the nominal directions weighted by column totals buy a linear angular cap net at k/2 (the base result, §1), replacing each selected direction by any actual site from its column. A missed heavy test must then hit at least k/(2B) in some column with |n·v_a|≤4ε. Buy in each column a net at h=k/(2B). With at most M distinct sites, the O(M⁵) bound on ball traces (affine halfspaces of the paraboloid lift) and independent weighted draws give cost O((Z/h) log(2M)) on column mass Z≥h by union bound; buy nothing for Z<h. This proves (1). The refinement requires only the following local argument.

## 2. A thin strip with no cross-shell fan crossings

Fix a column with nominal unit vector v, mass Z≥h, and assume the extra condition. We seek a net for |n·v|≤4ε. Choose orthonormal tangent axes at v; take e₁ to be the signed axis giving the larger absolute tangent component of n, and e₂ the other axis. There are four charts. Divide the hit inequality c·(r_i u)−r_i²/2>Q/2 by c·e₁>D·(2/3). Each hit becomes

    t < A_s(x,y,z) = r_i(e₁+x e₂+y v)·u − z r_i²,

where s denotes the site, |x|≤1, |y|≤6ε, z=1/(2c·e₁), t=Q/(2c·e₁). Work on a box |x|≤1, |y|≤8ε with sufficiently large finite bounds on z,t. It suffices to include one witness of each realizable trace in this chart, finitely many. Increase t slightly for each witness to make misses strict while preserving hits. Take generous z,t bounds with the upper t face strictly above every affine function over the entire chosen x,y,z box.

Within a shell, comparisons of rows depend only on x,y. Let d=u−w be a nonzero difference there, d' its tangent projection. Then

    |v·d|=|[v−(u+w)/2]·d| ≤ δ||d||,    ||d'|| ≥ √(1−δ²)||d||.

At equality of the two rows, the tangent unit vector in direction e₁+x e₂ has absolute dot product ≤16εδ with d'/||d'||. Two such equalities from different shells at one point of the x,y box would force the absolute sine between the projected differences to be ≤32εδ (expand the determinant in that tangent basis), impossible. This reasoning applies to **every subset** of rows, not just the full upper envelope.

For counting we may perturb the constant term of each row independently by a sufficiently small amount, preserving all chosen witnesses, the upper t slack and the absence of such simultaneous equalities by compactness. Choose generic perturbations so that any jointly tight rows and box faces have independent normals: any dependent compatible system involving rows imposes a nontrivial affine equality on their constants, and the box itself is simple. Also avoid four jointly equal rows from one shell anywhere in x,y, by the same dimension argument. Distinct sites on one shell give distinct directions (combine coincident weights first).

For any subset S of rows, let P(S) be the box cut by t≥A_s for s∈S. It has

    O((1+|S|) m⁴) vertices.                                       (2)

Indeed the maximum diagram of the sampled rows in each shell on the x,y rectangle is a subdivision into convex polygons of linear total complexity: one convex cell per winning row and the planar graph bound after omitting redundant straight vertices. Generic constants avoid ties supported only on a box corner or along a box edge and avoid lower-dimensional winners (an interior triple tie of independent comparison gradients allows each winner a sector; dependent ties are excluded). Different shell diagrams have no meeting edges inside or on the rectangle, except for the common box boundary itself, so their overlay has O(1+|S|) cells. Over the closure of each full-dimensional overlay cell, any tight sampled row must be a shell winner, or tied with the fixed winner at some boundary point. To avoid counting many different such ties along one polygon boundary, count **all faces** of the overlay, including open edges and vertices: on each relative interior the list of possible winners is fixed, at most three per shell. There are at most 3m+8 possible tight inequalities there, and each vertex of P(S) is determined by four. This proves (2).

## 3. Pricing missed vertices by Poisson thinning

Independently include each row s of weight w_s with probability 1−exp(−λ w_s), λ=A log(2m)/h for a sufficiently large absolute A. Buy S. For a vertex p of P(S), write D_p for the total weight of rows strictly violating t≥A_s there. When D_p≥h/5, additionally buy a net on those conflicting rows at threshold h/5 for the perturbed affine tests. Its cost is O((D_p/h) log(2+5D_p/h)) by the standard VC ε-net theorem (halfspaces in the fixed-dimensional space of row coefficients). These purchases give a net: any missed witness belongs to P(S) and is a convex combination of ≤5 vertices by Carathéodory. Every hit at the witness violates at least one corresponding vertex inequality in the sense of a row conflicting there. Some vertex's conflict set therefore contains weight ≥h/5 of that very witness's hits.

Each possible vertex requires its ≤4 supporting rows to be included and all conflicting rows absent; these conditions suffice, by independence of the active normals. Hence its probability at λ is at most 16 exp(−λD_p/2) times that at λ/2. For D_p≥h/5 this factor times the local purchase cost is O(exp(−λh/20)) by exponential absorption (λh≥1). By (2), expected extra cost is

    O(exp(−λh/20) m⁴(1+λZ)) = O(λZ).

The sample itself costs at most λZ in expectation, giving the claimed O((Z/h) log(2m)) net. Project selected row identities to actual sites; the finite witnesses were preserved. Summing over charts and columns proves the refinement. Nothing is charged for arbitrary outside-the-strip witnesses in this step.

Run python3 -B check.py for finite controls on the localization, transverse condition, sampled vertex prices and counts. These checks are not the asymptotic proof.
