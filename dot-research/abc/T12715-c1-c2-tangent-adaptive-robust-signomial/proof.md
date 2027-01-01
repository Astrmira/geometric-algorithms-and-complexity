# Tangent-adaptive robust signomial nets: halving the boundary exponent

This strengthens packets 230–231 and combines the latter's boundary-dimensional coding with the shared multichart box nets of 233. Rather than subdividing all mixed ratio cells until the sign margin itself resolves them, stop at a **square-root margin spatial scale in bounded logarithmic coordinates**, approximate the zero boundary by a quantized affine tangent in each remaining cell, and keep a conservative affine subpolytope. The number of such cells is governed by the dimension of the true definable zero set. Although the resulting chart palette depends on gamma, its size costs only a logarithm in the shared-sampling theorem.

For physical spheres in dimension three, the bound improves robust gamma loss from gamma^(-2) (231) to gamma^(-1) times powers of log(1/gamma). This is not a full strong-net bound for unrestricted severe-cancellation traces, and not a statement about Euclidean sphere clearance.

## 1. Statement

Use the fixed polynomial/signomial exponent dictionary A in d=2 or 3 variables and positive robust definition of 230–231:

f_q(p)=sum_(alpha in A) c_alpha(q) p^alpha,
S_q(p)=sum |c_alpha(q)p^alpha|,
     f_q(p)>0 and f_q(p)>=gamma S_q(p).

Polynomial exponents may be any fixed nonnegative integers; on the positive orthant real exponents may be arbitrary fixed reals, using o-minimality of R_exp as in 231. Coefficients are arbitrary real numbers depending on the query. For N distinct physical sites, threshold k>=1 and R=N/k, put

L_gamma=1+ln(1/gamma),
D_gamma=gamma^(-(d-1)/2) (L_gamma)^(d-1).

There is a common strong net of original labels hitting every query containing at least k gamma-robust positive labels, of size

O_A( min{N, R D_gamma [ L_gamma + ln ln(4 R D_gamma)]} ).        (1)

For a robust-hit threshold alpha*k replace R by R/alpha. Constants depend only on the fixed dictionary and dimension; numerical coefficient values and bit lengths are unrestricted.

For actual ordinary 3D balls the same seven-term sphere-power dictionary and fixed origin as 229–232 apply. Then D_gamma=gamma^(-1)(L_gamma)^2. For any fixed alpha>0 and a<1, gamma=(ln R)^(-a) yields o(R ln R) net cost. Thus from any full-log-hard actual ball family one may remove all balls hit by this net and retain a full-log-order hard residual in which every missed heavy ball has fewer than alpha*k labels with relative power margin >=gamma. This improves 231's a<1/2 and 230's a<1/3. The logarithmic factors matter at the endpoint a=1, which is not asserted.

Dependencies: 230 exact fixed-normal polytope box covers, 231's definable boundary-dimensional grid-cover lemma, 233's shared multichart box net theorem (itself based on Aronov–Ezra–Sharir, DOI 10.1137/090762968). We spell out the additional quantitative uniformity of 230's cover count needed when the fixed normal list for each chart palette member depends on gamma.

## 2. Reduce to a convex bounded logarithmic domain in the significant term directions

As in 230, partition the stock by coordinate sign/zero pattern and use the active log coordinates u_j=ln|p_j| with injective reconstruction on each group. The all-zero group can be handled by one label. Omit monomials vanishing identically in the group and coefficients zero in this query. Combine any coincident surviving exponent vectors, removing zero combinations; for a fixed polynomial dictionary distinct surviving monomials are already distinct on the active coordinates. On the positive orthant the real signomial dictionary likewise consists of distinct exponents. Thus every remaining term is nonzero at every point in this group; its sign is fixed by the group and query. If all terms vanish or f_q is identically zero, there is no robust positive point.

Let m_0=max(1,|A|) and tau=gamma/(16 m_0). As before choose a winning term w of maximum absolute magnitude T>0 at a label, with no tie exclusion. Every other term's ratio is

r_l(u)=|c_l/c_w| exp((alpha_l-alpha_w) dot u),    0<r_l<=1,

and its sign s_l is fixed. The normalized power/signomial is

F(u)=f_q(p)/T = s_w + sum_(l!=w) s_l r_l(u).

For each winner choose a pattern of significant nonwinner indices J (ratio >=tau) and tiny indices J^c (ratio <=tau). Allow equality at tau in either pattern, and include all finite possibilities. Every relevant label admits at least one such pattern. On this pattern the omitted signed sum of tiny terms has absolute value at most m_0 tau<=gamma/16. The significant normalized expression is

