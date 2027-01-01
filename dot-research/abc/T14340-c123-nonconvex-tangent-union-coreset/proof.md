# 288. Sharp common-site tangent-ball union coreset for arbitrary nonconvex center stocks

The sharp square-root-clearance exponent of 281 is not inherently a convex-cell phenomenon. Here is a simpler and substantially more general result: for ANY nonempty compact center stock C⊂R^d, with neither convexity nor zero-interiority assumed, one can select only O_d((1-eta)^(-(d-1)/2)) actual members a of C such that

    union_{y∈C, y!=0} B(y,eta||y||)
        ⊂ union_{selected a!=0} B(a,||a||),      0<eta<1.

Each individual shrunk target is covered by at most d selected tangent balls. The exponent is sharp even for a finite nonconvex stock on the unit sphere. The same angular method works for finite unions of possibly unbounded relative Voronoi subcells using the exact symbolic oracle of 282 and actual elementary recession halfspaces. In particular it can take the global optimum over ALL bounded-deletion subcells rather than needing two support pairs from the same subcell; this gives a new compressed architecture for sampled rank-k searching.

The key change from 281 is that no convex body's support inequalities or actual outer-normal map are needed. A reversed Cauchy inequality for Lorentz norms directly gives the relevant projection lower bound. The normal-like vector used below is constructed from a single shrunk query ball, not asserted to be a supporting normal of C.

## 1. Work with the outer ray intersection of just ONE target

Put gamma=1-eta² and eps=sqrt(gamma). Let y∈C without zero, write r=||y|| and u=y/r. Take any nonzero z in B(y,eta r) and set v=z/||z||. Zero is not in this open target because eta<1. Put h=v·y and k=h/r. The target membership gives a strictly negative value of the quadratic

    ||z||² - 2h||z|| + gamma r².

Its larger root s=h+sqrt(h²-gamma r²) is strictly greater than ||z||. In particular h>eps r, eps<k<=1, h<=s<=2h, and

    h-s/2 = gamma r²/(2s) >= gamma r/(4k).                        (1)

These assertions concern only this particular y, v; we do not maximize s over C. Define

    beta=gamma r/s <= eps²/k,
    lambda=||v-beta u||,
    n=(v-beta u)/lambda,
    v=lambda n+beta u.

Because beta<=eps<1, lambda is positive, 1-eps<=lambda<=1+eps, and n is a unit vector. The high-alignment regime k>64eps implies eps<1/64 and

    kappa=u·n=(k-beta)/lambda >= k/2 >32eps,
    beta<eps/64,  lambda<=2.                                     (2)

We merely need to choose a where a·v>s/2. Then 2 a·z>||z||² and z belongs to its genuine tangent ball.

## 2. Low-alignment palette works without convexity

Choose alpha=eps/8192. Use the constant-facet narrow cones of 282 of angular aperture at most alpha about central unit directions; these cones cover every nonzero vector and their number is O_d(eps^(-(d-1))). Alternatively choose the same bound via a sufficiently fine unit sphere net. In each cone with a nonzero member of C, select a maximizing positive Lorentz norm F_w(a)=sqrt(2(w·a)²-||a||²), where w is its central direction (inside this narrow cone the radicand is positive for any nonzero member). Compactness ensures a maximum. Empty or zero-only cones may simply be omitted.

For the cone containing y this gives

    ||a|| >= F_w(a) >= F_w(y) >= r sqrt(1-2 sin² alpha)
         >= r(1-2alpha²),
    angle(a,y)<=2alpha.

If k<=64eps, then the projection of its direction onto v is at least k-2alpha>0. Consequently

    h-a·v <= r[k-(1-2alpha²)(k-2alpha)] <=3alpha r
          < eps r/256 <= gamma r/(4k).

By (1), a·v>s/2 as required. No supporting relation between any two members of C appears.

## 3. Euclidean dot product reverse Cauchy in a common future cone

For a unit w' define the Lorentz quadratic L(x)=2(w'·x)²-||x||² and bilinear pairing <x,y>_L=2(w'·x)(w'·y)-x·y. Its closed future cone consists of vectors tw'+x_perp with t>=||x_perp||. Write F=sqrt L on this cone.

For x=tw'+x_perp and y=sw'+y_perp in the closed future cone, the ordinary EUCLIDEAN dot product obeys

    x·y >= ts-||x_perp||||y_perp|| >= F(x)F(y).

