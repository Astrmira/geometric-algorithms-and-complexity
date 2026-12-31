# Thermodynamic law for worst global external ANN graph density

## The exact global intensive limit

For fixed d≥1 and finite λ>1, define g_{d,λ}(n) as the maximum, over all distinct n-site Euclidean stocks in R^d, of the minimum number of directed physical-site arcs satisfying the true all-query external λ-sink condition at every source. It is an integer maximum (the possible edge counts are a finite nonempty subset of 0,...,n(n−1)). Then

    c_{d,λ} := lim_{n→∞} g_{d,λ}(n)/n
              = sup_{n≥1} g_{d,λ}(n)/n

exists, is finite, and is nonincreasing in λ. For every n, the maximum g is unchanged when restricting to arbitrarily perturbed generic stocks with all unordered pair distances distinct (and, if n permits, affine general position). This is a genuine global minimum-edge density, not a packing count only at a single source.

### Superadditivity using all failed internal subsets, not only individual mandatory arcs

Take maximizing stocks A,B of sizes n,m. For each source in each stock and every internal outgoing neighbor subset that fails the true external λ-sink test, choose one real bad query witnessing that failure. Such a witness consists of a query q, a real target i strictly closer than the source by the λ factor, and no selected neighbor strictly improving on the source. This is a finite family (only finitely many rows and subsets), even though the queried space itself is continuous.

Translate the two stocks far apart along one fixed axis in the same R^d, translating each family's queries with its stock. Since both stocks and both finite witness families are bounded, choose separation so that at every witness of either stock, every outside site is strictly farther than its source. If a global admissible graph restricted to a source in A has an originally failing internal outgoing subset, the selected original witness remains bad at that source and no selected outside neighbor improves. Contradiction. Thus the internal rows in A form an admissible internal graph, and likewise B. The global graph must have at least g(n)+g(m) internal edges, regardless of its cross edges. Consequently

    g(n+m) ≥ g(n)+g(m).

This preserves arbitrary collective optimum constraints; it applies even if very few arcs were individually mandatory in either stock.

The earlier local covering theorem gives g(n)≤n D_d(λ), with D_d(λ) finite (strict spherical packing times a universal polylogarithmic factor suffices). Nonnegative superadditivity and Fekete's lemma yield the stated limit. For clarity, for each fixed p and n=ap+b, g(n)≥a g(p), so liminf g(n)/n≥g(p)/p; take the supremum over p, while limsup cannot exceed it. Monotonicity in λ holds since the same graph stays admissible when the badness factor increases.

### Robust finite extrema under all-distance generic perturbations

For a stock attaining g(n), choose the same finite family of witnesses for every failing source/subset. At a bad witness q with source s, replace it by q_t=(1−t)q+t s for a sufficiently small t>0. Strict true badness relative to its chosen target is open and still holds; if the outgoing subset is nonempty, every nonimprovement inequality becomes strict: its squared-distance difference from source is an affine function of q, nonnegative originally and strictly positive at q=s for any distinct other site. For the empty subset there is nothing to make strict. Thus all failing subsets have strict real witnesses at once.

A sufficiently small perturbation of all physical sites preserves every one of these strict badness/nonimprovement inequalities at the fixed chosen queries. The old internal failing subsets still fail, so the new stock has minimum required edge count at least g(n), hence equals the maximum. The open perturbation neighborhood contains generic stocks: avoid the finitely many nonzero polynomial zero sets expressing pair-distance equalities, site coincidences and affine dependencies among subsets of allowed size. Rational coordinates can be chosen therein. This does not assert that the original nearest ties persist; it proves the required edge count persists for every fixed finite λ because each relevant failed subset has a strict actual witness.

This robust statement applies to the complete mandatory and almost-complete stocks as special cases.

## Lower via contact packings, with an exact high-λ coefficient in classical lattice dimensions

In any finite packing of congruent balls (scale minimum center distance to 1), let E be the number of touching unordered pairs. For each contact pair s,i, the query at i itself makes i the sole strict improving other neighbor compared with s: all distinct sites' distances to i are at least 1. Both directed contact arcs are individually mandatory for every finite λ>1. Thus g(n)≥2E for a packing of n centers. If A_d is the supremum of average contact degree of finite congruent-ball packings in R^d, then

    c_{d,λ} ≥ A_d.

