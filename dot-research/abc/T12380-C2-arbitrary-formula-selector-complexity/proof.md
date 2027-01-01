# C2: arbitrary formula-selection complexity for a hard retained line bank

This paper strengthens the model of the quantitative six-function obstruction (packet 222). The physical label map no longer needs one rational formula, nor any fixed semialgebraic partition into finitely many formulas. The assignment can choose among S bounded-degree rational maps in a completely arbitrary manner, independently at each retained lattice label. A same-color neighbor argument and a two-variable quantitative polynomial uniqueness lemma force a tradeoff between the formula count and degree.

## 1. Statement

Use the ordinary hard line source of main Chapter 10, k rows and M=2^(4k) columns, with k a sufficiently large admissible power of two and N=kM/2 retained labels. There are exact half-retained hard stocks such that the following holds.

Suppose an exact physical realization of every underlying line trace by ordinary balls in R³ assigns to each retained label one of S rational maps

P_g(x,y) = (A_(g,1)/D_g, A_(g,2)/D_g, A_(g,3)/D_g),  g=1,...,S,

whose real polynomial degrees are all at most d, with denominator D_g nonzero at the labels to which that formula is assigned. The selector g may be an entirely arbitrary function on the finite retained stock; there is no topology, semialgebraic complexity, continuity or definability assumption on this selector. The real coefficients, denominators/poles off assigned sites, physical centers, radii and margins are unrestricted. Then

(d+1)(S + ln(d+2)) >= c k = Theta(ln N).                          (1)

For d>=1 we may replace d+1 and ln(d+2) by d and ln(2+d) up to absolute constants. In particular a fixed formula count still requires d=Omega(k/ln k), and a fixed degree requires S=Omega(k). If separate denominators are used for three coordinates, their common-denominator conversion changes degree at most by a factor three. All actual open/closed witness conventions continue to be allowed.

More generally the proof applies to arbitrary S classes of retained labels whose actual query sign witnesses on each class belong to some fixed class-specific space of dimension <=5 of real polynomials of degree <=K. In that language

(K+1)(S + ln(K+2)) >= c k.

This is a formula-complexity theorem, not a coordinate-bit-height lower bound or a free C2 solution. An unrestricted discrete assignment may use vastly more formulas; neither its representability nor its net hardness is decided here.

Dependencies: 221 c2_quantitative_rational_degree_all_row_contacts (source stock, actual rational ball power identity), and 222 c2_quantitative_six_function_almost_linear_degree (quantitative six-function theorem from an exponentially small uniform five-row determinant bound). The source hard-line property is Chapter 10 in paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197.

## 2. The same hard stock can guarantee exponentially many successful nearby lines

Use the 221 all-row retention event, slightly strengthened in count. Each integer slope b and starting intercept c0 for which H=floor(2^(7k/2)) shifts are valid has floor(H/3) mutually independent attempted lines c=c0+3t, each with all 3k hit-and-immediate-neighbor labels retained with probability 2^(-3k). Their expected number is at least c_0 2^(k/2). A Chernoff lower tail shows that with probability at least 1-exp(-c_1 2^(k/2)) there are at least c_2 2^(k/2) successful shifts. This is stronger than one success in 221; the proof and independence there apply verbatim. Union over at most M² base b,c0 pairs remains negligible compared with exact half-retention probability Theta((kM)^(-1/2)). Thus this property, exact half-retention and the original hard-line stock property hold together for some stock at every sufficiently large k. Fix such a stock before any selector or physical realization is chosen.

We use the same compact rational target box U=[1/16,1/8] x [1/4,3/8] as 221. Every target (B,C) in U has a nearest integer source slope b and initial intercept c0, with all indicated shifts valid. Each resulting shifted query lies within C*2^(-k/2) of its normalized target line parameters and can be chosen from at least c_2 2^(k/2) successful shifts.

## 3. Arbitrarily coloring the labels cannot destroy all same-color contact rows

Assume, without loss for the theorem, S<=2^(k/8): otherwise (1) holds automatically for large k. Color each retained label by its actual chosen formula index g, after the stock is fixed. This coloring can be adversarial and can depend on every label, query and coordinate in the proposed realization.