Both quantities in the last inequality are nonnegative; the difference of squares is (t||y_perp||-s||x_perp||)^2. This is the usual reverse Lorentz Cauchy argument with a spatial sign flipped, hence it bounds the Euclidean product rather than the Lorentz pairing. If x is in the open future cone and y is any nonzero closed future-cone vector, their Euclidean product is strictly positive, because ts-||x_perp||||y_perp||>=s(t-||x_perp||)>0.

## 4. Midpoint palette and a quadratic product cancellation

For the high alignment regime define w=(u+n)/||u+n||, and choose sampled unit w' with

    Delta=||w-w'||<=eps/128.

Use a fixed midpoint net of O_d(eps^(-(d-1))) such directions. For each sample w' choose a maximizing F_{w'} on C intersected with its closed future cone, skipping only those samples with no positive-value member. There is no requirement that this optimization be convex for the compact-set theorem; for a finite stock it is simply a scan.

We verify that the currently relevant u, n, v are in the OPEN future cone about w'. Write c=w·u=w·n=sqrt((1+kappa)/2), e=w'-w, and L for the w' quadratic. We have e·w=-Delta²/2 and u+n=2c w. Relative to the quadratic about w, both L(u) and L(n) were kappa. Their changes are

    d_u=4c(e·u)+2(e·u)²,
    d_n=4c(e·n)+2(e·n)²,

respectively, so |d_u|,|d_n|<=6Delta. Since kappa>32eps and Delta<=eps/128, both L(u),L(n)>0; their projections onto w' are also positive because c>=1/sqrt(2) and Delta is tiny. Thus they lie in the open future cone. So does v=lambda n+beta u by convexity of that cone and positivity of lambda,beta.

The special midpoint symmetry cancels the linear error of the PRODUCT of the two quadratic values. Indeed

    d_u+d_n = -4c² Delta² + 2[(e·u)²+(e·n)²],

so |d_u+d_n|<=4Delta². Therefore

    L(u)L(n) >= kappa²-4kappa Delta²-36Delta²
              >= kappa²-40Delta².                              (3)

The cross-pairing about w is exactly one, and about w' has change

    <u,n>_L-1 = -2c² Delta² + 2(e·u)(e·n),

with magnitude at most 4Delta². Since 0<L(u)<=1, we also obtain

    L(u)<u,n>_L >= kappa-6Delta-4Delta².

Expanding the quadratic L(lambda n+beta u) and keeping the nonnegative squared term beta² L(u)^2 if helpful yields

    L(u)L(v)
      = lambda² L(u)L(n) + 2lambda beta L(u)<u,n>_L + beta² L(u)^2
      >= (lambda kappa+beta)^2
           - [beta² + 40lambda² Delta²
                    + 2lambda beta (6Delta+4Delta²)].

Here lambda kappa+beta=u·v=k. By (2), Delta<=eps/128, lambda<=2 and (6Delta+4Delta²)<=10Delta, the bracket is at most

    gamma/4096 + 160 gamma/16384 + 40 gamma/8192 < gamma/32.

Thus

    L(u)L(v) >= k²-gamma/32.                                    (4)

All constants are explicit and independent of aspect, smoothness or the number of center components.

The chosen maximizing a is a positive future-cone point because y=r u is a feasible such point, and F(a)>=F(y)=r sqrt(L(u)). Section 3 applied to a and v gives

    a·v >= F(a)F(v) >= r sqrt(L(u)L(v)).

If L(u)L(v)>=k² this is already at least h. Otherwise subtract via the difference of squares and (4):

    h-a·v <= r[k-sqrt(L(u)L(v))]
           <= gamma r/(32k) < gamma r/(4k).

By (1), a·v>s/2. Notice that this selection only requires F(a)>=F(y); the selected a's own radial-normal pair is never used. The geometric cancellation is between u and the particular vector n defined by the target's outer ray equation, neither of which needs to be an actual support direction of the center set.

Together with section 2, this proves the required strict union coverage for every point of every target. The dictionary is fixed from C and eta, not from the queried y or z. For finite C and rational unit net directions, each sample's optimizer is found by comparing rational quadratic values of actual feasible original members. Thus a direct O_d(|C| eps^(-(d-1))) field-operation construction suffices with O_d(eps^(-(d-1))) selected original centers. No general convex optimization oracle is needed for arbitrary compact C; in this case the claim is existence using its actual norm maxima.

## 5. Constant subcover and sharp lower bound for the arbitrary-set theorem

Inversion about zero sends each selected open tangent ball B(a,||a||) to the open halfspace a·w>1/2. The open shrunk target B(y,eta||y||) inverts to an open Euclidean ball excluding zero. Its empty intersection with ALL closed complementary halfspaces is a finite convex-family infeasibility condition. By Helly at most d+1 sets suffice to witness this emptiness, and the inverted target must belong to this subfamily because all halfspace complements share zero. Thus at most d selected original balls cover the entire individual target (not just a different center for every radial direction).