In particular every full-rank lattice L with shortest-vector length normalized to 1 and kissing number τ(L) has c_{d,λ}≥τ(L). Indeed choose a basis and take boxes in its integer coordinates {−m,...,m}^d. There are n=(2m+1)^d lattice sites, and each site outside a fixed-width boundary strip has all τ(L) shortest-vector translates in the same box. The width can be the maximum infinity-norm of the finitely many minimal vectors' integer basis coordinates. The interior count is n−O_L(n^(1−1/d)) for d≥2 (n−O(1) in d=1). Therefore directed mandatory arc count ≥τ(L)n−O_L(n^(1−1/d)). These exact target queries are not hypothetical limiting directions.

The earlier local theorem proves D_d(λ)=τ_d (ordinary Euclidean kissing number) for λ above a d-dependent plateau threshold. Thus for any dimension in which a lattice achieves τ_d,

    c_{d,λ}=τ_d   on that high-λ plateau.

Examples include dimensions 1,2,3,4,8,24 with the classic Z, triangular, face-centered cubic, D4, E8 and Leech realizations and their established kissing numbers. These are known lattice/kissing facts, not new results here: for d4 see O. Musin, *The kissing number in four dimensions*, Ann. Math. (2008), https://arxiv.org/abs/math/0309430; for d8,d24 the classical Levenshtein and Odlyzko–Sloane 1979 kissing bounds and E8/Leech minimal vectors (Bannai–Sloane uniqueness, Can. J. Math. 1981, https://doi.org/10.4153/CJM-1981-038-7). The result here is the exact transfer from those contact configurations and the local external-degree theorem to the worst global all-query directed graph's intensive density.

Do not confuse this with exponentially large Euclidean lattice kissing numbers in arbitrary dimension. The 2019 claimed exponential construction was retracted (author's retraction https://msp.org/cnt/2019/8-2/cnt-v8-n2-x08-Retraction.pdf); a subsequent purported repair is also contested. The newer preprint *Lattices with Large Kissing Number from Local Density*, https://arxiv.org/abs/2610.14380 (October 2026), gives a claimed 2^{Ω(sqrt d)} Euclidean lattice lower, and also describes the earlier correction context. Our contact transfer is unconditional as an implication of any established lattice or packing bound; no disputed exponential lattice result is used in any theorem or example.

## Plane and line: exact global intensive density for every λ>1

In the plane, the planar graph of full Voronoi-facet adjacencies (strong Delaunay edges) supports exact Euclidean greedy navigation for every actual external query, not only high λ. At a non-nearest source s, its Voronoi cell is the intersection of all halfspaces comparing s against other sites. In its irredundant halfspace representation, every true facet comes from one such physical neighbor. If q lies outside the cell, at least one facet halfspace is violated, and that neighbor strictly improves upon s. Every full Voronoi facet contributes a strong straight Delaunay edge; these do not cross. Degenerate cocircular ties do not require weak diagonal edges; collinear stock uses its adjacent chain. Therefore ≤3n−6 undirected edges for n≥3, hence ≤6n−12 directed arcs. So c_{2,λ}≤6 for every λ>1. Triangular lattice patches supply the lower 6, proving exact c_{2,λ}=6 throughout. This contrasts sharply with the prior local planar D₂(λ)→∞ as λ↓1: local worst source degree alone does not determine global density.

In one dimension the adjacent chain supplies both directions and exact navigation for any query; equally spaced points show all 2(n−1) directed adjacent arcs individually mandatory. Thus c_{1,λ}=2.

## Opposite slack regime and a separate conjecture

The previously proved robust moment-curve/coded complete stock in dimension d≥3 has M≥c_d(λ−1)^(-ceil(floor(d/3)/2)/4) with minimum graph M(M−1). Superadditivity now transfers this to

    c_{d,λ} ≥ M−1,

so the fixed-dimensional thermodynamic density diverges as λ↓1 in every d≥3. This is different from the planar and linear cases. The previous near-orthogonal complete stock theorem also yields c_{d,λ}≥exp(Ω_λ(d)) for each fixed finite λ, independently of any kissing-number lattice construction.

There remains a deep distinction between local P(d,λ) packing extremality and global c_{d,λ}. In the high-λ kissing plateau, the equality of contact lower and local upper is automatic in the classical lattice-optimal dimensions, but not known generally. A natural **global saturation conjecture** is that c_{d,λ}=τ_d for all d whenever λ is in the local kissing plateau, even in dimensions where no periodic congruent packing is known to realize the local kissing number at every center. This would assert that high-λ global navigation can attain the same asymptotic storage intensity as the local packing obstruction, perhaps through noncongruent/hierarchical arrangements or genuinely collective requirements. It is an unproved conjecture, conceptually distinct from the station-query interchange conjecture and from local exact packing equality. The thermodynamic theorem gives it a precise invariant and monotonicity; it is not assumed in any bound.
