# Sharp transversal-ball packing in arbitrarily small parent clouds

## Definitions and theorem
Fix a nonempty finite set E={p_1,...,p_m} of DISTINCT points in R^d, d>=2. Choose epsilon small enough that the epsilon-neighborhoods of different parents are disjoint. A cloud P_i is any nonempty finite stock of distinct points inside that neighborhood. We call the trace of an ordinary open ball on P=union_i P_i transverse if it meets EVERY P_i. A family of traces is disjoint if its label sets in P are pairwise disjoint. Let pi_epsilon(E;S) be the maximum possible number (supremum, possibly infinity) of pairwise disjoint transverse traces over all choices of the finite clouds and balls with radii in a prescribed set S. There is no restriction on ball centers or the numbers of cloud points. Infinity means arbitrary finite packing size, not one infinite family in a finite stock.

For unrestricted radii S=(0,infinity), the exact classification for all sufficiently small epsilon is:
- affine span dimension d: pi=1.
- affine span dimension d-1, not cospherical IN that hyperplane: pi=2.
- all other cases: pi=infinity.

Here "cospherical in the affine span" means that the points have a common Euclidean circumcenter in that span and common radius. Its radius rho is unique when the affine span is fixed (rho=0 for a singleton). Equivalently the infinity branch is exactly when the lifted vectors (1,p,|p|^2) span dimension <=d. In R^3 it is exactly points contained in a circle or a line; the two finite branches are, respectively, noncoplanar and coplanar nonconcyclic parent sets.

The following sharper finite-radius-palette statement holds. Let S be any fixed nonempty FINITE set of strictly positive radii. Put rmax=max S, and let rmin(E) be the minimum enclosing ball radius of E. Define b=1 if rmax>=rmin(E), and b=0 otherwise. Then for sufficiently small epsilon:
1. If affine span dimension d, pi=b.
2. If E is not cospherical in its affine span, pi=b.
3. If E is cospherical, affine span dimension at most d-2, and there is r in S with r>=rho, pi=infinity. Otherwise (all r<rho), pi=b.
4. If E is cospherical and affine span dimension d-1, and rho is in S, pi=infinity. If rho is not in S, put K=number of radii in S strictly larger than rho. Then pi=2K for K>0, and pi=b for K=0.

Thus a fixed-radius resonance at the physical circumradius is exact in the codimension-one circular case. The finite constant b handles radii smaller than the minimum enclosing radius separately. The theorems also hold for closed-ball traces; all lower constructions have strict inequalities on every label.

## 1. Two elementary observations
Write ball powers f_j(x)=|x-c_j|^2-r_j^2. If two different balls have disjoint transverse traces, they each have an inside label and a label outside themselves in every cloud (use the other trace). Their sphere boundaries therefore intersect every closed epsilon-neighborhood, by the segment between these two witnesses, with either boundary convention. Also f_j-f_l is affine and has opposite STRICT signs at the two selected labels in every cloud. Consequently its zero hyperplane intersects every neighborhood.

For an affinely spanning stock E in R^d, the minimum width
 w(E)=min_{|n|=1} [max_i n dot p_i - min_i n dot p_i]
is strictly positive: continuity, compactness and full affine span. No hyperplane can meet all epsilon-neighborhoods if 2epsilon<w(E). The difference of identical powers cannot yield disjoint nonempty traces. This proves the universal upper bound one in the first branch, without radius restriction.

If the radii of a ball sequence stay bounded, and each boundary meets every shrinking parent neighborhood, its centers stay bounded as well (use any one parent). A convergent subsequence of centers and radii defines a true limiting sphere through all parents. A sphere in the ambient space through E has center whose projection to aff(E) is the circumcenter, and radius squared equal to rho squared plus the squared orthogonal displacement. In particular such a sphere exists at radius r iff E is cospherical in its affine span with rho<=r. This immediately proves all finite-palette upper bounds one in the cases with no permitted circumradius at/above rho. The statements about b follow from the triangle inequality: a ball of radius r hitting every cloud has rmin(E)<=r+epsilon. Conversely if r>=rmin(E), shrink the parent positions toward a minimum enclosing center by an arbitrarily small positive factor (for a singleton simply keep its point). Then one strictly containing radius-r ball exists. When no ball can hit every cloud the packing is zero.

## 2. Coplanar noncospherical upper bound two, even unbounded radii
Work in coordinates (x,z) in R^(d-1) times R with the parent hyperplane z=0. The lifted parent rows (1,x_i,z_i,|x_i|^2+z_i^2) have rank d+1 precisely because the parents span the hyperplane and are NOT cospherical in it: the functions 1,x_j,|x|^2 are independent on E. Their annihilator in the d+2 coefficient coordinates is the line for the equation z=0.