The exponent is sharp even for a finite stock of unit center vectors. If a selected unit ball contributes to covering the radial limit point (1+eta)y of a unit-center shrunk target, then by closed-ball continuity

    2a·y >= 1+eta,
    ||a-y||² <= 1-eta=delta.

This follows because a finite union covering the open target must cover its closure by the union of the selected closed-ball closures. In particular take a packing C of unit vectors of pairwise chord distance greater than sqrt(delta), of cardinality Omega_d(delta^(-(d-1)/2)) for sufficiently small delta (ordinary spherical cap packing; a finite rational packing can be chosen by slight perturbations). No other member of this stock can provide the required radial coverage; each y itself must be selected. Thus even unrestricted subcover size cannot improve the exponent in the arbitrary-center model. This example also explains why a general coreset claim should not promise a constant independent of clearance.

## 6. Direct extension to finite unions of unbounded polyhedral relative cells

Suppose instead the center set C is a finite union of closed polyhedra C_j, each containing zero in its strict interior, for example the family of all relative Voronoi cells obtained from a fixed stock by specified allowed deletions. Neither the union nor an individual C_j needs to be bounded or pointed for this elementary assertion. For each sampled direction optimize its Lorentz objective over each C_j intersected with the permanent symbolic box (and the hard narrow cone in the low palette). The exact optimizer from 282 is an affine vector polynomial a_j(T)=a_{j,0}+T a_{j,1} after sufficiently large numerical T. Select the greatest eventual positive quadratic value over these finitely many components, breaking ties arbitrarily by one component. The chosen affine vector likewise gives the true maximum over the UNION for all sufficiently large T. This uses the exact eventual polynomial order; no uniqueness across different components is asserted or needed.

If its slope a_1 is zero, retain the actual finite center a_0 in its selected original polyhedron. If the slope is nonzero, retain the actual through-origin open halfspace a_1·z>0. The slope is a true recession direction of the selected original component, and belongs to the relevant closed future cone; in the low case it also belongs to the hard narrow cone. This follows directly by dividing eventual linear feasibility and cone membership by T. In the original stock-deletion application the halfspace is empty of all undeleted labels of that component.

For a fixed arbitrary y in the center union and any z in its shrunk target, y lies in the boxes for all sufficiently large T. The low/high proof above applies to the chosen numerical center a(T) for its corresponding angular sample. If the slope is zero the selected finite ball covers z strictly as proved. If the slope is nonzero in the low regime, its direction lies within angle 2alpha of u, so v·(a_1/||a_1||)>=k-2alpha>0. If it is nonzero in the high regime, it is in the closed future cone about w', while v is in the OPEN future cone as shown in section 4. Section 3's strict Euclidean positivity gives a_1·v>0, including a null recession slope. In either case the retained elementary halfspace strictly covers z. There is no large numerical truncation, no appeal to a limit of closed-ball memberships, and no need to classify a global envelope radius as finite or infinite.

The same Helly argument works with selected recession halfspaces, which are inversion invariant and whose closed complements also contain zero. This proves O_d(eps^(-(d-1))) elementary regions with at-most-d subcover for the whole UNION of feasible center cells. In the convex full-dimensional single-cell case any selected elementary finite/infinite region may subsequently be replaced by its constant-size true regions as in 278/281 if desired. For the nonconvex deletion union the replacements have emptiness only relative to their own selected components; we do not infer a single common deletion set for all selected regions. The compressed sample rank-k application will use this distinction.

## 7. Scope and relation to our earlier result

The new proof is stronger than the same-cell radial-normal determinant method of 281: it applies to arbitrary compact nonconvex center sets and to the finite unions of subcells just described, is entirely pointwise for an individual shrunk target, and uses only two fixed angular palettes and a reversed Lorentz Cauchy product. It retains the sharp exponent and exact d-region subcover. Standard geometric coresets and convex approximations have extensive existing literature; this packet is a specific common-site relative tangent-union theorem and a strengthening of our preceding result, not a claim to solve general ball-union approximation or all-dimensional ANN.

Native controls use actual rational tangent balls from nonconvex finite stocks, exact rational high-regime directions and perturbations, direct maximization among unrelated centers, and tests of closed-future versus open-future ray positivity. They check the product cancellation and strictly covered radial points without constructing or requiring any supporting pair of the center stock.
