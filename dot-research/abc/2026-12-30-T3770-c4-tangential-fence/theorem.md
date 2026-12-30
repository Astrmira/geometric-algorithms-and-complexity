# Sharper circular weak fence: O(kappa log kappa) additive, uniformly over growing aspect

Companion to ../c4_circle_weak_sqrt2_thin_phase. For every fixed circular support and any finite site stock on it, the complete translated/rotated/arbitrarily-scaled ellipse class of common aspect kappa>=1 has weak 1/R-net size
    <= ceil(R) + C kappa log(2+kappa)
with an absolute C. The earlier bound R+O(kappa²) is thereby improved, and the worst weak leading constant is 1 uniformly for kappa=o(R/log R) (the sharper +1 remains for kappa<=sqrt(2)). This is an upper plus the usual disjoint-singleton linear lower, not a determination of the intermediate growing-aspect transition. The earlier high-aspect lower at kappa>=C R^36 remains independent.

## 1. Reduce to ellipses having at least three circle intersections, including strictification limits

On the unit circular carrier, every trace has at most two cyclic runs by the full-conic restriction. A balanced mark set of size ceil(n/k)<=ceil(R), k=ceil(n/R), hits every heavy SINGLE-run trace. It remains to find a weak fence for all true ellipses whose finite trace has two nonempty separated cyclic runs. Making the finite trace strict by a tiny same-center homothety preserving aspect gives four distinct proper circle crossings. The original ellipse is thus the limit of such ellipses, with unchanged center and principal direction, and has a>=1/kappa by the three-point circumradius identity below. We will build a fence for all ellipses having >=3 circle intersections and their limits. Our witnesses will be strictly interior, so these limits and all boundary conventions are controlled. Disks have no two-run traces and need no fence. Work henceforth with kappa>=2 in the small-major case; if kappa<2 the lower bound a>=1/kappa makes all relevant ellipses large enough for the coarse fence.

## 2. Circumradius identity forces nearly tangential major direction when a is small

Let E have semiaxes a>=b=a/kappa and at least three distinct circle boundary points p1,p2,p3. These are noncollinear. Affinely normalize E by a map with singular values 1/a,1/b in the principal frames. Their image triangle is again inscribed in the unit circle, so both triangle circumradii equal 1. If t_i is the unit direction of each of the three triangle sides and phi_i the acute angle between that direction line and E's major axis, the side-stretch factors are
    (1/a) sqrt(1+(kappa²-1) sin² phi_i).
Product of side lengths divided by four times area is the circumradius; area transforms by 1/(a b). Hence the exact identity
    product_{i=1}^3 sqrt(1+(kappa²-1) sin² phi_i) = a kappa.       (1)
In particular a>=1/kappa (strictly > for three distinct points, since the three nonparallel chord directions cannot all give factor 1).

Assume a<=1/50. Since every p_i lies in E, their pairwise distances <=2a, so their minor central angular distances on the unit circle are at most 2 arcsin(a)<=3a. Choose common nearby angular lifts relative to p1; they all differ from p1 by <=3a. The direction of a chord between any two of them is perpendicular to the circle radial vector at their intermediate angular midpoint (choose the nearby lifts), so its direction line is within 3a radians of the circle tangent at p1. From (1) at least one side's square-root factor is <=(a kappa)^(1/3); with kappa>=2,
    |sin phi_i| <= (a kappa)^(1/3)/sqrt(kappa²-1)
                <= 2 a^(1/3) kappa^(-2/3) <= 2 a,
using a kappa>=1. Since phi_i∈[0,pi/2], phi_i<=(pi/2)|sin phi_i|<=pi a. The major direction line is therefore within (3+pi)a < 8a radians of the circle tangent direction at p1. In particular for one chosen unit major vector v,
    |p1·v| <= 8 a.                                          (2)
This elementary radius/angle argument does not presume that the original three intersections were on a particular graph branch, nor that cross-root spacings were comparable.

## 3. Thin annular localization of the actual central major segment

