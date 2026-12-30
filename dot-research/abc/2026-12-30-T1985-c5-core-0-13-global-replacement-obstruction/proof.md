
# A full-space strict one-point insertion obstruction for the retained {0,13} core

Starting from the true sixteen-site thirteen-safe-five stock of dot-research/abc/2026-12-30T0510Z/results.json, remove original labels 0 and 13. The resulting actual fourteen-core has no safe five-set (previous exact deletion certificate). Nevertheless we prove that **no distinct new spatial point anywhere** enlarges this particular core to a fifteen-site stock with no safe five-set. In particular there is no arbitrary simultaneous replacement of precisely the original coordinates {0,13} that gives a sixteen-stock with no safe five-set: any such final stock would have a fifteen-site prefix containing the retained core and one new site; a safe five-set in the prefix remains safe after the other insertion by restricting any proposed exact triple trace. This removes one of the fourteen previously necessary candidate replacement pairs; it does not assert any of the other thirteen is sufficient, and does not settle unrestricted H(16,3).

The proof uses the exact sphere/halfspace insertion formula independently established in the companion package. All finite reasoning below is literal rational/integer arithmetic; a numerical initial partition suggested certificates, but every certificate is rebuilt and independently verified without tolerance.

## 1. Exact viable-location clauses and a finite root enclosure

For a fixed old core P, define the exact required clauses as in the insertion elimination theorem. For each old five-set require at least one of its old true triples retained excluding the new point x. For each old four-set require either an old true triple retained without x or one of its old true pairs included together with x. Every disjunction uses finitely many strict ordinary sphere-interior literals, strict sphere-exterior literals, and affine halfspace literals from the exact four-contact and recession cross-product catalogue. Their conjunction is equivalent to absence of a safe five-set in the fifteen-stock.

For the root enclosure choose the required clause on the supplied old safe four-set. Its complete exact literal inventory consists of only 34 sphere interiors, no ray halfspaces and no exterior literals. Thus any viable x lies strictly inside at least one of these 34 literal old-contact balls. The supplied root box, in units 10^9 of the original integer coordinates, has endpoints encoded in root-input.json. The replay verifies each of the 34 spheres lies fully within this closed box. For center c/d (positive integer d) and radius squared R/d² with integer R>0, the coordinate containment inequalities are tested by the two positive distances d hi−c_j, c_j−d lo each having square at least R, using the actual scaled integer root endpoints. Therefore no viable point is outside the root box. This proof is based on the complete physical clause, not a heuristic restriction of the coordinate search.

## 2. A complete dyadic closed-box cover

Bisect the current box on its longest coordinate interval, resolving ties by the smallest coordinate index, at the exact midpoint. A path of 0/1 bits specifies successive left/right subboxes. Each endpoint is a rational with dyadic denominator; reconstruct all three intervals with a single common denominator by doubling at every split. The supplied bit paths define a complete binary prefix tree: the replay checks no duplicate or prefix-conflicting leaf, and both children present at every internal node. The tree has 3207 nodes and 1604 closed leaves. Consequently their union is exactly the closed root box, including every dyadic boundary. No assumption of generic x is made.

For 1584 leaves the certificate names one of the required old-four/old-five clauses. The replay recomputes its *complete* physical literal list from scratch, including every relevant recession halfspace. It verifies every literal of that disjunction is false at every point of the entire box, as follows.

For an ordinary sphere represented by positive integer denominator d, center c/d, and radius squared R/d², its inside-test power is
\[
 f(x)=R-\|d x-c\|².
\]
For an In literal to be false it suffices to show the minimum of ||d x-c||² over the closed box is ≥R; for an Out literal to be false use the maximum ≤R. These extrema factor by coordinate: the minimum distance of a closed interval from c_j is zero if it contains c_j, otherwise the endpoint distance; the maximum is the larger endpoint distance. Multiply by the squared dyadic denominator and check literal integer sums. For a strict affine halfspace sign v·(x−p_i)>0, its maximum on a box takes the appropriate endpoint of each coordinate; if that exact affine numerator is ≤0, the literal is false throughout the box. Equality is allowed in these rejection tests because the clause literals require strict positive margin. The replay makes 38,364 such exact full-clause literal rejection checks for the cited leaves, all pass. It does not substitute the numerical initial sphere/ray signs.

The remaining 20 leaves are not falsely claimed to be rejected by a single clause. They lie wholly within the union of three separately certified old-site neighborhoods, described next.

## 3. A rigorous local direction certificate near an old site

