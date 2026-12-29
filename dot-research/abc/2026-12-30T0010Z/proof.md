# C5 — finite outer extension complexes, exact two-bank exclusions, and non-matroid obstruction

**Scope.** All results concern strict ordinary Euclidean ball traces of three points on finite real 3D stocks. H(16,3) unrestricted remains in {11,12}; no new universal upper bound claimed. Coordinates below are literal integer triples in shared unit 10^-10, equivalently use the integers themselves (uniform scaling preserves traces). No numerical decision is used in any proved statement.

## 1. A general hereditary structure

For fixed disjoint stocks A and X, define K_A = {S ⊆ X : A ∪ S has no safe five-set}. Safe means that none of the ten three-subsets is an exact (strict) three-point ball trace. If S ⊆ S', a strict ball realizing a three-set T ⊆ A ∪ S in A ∪ S' still realizes T in A ∪ S after restricting the point stock. Consequently any safe five-set in A ∪ S is also safe in A ∪ S'. Equivalently K_A is hereditary/downward closed. No genericity required for this implication.

Let G_A have individual feasible outer sites as its vertices, and edge uv if A ∪ {u,v} has no safe five-set. Every S ∈ K_A must induce a clique in G_A. Missing graph edges may be certified by a particular five-set whose ten triples are all obstructed. In particular, with |A|=12, absence of K4 in G_A (or even in a certified overgraph) excludes H(16,3)=12 for all four-element extensions from X. This is a sufficient exclusion, not a geometric completeness theorem for arbitrary outer points.

The structure is not a matroid, even for actual rational general-position geometry. Section 4 gives a small witness.

## 2. Exact physical trace criterion and independent checks

Use labels 0,..,n-1 and bit m=Σ2^i. For each five-point set Q in affine general position in R³, let λ_i=(-1)^i det of the four remaining homogeneous coordinates (one common determinant sign convention suffices). Then Σλ_i p_i=0 and Σλ_i=0. Let Δ=Σλ_i ||p_i||². With no five cospherical points, Δ≠0. Orient λ so Δ>0 and set S={i:λ_i>0}, B=Q\S. Any exact ball triple T with S⊆T and B∩T=∅ is impossible: summing the strict inequalities for ||p||²-2c·p-t weighted by λ would force Δ<0.

Conversely, for a full-dimensional stock in affine and cospherical general position, every missing exact triple has such a certificate. Apply the strict theorem of alternatives to the inequalities in (c,t): membership inside T has one strict sign and outside the opposite sign; infeasibility gives nonnegative signed weights, zero affine vector sum, nonnegative quadratic moment. Normalize their total positive mass (equal to total negative mass) to one. The resulting polytope of weights is bounded; an extreme point maximizing the moment has affine-circuit support at most five (equivalently, extreme ray of nonnegative kernel of signed homogeneous coordinate matrix has ≤rank+1=5 entries). General position rules out support≤4, and noncosphericity makes the moment nonzero, so it is positive after orientation. A size-one positive S cannot have Δ>0: its convex-combination representation by the other sites and strict convexity of ||·||² imply Δ<0. Thus only |S|=2 or 3 can block a triple. A size-two S blocks exactly S plus any label outside Q; size-three S blocks S itself. This exact criterion also applies to every restriction of the stock to ≥5 points, using only circuits Q wholly contained in that restriction.

Independent **center catalogue**: Write u(p)=||p||²-2c·p-t. The four-variable parameter inequalities of any exact nonempty trace, when closed, define a nonempty pointed polyhedron because the stock affinely spans R³. It therefore has a vertex; at a parameter vertex four independent equalities hold, corresponding to a sphere through a tetrahedron. Noncosphericity prevents any extra equalities. Conversely the four independent contact equalities can be perturbed to any desired strict signs while maintaining strict signs off contacts. Hence from every four-set sphere let I be interior labels and Q contacts; include I∪L for every L⊆Q of requested size. This catalogue is exact, independent of circuit orientation/multiplicity. Nonempty inside signs guarantee a positive squared radius. Exact Cramer determinants evaluate powers and affine orientation; all stocks in the controls have zero degenerate determinants/powers.

## 3. Two real finite outer pools

Take two (different) 12-point fixed bases A80 and A100. Each is already no-safe-five. The attached candidate files contain 80 and 100 rational sites, all individually feasible (independent exact center catalogue, 128700 orientation and 1158300 power comparisons, zero ties). Numerical search proposed them, but the files—not search distributions—define the proved finite problem.

A80: all 3160 pairs tested; precisely 5 edges [0,1], [0,2], [0,69], [1,2], [2,29]. Only triangle [0,1,2], actually feasible (the previously frozen extremal15 insertion barrier). 3155 missing edges each have one literal safe-five mask.

