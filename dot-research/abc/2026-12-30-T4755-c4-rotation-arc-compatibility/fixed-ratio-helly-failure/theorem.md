# Fixed-axis-ratio metric compatibility has unbounded Helly number, even in an arbitrarily short rotation arc

## 1. Result and difference from unconstrained SPD metrics

Identify the planar trace-one SPD shape space with open unit disk:
    Q(x,y)=(1/2)[[1+x,y],[y,1-x]], x^2+y^2<1.
Fix any 0<r<1. Metrics on the Euclidean circle x^2+y^2=r^2 have eigenvalues (1+r)/2 and (1-r)/2; they represent one fixed noncircular ellipse axis ratio sqrt((1+r)/(1-r)), with arbitrary rotation of its axes. A nonzero arbitrarily short closed arc of this circle restricts the orientation further (shape-space angle is twice the physical axis angle). Relative center/radius of each selecting ellipse are free as in the usual metric palette problem; the ratio is fixed, not its overall scale. The restriction here is on *allowed metrics*, not on the family of balls after choosing one fixed metric.

**Theorem.** For any fixed r in (0,1), and every sufficiently large integer m (indeed m>=4 for the full circle and all m>=2 for a fixed sufficiently short nonzero arc of length <pi), there exists a rational planar stock in affine GP with exactly 4m genuine physical labels, and m designated pair requests, such that:
- Every proper subset of these m requests admits a single common metric on the prescribed circle (respectively arc).
- All m requests do **not** admit a common metric anywhere on the entire prescribed circle (respectively arc).
- The minimum permitted metric palette size is exactly 2. The m-set is inclusion-minimal incompatible, so no finite Helly rank depending on the fixed ratio or positive arc width can recognize all compatibility.
- If the allowed metrics are the entire trace-one SPD disk, **all m requests actually admit the same round metric** in this very construction.

The specified pair traces are strict true selected physical point pairs, all other stock labels strictly outside in each witness. This is a nonconvex allowed-shape restriction obstruction. It does not contradict Helly rank 3 for unconstrained planar SPD (whose feasibility regions are convex in the disk), or its earlier rank-tight physical examples. It shows why one cannot invoke that convex Helly argument after fixing eigenvalue ratio and allowing rotations alone. No claim about fixed *scale* ellipses or the all-pairs stock extremum is intended.

## 2. Geometry of forbidden caps with strict uniform margins

In the allowed radius-r circle choose m unit directions n_1,...,n_m, equally spaced in angle for the full circle. For a prescribed short arc take the first and last at its endpoints and equally spaced along the shorter arc. Let angular spacing gap g be 2pi/m in the full case and arc_length/(m-1) in the latter case. Choose forbidden angular half-width alpha strictly between g/2 and g, also alpha<pi. For every allowed circle/arc point z, there is a center n_i at angular distance <=g/2. Thus n_i·z >= r cos(g/2)>a:=r cos(alpha). At the private point z_i=r n_i, for every j!=i the next-minimal angular distance is at least g (for arc length <pi likewise no wraparound issue), so n_j·z_i<=r cos g<a. With m>=4 full-circle or sufficiently short arc, choose alpha also so a>0. All these are strict inequalities with uniform positive gaps for the fixed finite family.

More generally select n_i rational unit directions close enough to the ideal equally spaced ones (for arbitrary endpoint arcs, exact nonrational directions can be used initially and rationalized in the guard construction; only strict margins matter). By compactness of allowed circle/arc, its coverage gap remains strict after sufficiently small direction and threshold approximation. Choose a>0 rational within the strict gap margin. There exists eta>0 such that
    for every allowed z, some i has n_i·z > a+eta;         (1)
    for every i!=j, n_j·(r n_i)<a-eta.                     (2)
For arbitrary nonrational arc endpoints, one may choose directions in the arc near the endpoints; spacing adjustment preserves strict margins and private points remain in the prescribed arc. For an exact rational radius r replay all private points are rational. For real r, rational stock is still attainable by guard perturbation preserving strict witness scores and uniform metric inequality bounds; the metric witnesses themselves may be real.

Let request i have metric feasibility region inside disk equal to
    L_i(Q)=a tr(Q)-n_i1(Q11-Q22)-2n_i2 Q12 >0,            (3)
i.e. allowed shape condition n_i·z<a. By (1), the intersection of all m regions contains no allowed circle/arc point; by (2), the private z_i lies in every other region. Each region contains (0,0) strictly because a>0. Each defining halfplane is nonredundant in SPD disk (it cuts the prescribed radius circle), and strictly contains boundary ideal point -n_i, allowing the exact physical pair gadget.

The continuous coverage in replay is not by angular samples. For successive ordered unit n_i,n_{i+1} with positive cross product, their short arc gap angle theta in (0,pi) satisfies
    max(n_i·z,n_{i+1}·z) >= r cos(theta/2)
    = sqrt(r^2(1+n_i·n_{i+1})/2)
for every z on the short arc. Thus an exact rational certificate is
    r^2(1+n_i·n_{i+1})/2 > (a+eta)^2,  a+eta>0.
Cyclic successive arcs cover the entire circle, or consecutive arcs cover the entire selected orientation interval. Together with all exact pairwise inequalities (2), this proves continuous lack of common allowed metric, not just failure of a mesh. For an arbitrarily short rational arc one can use n_i=( (1-t_i^2)/(1+t_i^2), 2t_i/(1+t_i^2)) with t_i equally spaced in [-s,s] rational and s arbitrarily small; its arc has angular length 4 arctan(s), and the exact adjacent-dot and private-dot checks choose a,eta accordingly. Equal t spacing has almost equal angles for small s, and the ideal analytic argument already proves existence on any arc length <pi.

