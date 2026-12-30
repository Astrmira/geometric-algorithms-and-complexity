# Exact continuous independent-disk robust optimization inside an order cell

## Theorem

For n≥3 nominal rational planar sites in general position, with k interior sites, give each site i a positive rational uncertainty weight w_i. Actual positions are independently chosen anywhere in the closed Euclidean disks

    p_i' ∈ B_closed(p_i, ε w_i),

for a given nonnegative rational ε. Suppose ε is strictly below the exact first order-type degeneration radius ρ_ord defined in §1. Then the minimum-price **single** plane strictly navigating graph for all configurations in these continuum disks, with rational signed edge prices and required/forbidden edges, is computable in

    2^{O(k²)} n^{O(1)}

operations and FPT bit time in the rational input size. The algorithm uses an exact polynomial-time preprocessing that finds the complete finite set of possible angular row intervals over the entire continuum, not mere sampling. The actual optimization then invokes the independently reviewed A3 interior-parameter FPT solver with interval compression (the common-order-type robust theorem). This is an order-stable uncertainty result; no claim that arbitrary-radius uncertainty preserves order or admits this solver.

## 1. Exact weighted order-cell radius

For a nominal noncollinear triple a,b,c, define a centrally symmetric convex polygon

    K = conv{ ±(p_i−p_j)/(w_i+w_j) : i<j among the triple }.

It contains 0 in its strict interior (the directions span the plane). Its centered inradius ρ_abc is exactly the least scale ε for which the three perturbed disks admit a collinear configuration, including possible coincidence.

Indeed take a line with unit normal n and offset z, written n·x=z. Each original point can be moved onto it within εw_i iff z lies in the closed interval [n·p_i−εw_i,n·p_i+εw_i]. The three intervals have a common point iff all pair intervals meet, equivalently

    |n·(p_i−p_j)| ≤ ε(w_i+w_j)  for every pair.

For fixed n the smallest ε is the support value h_K(n). Minimizing over directions n gives exactly the radius of the largest centered disk contained in K, equivalently its minimum Euclidean supporting-edge distance from 0. The minimum is attained and projection onto a common middle admissible line produces a collinear perturbation. Since K is a rational polygon of at most six vertices, the squared radius is a rational number obtained by checking its edge distances. The global first degeneration threshold is

    ρ_ord = min over all triples ρ_abc.

For uniform uncertainty weights 1, the support is half the triangle width. The minimum width of a triangle equals its minimum altitude: between two successive supporting-vertex changes as the unit normal rotates, the width is a positive dot product with a fixed difference vector, whose second angular derivative is minus itself; it is concave and has a minimum at a change. At such an endpoint one support line lies on a triangle side and the width is the corresponding altitude. Thus

    ρ_ord² = min over triples |cross(p_j−p_i,p_k−p_i)|² /
                                        [4 max of its three squared side lengths].

This is exact, not just an orientation-margin estimate. For ε<ρ_ord each orientation is nonzero on the whole product of disks; continuity on that connected product gives its fixed nominal sign. No two sites can coincide (that would degenerate a triple). Hence all realizations have the same labeled order type, hull and k. At ε=ρ_ord at least one triple can be degenerate, so the strict bound is the natural scope of this theorem. (n≤2 has a trivial graph model governed by possible coincidence.)

## 2. Exact occurrence of one candidate angular interval

Fix an ordered row s→t. Use the common nominal cyclic ray order at s. Enumerate every proper closed rank interval J within an open semicircle containing the target ray t, including singleton t (if two endpoints differ, their directed CCW angle must be <π, determined by the fixed determinant sign). Let a,b be its one or two endpoint labels, and let O be the other labels outside it, excluding source s. Put r_i=εw_i and Q={s}∪O.

For a proposed position x of target t, with |x−p_t|≤r_t, write d_i=|p_i−x|. The actual source-target distance R ranges over the whole closed interval

    max(0,d_s−r_s) ≤ R ≤ d_s+r_s,

because the source is chosen independently in its disk. The possible distances of any other site u≠s,t from x likewise range over [max(0,d_u−r_u),d_u+r_u]. Since order type is stable t' cannot coincide with s', so require R>0.

The true responder interval is exactly J for some realization with target x iff there exists such R satisfying:
- every outside u∈O can be chosen **nonresponding**, i.e. d_u+r_u≥R (weak);
- both endpoints u∈{a,b}\{t} can be chosen **strictly responding**, i.e. max(0,d_u−r_u)<R, equivalent to d_u−r_u<R when R>0;
- the target is automatically responding; all other sites inside J may be chosen arbitrarily.

Necessity is immediate. For sufficiency choose the source at distance R; choose each outside site farthest from x and each endpoint nearest to x (or just anywhere meeting its inequality). These choices can be made independently (source and target excluded from the other candidates) and simultaneously. Because the disks are order-stable, all ray orders remain fixed. The actual responders include the endpoint(s) and no label outside J, so their smallest angular interval is exactly J. There is no hidden requirement on inside labels.

## 3. Eliminating the source-distance variable

For fixed target x choose

    R = U(x) = min_{v∈Q} (d_v+r_v).

All upper bounds are then simultaneously satisfied, and this is the best possible choice for every lower bound. It is positive (all weights positive and ε>0, or at ε=0 nominal labels distinct and Q excludes t). Hence J is realizable for some x in the target disk iff the following **two-dimensional** system holds:

    |x−p_t|≤r_t,
    d_s−d_v ≤ r_s+r_v       for every v∈O (v=s is trivial),
    d_u−d_v < r_u+r_v       for u∈{a,b}\{t}, v∈Q.

This is exact, including the weak outside vs strict endpoint distinction. No joint variables for the uncertain positions of O are needed. The construction in §2 recovers a true feasible realization for a satisfying x if desired.