Consider a disjoint packing with at least two traces. Every sphere meets every parent neighborhood by section 1. Normalize its coefficient vector q=(|c|^2-r^2,-2c_x,-2c_z,1) to Euclidean unit norm (with the same order as the lift). Since the lift is uniformly Lipschitz on a fixed bounded region containing these neighborhoods and q evaluates to zero at a boundary witness there, |q dot v(p_i)|<=C epsilon for all i, with C depending only on E. On the orthogonal complement of the parent annihilator the evaluation operator has strictly positive least singular value. Hence the projection of q onto that complement has norm O_E(epsilon). For sufficiently small epsilon, its z coefficient has absolute value >=1/2. Divide by that absolute value, a POSITIVE rescaling preserving inside/outside signs, to obtain

    G(x,z)=a+b dot x+s z+u(|x|^2+z^2),  s in {-1,+1}, u>0,
    |a|+|b|+u=O_E(epsilon).                                   (1)

On one fixed bounded x-ball containing every cloud projection, the local zero set is a single continuous graph z=g(x) with |g|=O_E(epsilon). Indeed on -1<=z<=1 the z derivative s+2uz has constant sign s and magnitude bounded below by 1/2 for small epsilon. At z=+1 and -1 the signs are opposite uniformly in bounded x; the unique root has the claimed bound by the derivative estimate. This also identifies the inside side for every cloud point: below g for s=+1, above g for s=-1. A remote second root of the sphere plays no role.

Take two distinct balls in the disjoint packing having the SAME s. In each parent cloud there are labels selected exclusively by each of these balls. Their projected x coordinates, using their actual z coordinates in the bounded slab, force g_j-g_l to have opposite STRICT signs at the two x coordinates (from the shared orientation and actual inside/outside). Along the segment between those x coordinates there is consequently an x_i' within epsilon of x_i with a common graph height z_i'=g_j(x_i')=g_l(x_i'). Both heights are O_E(epsilon). Subtract the normalized equations (1) at these actual graph intersections. It follows that

    Delta a + Delta b dot x_i' + Delta u (|x_i'|^2+z_i'^2)=0.