Let p be any fixed old site and consider a punctured displacement x=p+δ with ||δ||_∞≤L (L>0 rational). Each strict sphere/halfspace literal has an exact signed scalar form g(x)>0. Write its expansion at p
\[
 g(p+δ)=g(p)+a\cdot δ+b||δ||².
\]
For sphere f(x)=R−||d x-c||², take a=−2d(d p−c), b=−d² for an inside literal; negate all three coefficients for an outside literal. For an affine halfspace the same form holds with b=0. All are integer coefficients in the original coordinate units.

For any required clause, if a literal is true at p or has a nonzero negative value that might change sign in the cube, omit that whole clause from the local certificate. Omitting constraints is a safe relaxation. A nonzero false literal can safely be removed from a retained clause whenever
\[
 -g(p)\ge L||a||_1+3 L²|b|,
\]
because it stays ≤0 throughout the cube. Thus each retained clause reduces to zero-at-p literals only (including the possibility of an empty, impossible clause). This filtering uses exact integer margins for the specified integer L.

Let t=||δ||_∞>0 and v=δ/t, on a closed face of the unit cube. If a zero literal is true then
\[
 a\cdot v+b t||v||²>0\quad\Longrightarrow\quad
 a\cdot v+3|b|L\ge0,
\]
since t≤L and ||v||²≤3. Hence a necessary condition for any viable punctured point is that each retained local clause has at least one such *weak, affine directional* literal true. This is only a relaxation and is used solely for exclusion.

Test it exactly on all six closed faces v_j=±1. Substitution leaves linear inequalities in two variables on the closed square [-1,1]². If all disjunctions could hold at some square point, choose one weakly satisfied literal per clause. The intersection of their closed halfplanes with the square is a nonempty compact polytope, possibly a segment or singleton. It has a vertex, at which two active independent boundary normals span the two-dimensional variable space (since a bounded polyhedron has a pointed vertex even if lower-dimensional). Thus some intersection of two nonparallel lines among the selected literals and the square sides is feasible. Constant true/false inequalities cannot supply independent normals but are evaluated as literals; the four square lines alone handle the full-square case. Enumerate all nonparallel line-pair intersections from the complete retained literal set plus four square sides, retain exactly those within the closed square, and evaluate every conjunction-of-disjunctions at each rational point. The replay uses Cramer's integer numerators, a positive denominator, and exact nonstrict signs. Duplicate or multiple concurrent lines add redundant tests only. Hence this is exhaustive including tangencies, edges, and corner or degenerate feasible regions. A lack of feasible intersection proves no punctured x in this entire local cube can satisfy the physical insertion conditions.

The omitted point t=0 is not a valid distinct insertion. For transparency we also test it as a second label at precisely the same old position by the exact duplicate classification (a ball cannot distinguish coincident sites). At our three centers the resulting fifteen-label catalogues have respectively 176,158,166 safe five-sets with explicit masks; no hidden feasible boundary case is being discarded.

## 4. Three exact local cubes cover every remaining leaf

The retained fourteen-core uses its own zero-based local labels. The three certified centers are local indices 1,2,3 (original labels 2,3,4), with coordinates
(-3321662461,-5055931570,6395951623),
(2638747431,1428986927,3374571973),
(2418507758,-1367501931,-3338096539).
Use L=250000 in the original integer coordinate units.

At the three centers the independent exact local direction test enumerates respectively 47,680 / 48,428 / 46,728 distinct rational intersections across the six faces after within-face deduplication, with 252,470 / 242,646 / 252,916 literal integer signs. No feasible point exists at any face. Thus each entire punctured cube is impossible. The duplicate centers themselves were handled separately as above. All 20 remaining dyadic leaves are each fully contained in at least one of these cubes, verified by comparing their exact rational endpoint coordinates with p_j±L. The replay records owners of every remaining closed leaf.

The root enclosure, complete dyadic cover, direct clause rejections, and three local direction certificates together exclude every point of space. This includes all sphere-plane arrangement boundaries; the relaxation in section 3 is only used in the sound direction of proving infeasibility, and no sufficiency assumption is made about it. Any numerical work that suggested leaf paths or local centers is irrelevant to the validity after exact replay.

## 5. Scope and files

The seed/root data, complete direct-leaf bit paths and clause witnesses, the twenty local-covered bit paths, and exact replay source are supplied. The replay independently rebuilds the physical old spheres, all recession halfspaces, and all required clauses; verifies the root bounds, tree completeness, each direct leaf using actual integer powers and affine signs, local six-face certificate for each chosen old center, duplicate control, and exact cover of all remaining leaves.

This is a full-space theorem for this particular retained fourteen-core, implying a global arbitrary-coordinate replacement exclusion for the original pair {0,13}. It does not prove that any of the other thirteen candidate pairs can attain the target, nor the unrestricted H(16,3). 
