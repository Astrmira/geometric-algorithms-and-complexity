# C6: full-facet reduction and a linear obstruction for the homogeneous priority-star smooth macro scheme

## 1. Full-facet converse on an interior macro-thinned stock

Use the smooth-quartic reciprocal kinetic-chord construction of the preceding packet: distinct positive macro positions x_i, local s-coordinates distinct and sorted, and

    X_ib=x_i+lambda s_ib,
    Z_ib=Y(x_i)+lambda s_ib V(x_i)+lambda^2 B_ib,
    P_ib=(X_ib,lambda^2 Z_ib),
    Y(x)=(2x^3/3,x^4/6), V=Y'.

At distinct macros a=x_i,t=x_j the unique double-tangent normal (p,q)=(3(a+t)/D,6/D), D=a^2+4at+t^2, has strictly positive third-macro gaps, and its exact local height profile is H_{ib}(t)/D by the normalization of that packet. Let E_{ij} be the strict local lower-hull chord graph at t=x_j.

Assume M>=5 macro leaves, the full local four-dimensional auxiliary stocks

    L_i=conv{(s_ib,B_ib,1,B_ib,2,s_ib^2):b}

are uniform and full dimensional (every five local points affinely independent), and at each of the finitely many opposite macro times x_j no three local height points (s_ib,H_ib(x_j)) are collinear. This last assumption is merely a finite genericity condition on the chosen coefficients and can be enforced by arbitrarily small rational perturbation while retaining any strict local witnesses.

Retain any subset of macro indices containing no consecutive vertices in the cyclic order of their increasing parameters (including the wrap pair). At each retained leaf retain only interior micro labels, excluding its two extreme s-coordinates. Then for sufficiently small positive lambda, after optional sufficiently small general-position perturbation, **every actual facet entirely in these retained labels is either**:

- a within-one-leaf four-label facet whose local label quadruple is a facet of L_i, or
- a two-plus-two facet between two leaves, with its two local pairs belonging to E_{ij} and E_{ji} respectively.

Conversely every reciprocal pair choice in the second case is an actual tetrahedral facet, by the forward realization bridge. Thus after this thinning the complete set of cross-leaf facets is exactly the prescribed reciprocal kinetic-chord hypergraph; possible remaining intra-leaf facets are controlled by the local auxiliary four-polytope. This is a statement about the actual hull's facets, not only the specified supports.

### Proof: rule out every other support type

As in the preceding strict-pair nonedge packet, any support of the actual inscribed hull, evaluated on finite sites and multiplied by the positive inverse-stereographic denominator, has ordinary homogeneous form

    R_ib=A(X_ib^2+lambda^4 ||Z_ib||^2)-[w,Z_ib]-ell X_ib-c,

with nonzero coefficients and nonnegative values on all finite sites. This includes both signs of A and A=0. Suppose a prohibited quadruple had such a supporting functional along a sequence lambda tending to zero. Normalize (A,w,ell,c) to have unit norm and take a convergent subsequence. The limit is nonzero and is a nonnegative affine support on all macro points (x_i,Y(x_i),x_i^2), with equality at every macro incident to the quadruple.

The macro hull is a full-dimensional cyclic four-polytope: its coordinates are an invertible scaling/permutation of the moment curve (x,x^2,x^3,x^4), and M>=5. Every facet consists of two consecutive pairs in its cyclic order, as follows directly from the ordinary polynomial sign test: a nonzero degree-four supporting polynomial with four distinct macro zeros has signs alternating across them; for positive leading coefficient its two internal negative intervals must contain no other macro sites, giving two sequential consecutive pairs. For negative leading coefficient its two outside intervals must contain no sites (the first and last zero are global endpoints), and its internal middle negative interval must be empty, giving the wrap pair and one sequential pair. All proper faces are contained in a facet. Hence any three macro labels lying in one face contain a consecutive pair. The nonzero limit support cannot vanish identically on this full-dimensional macro hull. It follows that no actual supporting quadruple with at least three macros can occur among the retained nonadjacent macros for sufficiently small lambda.

Now consider two macros i,j, each with at least one contact. For a leaf with at least two distinct micro contacts, subtract their two equalities and divide by lambda times their s-difference. In the limit its macro tangent equation is

    2A x_i-[w,V(x_i)]-ell=0.

For a leaf with just one contact, its retained index is interior. Subtract the contact equality from each of the two bracketing-neighbor nonnegative powers, divide by lambda, and take the limit. The opposite signs of their s-differences force the same tangent equation. There are in addition two limit macro value equations. By the unique double-tangent support, the limit coefficient vector lies on the one-dimensional span of the prescribed macro support with A=1. At least one third macro exists, with strictly positive designated gap; nonnegative support there forces the limit orientation A>0. Normalize A=1 again and obtain w converging to the designated common normal.