Take L=floor(2^(15k/4)), so L/M <=2^(-k/4) and M/L=O(2^(k/4)). Within one fixed row and one color, list all retained columns assigned that color in increasing order. Call a label bad if it has no distinct same-color label in that row at column distance <=L on its left, or no such label within L on its right. The count of left-bad labels is at most 1+M/L: aside from the first point, each has a consecutive same-color gap exceeding L, and these disjoint coordinate gaps have total length <M. Right-bad is analogous. Even absent or singleton classes satisfy the bound. The number of bad labels over all k rows and S colors is therefore at most

2 k S (1+M/L) = O(k*2^(3k/8)) = o(2^(k/2)).                    (2)

For a fixed target q, use its integer slope b and base intercept c0 as above. For each row the middle label of the shifted line is an injective function of the shift t. Hence every bad label in the entire stock can invalidate at most one of this target's shifted queries as a query with no bad middle labels. By (2), the number of invalidated shifts is smaller than the number of successful all-row shifts from §2. In particular there is a single actual successful line whose middle labels in **every** row are not bad.

At every row of that chosen line its middle label is retained and has one same-color retained neighbor on each side in that row, at column distance <=L. They need not be the originally immediate neighbors; by the exact line incidence predicate they are excluded regardless of their distance or formula assignment. This line therefore supplies all rows with true hit/exclusion triplets, each triple lying in one actual formula class. Their normalized vertical distance to the target line is at most C*2^(-k/4), including the shift error from §2. The color may vary with the row and the target, but the actual query and its physical ball are common to all rows of that target.

This is the essential coloring robustness. It did not assume any geometric regularity of the color regions and did not union bound over colorings: (2) is deterministic for every coloring of the already fixed retained stock.

## 4. On each target some formula space has exponentially small five-row minors

For an actual 3D ball, on all labels assigned g multiply its power by the positive D_g² as in (2) of 222. This gives one polynomial in a fixed class-specific span V_g of dimension at most five and degree K<=2d (or at most 6d for separate denominators). On each same-color contact triplet obtained above, this very polynomial has the required sign pattern. Extend each class-specific span if necessary to a five-dimensional space W_g of degree-K polynomials, with monomial-coefficient orthonormal basis. K may be enlarged to 2 if smaller; this only changes a constant in (1). Define the matrix R_g(q) as in 222 §3, whose columns are the basis polynomials' restrictions to y=Bx+C and their first vertical derivatives, written as coefficients in x. All entries are polynomial in q of degree <=K, and are uniformly bounded on U by exp(C K), independently of the class. All five-row minors are polynomials of degree <=5K in q.