Write p=p1, c=ellipse center, v,w its orthogonal unit major/minor directions. Since p is on E,
    p-c = a xi v + b eta w, xi²+eta²=1.
For any z=c+u v with |u|<=a/2 (central major segment), d=z-p=(u-a xi)v-b eta w. Thus ||d||<=1.5a+b<=2.5a and by (2) its radial component satisfies
    |p·d|<=1.5a·8a+b<=13 a²,
using b=a/kappa<=a² from a>=1/kappa. Consequently
    | ||z||²-1 | <= 2|p·d|+||d||² <33 a²,
    | ||z||-1 | <=33 a².                                  (3)
Also ||c-p||<=a, and |det(p,v)|>=sqrt(1-64a²). For a<=1/50, |det(c,v)|>=sqrt(1-64a²)-a>0.9. The polar angle derivative along the major segment is exactly det(c,v)/||c+u v||², has constant sign, and by (3) its magnitude is >1/2. Hence the central segment has polar angular span >=a/2 while remaining in the stated thin radial annulus.

These uniform inequalities remain valid for original ellipses in Section 1 with two-run traces but possibly coalescing intersections. Take the strictification sequence fixing its center/directions, major radii approaching a (if a<=1/100, the sequence eventually has a<=1/50). One contact p of each strictified ellipse has a convergent subsequence on the compact unit circle, yielding (2) for a genuine boundary point of the original ellipse. The remaining decomposition, real annulus and angular inequalities apply directly to that limit. Therefore the fence below does not need sign margins at the carrier points.

## 4. Fixed finite polar fence at each dyadic scale

For all relevant a<=1/100 choose s=2^j/kappa, j>=0, with s<=a<2s. Use a fixed family of radial rays with angular spacing at most s/8; O(1/s) rays suffice (uniform ray angles; if rational directions are desired, use stereographic samples t=i/N in each quadrant with N=ceil(32/s), rotate by the four quarter-turns; the maximum angle gap is <=2/N<=s/16). On every ray sample the radial interval
    [1-140 s², 1+140 s²]
with radial spacing at most s/(4 kappa), including endpoints. There are O(1+kappa s) samples per ray. This is a fixed point set for the scale and aspect, independent of query position, rotation and stock.

The actual central major segment of a query at that scale crosses at least one such ray by its continuous monotone angular span >=a/2>=s/2. By (3), the crossing's radius lies within [1-132s²,1+132s²] and hence inside the radial sampling extent. Its elliptical norm is <=1/2. The closest radial sample point is within s/(8 kappa)<=b/8 from the crossing, so has elliptical norm <=5/8<1. Thus the resulting sample is strictly contained in the actual original ellipse.

The point count per scale is
    O((1/s)(1+kappa s)) = O(kappa),
since every relevant s>=1/kappa. There are O(log(2+kappa)) such dyadic scales. For a>=1/100, cover unit circle by a fixed number of squares of side 1/100 and use the earlier coarse homothetic fence O(kappa) per cell, since the query touches the carrier and its major radius is at least that side length. Together these give O(kappa log(2+kappa)) ambient points piercing all relevant two-run query ellipses, plus the ceil(R) strong marks for one-run queries. The completed union is an actual weak net for the original class with arbitrary positive scales and rotation, neither just for inner caps nor for a margin-shrunk family.

## 5. Actual independent finite controls

The replay uses actual rational four-crossing ellipses from the previous center-threshold construction at kappa=500,1000,4000,10000 (discarding candidates outside the small-major regime), and rotates their actual centers/pencils by three exact rational unit directions. It independently verifies the squared circumradius product identity (1) for each of the four contact triples. For each actual scale it constructs the exact rational ray with grid parameter t=i/N nearest its center angle, verifies that the real central major segment crosses the ray inside its central half-length, checks the annulus containment, and locates an actual radial-grid sample with strictly negative ellipse score. All calculations are rational including axis squares. There are 33 actual strict ray piercings in 11 distinct (kappa,bin) controls, and 44 circumradius product checks. This is a geometry control, not a claim that symmetric witness sampling proves the general orientation lemma; Sections 2–4 supply the proof.