## 3. Physical pair gadget and true global stock

For each halfplane (3), take an ideal anchor Q0 strictly inside it (near opposite boundary point -n_i), with rational orthogonal pair chart U=[p,q] whose first vector p spans kernel of Q0. Rational unit directions are dense; approximation preserves its strict anchor inclusion. Pair endpoints are +/-p. In that chart Q'=U^T Q U, with positive first diagonal A, normalize to [[1,b],[b,c]], c>b^2. Because L_i(Q0)>0, the homogeneous linear form transforms to alpha A+beta b_raw+gamma c_raw, gamma>0. Dividing by positive A gives exactly c>m b+h with h>-m^2/4 (nonredundancy). These are the conditions of the earlier actual local pair gadget theorem.

For completeness the physical guards in pair chart are one lower at (0,-v0), v0>0, and one upper at (u,v), v>0:
    u=-m(v+v0)/2,
    v=(1/v0-m^2 v0/4)/(h+m^2/4)>0,
choose shared v0 sufficiently small that |m|v0<2. A Q-ellipse through +/-e1 has score f(x,y)=x^2+2bxy+c y^2+ell y-1, with free real ell. The upper guard requires ell>(1-u^2)/v-2bu-cv, while lower requires ell<-1/v0+c v0. A strict ell exists exactly iff c>m b+h by substitution of the guard formulas. A through-pair empty ellipse can be enlarged slightly to give strict selected pair. Conversely any strict selecting ellipse can be shrunk centered then contracted about the first contacted endpoint until both endpoints are on boundary, retaining all strict exclusions; hence this condition is exact and necessary for every strict selecting metric. This is the local proof already frozen in c4_pair_metric_helly_sharp_gadgets, here with just one upper guard.

For each j private shape Q_j=Q(r n_j), every request i!=j has L_i(Q_j)>eta. By the actual through-pair construction choose one real ellipse under Q_j selecting exactly request i's pair locally with strict guards (choose ell as midpoint of its strict bounds, then expand radius slightly). Also Q_round=I/2 satisfies all L_i=a>0, so choose one additional such true ellipse per request using Q_round. Thus there are m(m-1) private selecting ellipses and m round witnesses (finite).

Translate the m local gadgets so widely apart that every one of these finitely many compact selecting ellipses stays confined to its own cluster and excludes all labels of other clusters strictly. This is possible using rational translations: every local witness's Euclidean extent is finite (and an explicit norm bound follows from completing square and lambda_min(Q)>=det(Q)/tr(Q)). On this single actual global stock, private metric Q_j therefore realizes all requests except j. Round metric realizes all requests. Sizes are 4m labels, because one pair and two guards per gadget.

Conversely any shape selecting a requested pair globally selects it ignoring other clusters, so must obey that local halfplane; thus (1) already excludes simultaneous full m compatibility under the prescribed fixed ratio orientation set. Given any two different private metrics Q_i,Q_j, the union realizes all requests, hence minimum palette=2. Removing any request restores compatibility by one allowed metric: the obstruction is inclusion-minimal of size m.

## 4. Rational affine general position with strict continuous exclusion

As in the earlier pair gadget theorem, choose translations close to their widely separated starting values so all pair endpoints are rational and no three collinear (finite forbidden affine lines for each translation). Then perturb the two guards of each gadget in arbitrarily tiny open neighborhoods, keeping the pair endpoints fixed and lower/upper v-signs. Avoid all lines through any two previously fixed labels, including all pair endpoints; rational choices exist densely. The final physical stock is affine GP. If the original analytic choices (including r for witness metrics) are nonrational, approximate guards/anchors and all physical stock in the same tiny neighborhoods; all geometric strict sign and inequality margins are open conditions.

For every local pair the exact homogeneous guard condition, after normalizing in its pair chart, is
    G(Q)=2(u-u0)b_raw+(v-v0)c_raw
            -[(1-u^2)/v-(1-u0^2)/v0] a >0
where lower guard (u0,v0) has v0<0, and u,v upper has v>0. Before perturbation G(Q)=k L_i(Q) for positive constant k=(v+original_v0_abs)/gamma, gamma the above L_i coefficient of c_raw. Under sufficiently small guard perturbation the affine coefficients of G'/k in shape coordinates change uniformly by <eta/2 in entrywise l1. On the entire trace-one closed disk |x|,|y|<=1 hence |G'/k-L_i|<eta/2. At every allowed circle/arc metric, some original L_i<-eta by (1), so its perturbed necessary inequality G'<0; the full set still incompatible. All private witnesses and the round-metric witnesses have finitely many strict actual physical signs, which remain strict for small perturbations. Far cluster exclusions also remain. Thus both directions hold simultaneously after rational full-stock affine GP, and the exclusion remains **uniform on the continuous allowed metric circle/arc**, not a sampling claim.

## 5. Exact finite controls

The replay uses actual rational unit-circle directions (full circle and rationally parameterized short arcs), exact adjacent-dot gap squares to certify continuous coverage, exact pair-dot strict private witnesses, the physical two-guard inverse construction, rational selecting ellipse centers/squared radii, far-separated clusters, strict local guard perturbations with exact global halfplane coefficient error, and all final global stock point triples. Every private orientation and the round orientation witness is checked on every actual physical label, with strict selecting pair masks. The banks include full-circle r=1/3 (m=5), r=2/3 (m=9), and short arcs with t-range [-1/100,1/100] at r=1/2 (m=7) and [-1/10000,1/10000] at r=9/10 (m=12). This verifies a genuine minimal-incompatibility rank that grows even when permitted rotations are severely restricted. The analytic angular proof gives arbitrary m and any fixed nontrivial short arc.
