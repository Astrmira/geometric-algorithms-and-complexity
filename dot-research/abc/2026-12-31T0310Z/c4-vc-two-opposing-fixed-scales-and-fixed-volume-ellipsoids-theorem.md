# Two fixed opposing-axis shapes already give exact VC pair (4,4), plus the fixed-volume axis-parallel extension

This note strengthens the previous affine-law VC phase transition in the genuinely discrete case of two opposing-axis shapes. It also records a dimension-independent consequence of the dual linear-dependence argument. The two results concern strict finite shattering, not large epsilon-net costs.

## 1. Two actual, fixed opposing-axis ellipses

Let two prescribed axis-aligned shapes have semiaxes
    0<a_1<a_2, 0<b_2<b_1.
Queries may translate either of these shapes, but may not independently enlarge, shrink, rotate, or use other aspect ratios. The exact primal and dual VC dimensions are both four. This includes every pair of distinct scales of the original affine law with |lambda|<1, however close the prescribed scales are.

The upper bounds of four for any class of axis-parallel ellipses have already been proved in the preceding primal and dual VC notes. Here it remains to give strict witnesses with exactly the two permitted fixed shapes.

### Primal witness: one nearly tight axis for each shape

Take the physical stock
    (+/-X,0), (0,+/-Y),
    X=a_1(1-epsilon), Y=b_2(1-epsilon)
for a sufficiently small epsilon>0. In the shape-1 normalized coordinates write
    u=X/a_1=1-epsilon, v=Y/b_1=(b_2/b_1)(1-epsilon).
Thus u tends to one from below and v tends to a fixed v0 strictly between zero and one. The four points become (+/-u,0),(0,+/-v) and the shape becomes a unit disk. In shape-2 normalized coordinates they become (+/-u',0),(0,+/-v') with u' tending to a fixed u0' strictly between zero and one, v'=1-epsilon tending to one. We describe the following exact strict translations.

* Full and empty subsets: either normalized shape centered at zero contains all four strictly, and a distant translation excludes all four strictly.
* Singletons: for the site (+u,0) take unit disk centered at (1+u/2,0). That site has distance 1-u/2<1, whereas all other sites are strictly outside since their horizontal distance is at least 1+u/2. Reflect for its partner; exchange axes for the two vertical sites.
* Every cyclically adjacent pair: in shape-1 normalized coordinates take center (u,v). It contains (+u,0) and (0,+v) strictly since their distances are v and u, both <1. It excludes (-u,0) and (0,-v) because their squared distances are 4u²+v² and u²+4v². Both are >1 when epsilon is sufficiently small, since u tends to one and v0>0. Reflect independently in each axis for the four adjacent pairs.
* The vertical opposite pair only: in shape-1 normalized coordinates choose any fixed t with 0<t<1-v0 (for example (1-v0)/2), and center (0,t). Both vertical points have distance at most v+t<1. The horizontal endpoints have squared distance u²+t²>1 when epsilon is sufficiently small. Similarly, after exchanging axes use shape 2 to obtain the horizontal opposite pair only.
* Each of the two triples excluding a horizontal endpoint: in shape-1 normalized coordinates use center (-2epsilon,0) to exclude the +u endpoint, whose distance is 1+epsilon>1. The -u endpoint's distance is |1-3epsilon|<1 and the two vertical squared distances are v²+4epsilon²<1 for sufficiently small epsilon. Reflect to exclude the other horizontal endpoint. Exchange axes and use shape 2 to obtain either triple excluding a vertical endpoint.

These are all sixteen stock subsets with strictly correct membership signs. Only the two specified original shapes and centers have been used; normalization is separately undone for each physical witness. A single sufficiently small epsilon satisfies the finite strict inequalities, regardless of how close the two shapes are.

### Dual witness: two oppositely oriented crosses, using only translations of the two shapes

Normalize shape 1 to the unit circle. Shape 2 then has a>1 and b<1, so it has r=b²/a² and W=b² with 0<r<W<1. At coincident center zero its boundary crosses the unit circle transversely at four points
    P_1=(x_1,y_1), P_2=(x_1,-y_1),
    P_3=(x_2,y_2), P_4=(x_2,-y_2),