For two contact labels in either leaf, subtract their affine interpolation (in s) from every other contact or outsider power in that leaf. Constant and linear s terms cancel for the exact actual coefficients. Divide by lambda^2 and take the limit. This yields the interpolation residual of

    f(s)=s^2-[w0,B_s]=H_s(x_j)/(x_i^2+4x_i x_j+x_j^2)

at every label, with equality on all contacts and nonnegativity on all outsiders. Thus a 3+1 distribution would force three local height points collinear at the opposite macro time, excluded by hypothesis. For a 2+2 distribution, the two limiting local chord supports must actually be strict against all other local labels: any other zero residual is a collinear triple, again excluded. Hence both pairs are in E_ij,E_ji. The forward bridge proves their actual occurrence.

Finally suppose all four contacts lie in a single leaf. Two equalities force the tangent equation in the limit, and one equality forces the macro value equation. If A=w=0 then ell=c=0, contradicting normalized nonzero limit. The same interpolation residual division gives a supporting affine function on L_i, of the form A s^2-[w,B_s] minus an affine function of s, with all four chosen labels tied and other local values nonnegative. Its coefficients are nonzero. By local full dimension and uniformity this is exactly a tetrahedral facet of L_i. Thus all possible quadruple-support types have been covered.

There are finitely many potential quadruples in each fixed stock, so the joint absence of all prohibited supports holds for one sufficiently small micro-scale. In fact our contradiction used nonnegative supports, not only strict supports. A prohibited quadruple therefore cannot lie in any proper exposed face of the resulting actual hull. Absence persists under sufficiently small perturbation: otherwise normalized affine sphere support functionals on arbitrarily close perturbed configurations would converge to a nonzero support containing that forbidden quadruple. The positive reciprocal facets persist by their strict support. One can consequently ensure ordinary general position by a rational perturbation without losing this full-facet conclusion.

## 2. Actual linear independence obstruction for the homogeneous priority-star schedule

Here is a natural family in the smooth macro bridge that cannot produce alpha=o(N), even after accounting for all previously undesignated facets. This is stronger than observing merely that the specified reciprocal hypergraph has a large independent set.

Let k>=5, use local micro coordinates s=b=1,...,k, choose base M0>=max(16,k+2) and Q_b=M0^(12(k-b)). At every leaf use the same quadratic-height bank

    H_b(t)=b^2 t^2 - (16k^2/Q_b)t + 1/Q_b^2.

For each macro i choose a type (a_i,h_i) with 1<=a_i<h_i<=k. Its x_i is the reciprocal of one of the original strict-pair lower witness parameters

    T_(a,h)=Q_h (h-a)^2/(16k^2).

Use distinct macro x_i, or arbitrarily close distinct choices in the same strict-witness neighborhoods. At an opposite macro x_j, multiply the entire height stock by x_j^(-2)>0. The local heights are precisely the usual profile

    b^2 - 16k^2 (T/Q_b) + (T/Q_b)^2

with T=T_(a_j,h_j) (or sufficiently close). The strict exposed chord is (a_j,h_j). Two properties follow.

**Priority star property.** At time x_j, every strict lower chord of the whole local bank that is not consecutive in the full micro order must contain h_j.

Proof: the local height chain after deleting h=h_j is strictly convex. Put R=M0^12, C=16k^2, rho=(h-a)^2/C<=1/16 and r_b=T/Q_b=rho R^(b-h). For b<h the adjustment -C r_b+r_b^2 has magnitude at most k^2/R (up to its negligible square). This is uniformly tiny relative to the second differences 2 of b^2; hence the left chain is strict convex. For b>h, r_b>=R/C>C, and the consecutive height differences are

    2b+1 - C(R-1)r_b + (R^2-1)r_b^2,

strictly increasing in b (the latter expression as a function of r_b>C is strictly increasing). Hence the right chain is strict convex. If both sides exist, the secant from h-1 to h+1 has slope approximately r_(h+1)^2/2, strictly exceeding every left consecutive slope and strictly smaller than the next right slope, whose dominant term is (R^2-1)r_(h+1)^2. The explicit bounds r_(h+1)>=R/C, R=M0^12, M0>=max(16,k+2) give these strict comparisons even allowing the C r term and the at-most-k^2 polynomial terms. Missing sides at boundary indices require no comparison. Thus the whole chain with h deleted is strictly convex. Adding back h, the existing strict chord (a,h) proves h is a strict lower-hull vertex, and it lies below the deleted-stock gap chord (h-1,h+1) when both neighbors exist. A chord not incident to h and not consecutive among the other labels cannot support because a strictly intermediate point of that strictly convex deleted chain is below it. The only consecutive-after-deletion chord that was not originally consecutive is (h-1,h+1), and it is blocked by h. This proves the property.

