# C1/C2: robust sphere-power hits have sublogarithmic nets; hard residuals require cancellation

This separates the genuinely cancellation-sensitive part of ordinary 3D ball traces from the part that can be handled by finitely many ordinary orthogonal range systems. It is a quantitative, fixed-origin structural theorem, not a restriction on the data support or a bound on the physical coordinates. The result contains the simpler single-positive-dominant-term (tropical) case as a special consequence.

## 1. Result

Fix any origin o in R³ and write p,c in coordinates translated by o. For a physical ball of center c and radius r>0 define its inside-positive power and its absolute term sum by

g(p)=a+sum_(j=1)^3 b_j p_j - |p|²,
a=r²-|c|², b_j=2c_j,
S(p)=|a| + sum_(j=1)^3 |b_j p_j| + |p|².

For 0<gamma<=1 call a point a gamma-robust hit if

g(p)>0 and g(p)>=gamma S(p).

This name concerns the margin relative to the actual signed terms of the power at the chosen origin, **not** the Euclidean distance to the sphere boundary. No bound on radii, coordinate magnitudes, separation, or bit lengths is assumed. A robust hit belongs strictly to the physical ball under either convention. Let the stock consist of N distinct physical sites and k an integer threshold 1<=k<=N, R=N/k.

**Theorem.** There is a common strong net of original labels hitting every actual ball having at least k gamma-robust hits, of size

O( min{N, gamma^(-6) R [1+ln ln(4 gamma^(-6) R)]} ).             (1)

The constant is absolute in dimension three. More generally to hit every ball having at least alpha*k gamma-robust hits (0<alpha<=1), replace R on the right by R/alpha, respecting the same trivial N cap. A fixed finite palette of origins can be handled by taking the union of their nets, multiplying the bound by palette size. No assertion is made for freely chosen different origins at every query.

Important consequence: for fixed alpha>0 and any constant a_0<1/6, take gamma=(ln R)^(-a_0) as R->infinity. The net in (1) costs o(R ln R). If an actual family at threshold k requires Omega(R ln R) labels, after adding this sublogarithmic net, its remaining missed heavy balls still require Omega(R ln R) additional labels (with the corresponding decrement in the original minimum size). Yet every missed heavy ball has fewer than alpha*k robust hits. Hence at least a proportion 1-alpha of its actual hit labels have relative power margin below gamma. This is a concrete necessary **near-cancellation** property of full-logarithmic hardness at the chosen origin; it does not solve the geometry of those residual balls.

The sole non-elementary input is the known strong epsilon-net theorem of Aronov, Ezra and Sharir for point objects and axis-parallel boxes in R³: at threshold fraction eps, a net of size O((1/eps)(1+ln ln(4/eps))) exists. Reference: *Small-Size Epsilon-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput., DOI 10.1137/090762968, author preprint https://www.math.tau.ac.il/~michas/epsrect.pdf. All coordinate charts below are fixed by the stock grouping, not adaptively selected by the ball center, and preserve distinct physical labels. The boxes are actual subtraces of the original balls on those labels.

## 2. Fixed sign/aspect classes and a conservative five-term power

Handle p=0 separately: if the origin belongs to the stock, include that point in the net. Any ball containing the origin is already hit. Every remaining nonorigin point has at least one nonzero coordinate.

First partition the stock by the coordinate sign vector in {-1,0,+1}³ and an index m of a largest absolute coordinate (fixed tie resolution). In that class p_m is nonzero. For each l!=m record the squared ratio (p_l/p_m)² in [0,1], assigning it to a fixed additive bin of width h=gamma/32 in that interval (last bin possibly shorter; fixed endpoint tie convention). The two bins give a further disjoint fixed subdivision of each sign/max class. There are O(gamma^(-2)) groups in total, including the constant number of sign and maximum-index choices.

On a given group let the two upper bin endpoints be s_l^+, and set

kappa = 1+sum_(l!=m) s_l^+.

