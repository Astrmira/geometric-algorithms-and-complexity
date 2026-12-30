# A sharp variable-axis AND variable-exponent planar power palette law

## Theorem

Fix a nonempty arbitrary (possibly nonclosed/unbounded) set S of finite exponent pairs (p,q), p,q>=1. For each pair allow all planar convex power bodies

    K_(p,q)(a,b)={ (x,y): |x/a|^p+|y/b|^q<=1 },
    b0<=b<=a<=A,

and every rigid copy, where 0<b0<=A and the first exponent is assigned to the major-axis coordinate. One may also include boxes (rectangular Hausdorff limits of the power bodies), even when S is empty and there are only boxes.

Write H=min(1,A) and the two aggregate parameters

    M_A=sup_(p,q in S) max(1,A/p)^(1/q),
    D=inf_(p,q in S) [q+ln p],
    X=1+ M_A/b0 + log^+(H/b0)/(b0 D).

For boxes only use M_A=1, D=infinity; when finite exponent pairs are also present boxes do not alter these parameters. In all cases M_A>=1, and if S is nonempty then 1<=D<infinity and M_A is finite.

The minimum number of arbitrary weak plane points meeting every allowed body that intersects the unit circle is Theta(X), uniformly with absolute constants, over **all** axis windows and exponent palettes. The same order holds when the query must contain a strict interior circle point and the piercing point must be strict interior. For n distinct unit-circle stock labels and integer heavy threshold 1<=k<=n, put R=n/k. The worst full finite weak-net size over all such stocks is

    Theta(min(R,X)).

In particular for a single exponent pair, M_A=max(1,A/p)^(1/q) and D=q+ln p. For a single fixed shape (a,b), its pure and worst finite orders are respectively

    Theta(1+max(1,a/p)^(1/q)/b),
    Theta(min(R,1+max(1,a/p)^(1/q)/b)).

This shows a genuine mixed-exponent effect: increasing the major-coordinate power p can suppress multiscale inefficiency by ln p even if the transverse power q stays small. At p=q the law reduces to the previous common-exponent formula because p^(1/p)<=2 and p+ln p is comparable to p; no disagreement. The palette result allows arbitrary exponent tradeoffs, not just independent lower bounds on p and q.

## 1. Uniform anisotropic erosion

For a point (x,y) in any such body and requested Euclidean erosion radius r<=b/4, there is a center (x',y') whose closed axis-parallel square of half-side r is contained in the true body, with

    |x'-x|+|y'-y| <= 4r+2 (a/p) (r/b)^q.                     (E)

This guarantees a closed Euclidean r-disk inside the body. To prove (E), work with magnitudes X=|x|, Y=|y| and clip both down by r, flooring at 0. The maximum magnitudes in the resulting square are max(X,r), max(Y,r). If X,Y>=r these do not grow; if both X,Y<r they each are r and the square fits because (r/a)^p+(r/b)^q<=1/2. If Y<r<=X, cap the first center magnitude further so its maximal magnitude is at most a(1-(r/b)^q)^(1/p). That cap is >=3a/4>=r, and the extra recession is at most

    a[1-(1-u)^(1/p)] <= 2a u/p,  u=(r/b)^q<=1/4,

using 1-exp(-z)<=z and -ln(1-u)<=2u. If X<r<=Y, cap the other center similarly by b(1-(r/a)^p)^(1/q). That cap is >=3b/4>=r, its extra recession is at most 2 (b/q)(r/a)^p<=2r (since b<=a, r/a<=1,p,q>=1). Reinstating original coordinate signs completes the square, with the stated combined bound (initial displacement <=2r). For boxes clipping directly gives <=2r.

The set of eroded disk centers is convex: all offsets of norm <=r from every convex combination still belong to the convex body. If every point of a family member is within s/20 of its r-eroded set, where 0<r<=s/100, 0<s<=1, and its actual major axis a>=s, a common mesh of O(1/r) points pierces every such body intersecting the circle, strictly. At a circle contact choose nearby eroded center z. One of the two major tips has distance >=a from z (by the major coordinate); its eroded substitute is distance >=19s/20 from z. The first length-s/2 segment of their connection is eroded and stays within distance s/20+s/2 of the circle contact.