F_J(u)=s_w + sum_(l in J) s_l r_l(u).

A gamma-robust positive label has F>=gamma because S_q>=T, and hence F_J>=15gamma/16. Conversely if F_J>gamma/4, then F>=F_J-gamma/16>0; any such label is a genuine positive, no matter how badly the tiny terms cancel.

Let r be the number of independent exponent differences alpha_l-alpha_w among significant l. Select a basis of indices l_1,...,l_r from J by a deterministic rule depending only on the fixed dictionary, restriction and J,w. It may have rank zero. For r>=1 put

v_i = ln r_(l_i)(u), i=1,...,r.

These coordinates are linear functions of u plus query-dependent constants. Their linear coefficient vectors are independent. On the current pattern v lies in [-L_0,0]^r with L_0=ln(1/tau)=Theta_A(L_gamma). For any significant l,

ln r_l(u) = a_l dot v + b_l,

where a_l is a fixed real vector determined by the chosen exponent basis, and b_l a query-dependent offset. The collection of possible a_l over all bases and patterns is finite. Define the (possibly empty or lower-dimensional) convex compact significant domain

D={v in [-L_0,0]^r : -L_0<=a_l dot v+b_l<=0 for l in J}.

Ignore the tiny term constraints for the moment; this only enlarges the v-domain to use for safe coding. The actual tiny constraints will be restored in the final original log-coordinate subrange. If exponent differences outside the significant span exist, no assertion that the tiny ratios are functions of v is needed.

Define the analytic function on this domain

H(v)=s_w - gamma/4 + sum_(l in J) s_l exp(a_l dot v+b_l).

Every original robust label of this pattern has H>=11gamma/16. Every original label in the pattern whose v coordinate has H(v)>0 is a true positive, since F_J=H+gamma/4 and the negative tiny sum is at most gamma/16.

If r=0, H is constant on the pattern, so the fixed ratio inequalities in u either themselves yield a safe subrange or no robust positive. The remaining proof is for r>=1. Distinct significant exponent differences remain distinct nonzero vectors in their selected basis; more generally constant duplicates may be combined. If H is identically zero or nonpositive on its entire domain, no robust label there exists. Otherwise the nonzero signomial H has zero set with dimension at most r-1 in the ambient v space: as in 231 distinct exponential functions are linearly independent (restrict to a generic line and use the exponential Vandermonde), and an analytic nonzero function has no open set of zeros. O-minimal dimension then gives the codimension assertion. The same dim bound holds for its intersection with D, including degenerate domains. For integer polynomial dictionaries the original ratio model can also be described semialgebraically with log-coordinate charts; using R_exp as in 231 is sufficient uniformly for the present argument.

Importantly all first and second derivatives of H on D have **uniform bounds independent of query coefficients and gamma**. Indeed each significant exponential has value <=1 there, and its derivative multiplies by one or two components of a_l, drawn from a finite bounded set. Thus for some C_A,

||grad H|| <= C_A,    ||Hessian H|| <= C_A   throughout D,       (2)

under any fixed convenient Euclidean/operator norm. This is why the square-root scale is available in significant log coordinates even if the original physical coordinates are wildly ill-conditioned.

## 3. Adaptive boundary cells down to square-root scale

Normalize the enclosing cube [-L_0,0]^r to the unit cube. The zero sets H=0 intersect D, in these normalized coordinates, are a fixed definable family as coefficient offsets, gamma and L_0 vary. In the real exponential field this follows immediately by affine substitution and the fixed exponential expressions; in the fixed integer-exponent case the same o-minimal framework is available. Their closures have dimension <=r-1. The uniform definable grid-count lemma of 231 therefore bounds the number of dyadic cubes of normalized mesh h meeting such a zero set by O_A(h^(-(r-1))), independently of all offsets and gamma.

Start from the enclosing v cube. For a visited closed dyadic subcube B classify its intersection D_B=D intersect B:
- empty or H<=0 everywhere: discard;
- nonempty and H>0 everywhere: keep as a safe cell;
- contains both H>0 and H<=0: mixed.

Because D_B is convex, each mixed cell meets the actual zero set (interpolate along a segment between the two points). Refine mixed cells only, stopping at the first depth whose **physical v side length** ell<=c_0 sqrt(gamma), with c_0>0 a sufficiently small dictionary-dependent constant. Any robust label lies either in an earlier all-positive safe cell, or in one of the remaining terminal mixed cells. We will replace those terminal mixed cells by smaller safe affine regions; not all are simply discarded.