This is a fixed positive constant for that group. For every point of the group,

|p|² <= kappa p_m² <= |p|² + 2h p_m² <= (1+gamma/16)|p|².

Replace the original power by the conservative five-term power

g_tilde(p)=a+sum_j b_j p_j - kappa p_m²,
S_tilde(p)=|a|+sum_j |b_j p_j|+kappa p_m².

Then g_tilde<=g everywhere in the group; any strict positive g_tilde is a true physical hit. Conversely on a gamma-robust hit,

g_tilde >= (15gamma/16) S,
S_tilde <= (1+gamma/16) S,

hence g_tilde >= (gamma/2) S_tilde. This deliberately uses a fixed stock aspect bin, so the true quadratic sum has been replaced by one single negative term with arbitrarily small relative error. No ball-dependent point coordinates are needed.

For a fixed query and group, signs of the five terms a, b_1 p_1, b_2 p_2, b_3 p_3, -kappa p_m² are fixed on the group. Some of a or the linear terms may be identically zero there (if the ball coefficient or point coordinate vanishes); omit such terms. The effective negative square term is always strictly negative. A nonorigin point therefore has positive largest absolute effective term T. At each point choose one index w of a term attaining the maximum T. We will allow any such winning index, so ties cause no difficulty.

For each other nonzero term form its normalized ratio of absolute value to T in (0,1]. Choose its ratio bin from the fixed additive partition of [0,1] into closed bins of width at most h (overlapping only at endpoints). The winning ratio is exactly one; zero terms have fixed ratio zero. For every combination of bins and winning index, form the conservative signed normalized lower sum L: replace a positive term by its bin's lower endpoint, a negative term by its bin's upper endpoint with minus sign, retain the winner's exact signed unit value, and use zero for omitted terms.

Keep a code only if L>0. Every point satisfying that code belongs to the true physical ball, because g_tilde/T>=L>0. Conversely at a gamma-robust hit, g_tilde/T>=gamma/2 since S_tilde>=T. The binning loses at most 5h<gamma/2 over the five normalized terms; any containing ratio bins at that point consequently give L>0. Thus the union of kept-code traces on this fixed point group contains all its gamma-robust hits and includes no false positives. For one query and one group there are at most five possible winners and O(gamma^(-4)) ratio codes, since the winner has no free bin. The safe code ranges can include additional nonrobust true hits, which is useful and harmless.

## 3. The code traces are unions of constantly many axis-parallel boxes in fixed charts

For each nonzero point coordinate write u_j=ln|p_j|. Zero coordinates are omitted; throughout a group their positions are fixed, and all active coordinates have fixed signs. Thus the absolute logs give a one-to-one coordinate map on this group of distinct physical points. The number of real active coordinates is at most three. A bounded-dimensional box system in one or two active coordinates is also a box system in R³ by padding the omitted coordinates with zeros. Query terms that vanish on the entire group impose no ratio constraints.

For a nonzero ratio code interval [l,u] (u>0), log ratios must lie in [ln l,ln u], with lower bound absent if l=0. A code with u=0 for a nonzero term is empty and can be discarded. Cases below use these scalar interval constraints, including unbounded intervals when terms are omitted. They are closed constraints; all safe codes have the strict conclusion g>0 regardless of interval endpoints.

**Winner constant term a (a!=0).** The log ratios of the linear terms are u_j+ln|b_j/a|, and that of the effective square is 2u_m+ln(kappa/|a|). Each constrains only a single u_j. The code is an axis-parallel box in the log coordinates.

**Winner effective square -kappa p_m².** The constant ratio log, if present, is ln(|a|/kappa)-2u_m. The log ratio of linear term j is ln(|b_j|/kappa)+u_j-2u_m. The j=m expression is affine in u_m alone. Use the fixed invertible linear chart consisting of u_m and u_l-2u_m for the other active coordinates l; each constraint is an interval in one of these coordinates. This is again a box.

