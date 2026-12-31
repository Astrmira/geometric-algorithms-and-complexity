# A1: exact minimax adaptive tariff at residual rank three with arbitrary known offsets

## Result and model

This extends the prior rank-two secant information theorem by one dimension, retaining arbitrary known score offsets from measured anchors. Use a real residual score-difference space R of dimension exactly three and affine scores

    f_i(w)=c_i+w·b_i,  ||w||≤η.

The compatible residual extrema in every measured fiber are physically realizable by true unit queries; as before a candidate robustly good on the sphere of a fiber is good on its convex ball. Each additional allowed exact probe has a fixed nonzero residual direction in R and positive tariff. Noninformative components orthogonal to R are excluded or already known. Given target additive score regret τ≥0, we seek a single eligible output guaranteed τ-good for every compatible true residual query and minimize the **worst realized total probe tariff of a deterministic adaptive policy**. Known offsets need not be equal.

The theorem gives an exact finite polynomial-algebraic algorithm for the minimax tariff at rank three, using projected bad-read intervals from conic arrangements and the previous one-dimensional semicircle violation sweep. Unlike the rank-two formula it allows the best second measurement to depend on the first projection. It is an information-policy optimum, not an arbitrary-dimension polynomial algorithm, a randomized worst-expected guarantee, or a production ANN latency claim.

## 1. Zero-read and first-read robust stopping

Before buying any probe a candidate i is robustly τ-good iff for all j,

    c_j−c_i+η||b_j−b_i||≤τ.

If such i exists, optimum additional tariff is zero. Otherwise at least one informative first direction g must be bought. Normalize g to a unit direction and let y=w·g. Any y∈[-η,η] is a physical possible first read. The remaining effective norm cap is sqrt(η²−y²), so stop iff some candidate satisfies, for every competitor j,

    c_j−c_i + y g·(b_j−b_i)
       + sqrt(η²−y²) ||P_{g⊥}(b_j−b_i)|| ≤ τ.

