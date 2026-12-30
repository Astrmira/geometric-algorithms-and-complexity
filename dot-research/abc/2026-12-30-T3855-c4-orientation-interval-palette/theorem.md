# Exact orientation-interval palettes for a circular stock at any prescribed noncircular aspect

## 1. Model and classification

Fix kappa>1, and allow ellipses of this exact aspect to translate, rescale positively and rotate, but require every major-axis direction to belong to a chosen finite palette of unoriented directions RP¹ (angles modulo pi). Ground sites are fixed distinct points on a circle. The actual two-run trace classification without a palette was proved in ../c4_exact_circle_rotating_aspect_two_runs. Here we characterize precisely WHICH orientations can realize each trace, keeping kappa exact.

For any nonempty proper trace with exactly two cyclic runs, take the four transition gaps on the circle. Start at the gap where the first included run begins, and choose real angular lifts of the four gaps in increasing cyclic order
    (l1,u1), (l2,u2), (l3,u3), (l4,u4),
where the two desired positive-membership runs are between gaps 1–2 and 3–4. Endpoints are consecutive stock angles bounding a transition; use lifts continuing across 2pi where necessary. Then the set of feasible major-axis directions is exactly the open circular interval in RP¹
    I = ( (l1+l2+l3+l4)/4 + pi/2 ,
          (u1+u2+u3+u4)/4 + pi/2 ) modulo pi.            (1)
Its length is at most pi/2, since the four gaps are disjoint. Choosing the other included run as the start adds pi to the mean and leaves the interval unchanged. Every single-run trace, as well as empty and whole-stock traces, can be realized using ANY prescribed single major direction at this same exact kappa. Every feasible trace has a literal strict realization, also when the original membership convention permits boundary ties.

Consequently the minimum orientation count to preserve any prescribed collection of traces is exactly a minimum piercing number of these explicitly constructed open circular intervals (and at least one if any trace witness is required). This is a simple finite circular-interval optimization, with no search over ellipse centers/scales. It depends on the circle site angles and trace requests, but NOT on the actual kappa>1.

The following consequences give two different worst orders:

* for selecting EVERY point pair of a stock of n points, worst possible minimal palette size is Theta(n²), already on rational circle stocks;
* for preserving EVERY cyclic-at-most-two-run trace of an n-point circle stock, worst possible minimal palette size is Theta(n⁴), also on rational circle stocks;
* for the regular n-gon with n>=5, selecting every pair requires EXACTLY ceil(n/2) orientation directions.

These are orientation-palette statements for fixed aspect but free scales, not the previously solved two-coaxial-metric K7/K8 threshold, not an arbitrary SPD palette theorem, and not claims for truly congruent ellipses with both axes fixed.

## 2. Necessity: four sign transitions determine the second-harmonic phase

Normalize the carrier to the unit circle. Any fixed-aspect actual ellipse has a positive-definite quadratic Q with distinct eigenvalues, larger one along its physical minor axis phi_min, so when restricted to the circle its highest harmonic is
    q cos(2(theta-phi_min)),     q>0.
Translation changes only the first harmonic and constant. Four strict trace transitions force four distinct circle zeros r1,r2,r3,r4, each within its corresponding open gap, and hence exactly four, all simple (a nonzero degree-two trigonometric polynomial multiplied by exp(2i theta) has ordinary degree four). Choose the real lifts ordered per the statement. The product
    G(theta)=product_{j=1}^4 sin((theta-r_j)/2)
is a real degree-two trigonometric polynomial with precisely these four simple roots modulo 2pi. It is strictly negative on the intervals (r1,r2) and (r3,r4), strictly positive in between and on the outer cyclic gap: the signs of the four sine factors on a lifted period show this directly. Every trigonometric polynomial of degree at most two with these four distinct zeros is a scalar multiple of G, since multiplication by exp(2i theta) gives ordinary polynomials with the same four distinct roots. The ellipse test with its sign negative inside is a POSITIVE multiple of G.

Expanding the sine factors, the leading Fourier coefficient of G is exactly
    [exp(2i theta)]G = (1/16) exp(-i (r1+r2+r3+r4)/2).
Equivalently its second harmonic is (1/8) cos(2theta-(sum r_j)/2). The positive multiplier means the minor axis satisfies phi_min=(sum r_j)/4 modulo pi, not modulo pi/2: the additional pi/2 shift would change the sign of the second harmonic. The major axis is phi_min+pi/2 modulo pi. Thus its feasible orientation lies in the interval (1).