At a normalized dyadic depth h the number of mixed cells is O_A(h^(-(r-1))). Children per mixed cell are at most 2^r. The final normalized mesh is comparable up to factor two to c_0 sqrt(gamma)/L_0. Thus for r>=2 the total number of earlier safe and terminal mixed cells is

O_A((L_0/sqrt(gamma))^(r-1)),

by summing the geometric progression of boundary counts; for r=1 it is O_A(1+ln(L_0/sqrt(gamma)))=O_A(L_gamma). If the root is already below the stopping scale it is just one cell. These bounds are uniformly subsumed, for d>=2 and r<=d, by O_A(D_gamma). Closed dyadic boundaries may overlap, but every positive robust label can follow at least one containing child; the boundary-zero counting estimate includes closed cells so no generic-position exception is needed.

## 4. Carve a conservative affine subregion of each terminal mixed cell

Fix a terminal mixed cell B and take any v0 in its nonempty D_B. By (2), Taylor expansion along any segment inside this convex D_B gives, for v in D_B,

|H(v)-H(v0)-grad H(v0) dot (v-v0)| <= C'_A ell².

There is no extrapolation outside the significant domain; all segment exponentials stay <=1. Choose c_0 so that this is at most gamma/16. Round the components of grad H(v0) to the nearest multiples of c_1 sqrt(gamma), for a sufficiently small fixed c_1>0, obtaining a vector ghat from a fixed finite palette in dimension r. Together with the bound ||grad H||<=C_A and ||v-v0||=O_A(ell), this gives

| (grad H(v0)-ghat) dot (v-v0) | <= gamma/16

by making constants small. Define the affine approximation

J_B(v)=H(v0)+ghat dot (v-v0).

Uniformly on D_B its error is at most gamma/8. Consequently the closed affine subregion

D_B intersect {J_B(v)>=gamma/4}                                 (3)

has H(v)>=gamma/8>0 everywhere. Conversely every robust label of this pattern in D_B has H>=11gamma/16, so J_B(v)>=9gamma/16>gamma/4 and is covered by (3). Thus both earlier positive cells and the new terminal affine pieces are wholly safe, and together capture all robust labels. The inequality is closed with strict safety room; points lying on any piece boundary remain genuine positives.

The possible rounded gradient vectors are all in a fixed bounded cube on a mesh proportional to sqrt(gamma). There are at most O_A(gamma^(-r/2)) distinct possibilities for the current r, independent of the number of queries. They may be zero; then (3)'s affine constraint is either tautological or impossible and no new normal is needed. The role of these rounded normals is purely geometric coverage at the final scale, not a numerical estimate of sphere or polynomial coefficients.

## 5. Safe log preimages with fixed finite normal lists

For an earlier safe v cell or a terminal affine piece, take its log-coordinate preimage in the original active coordinates u, and **restore all tiny and significant ratio constraints of its full original pattern and winner**. All such constraints are affine normal inequalities whose directions are fixed exponent differences. The v cube constraints likewise have those fixed base directions. If (3) contributes an extra normal, in u coordinates its linear part is a combination of the chosen basis exponent-difference rows with coefficients the rounded gradient vector ghat. The basis is fixed by the dictionary and finite pattern/winner choices. Consequently for a fixed ghat choice there is a single finite normal list for these preimages (one may include both signs of each normal as needed). Its cardinality is bounded only in terms of A,d; the offsets and the cell boundaries may vary freely with the query.

Although we ignored tiny constraints to analyze D, every actual label in such a log preimage satisfies them at the final step. The true omitted tiny sum is at most gamma/16 there. Since each kept region has H>0, every such label is strictly positive under the **original** f_q. This remains true if some tiny exponent differences lie wholly outside the significant span, or if the preimage has dimensions that v did not retain. Full original active-coordinate log variables are used for the actual safe polyhedron. The positive-margin capture and no-false-positive conclusions thus hold simultaneously.

Truncate each preimage by a fixed coordinate bounding box containing the finite log stock of its sign group. This preserves all label membership and contributes only fixed coordinate normals. Apply 230's exact fixed-normal polytope box-cover theorem.