Use horizontal/vertical grid lines of spacing s/8 and samples spaced r along each line, retaining only samples in the distance-2s circle tube. The segment crosses at least one line, and a sample is within r/2 of the eroded crossing, strictly interior to the true body; it lies in the tube. For count, cover the tube by O(1/s) disks of radius O(s): evenly spaced circle arc positions of arc spacing s suffice, enlarging disks to encompass the whole tube. Each disk meets O(1) lines in each direction and has O(s/r) samples per line. For s=1 a fixed bounded square works as well. This yields O(1/r) total with absolute constants and no orientation, shape, or regularity assumptions beyond (E).

## 2. Common upper even for variable exponents

Let c be a small absolute constant, say 1/1000. If b0<=H, group all small actual sizes a<=1 into bands

    s<=a<=min(2^D s,H),    starting at s=b0
    (successive lower band ends multiplied by 2^D).

For every finite (p,q) in S, the choice is legal because

    2^D <= p 2^q,

as D<=q+ln p and ln 2<=1. Within one band use common r=c b0, so r<=c b<=b/4 and r<=c s. Uniformly over the entire exponent palette,

    (a/p)(r/b)^q <= (2^q s)c^q <= 2c s.

Thus (E) is at most 8c s<s/20, and boxes satisfy it trivially. By section 1 one common mesh for all its shapes costs O(1/b0). If only boxes, take one band containing every small size. Otherwise the number of bands is O(1+ln(H/b0)/D). This costs O((1+ln(H/b0)/D)/b0); the baseline 1/b0 is subsumed by M_A/b0.

For A>=1 handle all large a>=1 in a single common mesh with s=1,

    r=c min(1,b0/M_A).

Every pair satisfies (a/p)(r/b)^q<=c^q, since (A/p)<=M_A^q. The erosion recession <=4c+2c^q<s/20, boxes again included. Cost O(1+M_A/b0). Small-only and large-only cases follow by omitting empty ranges. The full pure upper is O(X) and works equally for closed/tangent contacts and strict interior piercing, with no reliance on finite or compact S.

## 3. True radial angular-aperture lower, two independent scales

For a fixed pair and any allowed a, use minor b=b0. At each unit direction u_theta orient the major axis radially and center the body at (1+a-epsilon)u_theta, with common epsilon=min(b0/100,1/4)>0. Then u_theta is strictly interior because epsilon<a and its local coordinate is -a+epsilon. For any actual point x in this body, define

    t=x dot u_theta - (1-epsilon),   0<=t<=2a.

The tangential coordinate has absolute value at most

    b0 min(1,p t/a)^(1/q).                                   (C)

For t<=a, this follows from 1-(1-t/a)^p<=p t/a; for t>a the bound is simply b0. The radial projection is >=3/4+t>0. For fixed x its possible theta therefore lies in an arc about its polar direction of length at most

    C0 min(1,b0 / max(1,a/p)^(1/q)).

Indeed divide the tangential bound by the positive radial projection. If a/p>=1 use (p/a)^(1/q) t^(1/q)/(3/4+t) <=(4/3)(p/a)^(1/q); otherwise bound by 4/3. The angle then follows by arctangent, with length at most a constant even if b0 large. The origin cannot belong to these bodies. To pierce all directions for a=A requires Omega(1+max(1,A/p)^(1/q)/b0) points. Select an exponent pair with this factor within 2 of the supremum M_A (or a box if only boxes). This proves the first contribution without a realization assumption for the supremum.

For the multiscale term suppose b0<=H and S nonempty. Pick one pair with q+ln p<=2D (possible by infimum definition) and use dyadic small major sizes

    a_j=2^j b0<=H, j=0,...,L-1,
    L=1+floor(log_2(H/b0)),

