# A1 full ordinal ranking on Euclidean/hyperbolic open domains: finite-dimensional no-go via local isometry representations

## Result and comparison to previous transfer theorems

For d>=2:
1. There is NO continuous unit-vector map from any nonempty Euclidean open ball into any finite-dimensional unit sphere that preserves the complete distance ranking at each source, including ties (indeed preserving all strict rankings and continuity suffice).
2. Stronger for hyperbolic geometry: there is NO continuous map from any nonempty open hyperbolic ball in H^d into ANY finite-dimensional Euclidean space (norms need not be equal) that preserves every per-source hyperbolic distance ranking as Euclidean distance ranking.

These assertions are local: the radius may be arbitrarily small, and no single calibrated threshold is needed. They concern the continuum of source and target positions, not finite stocks or approximate rankings. They contrast with the earlier A5 exact SINGLE DISTANCE THRESHOLD log-dimensional smooth embeddings of full Euclidean/hyperbolic balls (A5-local-bilinear-metric-threshold-transfer), and with full ranking on a compact directional sphere, where finite monotonic harmonic embeddings do exist (A1-full-rank-preserving-sphere-dimension). For Euclidean source and unrestricted Euclidean target the identity map of course preserves rankings, so unit/equal-radius is essential to the Euclidean assertion. For hyperbolic source the obstruction persists with heterogeneous target radii. Dimension one is excluded; locally an interval can be embedded as a short circular arc preserving all distance ranks, and H^1 is a line.

## 1. A local radial kernel forced by per-source ranks

Throughout write X for the source open metric ball of radius R around o, either E^d or H^d. A per-source ranking means the sign of input distance difference d(x,y)-d(x,z) equals the sign of output distance difference for every triple. If only strict input inequalities are specified, equal input distances to an interior target can be compared by perturbing that target slightly toward and away from x along its geodesic within the open ball, and passing to the limit by continuity. Thus equal ranks are also preserved (zero radius has only the source itself). For a fixed source x and positive displacement r, whenever the relevant targets at distance r exist in X, their common output distance is some f_x(r).

For each 0<r<R/4 and any x,z in B(o,R/2) with sufficiently short mutual distance phi<2r, there exists a y with distance exactly r to both. In Euclidean geometry take the midpoint and a perpendicular displacement of height sqrt(r^2-phi^2/4). In hyperbolic geometry choose a perpendicular geodesic at the midpoint, of length h satisfying cosh r=cosh(phi/2) cosh h (the ordinary right triangle cosine law); h exists because phi/2<r. In either case d>=2 provides a perpendicular direction. This y remains in B(o,3R/4) since d(x,y)=r. Symmetry of output distance then gives f_x(r)=f_y(r)=f_z(r). Any two x,z in B(o,R/2) are connected by finitely many arbitrarily short steps along the geodesic segment inside that ball (both metric balls are convex), so f_x(r) is independent of x there. Consequently all pairs in B(o,R/8) have an output distance of the form f(d(x,y)), for one common scalar f on the relevant interval. We need no global radiality or regularity of the scalar f. For unit output vectors in the Euclidean case the inner product is correspondingly a radial kernel because 1/2 the squared distance equals 1 minus the dot.

## 2. Finite span yields a local group representation

Suppose the requested map Psi exists. Work in the small radial ball just found. For Euclidean source with unit target, let W_t be the real LINEAR span of Psi(B(o,t)). For hyperbolic source with unrestricted Euclidean target, let A_t be its AFFINE span instead. Dimensions are nonnegative integers and the spans are nested, so for some rho>0 all these spans for 0<t<=rho within the radial ball coincide. Denote the stabilized finite space by W or A. A zero-dimensional affine span would itself make all ranks constant, already impossible. We will use that even the much smaller ball B(o,rho/8) still generates the full stabilized span.

For a source isometry g sufficiently near the identity (in particular d(o,go)<rho/4), every x in B(o,rho/4) has gx in B(o,rho/2), still in the radial ball. Therefore all pairwise output distances of the collection Psi(x) are preserved under Psi(x)->Psi(gx), since source g preserves source distances and output distances are locally radial.