For fixed rational radii each pair inequality is Boolean combinations of linear and quadratic polynomial comparisons in x. Put A=|x−p_i|², B=|x−p_j|² and C=r_i+r_j≥0, L=A−B−C² (affine in x since leading quadratics cancel). Then

    sqrt(A)−sqrt(B) ≤ C
       iff L≤0 or (L>0 and L²≤4C²B);

    sqrt(A)−sqrt(B) < C
       iff L<0 or (L≥0 and L²<4C²B).

The strict formula is not obtained by merely weakening the first branch; equality L=0 with positive right-hand side is allowed by the second branch. The derivation squares only nonnegative sides after the indicated sign distinction. Target disk is a quadratic constraint. The whole occurrence test has O(n) polynomials of degree ≤2 in two real variables and rational coefficients.

## 4. Exact polynomial-time occurrence tests and FPT optimization

One may invoke fixed-dimensional real algebraic decision algorithms (e.g. Basu–Pollack–Roy, *Algorithms in Real Algebraic Geometry*, second edition, Springer 2006, chapter on quantifier elimination, DOI 10.1007/3-540-33099-2). Here even an elementary vertical sign decomposition of lines and conics suffices:

- Factor the nonzero input polynomials into distinct squarefree rational factors. Handle constants immediately and vertical factors as polynomials in x.
- For nonvertical factors project their y-leading coefficient, resultants with their y-derivative, and pairwise resultants in y. Remove identically zero redundant factors and use primitive distinct coprime factors over Q(x). Every remaining projection polynomial has bounded constant degree.
- Isolate all real x roots. On each open interval between critical x values choose one rational sample; on each critical x choose the exact algebraic sample. For such x, isolate all real roots of the specialized polynomials in y and sample the roots themselves and every complementary Y interval. A factor specializing identically to zero simply has sign zero on that vertical line.
- On open x intervals the y-degree and distinct-root order are stable because projected leading coefficients, discriminants and pairwise resultants do not vanish. Signs on the resulting cylindrical cells are constant. Critical x fibers are evaluated directly. Thus the samples include strict open cells, boundary cells and lower-dimensional degeneracies; evaluating the Boolean system gives exact feasibility. All factoring, resultant degrees, root algebraic degrees and rational coefficient sizes are polynomial-bit (degree bounded here), and number of projections and cells is polynomial in n.

This is an algorithmic exact existence proof, not a claim that the finite replay below implements a generic conic CAD library.

Apply it to at most O(n⁴) candidates (n² rows, O(n²) ray intervals per row), retaining exactly those realizable somewhere in the independent disks. As shown in the common-order-type robust theorem, at each source keep the shortest occurring interval for each starting label, at most n−1 intervals. The resulting set is an exact description of all continuum response requirements by the angular-row lemma applied in every actual realization. Crossing relations are constant under the order-stability bound. Feed these intervals to the ordinary A3 FPT DP on the nominal geometry. This proves the theorem and keeps its polynomial exponent independent of k. Rational prices are fixed per chosen graph; nonlinear worst-case prices are not included.

## 5. Independent exact control with complete continuum interval coverage

For an explicit fully certified nontrivial continuum bank, use the uniform-radius case with five nominal points, first four on the CCW hull:

    (−3000,3999), (4000,−2000), (4000,4001), (−2000,4999), (1001,1999).

All nominal triple orientations are nonzero, and ρ_ord²=9024009992001/339944004 (critical triangle labels 1,3,4). The replay constructs the exact rational collinear projections at the minimum width threshold, rather than merely evaluating the formula. Use radius r=10, well below ρ_ord≈162.9.

For every ordered row and potential responder, its nominal distance-gap magnitude is either >4r or <r. This is verified by exact squared-radical sign comparisons. The >4r signs cannot change under any disk perturbation (each distance changes by at most 2r). There are exactly two ambiguous responder occurrences with |gap|<r; they can be toggled independently at fixed nominal source and target by moving just that candidate slightly along its target ray within r. Thus this particular bank's complete continuum of possible responder subsets is known **without a general arrangement solver**. The replay exhausts all such subsets, constructs exact dyadic radial witnesses for each, verifies their displacement bounds/order type/actual responder labels, and checks the eliminated interval predicate at their target positions. Every possible interval is covered: 22 exact row/subset occurrences across the 20 rows, with 23 full scenario witnesses including nominal. Their common robust interval compression retains 12 intervals, and just two actual scenarios suffice after witness selection. Independently, 100 further rational perturbations supply 2,000 additional true-row interval formula checks. The alternative nearest-upper-bound test and all pair inequalities agree in each check. A weak-vs-strict equality control verifies sqrt(10000)−sqrt(9604)=2 satisfies the weak inequality but not the strict one.

Price the nominal cheap tree edges {03,14,24,34} at 1 each and every other edge at 10. The exact nominal optimal cost is 4, mask 836. Across the **entire continuous independent-disk family** the exact robust cost is 14, mask 844. This is not inferred from a finite random sample: the preceding strict 4r/r classification and constructive ambiguous subsets exhaust every possible continuum responder interval. The reviewed FPT solver and direct enumeration of all 512 plane graph leaves agree at both objectives, and the retrieved robust graph is checked against every exact witness. The nominal graph's failure is realized within the given small disks.

The companion exact BigInt replay contains the complete witness construction and optimization. The general algorithm of §4 covers arbitrary interval occurrence cases beyond these special gap-separated banks. It has not been implemented here as a general CAD package. A separate weighted-radius certificate package checks hundreds of rational weighted order-stability polygons and proper-crossing thresholds and supplies the fixed-graph radius theorem.