We explicitly need a uniform combinatorial strengthening of its constants: in fixed dimension, for all normal lists of length at most s the **cover count and the number of resulting chart orientations** can be bounded solely by s,d, even though the actual orientations depend on the particular list. This follows from the proof of 230, not any angular conditioning:
- there are at most binom(s,d) candidate vertex bases and O(s * binom(s,d)) linear slack tests in offset space. Thus the finite sign-cell count is bounded by a function of s,d.
- each resulting polyhedral cone is described by at most that many homogeneous constraints in at most s dimensions. Its pointed section has at most a bounded number of vertices (choose active independent constraints); add at most 2s lineality generators. This bounds the finite prototype list solely by s,d.
- each prototype has at most binom(s,d) vertices (including feasible degenerate cases). Its simplex cover count by vertex subsets and its barycentric box cover count are bounded in terms of s,d.
- each generator-box sum has boundedly many segments. The coefficient-face cover of its zonotope has at most 3^m pieces for that bounded m. Completing their independent direction tuples to bases, and taking the union over the bounded prototype and cone lists, gives a bounded number of chart orientations.

Thus even if a palette gradient nearly degenerates, all required cover counts remain bounded. No uniform inverse matrices or geometric separation are asserted. Lower-dimensional pieces are simply degenerate boxes in the fixed completed charts.

Across all winner/significant patterns and sign groups, there are constantly many possible basis exponent lists and A-size normal lists except for the rounded gradient choices. Therefore the total number of fixed linear charts per original sign group needed for any query at this gamma is at most O_A(gamma^(-d/2)) (include the finitely many earlier-cell lists without the extra normal). Within each fixed chart all query pieces are genuine axis-parallel box traces. The charts depend on gamma and the dictionary, not on the query coefficient offsets or terminal centers. This is a finite orientation palette; treating its size multiplicatively in the net would lose the square-root improvement, which is why the shared-chart theorem 233 is used next.

## 6. Net count using shared samples across the orientation palette

For one query, all sign groups, winners and significant patterns together have at most C_A D_gamma safe cells/pieces by §3–4, times a constant exact parallelepiped cover factor by §5. The finite union contains every gamma-robust positive label and no false positive labels. If there are at least k robust positive labels, some one actual box piece in its group/chart has at least

h=ceil(k/(C'_A D_gamma))

labels. Use the shared multichart 3D box net theorem of 233 on all these group/chart sets, at threshold h. Sign groups are disjoint and each label belongs to at most O_A(gamma^(-d/2)) charts, hence the average total label multiplicity parameter satisfies Delta<=C''_A gamma^(-d/2). Its logarithm is O_A(L_gamma). A group with fewer than h labels can be ignored. Thus the shared net size is

O_A( min{N, (N/h)[1+ln Delta+ln ln(4N/h)]} )
 <= O_A( min{N, R D_gamma [L_gamma+ln ln(4R D_gamma)]} ),

as in (1) after absorbing constants. The same construction at ceil(alpha*k) gives the stated robust-hit fraction variant. No query-adaptive frame is smuggled into the palette: the orientation choices were quantized into a single fixed finite gamma-dependent set, and the common sampling theorem applies to that set.

For d=3 and gamma=(ln R)^(-a), a<1, we have D_gamma=O((ln R)^a(1+ln ln R)^2) and the extra bracket O(1+ln ln R). Hence (1) is O(R (ln R)^a (1+ln ln R)^3)=o(R ln R). For physical sphere powers the seven-term dictionary and relative margin denominator are exactly those of 229–232, so the residual interpretation in §1 follows. This does not supersede 232's fixed-chart all-gamma envelope without qualification: here the chart palette depends on gamma, and (1) is a chosen-margin bound. One can combine finitely many gamma palettes via 233, but any unbounded-small-margin multiscale inference must account for their aggregate palette size.

## 7. Scope and independent control

The improvement has two ingredients that each require their stated role: boundary-dimensional coding allows only O(D_gamma) pieces, and the shared-chart entropy avoids multiplying by the gradient-palette size. The Taylor step safely uses a square-root cell size only after discarding genuinely tiny term ratios and restricting to significant log directions (the ignored tiny constraints are restored in each final polyhedron). All original physical signs are respected, including boundary conventions because retained labels are strictly positive.

This theorem still has an explicit quantitative margin threshold. Finely engineered severe cancellation can be arbitrarily smaller than gamma and is not resolved. Nor does this prove an arbitrary free C1 common sample or short-bit C2 lower/upper result. The full-log-hard residual cancellation rate is the new conclusion.

The native tests independently check exact affine approximation error and safe/robust capture on rational-coordinate logarithmic perturbations, using rational log-series bounds rather than floating boundary decisions; finite fixed normal-list count ingredients and the adaptive boundary controls of 230–231 remain prerequisites. These controls do not approximate the true epsilon-net complexity empirically.