all with b=b0 and the same radial family and epsilon. For a fixed potential piercing point let h=||x||-(1-epsilon). Membership requires h>=0, t<=h, and h<=t+|tangential coordinate|<=3a_j. The last follows from the triangle inequality and a_j>=b0. Thus possible direction aperture at scale j is at most

    C0 b0 min(1,p h/a_j)^(1/q)   if a_j>=h/3,

and zero otherwise (when h=0 at most one exact direction). For h>0, terms from sizes between h/3 and p h are saturated at 1 and number O(1+ln p); the remaining dyadic tail is bounded by

    sum_(m>=0) 2^(-m/q) <= C1 q,

uniformly q>=1. This yields a **single-point aggregate angular aperture** O(b0(q+ln p)) across all real scales chosen, independent of the location of the point. The required total angular measure is 2pi L, so the count is Omega(L/(b0(q+ln p))) >= Omega(ln(H/b0)/(b0 D)). This argument bounds actual overlapping rotated bodies, never assuming scales disjoint. Combining the first and multiscale lower with 1 gives Omega(X). Only-box multiscale term zero by convention; single-size lower applies with aperture O(min(1,b0)).

## 4. Actual finite heavy lower and exact matching all-real upper

For any n,k use m=floor(n/k)>=R/2 evenly spaced directions. For each chosen dyadic size the corresponding direction point is strictly interior, hence place k distinct actual circle labels in an arbitrarily small neighborhood of it common to all finitely many chosen sizes. Neighborhoods are taken disjoint across direction points; add any remaining labels arbitrarily. All mL real bodies are heavy ranges on one common stock. An aperture arc of length w contains at most 1+C m w direction labels, so one weak point can hit at most

    L + C m b0(q+ln p)

of these bodies in total. Consequently piercing all mL requires

    Omega(min(R, L/[b0(q+ln p)])).

For the first contribution take an analogous common cloud stock at the single size a=A and one exponent pair near M_A (boxes if necessary), with angular aperture as above. The count is Omega(min(R,1+M_A/b0)). It is permitted that this worst stock differ from the multi-size worst stock; all chosen scales in the latter share its one stock. The maximum of the two lower bounds is at least a fixed fraction of min(R,X), using max(min(R,x),min(R,y))>=min(R,x+y)/2. All circle labels can be rational because each admitted neighborhood is open.

For every stock the pure piercing grid gives O(X). The separate explicit all-real-power component theorem gives at most 45 circular runs in every actual power trace, with no exponents or affine parameter dependence; for boxes at most four. Selecting every ceil(k/45)-th cyclic label gives one strong, hence weak, net with O(R) points for the **whole** palette, no matter its size. Combining with O(X) supplies matching O(min(R,X)) for every real mixed or variable exponent set.

The stated single fixed mixed-power shape formula is the special case A=b0 only when a=b; for general fixed a,b use the same one-band pure upper with s=min(a,1), r=c min(s, b/max(1,a/p)^(1/q)). If a<=1 then b<=a=s, and (a/p)(r/b)^q<=a c^q; if a>=1 use s=1 and the earlier large band bound. Its O(1/r) is bounded by O(1+max(1,a/p)^(1/q)/b), and section 3's single-shape family and section 4 yield matching pure and finite lower. Thus no extra palette sizes are needed for that corollary.

## 5. Independent exact controls

The replay constructs true rotated and translated mixed-power bodies at multiple axis sizes in common meshes. Powers, roots and sublevel tests with rational nonintegral exponents use exact integer-powered rational brackets; every sampled point is independently checked strictly inside the actual body. Aggregate aperture verifies both saturation and geometric-tail sums, including enormous p and independently large q. The same rational circle cloud is verified genuinely inside all chosen scales at its own direction. An additional bank tests fully common meshes across incomparable exponent pairs, with s,r independent of the current p,q and minor axis, and exact shared-stock inclusions across all exponents. These are actual finite controls of the proof, not numerical inference of the all-real theorem.