Select d+1 parents whose rows (1,x_i,|x_i|^2) are independent. Their perturbed rows (1,x_i',|x_i'|^2+z_i'^2) are still independent for sufficiently small epsilon, uniformly over all such x_i',z_i'. Thus all coefficient differences vanish. The normalized ball inequalities are identical, impossible for disjoint nonempty traces. So a disjoint packing contains at most one ball of each s and at most two in total. Neither the proof nor the epsilon cutoff assumes bounded radii, controlled bit lengths, equal cloud sizes, a common motion, or analytic trajectories.

The upper bound two is attained for every coplanar parent stock in the unrestricted case: use clone layers p_i plus/minus t n, where n is unit normal, 0<t<epsilon. Take two radius-R balls with centers o plus/minus R n for a fixed o in the hyperplane. Powers at their own layers equal |p_i-o|^2+t^2-2Rt, and at the opposite layers equal |p_i-o|^2+t^2+2Rt. Choose R sufficiently large to make the first expression negative for every i. This construction uses a single large radius and also works with any unbounded allowed radius set. The unrestricted finite branches are now sharp.

## 3. Unbounded packings in the other unrestricted cases
If E has affine dimension <=d-2, choose a hyperplane H containing it, an origin o in aff(E), and a unit vector n0 in H orthogonal to aff(E). For any sufficiently large rho' put
 p_i'=p_i+(rho'-sqrt(rho'^2-|p_i-o|^2)) n0.
These points lie on the sphere in H centered at o+rho' n0 of radius rho', and approach p_i as rho' increases. (The formula remains valid for a singleton.) If E has affine dimension d-1 and is cospherical in H, use p_i'=p_i on its existing circle/sphere centered at o, with radius rho'=rho.

Fix any desired number M and distinct t_l in a sufficiently short interval around zero, with minimum gap h>0. Let n be a unit normal to H; create labels p_i'+t_l n. The layer-l query has center equal to the common H-sphere center plus t_l n, and radius R chosen so that 0<R^2-rho'^2<h^2. At its own layer all powers are negative; at every other layer they equal rho'^2+(t_l-t_j)^2-R^2>0. For large enough rho' in the first case and small enough interval all labels lie inside the parent clouds. This yields arbitrary disjoint transverse layers.

The lifted-rank characterization follows because the lift dimension is s+1 if the affinely s-dimensional E has |p|^2 affine on it (equivalent to cosphericity in its affine span), otherwise s+2. In dimension three the infinity branch is hence precisely ordinary circles or affine lines, including their finite subsets and singletons.

## 4. Fixed finite radii: the upper bound in the hyperplane-cospherical case
The only finite-palette upper case not yet proved is aff(E) a hyperplane H, cospherical there at radius rho, with no permitted radius equal to rho and some permitted radii larger than rho. Because S is finite, any radius smaller than rho cannot occur in a disjoint packing of at least two traces when epsilon is sufficiently small (section 1 and compactness separately for each permitted radius).

For each remaining radius r>rho, any ball in such a packing has its center approaching one of the two positions o plus/minus sqrt(r^2-rho^2) n, by the exact limiting sphere observation. Here o is the unique H-circumcenter. We claim that for sufficiently small epsilon no two disjoint transverse balls of this SAME radius near the SAME position can coexist. Otherwise along a sequence epsilon->0 their distinct centers both converge to that position. Their power difference has zero hyperplane passing through their midpoint. Normalize its normal vector to unit length, take a subsequence, and use the crossing in every parent neighborhood from section 1. The limiting hyperplane contains E and therefore equals H (affine dimension d-1). Its midpoint, however, tends to the position strictly outside H. Contradiction. This argument is uniform for fixed E and r, and the finitely many radii/positions may use their minimum epsilon cutoff. At most two balls per permitted r>rho can coexist, proving the bound 2K. This proof does not require shared centers or a predetermined normal motion.

## 5. Sharp finite-palette constructions
5a. Cospherical E of affine dimension <=d-2 with circumradius rho<r for a permitted r. Let L be the orthogonal complement of the affine span, dimension >=2, and delta=sqrt(r^2-rho^2)>0. For any desired finite M choose M distinct unit vectors u_j in L. Choose a sufficiently small t>0, and then choose 0<gamma<min(delta,t) very small. Put D=delta+t-gamma. Make clone labels p_i+t u_j and radius-r balls centered at o+D u_j. The own-layer power is

    rho^2+(D-t)^2-r^2 = -2delta gamma+gamma^2 < 0.

Every other layer adds exactly 2Dt(1-u_j dot u_l)>0. For the fixed finite distinct directions choose gamma small enough that this increment always exceeds the deficit. Thus every ball selects exactly its own transverse layer, strictly. If rho=r, shrink the coarse points very slightly toward o to a smaller circumradius first, staying within their prescribed neighborhoods. This is allowed since clouds need only be near the fixed parents. It reduces to the strict inequality case. This establishes the infinity branch with any fixed allowed r>=rho.

5b. Cospherical E spanning H and rho in S. Shrink the parent radius slightly from rho to rho'<rho inside H about o. Use the separated normal time layers from section 3, choosing the shrink so that 0<rho^2-rho'^2<h^2, and take exactly radius rho for every ball. Arbitrarily many layers are selected.

5c. Cospherical E spanning H, rho not in S, K>0 radii above rho. Choose each of the 2K signed numbers t_j=plus/minus sqrt(r_j^2-rho^2), one pair for each such radius; they are distinct. Take small 0<eta<1 and h_j=t_j/sqrt(1-eta), and define ball B_j with center o+h_j n and its prescribed radius r_j. Put

    z_l=eta h_l,
    D0=(eta/2) min_{j!=l} (h_j-h_l)^2 >0,
    R_l^2 = rho^2 + eta h_l^2 - z_l^2 - D0.

For eta sufficiently small all R_l^2 are positive, and rho>0 because E spans a positive-dimensional hyperplane. Use clone label
 p_{i,l}=o+(R_l/rho)(p_i-o)+z_l n.
These approach p_i uniformly over the fixed finite index set as eta->0; the heights z_l are distinct. Since r_j^2=rho^2+(1-eta)h_j^2, their actual ball powers are exactly

    |p_{i,l}-(o+h_j n)|^2-r_j^2
      = eta(h_j-h_l)^2-D0.

They are STRICTLY negative for j=l and strictly positive otherwise. Consequently all 2K traces are disjoint transverse layers. This realizes the finite upper bound simultaneously for both center branches and all permitted radii, not just one optimal radius.

The preceding cases together with the b observation prove the entire fixed finite palette theorem. The upper bounds apply even when radii and clouds are real, arbitrarily degenerate, or have no useful bit-length bound.

## 6. Consequence for a C1/C3 amplification architecture
For a fixed parent E and sufficiently small parent clouds in either finite unrestricted branch, let F be ANY subfamily of transverse ball traces, each of size at most L. A maximal pairwise disjoint family has at most one or two members, respectively. Its union is a strong transversal of F of size at most L or 2L. For traces selecting exactly one label in each cloud this is at most |E| or 2|E|, independent of the number and positioning of microscopic clones. More generally the same deduction applies with the finite-palette packing bound.

In particular one cannot create arbitrarily many disjoint copies of a fixed noncircular/nonlinear coarse row's exact ball trace by any sufficiently small finite cloud perturbation, not merely by common smooth translations, tangent fibers, or common conformal motions. The circle/line cases show the geometric obstruction is exact. This matters for attempts to stretch a critically hard coarse bank across many large thresholds using independent sliding windows. It is NOT an upper bound for a general free C1/C3 stock: the small-neighborhood cutoff depends on the geometry of the particular coarse row, different coarse rows may share microscopic labels in unboundedly complex ways, and a construction need not decompose into small-cloud transverse rows at all.

Classical sphere envelopes have characteristic circles (e.g. H. Pottmann and S. Leopoldseder, "Geometries for CAGD," canal-surface section, https://www.dmg.tuwien.ac.at/geom/ig/papers/geom4cagd.pdf). That differential-geometric mechanism is related intuition; this theorem is an exact finite, arbitrary-cloud packing classification with no differentiability assumption. No bibliographic priority claim is made. The independent replay uses genuine ball powers, rank/width and exact graph-intersection algebra; it is not needed for the proof.
