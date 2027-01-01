# Relative shell crystallization on finite rational stocks

## Statement

Let P be N distinct points in R³, each coordinate rational a/b with |a|, b<=2^B, b>0, integer B>=1. Let E be a nonempty proper subset. Suppose an ordinary ball power with leading coefficient +1,
   q(x)=||x||² + a·x + c,
satisfies |q(p)|<=d for every p in E and q(p)>=g>0 for every p in P\E. Assume
   d <= 2^(-63B) g.                                                   (1)
Then E is exactly either the contact set of an ordinary empty sphere (all outside labels strictly outside the sphere), or the label set in a supporting plane of the original point hull (all remaining labels on its strict positive side). For |E|>=2 the empty sphere witness, when it exists, has positive radius. A singleton also independently admits a positive-radius empty contact sphere by taking a sufficiently small sphere tangent at that label (distance to every other label has positive minimum). If E is cospherical, the first alternative always holds. If not, the second holds. This theorem has **no absolute smallness requirement on d and no bound on ball center, radius, or coefficient magnitudes**; only the relative contrast (1).

In particular on a short-bit stock, any family of actual k-heavy ball traces satisfying interior depth/outside gap ratio (1), and more generally any actual ball traces contained in such proper parent sets E with |E|>=k, has the same strong-net upper as the exact empty-contact-and-support-plane architecture. For k>= (sqrt(2)+delta) sqrt N, O_delta(N/k); for k>=N^(1/3+delta), O_delta((N/k)(1+N/k²)) using the older Delaunay degree upper and 330's cyclic parent estimate, as in addendum332. This is an inverse architecture restriction, not a bound on free 3D balls irrespective of gap.

## 1. Uniform homogeneous correction

Write phi(p)=(1,p_1,p_2,p_3,||p||²) and z=(c,a_1,a_2,a_3,1), so q=phi·z. For each p, multiply row phi(p) by D_p=product of the three squared coordinate denominators. D_p positive integer <=2^(6B). All five resulting entries are integers bounded in absolute value by M=2^(10B): |p_i|<=2^B, ||p||²<=3*2^(2B), hence ≤3*2^(8B)≤2^(10B) including B=1. Also D_p<=M.

For E's row matrix with rank r<=5, select r linearly independent rows and r columns whose square minor K is nonsingular after these integer row scalings. Define correction w supported on those columns to solve
   K w_J = -(D_{p_i} q(p_i))_{i in basis rows}.
RHS magnitude <=Md. By cofactor inverse and |det K|>=1, every entry of K^-1 bounded by (r−1)! M^(r−1)<=24M^4 (for r=1 empty cofactor=1). Therefore
   ||w||_infty <= r (r−1)! M^r d <= 120 M^5 d <= 2^(57B)d.
Original row l1 norm ||phi(p)||_1 <=1+3*2^B+3*2^(2B)<=7*2^(2B)<=2^(5B) for B>=1. Thus correction to power on ANY p∈P has magnitude at most
   |phi(p)·w| <= 2^(62B) d.
On basis rows q+w is exactly zero. Every other E row is in the linear span of the basis rows (using homogeneous phi rows!), so q0=phi·(z+w) vanishes exactly on every E label. Outside E it is >=g−2^(62B)d>=g/2 because of (1), and B>=1. Therefore q0 is nonzero (E proper), exposes precisely L(E) as a face of conv L(P), where L is paraboloid lift. If its quadratic coefficient vanishes, q0 is a nonconstant affine function in p, giving actual supporting plane contact set E. (A constant nonzero cannot vanish on E; q0 nonzero ensures nonconstant in this branch.) If quadratic coefficient is nonzero, its zero set in R³ is a sphere, possibly zero-radius only if E singleton, since completing square. In the latter case E is cospherical. The sign of the quadratic coefficient was not assumed and may be negative at this step; the next argument restores true empty ball when E is cospherical.

Notably no rational consistency residual, absolute tolerance, or original q coefficient bound was used. The homogeneous dependencies are exact even for approximate powers of enormous coefficients or radius.

## 2. Restore leading +1 for all cospherical E

Suppose there exists some ordinary sphere (allow radius zero for singleton) passing through E, irrespective of its relation to outside stock. Then system
   (1,p) · x = −||p||²   (p∈E)
is consistent. Let r<=4 be rank of rows (1,p) for p∈E. Use exactly the same integer row scaling and nonsingular independent row/column minor, now correcting only the four affine coefficients of the original q to kill its value on r basis E labels. Cofactor bound no worse than above. The consistency assumption ensures that every linear row dependence among (1,p) is also a dependence of the right-hand-side values −||p||², since a genuine solution exists. Thus after correcting to match basis equations, all remaining E equations hold exactly. All outside labels remain positive by same uniform correction bound. The quadratic coefficient was kept +1, so q1 is the power of a true ordinary sphere and it has positive radius for at least two distinct contact points. Hence E is a genuine exact empty-sphere contact parent.