where x_1<0<x_2 are the two roots of (r-1)x²-W+1=0 and y_i=sqrt(1-x_i²)>0. The roots are nonzero, distinct, and in (-1,1); the crossings are transverse by the gradient determinant proportional to y times the derivative of this quadratic.

Use the two base ellipses as the first and third dual ground elements. For the second, translate shape-1 center horizontally to the right by a tiny positive epsilon. Its residual derivative at each crossing is -2x, so the derivative signs on the four points are (+,+,-,-). For the fourth ground ellipse translate the shape-2 center vertically upwards by epsilon, derivative -2y with signs (-,+,-,+). The four joint offset-sign pairs exhaust all four possibilities. There is no shape motion even infinitesimal.

Exactly the elementary local argument of the previous dual VC proof now applies. For any specified four signs on the base/copy pairs, choose a crossing whose two offset signs are compatible with each desired asymmetric pair. Choose the first-order unperturbed residual a_j to have the common desired sign and magnitude larger than the perturbation offset if the two signs agree, or a_j=-v_j/2 if they differ. Because the two base spatial gradients at this crossing are independent, solve for a spatial direction d with these prescribed two gradient dot products. The query point P_i+epsilon d gives the desired four strict signs, for sufficiently small positive epsilon. Take one common epsilon small enough for all sixteen points. The resulting same four actual translated ellipses are the dual shattered stock. This proves exact dual dimension four for two opposing-axis shapes.

The exact replay constructs both primal and dual witnesses even with ratios separated by factors 1+2^-k for k up to the listed narrow controls. All sign checks are done on final strictly separated rational physical objects. The two-axis normalized formulas show the result for arbitrary positive real opposing prescribed axes, no bit assumption.

## 2. General dimension: fixed-volume freely shaped axis-parallel ellipsoids have primal and dual VC dimension exactly 2d

Let d>=1. Let all translated axis-parallel ellipsoids in R^d be permitted, with product of semiaxes fixed at some positive volume factor V (so their actual d-volume is fixed). The shape may vary over all positive axes with this product. Both VC dimensions are exactly 2d, under either ordinary open or closed convention. In particular the fixed-volume restriction does not lower the exact worst VC dimension relative to unrestricted axis-parallel ellipsoids.

### General upper bounds, even without a fixed volume

Normalize the coefficient of x_d² to one in the physical residual. The other terms are
    F(x)=x_d²+sum_{j<d} r_j x_j²+sum_{j<=d} C_j x_j+E.
There are exactly (d-1)+d+1=2d free coefficients on the right aside from the displayed fixed square. For 2d+1 stock points, strict residual sign vectors of the relaxed coefficient family occur in the regions of 2d+1 affine hyperplanes in R^{2d}. There are at most 2^{2d+1}-1 such regions. Any weak-boundary stock pattern realized by an actual ellipsoid can be made strict by an arbitrarily tiny adjustment of the relaxed constant term E in the appropriate direction. Therefore the primal VC dimension is at most 2d.

For the dual upper bound, choose any 2d+1 axis-parallel ellipsoids. Their coefficient vectors of length 2d have a nonzero left dependence w. Hence
    sum_i w_i F_i(x)=(sum_i w_i)x_d²,
which has constant weak sign. One strict sign pattern on these ellipsoids is impossible, by choosing the signs of all nonzero w_i F_i opposite to that weak sign (if the sign is identically zero, either constant strict choice fails). An assumed ordinary boundary shattering can first be strictified by a common small dilation or contraction of all ellipsoids around their individual centers. This may change the prescribed common volume, but the strict upper applies to unrestricted axes, giving a contradiction. Thus dual dimension is at most 2d as well. This uses the common diagonal axis structure, not general freely rotated ellipsoids.

### Primal lower with exact fixed volume (also arbitrarily small shape neighborhood)