The local four-dimensional lift L_i is combinatorially cyclic in the micro order. Indeed its coordinates are an invertible linear transformation of

    (b,b^2,z_b,z_b^2),    z_b=1/Q_b=constant*exp(12 ln(M0) b).

This follows directly from the normalization formulas for B_1,B_2: B_1 is an affine linear combination of b^2 and z_b with nonzero coefficient of z_b, and B_2 includes z_b^2 with nonzero coefficient. The five functions 1,s,s^2,exp(c s),exp(2c s) for c>0 form a Chebyshev system: if a nonzero linear combination had five distinct zeros, three successive applications of Rolle's theorem would give two distinct zeros of a sum of two nonconstant exponentials. Such a sum has at most one zero unless it vanishes identically, in which case the original polynomial degree at most two cannot have five distinct zeros. All five-column determinants of increasing micro indices are therefore nonzero and have the same sign, by continuity on the connected set of ordered real parameters. This gives the alternating (cyclic-four) oriented matroid. Consequently a subset containing no two cyclically consecutive labels is independent in every L_i.

If necessary perturb the common beta_b,gamma_b by arbitrarily small rational amounts. The strict chord witnesses, strict convexity of each h-deleted chain, and all the local cyclic determinant signs persist. There are only finitely many micro triples at the finitely many opposite macro coordinates; their collinearity conditions are proper affine hyperplanes in the arbitrary height coefficients, so choose the perturbation outside their union. Thus the full-facet converse hypotheses hold simultaneously, the same priority-star property holds, and local hulls remain cyclic. Small distinct perturbations of macro parameters inside their chosen strict-neighborhood types are also allowed.

**Global independent certificate.** Let N=M k. Choose a single direction for the whole construction: either each leaf i is permitted only interior micro indices b<h_i, or every leaf only interior indices b>h_i. One of these two choices permits in total at least M(k-3)/2 labels (excluding the two extremes and, if interior, the own h_i). For each leaf retain the larger parity class of its permitted labels, so no two consecutive micro indices survive and at least half of the chosen total remains. Finally select the maximum-weight class of a proper three-coloring of the macro cyclic order, using those retained micro counts as weights. This keeps at least

    M(k-3)/12 = (1-3/k)N/12

sites (if the macro cycle is even, a proper two-coloring improves 12 to 8).

There are no within-leaf facets among them, because each local chosen set avoids consecutive micro indices and excludes the extremes, and every actual within-leaf facet would be a local cyclic facet, which contains adjacent pairs. For leaves i,j, any reciprocal cross-leaf tetrahedron on selected labels would consist of nonconsecutive local chords (adjacency was excluded). By the priority-star property these would contain respectively h_j and h_i. If the common selection direction is b<h_i, this would require both h_j<h_i and h_i<h_j, impossible; the reverse direction is identical. Thus no reciprocal facet survives. The full-facet converse excludes every other cross-leaf facet type in the chosen nonadjacent macro class. Hence the retained set is independent in the **whole actual inscribed hull**, not merely the designated reciprocal hypergraph.

This bound is a method-level obstruction to the specific natural homogeneous priority-star schedule, not to the arbitrary different leaf-specific quadratic kinetic banks of the realization bridge. It also does not rule out other, coupled-scale macro constructions.

## 3. Native physical controls

The exact checker constructs two physical priority-star stocks with k=5,6 and macro sizes 6,5, and an independent bank of unrelated leaf-specific quadratic profiles with k=5, M=5. In the two homogeneous priority banks it perturbs beta,gamma by tiny exact rationals, verifies all genuine local strict pair supports, all removed-star strict convex chain tests, no triple ties, and the local cyclic orientation signs. It computes **every** five-column determinant of the actual rational sphere lift and enumerates its true facets by oriented support signs (no numerical geometry). It independently checks every predicted reciprocal facet exists. On every actual facet whose micro indices are interior and whose macros are pairwise nonadjacent, it verifies the full converse classification, including the local auxiliary facets. The common-direction parity and macro-color certificate for the homogeneous banks is checked directly against every actual full-hull facet. Unit sphere norms are exact.

All three actual physical controls pass. The two homogeneous stocks have N=30 each (k=5 with 6 macros, k=6 with 5 macros), using the smaller bases 4 and 5 whose exact convex-chain conditions are individually checked. The third has N=25. The checker verifies 338142 exact actual rank-five signs, 702 full tetrahedral facets, 325 reciprocal actual facets, 370 local height identities and 41 local rank-five signs. On the interior/nonadjacent macro condition it finds 22 actual cross-leaf facets, all precisely in the predicted reciprocal class, and 5 within-leaf actual facets, all local auxiliary facets. The two explicit constant-fraction certificates contain 5 and 3 actual vertices against the respective full hulls. All 85 true sphere points have unit norm. The native checker uses a six-term wedge formula for exact rank-five determinants, and verifies against an independent Bareiss determinant on the small local stocks.

Run `python3 check.py`.