**Winner linear term b_j p_j.** The coordinate j is active and b_j nonzero. The constant ratio restricts -u_j up to a query-dependent additive constant. Each other active linear term ratio restricts u_l-u_j. The square ratio restricts 2u_m-u_j. If m=j, the latter is just u_j, so the chart of u_j and all active ratios u_l-u_j is invertible and the code is a box.

If m!=j put U=u_j and V=u_m-u_j. If there is a third active coordinate l also use W=u_l-u_j; otherwise pad W=0 and omit its constraints. The code has the product form

U in I_1,  V in I_2,  U+2V in I_3,  W in I_4,                    (2)

where the I's are scalar intervals (possibly unbounded). The planar polygon in U,V is the intersection of an axis-parallel rectangle with one diagonal slab. It can be covered **exactly** by a constant number of parallelograms, all contained in it, whose edge directions are among the three fixed directions given by U, V, U+2V level lines. Thus (2) is a union of a constant number of boxes in the three fixed linear charts (U,V,W), (U,U+2V,W), and (V,U+2V,W). These charts are all invertible on the active-coordinate space (and on three active coordinates the determinants are nonzero); they depend only on the chosen maximum/linear-winner indices, not on the ball parameters or ratio bins.

Here is a direct proof of the polygon cover, including noncompact codes and degeneracies. Since the label set of the fixed group is finite, intersect any unbounded U,V preimage intervals with fixed finite bounds containing all relevant stock labels. Missing bounds on the diagonal coordinate may likewise be replaced by fixed bounds on its stock values. This does not change any code label trace, and the resulting bounded polygon is a subset of the original code.

Write U in [U_-,U_+], V in [V_-,V_+], T=U+2V in [T_-,T_+]. For each U the allowed V is between

max(V_-,(T_- - U)/2)  and  min(V_+,(T_+ - U)/2).

Subdivide the U interval at the finitely many breakpoints T_- - 2V_-, T_+ - 2V_+, T_- - 2V_+, T_+ - 2V_- lying inside it, and at its original endpoints. These include the possible switches of the active boundaries and feasibility transitions. On each feasible closed subinterval both active boundaries are affine with slopes either 0 or -1/2. If parallel, the part is a parallelogram in the (U,V) or (U,T) chart. If not parallel, its part is a vertical-sided trapezoid (possibly triangular), split into one axis-parallel rectangle and one triangle with edges parallel to the three given directions: take the horizontal extremum of the slanted boundary at one endpoint, giving the rectangle of minimum cross-section width, and the leftover triangle. Vertical endpoint-only pieces and lower-dimensional parallel pieces are simply degenerate boxes in one of the fixed charts; if a trapezoid degenerates, its triangle may be empty.

For a nondegenerate such triangle with barycentric coordinates lambda_1,lambda_2,lambda_3, use for each i the corner parallelogram 0<=lambda_j<=1/2 and 0<=lambda_l<=1/2 for the other two indices j,l. It lies entirely in the triangle since lambda_i=1-lambda_j-lambda_l>=0. Every point of the triangle has at least two barycentric coordinates <=1/2, so these three parallelograms cover it. The coordinate-level lines of these barycentric functions are parallel to the triangle edges, hence the boxes are in one of the prescribed fixed pairs of linear coordinates (up to harmless affine rescalings and translations of intervals). This proves a uniform constant bound on the number of pieces. Product with I_4 as a third interval gives the asserted 3D boxes (truncate its unbounded ends by fixed bounds on the finite stock if necessary).

All boxes in this decomposition, including their boundary labels, lie in the safe code. It is not merely an outer approximation by boxes, which would allow false-positive net labels.

## 4. Net construction and cancellation consequence

There are O(gamma^(-2)) disjoint stock groups, and within each group only a constant number of fixed charts used in §3: at most a constant per possible winning term and maximum coordinate. For each query, its kept codes in all groups require at most