In the unit-target case all inner products are preserved. Define U(g) on W by linear extension of Psi(x)->Psi(gx) for x in B(o,rho/4). A linear relation among original generators remains a relation because its squared norm after mapping is determined by the same Gram matrix. Thus it is well-defined, linear, and isometric. Its image is in W and dimensions equal, hence it is orthogonal and surjective.

For the general Euclidean target, take any affine independent basis from Psi(B(o,rho/4)) of the stabilized affine space A. Differences of the basis points have Gram matrix determined by pair distances, which are preserved. They define a unique affine isometry U(g) of A taking these basis points to their images. Every other generator is also taken to Psi(gx): distances to all the chosen affine basis points determine a point uniquely in A, and both candidates have those same distances. This proves the affine isometry is well-defined on the full affine span.

In either case U is continuous near identity: choose the finite generating linear or affine basis, whose prescribed images vary continuously as g varies. For sufficiently small g,k (e.g. displacements <rho/8), gk is within the definition range and

    U(gk)=U(g) U(k).

Indeed apply both to generators x in B(o,rho/8). The intermediate kx lies in B(o,rho/4), so every prescribed generator rule applies, and that small ball spans the same W/A. This establishes a continuous LOCAL homomorphism of the source isometry group into O(W) (unit case) or Euclidean affine isometries E(A). No global continuation of Psi or of the representation has been assumed.

## 3. Justification of the local Lie algebra representation

We give the needed standard local-representation differentiation details to avoid assuming the unknown map Psi smooth. Source groups here are ordinary finite-dimensional matrix Lie groups: homogeneous Euclidean motions, and proper Lorentz isometries of the hyperboloid. Target orthogonal/affine isometry groups are likewise matrix groups (for affine maps use homogeneous coordinates).

For each Lie algebra element X, t->U(exp(tX)) is a continuous one-parameter LOCAL group. It has the form exp(t L(X)) for a unique matrix generator for small t. One elementary justification for orthogonal maps is to simultaneously diagonalize the commuting complexified orthogonal family and take a continuous local argument on each unit eigenvalue character. The local character is additive in its argument on a sufficiently small interval, hence linear by continuity. For general affine matrices the same fact follows from a local matrix logarithm near identity: all matrices in a one-parameter subgroup commute, their small logarithms commute and satisfy log(AB)=log A+log B when all are sufficiently close to identity (use convergent power series and uniqueness of the small logarithm). Each matrix entry is then locally additive and continuous, hence linear. Thus neither argument assumes differentiability of U beforehand. The generator lies in the corresponding target Lie algebra by differentiating the explicit exponential.

Scalar homogeneity of L follows by reparametrizing t. For additivity, the matrix product formula

    exp(t(X+Y)) = lim_m [exp(tX/m) exp(tY/m)]^m

follows from the first-order exponential expansion, or the usual matrix Trotter formula. For sufficiently small fixed t all factors and partial products remain in the neighborhood where the local U rule applies (their matrix distance to identity is bounded by exp(|t|(norm X+norm Y))-1; likewise after small inverse motions). Applying continuous U and the same product formula to the targets gives exp(t L(X+Y))=exp(t(L(X)+L(Y))). Differentiation at t=0 proves linearity. As a finite-dimensional linear map L is continuous.

Finally conjugation gives
    U(exp(tX) exp(sY) exp(-tX))
        = exp(t L(X)) exp(s L(Y)) exp(-t L(X)).
On the source side the product is exp(s Ad_{exp(tX)}Y). Differentiation first in s at zero yields the corresponding relation for generators, then differentiation in t using linearity gives

    L([X,Y]) = [L(X),L(Y)].

Thus U supplies an honest Lie algebra homomorphism L on the full source Lie algebra, even though only local isometries were used.

## 4. Compact skew-matrix obstruction for Euclidean unit targets

Use homogeneous coordinates (1,x_1,...,x_d), with index 0 for the constant. The Euclidean translations T_i=E_{i0}, i=1,...,d, commute. Rotations R_ij=E_ij-E_ji for i!=j satisfy

    [T_i,T_j]=0, [R_ij,T_j]=T_i.