Any originally feasible nonstrict trace with four transitions can be strictified on the finite stock by an arbitrarily small homothety of that one ellipse about its own center (shrink for open, enlarge for closed). Its orientation and aspect remain unchanged and the intended finite sign table becomes strict. Therefore no endpoint of the open feasible interval is gained through boundary ties. This necessity uses the complete conic phase and sign, not just unsigned root-product equality.

## 3. Sufficiency at exact aspect (including very near circles)

Every choice of four roots in the four given gaps produces the negative/positive pattern required and a nonzero second harmonic as above. Their lifted mean runs over the whole ordinary open interval between the two endpoint means, because sums of open real intervals are exactly their endpoint-sum interval. Any desired major direction in (1) is therefore the mean plus pi/2 of some actual four roots in those gaps.

Represent the resulting G on the unit circle as
    G(x,y)=c + lx x + ly y + u2(x²-y²) + v2 xy,
which is possible by its first and second trigonometric harmonics. A=[[u2,v2/2],[v2/2,-u2]] is nonzero traceless symmetric, with eigenvalues ±s, s=sqrt(u2²+v2²/4)>0. Define eta=(kappa²-1)/(kappa²+1)∈(0,1) and epsilon=eta/s. The genuine quadratic
    F(x,y)=x²+y²-1 + epsilon G(x,y)
has quadratic matrix I+epsilon A of eigenvalues 1±eta, so it is positive definite, has exactly the prescribed physical aspect kappa, and its major/minor axes have exactly the above orientation and sign. On the carrier circle its signs are epsilon G, preserving every strict prescribed sign. Since the desired trace contains a point with F<0, completing squares produces a true nonempty ellipse. We may choose any orientation in the interior interval; no bound on the resulting positive scale is imposed.

For a single cyclic run choose an affine function L(x,y) strictly negative on it and positive on the other finite circle sites (an actual chord separating the arc). Add a sufficiently tiny positive second harmonic cos(2(theta-phi_min)) representing the prescribed desired minor direction; its addition changes none of the finite signs. The identical F construction sets exact kappa and that eigenorientation. Full and empty traces are supplied by a sufficiently large or distant ellipse with the chosen orientation. Hence one-run constraints cost no particular palette directions.

## 4. Exact algorithm for the orientation palette

For each prescribed two-run trace compute (1) from its four transition gaps. An orientation in its open arc is necessary and sufficient for a true ellipse at the prescribed aspect kappa. Thus the problem is literally minimum stabbing of finite open circular intervals in RP¹. Endpoints do not have to be candidates: a point at any endpoint, if it covers some open arcs, can be nudged locally into a neighboring arrangement cell while retaining every arc that actually contained it, since finitely many such arcs are open. Choose one representative per nonempty cell between consecutive endpoints, a finite candidate list of linear size in the number of arcs.

If any arc exists, fix one of these reference arcs. Enumerate possible candidate points inside it; for each chosen point c, discard all arcs it hits and cut the orientation circle at c. The remaining open arcs avoid c and are ordinary open intervals on a line of candidates. Solve their minimum piercing by the standard greedy earliest-right-end interval, choosing the rightmost available candidate inside it. The standard exchange argument applies: any solution point inside the earliest-ending unmet interval can move to the chosen rightmost candidate without losing other still-unmet intervals it covered (which cannot have an earlier right endpoint). Minimize the total over the reference-arc candidates. This gives an exact finite algorithm polynomial in the number of requested traces, with literal orientation feasibility followed by a true ellipse witness as in Section 3. This concerns selecting the palette; specified fixed ellipse sizes would introduce additional constraints not covered here.

## 5. All pairs on a regular polygon

Let n>=5 and angular spacing Delta=2pi/n. Adjacent pairs are single runs and impose no constraint. For any nonadjacent site pair i,j, the four transition gaps are immediately before and after those two sites. Formula (1) has center
    phi_ij=(theta_i+theta_j)/2+pi/2 (the actual chord direction)
and radius Delta/2=pi/n. The distinct centers are exactly the n directions modulo pi spaced pi/n. Indeed all residues i+j mod n occur for nonadjacent pairs: for odd n each residue has (n-1)/2 distinct unordered pairs including exactly one adjacent pair, so at least one nonadjacent remains; for even n odd residues have n/2 distinct pairs with two adjacent, and even residues n/2-1 distinct pairs but none adjacent. Thus each residue survives for n>=5.