This applies if the homogeneous step yielded a nonzero quadratic coefficient (the contact sphere need not be empty at that intermediate stage), and also if E on a plane was itself cospherical (e.g. cyclic parent). If E is not cospherical, the homogeneous support necessarily has zero quadratic coefficient, so it gives a plane as above. Thus the theorem is exact dichotomy, not a claim that approximate coplanar noncyclic contacts can always be moved to exact sphere with the original stock. A supporting plane can indeed arise while no sphere through E exists: example below.

## 3. Geometric and strong-net consequence

The subset E itself may have an actual trace q≤0 with q in [-d,0] on E and strictly outside gap g; our theorem uses the slightly more general symmetric shell [-d,d] to allow near-contact parents independent of the retarget ball. Any actual ball subtrace contained in E is respectively a halfspace trace on a sphere parent (q' restricts affine there), or a disk trace on a plane parent (ordinary sphere slice), including open/closed cases, all/empty, degenerate tangent disk. Linear strong epsilon-nets for 3D halfspaces and planar disks are known (Matousek–Seidel–Welzl 1990, "How to net a lot with little"; see arXiv:1410.3154 for halfspaces). Degenerate finite stocks transfer via strictification and perturbation or standard finite trace argument.

The complete family of proper supporting planes of P determines finitely many distinct exposed face label sets. Total incidences of all such face-label sets of size >=3 is O(N), regardless of how many interior/collinear nonvertices P contains. If original convex hull full 3D, a supporting plane meets it at a facet polygon, edge segment, or vertex. A stock point in relative interior of a facet appears in that facet alone; in edge relative interior it appears in that edge and at most two incident facets; hull vertices have total incident edge degree 2E_K and total facet vertex incidences 2E_K, O(V_K) by planar graph Euler inequality. Thus count all polygons and segments. If hull dimension 2, all proper exposed faces are edges/vertices of its polygon, giving the same statement; if dim1 or 0, proper support sets have at most one label. E=P was excluded from crystallization because outside contrast would be vacuous; a range equal whole P can of course be hit by one arbitrary point, but one must not allow arbitrary later subtraces of a vacuous whole-stock parent unless it is independently known cospherical/planar.

Deduplicate exact empty-sphere contact sets (and similarly supporting faces). By 331 for arbitrary parents of min size k>= (sqrt(2)+delta) sqrt N, the empty-sphere total incidence is O_delta(N); vertical-plane parents add O(N). Choose independently O(|E|/k) halfspace or planar-disk strong net witnesses in each parent; union hits every k-heavy actual ball trace contained in any parent. Thus linear O_delta(N/k) at these thresholds. By Edelsbrunner–Sharir Theorem 4.4 (1991) for noncyclic Delaunay cell degrees and 330's cyclic bound, for k>=N^(1/3+delta) the total contact incidence O_delta(N+N²/k²), so union bound O_delta((N/k)(1+N/k²)); see provenance332. One may keep a larger common parent-size h instead of k to improve the bound O_delta((N/k)(1+N/h²)).

Consequently, for any fixed c>0, k in the upper critical polynomial window with k/sqrt(N/ln N) -> infinity and k<=N^(2/3), a hard bank of k-heavy actual strict (or positive outside gap closed) ball ranges with tau>=c (N/k)ln(N/k) cannot derive that hardness from the high-contrast shell ranges satisfying (1). Indeed the subfamily of thin ranges has tau_thin=o((N/k)ln(N/k)); tau_union <= tau_thin+tau_remaining, so the thick residual still has tau_remaining >= (c-o(1))(N/k)ln(N/k). For each range, if any ball witness has ratio (1) the theorem puts that trace in the thin family; this includes possible alternative witnesses. Thus remaining ranges have no such extreme contrast witness. This is a relative-gap structural constraint, not an assertion that low precision causes failure or that all hard stock queries have comparable depths.

## 4. A physical need for plane alternative

Take E={(0,0,0),(0,1,0),(0,2,0),(0,0,1)} and any other labels at x=1 with bounded coordinates. E is noncospherical because it contains 3 distinct collinear points (a line meets a sphere in at most 2 points). For a fixed C greater than all ||p||² on E, choose
   q_L(p)=||p||² + L p_x − C
with L arbitrarily large positive. On E, q_L∈[-C,0] (strict if C>max norm²). Outside at x=1, q_L>=L-C. Its actual sphere center (-L/2,0,0) and radius²=L²/4+C positive. Thus interior-depth/outside-gap ratio goes to 0 at any coordinate precision; real actual ball trace E realizes arbitrarily high contrast, but no empty sphere contact can contain these collinear E labels all on boundary. The exact object is the planar supporting face x=0. No assumption bounding L or radius could be silently substituted.

This example also shows why homogeneous correction, not fixed-power exactification with absolute d, is the natural general mechanism. Addendum334 will derive an exact small dual certificate for the maximum contrast, without rational restrictions.