A100: all 4950 pairs tested; precisely 354 edges. Twenty graph triangles, nine actually feasible: [0,1,2] and [0,1,k] for k=52,..,59. Despite the many edges, graph has no K4. 4596 missing edges each have a literal safe-five mask. Independent exact center catalogues prove all nine displayed 15-stocks actually have zero safe fives. Neither empirical sampling nor failure to find K4 is used as proof: the attached exact verifier reconstructs every directed circuit and checks every missing edge's ten triples, every present edge's full no-safe-five condition, and disjoint complete pair partition. It checks for K4 by applying the common-neighbor criterion to each edge. Total 1,874,884 exact circuits, 77510 negative witness triple obstructions, 130676 positive-pair triple classifications and 718718 positive-pair five tests. No K4 in either graph. Therefore no four-site subset of either pool, added to its own 12-base, has no safe five.

The exact finite assembly source also independently classifies feasible larger cliques (20 candidate triples in A100; 9 pass). Candidate pool sources are supplemental discovery provenance. The exact results do not establish absence of outer sites beyond these pools and neither bank is a net over R³.

## 4. Explicit nonmatroid augmentation obstruction

Use pool 80, fixed base chosen by taking A80 labels [0,1,2,3,4,5,6,7,9] (nine sites), and four optional sites X=(bank80[0], bank80[1], bank80[2], bank80[69]) renumbered 0,1,2,3. Let I={0,3}, J={0,1,2}. Exact center catalogue on the following four real stocks gives

| Optional set | n | Exact pair traces | Exact triple traces | Safe five masks |
|---|---:|---:|---:|---|
| I=(0,3) |11|51|83|none|
| J=(0,1,2)|12|60|109|none|
| (1,3)|11|52|82|1411|
| (2,3)|11|51|82|572|

Masks use local order: the nine base sites, then optional labels in the order written. Every determinant and off-sphere power is nonzero. Thus I,J ∈ K_A, |I|<|J|, but I+1 and I+2 contain the respective negative sets (1,3),(2,3). Downward closure excludes both augmentations. So the ordinary finite extension complex violates the independent-set augmentation axiom. This is a real geometric obstruction to treating compatibility as a matroid or relying on arbitrary exchange/greedy placement. It does not preclude other exchange methods or show arbitrary global minimality.

A further exact restriction census within these particular 12 original base sites (with the four optional sites fixed) checks all base subsets by increasing size until a common witness exists for both negative sets. It finds no common base below size 9, and 14 size-9 bases (3938 tested subsets, 783209 negative candidate five-set checks). Good positive sets remain good under every restriction by heredity. This minimum is only within this literal labeled configuration, not all possible geometries.

## 5. Whole-stock restriction census and new near-witnesses

The attached 16-point stock P is the previously independently verified actual 16-safe-five control, with 88 pairs/208 triples. Exhaustively restrict to every stock of size 12..16 (2517 restrictions). The exact directed-circuit census and independent sphere-center census agree completely, including the compatibility profile of each extremal 12-base under its remaining four labels. Counts:

| n | total restrictions | no-safe-five | min safe fives | max safe fives |
|---:|---:|---:|---:|---:|
|12|1820|1319|0|4|
|13|560|235|0|7|
|14|120|23|0|10|
|15|16|1|0|14|
|16|1|0|16|16|

The center census independently checked 1,445,080 tetrahedron orientations and 12,274,080 off-contact powers, zero ties. Among extremal 12-bases there are 28 with four individually feasible remaining sites, five feasible pairs, one feasible triple; a representative is base mask22519, whose remaining labels are [3,11,13,15]. Its four single extension hole counts are [0,0,0,0], pair counts [0,0,0,0,0,2], triangle counts [0,2,7,8]. This is the second candidate base A100.

Two alternate exact feasible 14-stocks from A80 using edges [0,69] and [2,29] were subjected to bounded non-exhaustive numerical addition searches, with actual integer-rounded controls then independently exact classified: 15-stocks with respectively 5 and 7 safe fives, 78/78 pair traces and 178/180 triple traces. These are negative search outcomes only, not universal insertion exclusions. The 9 actual new extremal 15-stocks in A100 were also tested by finite candidate insertions; best numerical hole counts 16 (several), 26 (three), never a 16-stock with zero holes. Do not confuse the numerical addition ranking with the exact finite-pool graph obstruction.

## 6. Replay

The proof relies only on bank coordinates and missing-edge masks, the exact verifier (all positive and negative pairs), independent sphere catalogue, direct controls and integer arithmetic. Full generator/census sources are supplied. Read JSON parts by concatenating the listed negative arrays (A100 part 2 is just the remaining masks). All indices are zero-based; a mask is a literal small nonnegative integer, not compressed or probabilistic evidence. The verification program uses JS BigInt, no third-party packages.
