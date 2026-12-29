# Arbitrary-signed planar old clique capacity: leading coefficient 28/11

## Theorem

For the actual arbitrary-signed planar free-placement B5 polar network with t paid pairs, arbitrary hidden comparison wires, and no direct old-old wires,

    c(t) <= max{2t, floor((28t−24)/11)}.

This improves the earlier general ceiling max{2t,floor((13t−12)/5)} for sufficiently large t. It does not require a pure sign bank. For t<=7 the known exact c(t)=2t and the separate general eight-pair ceiling 17 remain stronger.

The new idea is that a comparison-saturated all-C hexagon whose three old vertices all have degree three blocks each of those vertices from having any pure-C quadrangle corner. This is a consequence of actual signed forcing-region separation, not an unsigned graph claim. It compensates for the hexagon excess in the global face inequality.

## 1. Safe stronger normalization and contact saturation

The standard deletion-only normalization from b5-general-faces removes globally fixed signs, old degree-one words, and adjacent double degree-two words. It removes at most two olds when eliminating at least one pair. Enlarge this by deleting any old whose entire nonempty trace is exactly the full feasible fiber of an individually feasible sign (even if its physical word has more than one contact). Indeed fix the opposite sign: every other original old trace lies wholly in this retained fiber because the traces are disjoint. Delete the one old and the at least one matching pair now globally fixed, and obtain the retained bank by deleting all globally fixed signs and comparisons incident to them as in the standard normalization. This preserves the other old traces exactly and preserves physical planarity. A sign-fiber word in a globally fixed coordinate is the entire bank, impossible for more than one old; the usual forced-sign normalization handles that first.

For any putative counterexample to f(t)=max{2t,floor((28t−24)/11)}, these reductions leave a counterexample: f(t)−f(u)>=2(t−u) for positive integer budgets t>u. (The second branch increases by at least two per unit t, so their maximum does also.) At most two olds are deleted per eliminated pair. If a reduction directly reaches zero paid pairs, at most one old can survive on the one-state bank, contradicting more than 2t original olds with the deletion bound. The one-pair base is immediate. Thus we may normalize repeatedly whenever necessary.

Now after normalization consider any all-C hexagon of the reduced Q having three degree-three old vertices. The three distinct actual hidden boundary poles have pairwise compatible negatives. As proved in b5-pure-twenty-eight-elevenths Section 5 (the initial two observations do not use purity), at most one old word is incompatible with its missing boundary negative, and no degree-three old already contacts its missing boundary pole. If a feasible missing-pole contact can be physically added in the hexagon interior, add it. The contact shrinks one old trace without emptying it, preserves all disjointness, preserves the hidden bank, and splits a six-face into two four-faces in Q by a genuine plane edge addition. It increases D by one and decreases X by one. It preserves the number t,n and the S word inventory (only a degree-three old becomes degree four).

We may reapply the strengthened normalization if any sign-fiber word arises afterward. For example the added contact may make the shrunk trace equal to a full sign fiber; reducing it deletes only one old and at least one paid pair as above. Lexicographic (t,X) strictly decreases for a normalization (decrease of t) or for an additive contact (same t, decrease of X). Both coordinates are nonnegative integers, so the procedure terminates, retaining a hypothetical counterexample if one existed. Use a connected Q augmentation by bridges between actual hidden poles of separate components only, as in the general face theorem; an additive contact is within a single genuine open six-face, not a joining-bridge face, and does not alter component count or old corner counts other than the specified degree increase.

At the terminal saturated graph, every all-C hexagon with all three old degrees three must have the full physical comparison triangle inside it, and every one of its three missing-pole negative requirements must be compatible with its old word. To see this, repeat the general signed proof b5-t8-all-C-hexagon-triangle, now using absence of a feasible addition instead of the special eight-pair tight X contradiction. If fewer than two interior chords exist, at least two geometrically feasible additions exist, at most one sign-blocked. If exactly two chords exist, the old opposite their common endpoint has a geometrically feasible addition. If sign-blocked, its unique third contacted literal forces that missing endpoint positive, and the two actual comparators force its existing two boundary negatives, making its entire old trace exactly the third literal's sign fiber. This is excluded by strengthened normalization. Finally if all three chords exist, any sign-blocked missing requirement gives the same impossible sign-fiber word. Thus the full triangle and all three compatibilities are necessary.