By uniform scaling reduce to the prescribed product V=1. Parameterize the semiaxes by a_j=e^{t_j}, with t_1+...+t_d=0, and centers h_j arbitrary. At the reference unit ball centered at zero take the 2d stock points (+/-e_j) where e_j are the coordinate basis vectors. The physical residual of a query is
    F(x)=sum_j e^(-2t_j)(x_j-h_j)^2-1.
At the reference parameters, the derivative of the 2d residuals on these stock points is
    delta F(+e_j)=-2 delta t_j-2 delta h_j,
    delta F(-e_j)=-2 delta t_j+2 delta h_j.
The sum of all 2d derivative residuals is zero, and conversely every vector with zero sum occurs: for prescribed residual changes v_j+,v_j-, take delta t_j=-(v_j++v_j-)/4 and delta h_j=(v_j--v_j+)/4. The sum condition on the t variations is exactly the required zero-sum condition.

Therefore every one of the 2^{2d}-2 mixed strict sign vectors (some positive, some negative) is realized by a sufficiently small physical parameter perturbation, via any zero-sum vector in that open orthant and the derivative formula. All these finitely many physical witness ellipsoids may be fixed with axes as close to the reference as desired; the volume constraint is exact. Now shrink the entire stock uniformly to (+/-(1-epsilon)e_j) for a common sufficiently tiny positive epsilon. All the mixed sign witnesses retain their strict signs by finite continuity. The reference unit ball now contains them all strictly; a distant unit-ball translate excludes them all. Thus all 2^{2d} subsets are realized, even if the shape palette is restricted to an arbitrary neighborhood of the reference in the fixed-volume shape manifold. A diagonal change of coordinates gives the same conclusion near any prescribed reference shape.

### Dual lower using two thin coordinate slabs per axis, with exact fixed volume

For d=1, fixed-volume ellipsoids are fixed-length intervals, and two overlapping nonnested intervals strictly realize all four subsets.

For d>=2, again normalize semiaxis product V=1. Fix a sufficiently small delta>0. For each coordinate i create TWO actual ellipsoids E_i^-,E_i^+ with the same semiaxes:
    own i-axis = (3/2)delta,
    every other axis = ((3/2)delta)^(-1/(d-1)).
Their semiaxis product is exactly one. The two centers differ only in their i-th coordinate, set to -delta/2 and +delta/2. At the scaled test coordinate x_i=delta u, the limiting i-th normalized squared distances are ((u+1/2)/(3/2))² and ((u-1/2)/(3/2))². Choose u from the four rational options {-3,-3/2,0,3/2}. These give, respectively, none, E_i^- only, both, E_i^+ only, with strict margins relative to level one. For each of the 4^d possible tuples of option choices form the actual point x_j=delta u_j. All remaining normalized squared-distance terms of E_i^- and E_i^+ are at most
    9(d-1) delta² ((3/2)delta)^(2/(d-1)),
which tends to zero uniformly as delta->0 for fixed d. Therefore a sufficiently small common delta preserves every needed strict inclusion and exclusion, simultaneously for every i and every option tuple. The same fixed 2d physical volume-one ellipsoids now realize all 4^d=2^{2d} dual subsets. This completes the general exact dimension.

The primal controlled-neighborhood lower does NOT imply the analogous arbitrarily-small-axis-neighborhood dual lower in all d: this particular dual construction uses very different axes. The previous two-dimensional affine-law proof supplies the small-neighborhood conclusion for planar inner slopes independently.

The replay includes rational physical witnesses with fixed product one for multiple dimensions, by taking delta=2^{-(d-1)k}*(2/3) and the common long axis exactly 2^k. This verification is finite, exact, and independent of floating point ellipsoid arrangement search.

Replay exit 0: five prescribed opposing pairs (differences down to 2^-40), 320 exact primal and 320 exact dual signs with no scale perturbation. For fixed product one in dimensions 1 through 6, all 2^(2d) primal and dual patterns were actually witnessed; the totals are 61,896 exact signs in each orientation. All axes have exact permitted product one, and all signs are strict.