C_gamma <= C_0 gamma^(-6)

actual box pieces total, using the O(gamma^(-4)) codes per group from §2 and the constant polygon decomposition bound. The pieces need not be disjoint. Their union covers every gamma-robust hit and is a strict subset of the physical ball on the stock.

Let h_0=ceil(k/C_gamma), and for every fixed group/chart take an Aronov–Ezra–Sharir strong box net on its actual transformed label set at threshold h_0. Groups with fewer than h_0 labels need none. If the query has at least k robust labels and the origin representative has not already hit it, then one of its at most C_gamma box pieces must contain at least h_0 labels. That group/chart net hits this actual true subtrace. The total union is a strong net made of original physical labels (map the fixed-chart representatives back).

Since the stock groups are disjoint and each uses only constantly many charts, the sum of the group net costs is at most

C (N/h_0)[1+ln ln(4N/h_0)]
 <= C gamma^(-6) R [1+ln ln(4 C_0 gamma^(-6)R)].

Adding the origin representative changes only the absolute constant. Taking the trivial whole stock if smaller gives (1) after absorbing the fixed C_0. If the robust threshold is alpha*k instead, use ceil(alpha*k) and the same proof, changing R by at most the stated factor 1/alpha. Neither the code count nor the fixed-chart count depends on a, b_j, or the actual stock bit height. Taking a union of these nets across a fixed origin palette proves the claimed palette version.

For gamma=(ln R)^(-a_0), a_0<1/6, and fixed alpha>0, the bound is O_alpha(R (ln R)^(6 a_0) ln ln R)=o(R ln R). Remove the balls hit by this net. Every remaining heavy ball has fewer than alpha*k robust labels by construction, hence relative margin at least gamma occurs at less than alpha of its hit labels (since it originally has at least k). If the whole family originally required c R ln R labels, a net for its remaining subfamily plus the constructed sublogarithmic net would hit the whole family. Hence the remaining family still needs at least c R ln R-o(R ln R) labels. This supplies the structural cancellation necessity stated in §1.

The earlier one-term tropical criterion is a corollary. If a positive term in the original seven-term power (constant, three linear, three negative squares) exceeds eight times the maximum absolute negative term, then the sum of all negative absolute terms is at most seven such maxima. Let P and Q be the total positive and total absolute negative terms. This gives P>(8/7)Q, hence g/S=(P-Q)/(P+Q)>1/15. The conclusion follows from the gamma=1/15 case, including when Q=0. In particular even the winner sign model is a special instance of the more general relative-margin result, with no dominance condition on any excluded points.

## 5. Interpretation and limitations

The theorem uses logarithmic term ratios to expose only finitely many coordinate frames for the robust part of ball membership. The one negative quadratic group becomes a single effective square on a fixed aspect bin, and the only nonrectangular shape left in log coordinates is one planar diagonal slab clipped by coordinate intervals. This is why the robust part reduces to actual 3D boxes and has a sublogarithmic strong-net bound, rather than the logarithmic bound of arbitrary 3D balls.

The required margin is **relative to the expanded signed powers at a fixed origin**. Very small Euclidean clearance need not imply cancellation in this particular sense, and large clearance does not automatically give a uniform relative margin when the coordinates and centers are huge. Furthermore choosing a different origin freely per query is not justified by the theorem; a fixed finite palette is all that has been established. In particular no general property of all three-dimensional ball traces forces their robust fraction to be positive: finely engineered near-boundary constructions can have severe cancellation and are exactly the remaining case. Free C1 and free short-bit C2 remain open.

Native controls independently verify conservative true power and bin-code signs using exact rational integer arithmetic on actual physical sphere tests (including zeros, varying signs, radius choices and all max effective term types); the fixed chart ratio identities; and the polygon covering's union equality on exact rational grid controls for diverse axis rectangles intersected with diagonal slabs. The imported 3D box net theorem is not simulated and no asymptotic constant is estimated from the controls.