With these prerequisites, the direct Jordan/forcing-region proof of b5-t8-no-hexagon-and-general-upper17, Section 1, applies at arbitrary t and n. It uses no group-size bound and no special eight-pair constraint: a candidate pure-C partner across a corner joining a boundary pole with the old's third pole would force the opposite adjacent boundary pole positive, locate itself physically inside the sector on the wrong boundary side of the actual conflict route, and contradict its own forcing region. The three third negative requirements of the saturated hexagon are pairwise incompatible and individually compatible with every boundary negative, as proved in the comparison-triangle note; their coordinates are distinct. The mutually incompatible three boundary positive signs have coordinate-disjoint forcing regions at all t by b5-conditioning-forcing-regions, Section 2. Thus every old touching such an all-degree-three hexagon has **zero pure-C quadrangle corners**.

## 2. Compensate the all-C hexagon face charge by the pure-C deficit

Use the general notation m suppressed olds, r remaining olds, degree d_i>=3 at each remaining old, total degree d'=3r+D, long-face excess X=(sum_F(ell_F−4))/2, and actual joining bridge count b. In the normalized augmented plane graph Q,

    n=m+r <= 3t−4−D−X.

The total joint face weight is sum_F w_F=2m+3r+D−4t. Every quadrangle has zero weight except a pure-C quadrangle whose weight equals its two old corners. Write P for the exact number of such pure-C old corners. The general corner theorem of b5-thirteen-fifths gives each remaining old i at most d_i−2 pure-C corners. Write p_i for its actual count, and set

    δ_i = d_i−2−p_i >=0,
    δ = sum_i δ_i = r+D−P.

Let H_0 count all-C hexagons with all three old degrees three, and H_+ all-C hexagons with at least one high-degree old (degree at least four). Let R be the number of distinct degree-three old vertices touching an H_0 face. By Section 1 they have p_i=0 and contribute exactly one unit each to δ. Each such old has three rotation corners, and each H_0 uses three of these corners, so 3H_0<=3R. Therefore H_0<=R.

Charge each H_+ to any one of its actual high-degree old corners (one such corner exists, and different faces use different corners). If i is high-degree, at most d_i−p_i=2+δ_i of its corners are not pure-C, so that is an upper bound on its number of charges. There are at most D high-degree olds, because every such old contributes at least one to degree excess D. Writing δ_hi for the sum of δ_i over high-degree olds, we get

    H_+ <= 2D + δ_hi.

The distinct degree-three H_0 olds and the high-degree olds are separate categories, so δ>=R+δ_hi. Equivalently

    H_0+H_+ <= 2D+δ.

This estimate is valid with nonfacial old-corner repetitions or bridges elsewhere in Q: it uses only actual rotation corners and distinct face incidences. There is no claimed upper bound on the number of all-C hexagons by degree-three olds individually before saturation.

## 3. The universal 28/11 bound

Use the general arbitrary-signed long-face weight inequality proved in b5-pure-twenty-eight-elevenths Section 4:

    sum_{ell>4} w_F <= (12/5)X + (3/5)(H_0+H_+).

(The small-face bound at lengths five through eight is stronger, with the sole all-C-six exception; for lengths at least nine, w_F<=ell−3 suffices for the coefficient 6/5 per excess unit.) Combine with the actual quadrangle weight P=r+D−δ:

    2m+3r+D−4t <= r+D−δ + (12/5)X + (3/5)(2D+δ).

Canceling r+D gives

    2n−4t <= (12/5)X + (6/5)D − (2/5)δ,
    n <= 2t + (6/5)X + (3/5)D
      <= 2t + (6/5)(D+X).

Using D+X<=3t−4−n from Euler,

    n <= 2t+(6/5)(3t−4−n),
    11n <= 28t−24.

This contradicts any normalized and saturated counterexample to the desired integer piecewise bound, so the original theorem follows by Section 1.

This argument strengthens a general signed upper coefficient via a new physically meaningful compensating local geometric obstruction. It does not use the finite t=8 sieves, pure extreme assignments, or any unproved universal Hall statement. In particular it does not assert that every all-C hexagon of general budget is forbidden; rather its low-degree corners carry a deficit in saturated graphs.