Each open orientation arc has length twice the center spacing; any direction belongs to at most two of the n arcs (at a center it belongs only to that center's arc, adjacent endpoints being excluded). Therefore >=ceil(n/2) directions are required. Pair consecutive center classes and choose their midpoints to hit two each, with a final lone center if odd. This gives exactly ceil(n/2), and works in reality by Section 3. The endpoint-openness matters for the counting bound.

## 6. Worst pair palettes: quadratic, with explicit rational circle configurations

The upper is immediate: choose one direction for each nonadjacent pair plus any needed one for single runs, O(n²). For the matching lower, choose m distinct macro angular anchors Theta_1,...,Theta_m in a short arc with all pair sums Theta_i+Theta_j (distinct unordered i!=j) different. Around each anchor use a central core site and two very close neighboring guard sites, one before and one after, with guard distance much smaller than every separation between the finitely many distinct pair-sum centers. For any two different cores, their required four transition gaps are their own immediate neighbor gaps. Formula (1) gives an arbitrarily short feasible interval centered near (Theta_i+Theta_j)/2+pi/2. Make all these binom(m,2) intervals disjoint, which is possible since the centers are distinct and all lie in a short orientation arc without mod-pi wrap. Every palette preserving all pair traces needs a separate direction in each. There are 3m sites, yielding Omega(n²); if necessary extra points can be placed in a remote circle arc without disrupting the local guard gaps.

Here is a direct rational-choice proof for the distinct-sum and width condition. Set M=2^(4m), t_i=2^i/M for 1<=i<=m and use rational unit-circle coordinates at t_i and t_i±epsilon with epsilon=1/(100M). Their lifted angles are Theta_i=2 arctan(t_i). Distinct sums of a fixed number of distinct powers of two differ by at least 1/M before the factor 2. The elementary bound 2t-2t³/3<=2 arctan t<=2t for small t>0 shows all errors in pair sums and fourfold sums are O((2^m/M)^3), negligible compared with 1/M (indeed exponentially smaller for m>=2). Each guard gap angle is at most 2epsilon because arctan derivative <=1. Thus the above disjoint interval construction can be made EXACTLY rational as stated, with no generic-transcendental choice needed.

## 7. Worst complete trace palettes: quartic

The full two-run trace family has exactly 2 binom(n,4) patterns using four transitions (choose four cyclic gaps and one of the two alternating signs), plus single-run, empty and full patterns. One direction per four-transition trace therefore gives O(n⁴); all the others are allowed in any one of the chosen directions.

For matching lower choose m macro circle angles Theta_i in a small arc with all sums of four distinct anchors different. At each macro anchor place just two closely neighboring sites, so the tiny gap between them is an actual consecutive stock gap; all m tiny gaps are disjoint. For every four distinct tiny gaps in their cyclic order, select the unique two-run pattern which begins an included run just after the first and third gaps and ends just before the second and fourth. Both runs and both omitted intervals contain genuine stock sites. Its feasible orientation interval is contained in a tiny neighborhood of the average of those four macro angles plus pi/2, by (1). The fourfold sums are distinct, so choosing the tiny gap widths sufficiently small gives binom(m,4) mutually disjoint orientation intervals. There are 2m sites; hence requiring all such traces forces Omega(n⁴) directions. Adding unused remote sites if necessary preserves the designated gaps. The exact rational t_i±epsilon construction above already separates all fourfold sums and gives the literal rational witness with disjoint feasible intervals. This proves the worst quartic palette order, not merely that an interval-hitting algorithm exists.

## 8. Independent exact controls

The companion replay uses rational HALF-ROOT unit vectors w_i=exp(i r_i/2), so the signed second-harmonic complex amplitude of the product is verified exactly as
    u2-i v2/2 = (1/8) product_i conjugate(w_i),
including its sign; it does not only check a squared phase that would lose the major/minor distinction. Strict alternating signs and actual prescribed aspect eigenvalue ratios are also checked exactly. It checks the regular n-gon modular-center class argument for 96 stocks n=5..100. For macro counts 8,12,16,24 it builds genuine rational circle t-guard data and certifies disjointness of all chosen core-pair and four-gap feasible intervals by rational atan upper/lower bounds (these bound the TRUE angular root means, not an arbitrary surrogate t sum). The largest stock gives 276 disjoint pair intervals and 10,626 disjoint four-gap intervals. All tests are independent exact arithmetic and the general proofs are the preceding explicit phase and interval arguments.