Let Z_g be this set of certifying first reads. Each strict pair violation is a concave-function superlevel interval in y, with algebraic endpoints (the preceding rank-two result's semicircle interval algebra). The union over violations for each item, followed by intersection over items, gives the complement of Z_g. A finite exact endpoint sweep therefore determines its open intervals and boundary events. Z_g itself is closed relative to the first-read domain.

## 2. Prospective second direction and the projected bad-read set

For each allowed h independent of g choose g' as the normalized component of h perpendicular to g, and g'' as a unit vector orthogonal to span(g,h). After h is read, we recover z=w·g' exactly from its raw projection and the already known y. Every compatible (y,z) lies in the disk

    D={(y,z): y²+z²≤η²}.

Now residual rank is one. Writing A_ij=c_j−c_i, B_ij=g·(b_j−b_i), C_ij=g'·(b_j−b_i), D_ij=|g''·(b_j−b_i)|, robust candidate i exists exactly when for all its j comparisons,

    A_ij+B_ij y+C_ij z+D_ij sqrt(η²−y²−z²) ≤τ.

Define V_ij⊆D by the corresponding strict violation, B_{gh}=intersection_i union_j V_ij, and the projected first-read failure set

    P_{gh}={ y : some z with (y,z)∈B_{gh} }.

Thus y∉P_{gh} means the second direction h suffices for every possible actual second read, while y∈P_{gh} means some second read still has no universally acceptable label and requires a third informative direction.

For any specified actual y the membership test in P_{gh} is exactly the earlier one-dimensional bad-read sweep in variable z over [-sqrt(η²−y²),sqrt(η²−y²)], with offsets shifted by B_ij y. If the interval collapses to {0}, evaluate just that point. The extrema used in each inequality are actual possible residual query extremes. At a bad second read a third direction outside span(g,h) is necessary because any previously spanned direction yields no extra information; one independent new direction suffices to determine all three relevant coordinates.

Let c(h) be the tariff of h, and

    c3(g,h)=min{c(k): k outside span(g,h)},

with infinity if none. Consequently the exact worst further tariff after selecting h at first-read y is

    c(h) + 1[y∈P_{gh}] c3(g,h),

taking the latter summand as zero when y∉P even if c3 is infinite. If y∈Z_g no more probes are needed. Otherwise choose a second direction minimizing the displayed prospective worst tariff; if there is no independent available direction take infinity. Denote this piecewise value C_g(y), including zero on Z_g.

The exact deterministic minimax value after failed zero-read stop is therefore

    min_g [ c(g) + sup_{y∈[-η,η]} C_g(y) ].

This follows by the information necessity/support argument at each stage: no two remaining policies with the same chosen first/second history can avoid an independent third probe on the truly bad second reads, whereas the proposed policy spends no extra probe at good reads and chooses the cheapest independent third at bad reads. Selection of h after y is unrestricted, capturing adaptive rather than precommitted second directions. Parallel allowed directions can be coalesced to their cheapest tariff if desired.

## 3. Exact conic projection events and polynomial algebraic synthesis

The set B_{gh} is a Boolean combination of a finite family of linear/quadratic signs. For one pair put

    L(y,z)=τ−A−B y−C z.

If D_ij=0 the violation is just L<0. Otherwise D_ij>0 and, within the closed disk, violation occurs iff

    L<0  or  [L≥0 and D_ij²(η²−y²−z²)−L²>0].

The second test follows by squaring nonnegative sides. Include the disk boundary polynomial as well. Thus O(n²) pair polynomials of degree at most two suffice for all violations, their unions and intersections.

We describe an explicit finite event construction for the projection, without requiring a full two-dimensional arrangement to be materialized. Factor the polynomial family into distinct square-free factors (constant and identically zero factors are handled as constants); equivalently use pairwise gcd splitting to ensure no two retained nonconstant factors share a component. This exact constant-degree step is over the coefficient field of g,h and the input scores. For each factor depending on z include the roots in y of its leading z coefficient and z-discriminant (for linear factors only leading coefficient); for each pair of such distinct factors include roots of their z-resultant. Include zeros of every factor independent of z, and the domain endpoints ±η. Constant/nonzero factors give no event; vanishing leading-coefficient and repeated/common-factor cases are handled by the above split and coefficient events.

All preprocessed factors are of total degree at most two. There are O(n²) factors, hence O(n^4) projection event polynomials of bounded degree for a fixed (g,h). Over any open interval of y avoiding these events, each real z-root of a factor is simple, degree does not drop, and root curves vary continuously with their index/order; roots of different factors cannot meet. Thus the full sign pattern between and on ordered roots, including the disk boundary, is constant as a combinatorial pattern throughout that interval. Any Boolean examination of z-cells (including strict boundary tests) has the same existence result for every y in the interval. It suffices to take one exact rational/algebraic sample y there and run the preceding one-dimensional interval sweep to test P_{gh} membership. This computes the projected bad-read membership on every open event interval. Actual event-coordinate membership can likewise be obtained by the same one-dimensional sweep at that y.

### Why event-coordinate evaluations are unnecessary for the worst tariff

Each strict violation is relatively open in the closed disk, so B_{gh}, a finite intersection of finite unions, is relatively open. Projection of this disk on y is an open map relative to its y-domain: in a neighborhood of an interior disk point one can vary y both ways; at a circular boundary point with |y|<η one can vary y both ways along the circle; at the two poles the appropriate one-sided relative neighborhood exists. Therefore P_{gh} is relatively open in [-η,η].

Its indicator is lower semicontinuous (including the infinity convention in the tariff). A finite minimum of lower-semicontinuous functions is lower-semicontinuous. Also the first-stop complement is relatively open since Z_g is closed; C_g equals a nonnegative minimum on that open complement and zero on Z_g. Thus C_g is lower semicontinuous, also as an extended-real function. No isolated event-coordinate value can exceed the sup of values on the dense union of adjacent open intervals. This observation avoids having to solve a four-degree event fiber to determine the worst tariff; an actual observed event read is still handled by the exact fiber test as stated above.

For each g collect all projection events for every allowed second h, as well as the initial-stop endpoints. Sort/isolate their distinct real algebraic roots, and evaluate the finite maximum of C_g on one sample per resulting open interval (zero-measure degeneracy η=0 was already solved by zero-read stop). The exact minimax formula now follows. All steps are polynomial in the number of candidates and the finite number of available probe directions at fixed rank three, in the standard exact bounded-degree algebraic arithmetic sense: O(n^4) events per prospective pair, O(m n^4) per g with m allowed directions, and each sample uses finitely many of the O(n² log n)-type interval sweeps. A conservative bound from direct repeated sampling is polynomial O(m³ n^6 log n) evaluations/comparisons up to root-isolation work. We assert no fast practical implementation or general polynomial bound when residual rank grows. For rational input scores/directions and rational η², the normalization and polynomial event roots have bounded algebraic degree in this fixed rank; exact radical/root order and signs can be decided by polynomial arithmetic and root isolation rather than floating comparisons. Repeated/coincident factor cases are not silently treated as general position.

If a fixed query distribution rather than worst cost were supplied, the stage after y would instead minimize c(h)+Pr[bad second read|y,h] c3(g,h). Estimating these conditional probabilities from real queries is a separate problem; the minimax event projection only determines their positive-support possibility, not their probability mass.

## 4. Genuine unit-vector weighted adaptive example

Use the earlier two-branch stock embedded in one more anchor dimension. Let a=63/65, r=16/65, τ=r. Actual unit candidates are

    x0=e4,
    x_{+,+}=a e1+r e2, x_{+,−}=a e1−r e2,
    x_{−,+}=−a e1+r e3, x_{−,−}=−a e1−r e3.

The exact known anchor is q4=0, so all known score offsets are zero and the residual true unit sphere is rank three. Allowed additional probes e1,e2,e3 have tariffs 4,1,1 respectively.

If e1 is read first, at y=0 output x0 (robust regret r). At y>0 read e2, output the sign-matching positive branch; at y<0 read e3, output the sign-matching negative branch. The earlier exact branch argument gives robust regret ≤r on every compatible query. Worst additional tariff ≤5. Some y (e.g. y=r and hidden ±a e2) has no robust first-read output: the minimax common regret of its two possible queries is 2ar>r. Thus the first-axis strategy's worst tariff is exactly 5.

If e2 is instead read first at its possible value zero, q may be ±e1, so zero-read after that probe does not suffice. A second probe e3 at zero leaves ±e1 indistinguishable and no robust output. A second probe e1 can take y=−r, leaving the two actual queries −r e1±a e3 indistinguishable; best common regret again 2ar>r. Hence each second-direction choice has a possible value requiring the third probe, and this first direction has worst tariff 1+4+1=6. Symmetrically e3-first has worst 6. The exact rank-three adaptive optimum is therefore 5 despite the cheapest-first directions costing one. Known first value matters in choosing the next direction. This is an actual unit stock and actual unit queries with explicitly restricted allowed probes, not a score-only table.

## 5. Reproduction and scope

The verifier reuses exact algebraic semicircle roots and strict event-membership tests generalized to rational first reads and residual-radius squares. It checks rank-three conditional second-read bad sets and the quadratic sign reduction against actual normalized rational query fibers in true integer/rational unit stocks, with nonzero known anchor offsets as well as the weighted explicit example. These controls implement the exact fiber-membership oracle; the general conic event-decomposition and lower-semicontinuity argument above prove why the finite minimax sampling suffices. The replay is not a high-rank global runtime benchmark and makes no production graph, storage or latency claim.

Native controls: 180 true rational unit stocks with known anchor offsets, 1,282 actual unit labels, 2,160 first reads, 4,326 conditional second-direction audits (2,170 bad projections, 2,156 good), 127,078 algebraic violation intervals, 130,261 events and 125,935 open gaps, 1,200,240 actual conditional score checks plus the same number exact conic-sign checks; 2,439,954 assertions. Weighted first-axis 5 vs cheap-first 6 example independently verified at its decisive conditional reads. The executable proves the exact fiber membership calculation; the conic projection event sweep complexity and lower-semicontinuity sampling are analytic, not implemented as a generic complete arrangement engine in this control.