If S(K+1) is already at least k/2, the claimed order in (1) follows. We can henceforth assume S(K+1)<k/2. For each target q, among the k same-color triplet rows of §3 at least m=ceil(k/S) rows have the same color g(q). Select K+1 rows among those color-g rows, taking equally distributed ranks in their sorted row-index list. Explicitly take ranks floor(j(m'-1)/K) for j=0,...,K, where m'>=m is their actual count. Since m'>2(K+1), successive row-index gaps are at least (m'-1)/(2K), so the normalized x separation is >=c/(S K) with an absolute c>0. This choice may vary with q and g; no uniform row choice is needed.

The polynomial of the chosen physical ball in V_g is nonzero because its true signs on the chosen color-g triplets have a strict inequality. Normalize it to Euclidean monomial coefficient norm 1. By vertical continuity and the interior minimum argument in 222 §2 it has a zero and a derivative zero at distance <=C 2^(-k/4) from the target line in each chosen row. Its derivative bounds on the unit square are <=C(K+1)^3. Hence the value and derivative restrictions to y=Bx+C have their magnitudes at the chosen x rows at most C(K+1)^3 2^(-k/4).

Lagrange interpolation at these K+1 actual nodes gives coefficient l1 norm at most

Delta <= exp(-b_0 k + C_0 K ln(S+2))

for each restriction, with fixed b_0>0. The reason is the well-spaced denominator bound from 222 with c/K replaced by c/(S K): the extra factor is S^K, and polynomial factors in K can be absorbed in the exponential. In its orthonormal W_g frame this normalized polynomial corresponds to a unit vector whose evaluation R_g(q)v has every entry at most Delta. Rotate the five columns orthogonally, placing v first, and apply Hadamard as before. It bounds all five-row minors at this q by

delta_0 = exp(-b_0 k + C_1 K ln(S+2)).                           (3)

The dimension, polynomial-entry bound and normalization are the same for every g. Only the selected formula g(q) may change arbitrarily with q.

Let E_g be the closed subset of U on which all five-row minors of R_g(q) have absolute value <=delta_0. The preceding proof shows U=union_(g=1)^S E_g. This is now a finite measurable cover independent of any regularity of the original selector. For at least one class g0 its subset has planar area at least |U|/S.

## 5. Elementary quantitative extension from a positive-area parameter subset

We give a short two-variable Remez-type lemma to extend the small determinant bounds. Let p be a real polynomial on a fixed rectangular parameter box U with separate degrees <=D in each of two variables, and suppose |p|<=delta on a measurable subset E of relative area theta>0. Then

sup_U |p| <= (C/theta)^(2D+2) delta,                            (4)

where C is an absolute constant. By affine rescaling it suffices to use the unit square. By Fubini the set A of first coordinates whose E fiber in the second coordinate has length at least theta/2 has measure at least theta/2: outside A the fiber length is less than theta/2 and inside it is at most 1. For each x in A, choose D+1 points of its measurable E fiber with pairwise separation >=theta/(8(D+1)). This can be done greedily: otherwise at most D separated points would cover the fiber by intervals of twice that radius, whose total length is strictly less than theta/2. Sorting them supplies successive separation as well. Lagrange interpolation gives sup over the full second-coordinate unit interval at most (C/theta)^(D+1) delta for that x, by the same factorial denominator estimate as 222. Now for any fixed second coordinate take similarly separated D+1 points of A. The one-variable interpolation on A extends to all first coordinates with another factor (C/theta)^(D+1). This proves (4) for all x,y. The constant D=0 case is immediate. If the fibers have exceptional endpoints or if E merely measurable, choose only actual points in them; the measure argument ensures they exist, and polynomial evaluation is continuous.

Apply (4) to each five-row minor of the one fixed R_(g0), using theta>=1/S, D<=5K and (3). Therefore its largest supremum five-row minor m_5 on all U satisfies

m_5 <= exp(-b_0 k + C_2 K ln(S+2)).                             (5)

There is no need to recover an individual query witness for this color outside E_(g0); uniform small determinant bound is precisely the input needed by the rest of 222.

## 6. Apply the single-space quantitative six-function obstruction

Recall the proof from 222 §§3–6. For any five-dimensional common degree-K polynomial frame with K<=epsilon_0 k and uniform m_5<=exp(-b k) on the fixed U, choose a ratio of consecutive maximal minor scales <=exp(-b k/5); the associated normalized cofactor family f(q,x,y) is a nonzero polynomial query family with exponentially small simultaneous value and first derivative restrictions on all target lines. Rescale the normal coordinate by rho=exp(-b'k/(2K)) and use the factorial-weighted norm. The six normal derivative functions have a unit constant relation from dimension five, while the polynomial norm factor argument in 222 forces its error to be at least an inverse polynomial in K. Comparing errors yields

k <= C K ln(2+K).                                                (6)

This portion uses no actual line witnesses after its small-minor hypothesis has been established, so it applies unchanged to W_(g0). The bound (5) supplies the hypothesis whenever K ln(S+2) <= c_3 k for sufficiently small absolute c_3. If this fails, then K(S+ln(2+K))>=c_4 k since ln(S+2)<=C S for S>=1. If K>epsilon_0 k or S(K+1)>=k/2 we already had the desired formula-degree lower. In all other cases (6) completes the proof:

(K+1)(S+ln(2+K)) >= c_5 k.

Substituting K<=2d (or <=6d after denominator conversion) proves (1).

The point of the proof is its uniformity over completely unrelated formula classes: the arbitrary finite selector is handled before any analytic reasoning, by long but exponentially narrow same-color neighbors and a positive-area parameter set. It is stronger than a bounded-complexity semialgebraic-selector result in this particular rational formula-bank model, but it does not apply to arbitrary algebraic functions with unbounded polynomial graph degree or arbitrary assignments using sufficiently many formulas. Free C2 remains open.

## 7. Native control scope

The independent replay checks the deterministic same-color bad-site count on diverse finite sparse arbitrary colorings, verifies that middle indices of distinct intercept shifts cannot repeat in a row and that each bad label removes at most one shift, checks the exponential shift/bad-count arithmetic, and verifies the elementary separated-node selection and Lagrange denominator bounds. Actual sign-preservation and quantitative normal-relation controls are in 221–222. The simulation does not assert that any selected color assignment is a physical realization, nor replace the analytic proof.