The target Lie algebra is the real skew-symmetric matrices on the finite linear span W. On this space the positive definite invariant inner product is

    <A,B>=-tr(AB),    <[A,B],C>=<A,[B,C]>,

as follows from cyclic invariance of trace and -tr(A^2)=tr(A^T A) for skew A. Writing primed symbols for L-images, for every i choose j!=i. Then

    ||T_i'||^2 = <[R_ij',T_j'],T_i'>
               = <R_ij',[T_j',T_i']> = 0.

All translation images vanish. For every sufficiently small translation exp(t T) the orthogonal U is exp(t L(T))=I. The origin and its nearby translates therefore all have the same Psi value (by the original generator rule). This contradicts even strict rankings at o for two targets of unequal sufficiently small distances.

This argument exhibits why a finite-dimensional compact unit-vector feature cannot exactly magnify all Euclidean local ranks, although arbitrary finite threshold transfer can do so. The obstruction is not a volume comparison or a lower bound from a single calibrated threshold.

## 5. Noncompact boost obstruction even for arbitrary Euclidean targets

Use hyperboloid coordinates with timelike index 0 and spatial indices i=1,...,d. Source boost generators B_i=E_{0i}+E_{i0} and rotations R_ij=E_ij-E_ji belong to the Lorentz Lie algebra (X^T J+JX=0, J=diag(-1,1,...,1)). The exact relations for i!=j are

    [B_i,B_j]=R_ij,
    [B_j,R_ij]=-B_i,
    [R_ij,B_j]=B_i.

Target U is a local affine Euclidean representation on A. Project its Lie algebra L to the skew-symmetric linear part, a Lie homomorphism because the linear part of the affine commutator is the commutator of linear parts. Denote these projected images by primes. In the same positive compact inner product,

    ||R_ij'||^2 = <[B_i',B_j'],R_ij'>
               = <B_i',[B_j',R_ij']>
               = -||B_i'||^2.

Both nonnegative squared norms must vanish, so every boost and rotation has zero linear-part image. They span the Lorentz Lie algebra. The remaining L-images would therefore lie purely in the translation ideal of the Euclidean affine algebra, which is abelian. But the displayed first and third relations express every boost and rotation as a commutator. Since L preserves brackets, all images, including translation parts, are zero.

For any spatial unit vector v the one-parameter boost exp(t sum_i v_i B_i) sends the source origin (1,0) to (cosh t,sinh t v); these points fill a neighborhood of o as t,v vary. Their U-images are identities because L vanishes. Thus Psi is constant on a hyperbolic neighborhood and contradicts strict rankings. No simplicity theorem, external rigidity result or infinite-dimensional representation theory is needed: the finite compact trace identity and three explicit commutators suffice.

## 6. Independent exact algebraic replay

The proof is analytic/infinite-domain and not inferred from finite samples. The companion BigInt replay independently checks the critical matrix brackets in dimensions d=2,...,12 using explicit homogeneous matrix units, including each relevant Lorentz generator's tangent identity X^T J+JX=0. It also checks the compact skew trace identity and norm positivity in target skew dimensions 2,...,8 over all skew basis triples, plus independent pseudo-random integer linear combinations.

Totals: 4,576 exact Euclidean/hyperbolic Lie and Lorentz tangent identities, 35,832 compact invariant trace equalities, 420 integer-combination invariant-form checks. Run node A1-local-ordinal-lie-no-go-replay.js and compare its data JSON. This is a finite arithmetic audit of the crucial signs/relations, distinct from the local representation and strict-ranking proofs above.

## Limitations

No finite-stock impossibility is asserted. For any finite input, one may realize various rank tables in higher dimensions or approximate them; the no-go uses the full open domain and continuity. Single distance threshold embeddings do not force the output metric to be radial, so the preceding logarithmic threshold maps remain valid. For directional sphere sources the source isometry group is compact and the compact-algebra contradiction does not arise; monotone full-ranking harmonic embeddings proved in the preceding packet are therefore consistent with this result.
