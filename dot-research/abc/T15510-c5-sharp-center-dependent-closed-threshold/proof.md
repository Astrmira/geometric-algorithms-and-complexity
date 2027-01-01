# Sharp center-dependent threshold: reach and complete topology of closed multiball sections

Status: proved, independent audit pending. Extends the previous radius <= tau theorem. Separately acknowledge the known open-ball contractibility threshold in Kim et al. (SoCG 2020, Theorem 9). This is ordinary Euclidean geometry of actual positive-reach sets, not unrestricted H(16,3).

## Theorem

Let A⊂R^D be a nonempty closed set with reach at least tau>0. Let (B_i) be any nonempty family, finite or infinite, of closed balls with centers c_i and radii R_i>=0. Write s_i=dist(c_i,A) and
  L_i=sqrt(tau^2+(tau−s_i)^2).
Assume R_i<=L_i for each i and K=A∩∩_i B_i nonempty. Then:

1. Necessarily s_i<=tau for all i. Every z∈conv(K) has delta=dist(z,A)<=tau; whenever delta<tau, its unique ambient nearest projection belongs to K.
2. Reach(K)>=tau.
3. K is either an absolute retract for metric spaces or a full great sphere of radius tau in an affine subspace (dimension s>=0, including S^0 as a two-point set). In particular only the latter can have nontrivial reduced homology. If K contains a point strict in any of the balls, or if any radius R_i<L_i, then K is an absolute retract. If K is not an absolute retract, every point of K lies on every ball boundary and every R_i=L_i. A problematic point z0∈conv(K) with dist(z0,A)=tau then exists and is the center of the sphere.
4. The threshold is sharp for both reach preservation and the AR-or-full-sphere dichotomy. For every fixed s∈[0,tau] and r>sqrt(tau^2+(tau−s)^2), a circle A with reach>=tau and a single radius-r ball centered at distance exactly s from A can produce K of reach strictly less than tau. Two such balls can produce K consisting of two nontrivial disjoint circular arcs, violating the topology dichotomy.

This theorem is inclusive of the closed equality threshold. It does not claim that every intersection at equality is contractible, nor that an entire family at this larger center-dependent threshold has the private-center convex nerve correction proved for radii <=tau.

## Proof of the weighted projection estimate

Since K nonempty, R_i>=s_i. If s_i>tau then L_i^2=s_i^2−2tau(s_i−tau)<s_i^2, impossible. Thus s_i<=tau. Since one bounded closed ball contains K, K is compact.

Write z=Σ_j w_j p_j with p_j∈K and w_j>=0, Σ_j w_j=1. Only finite convex combinations are needed. Put V=Σ_j w_j |p_j−z|^2 and delta=dist(z,A). For every i,
  S_i:=Σ_j w_j |p_j−c_i|^2 = V+|z−c_i|^2 <= R_i^2.
Here V>=delta^2. The distance to A is 1-Lipschitz, so when delta>=tau>=s_i,
  S_i >= delta^2+(delta−s_i)^2 >= tau^2+(tau−s_i)^2=L_i^2.
The second inequality is strict if delta>tau. Therefore delta<=tau. If delta=tau, every inequality is an equality: for all i R_i=L_i, |z−c_i|=tau−s_i, V=tau^2, and every positive-weight p_j has |p_j−z|=tau and |p_j−c_i|=R_i for every i. In particular delta=tau is impossible if any positive-weight term is strict in any of the balls, or if any R_i<L_i.

If delta=0, z itself is in K by convexity of every ball. For 0<delta<tau, let y=pi_A(z) and n=(z−y)/delta. The positive-reach proximal normal guard (Federer Theorem 4.8(12)) gives
  <n,p−y> <= |p−y|^2/(2tau)   for p∈A,
and the open ball of radius tau centered at b=y+tau n is disjoint from A. The latter follows from the same guard by squaring. Hence |b−c_i|>=tau−s_i (take a nearest point in A to c_i and apply the triangle inequality). Expanding the squared inequality, using tau−s_i>=0, gives
  2tau<n,c_i−y> <= |c_i−y|^2+2tau s_i−s_i^2.
Consequently
  |c_i−z|^2 >= (1−delta/tau)|c_i−y|^2
                    +delta^2−(delta/tau)(2tau s_i−s_i^2).
Summing the first proximal guard with weights w_j gives V>=2tau delta−delta^2. Adding the variance identity now proves the key strengthened bound
  S_i >= (1−delta/tau)|c_i−y|^2+(delta/tau)L_i^2.       (∗)
Because S_i<=R_i^2<=L_i^2 and 1−delta/tau>0, it follows that |c_i−y|^2<=R_i^2. Thus y is in K. This handles simultaneously every ball, including infinite families and zero radii. The same estimate shows strictness if S_i<R_i^2, or if delta>0 and R_i<L_i.

## Reach preservation and absolute retract cases

Suppose x has two distinct closest points p,q∈K at distance a<tau. Let m=(p+q)/2, h=|p−q|/2∈(0,a]. Dist(m,A)<=h<tau, so y=pi_A(m) belongs to K by the preceding estimate. The proximal guard with equal weights (or the usual sagitta inequality) gives |m−y|<=tau−sqrt(tau^2−h^2), valid also if delta=0. But |x−m|=sqrt(a^2−h^2); hence
  |x−y| <= sqrt(a^2−h^2)+tau−sqrt(tau^2−h^2)<a,
since t−sqrt(t^2−h^2) strictly decreases on [h,infinity). Contradiction. Thus reach(K)>=tau, even where some R_i>tau.

If the whole compact convex hull conv(K) has dist(.,A)<tau, the ambient projection retracts it onto K, proving K is an absolute retract for metric spaces. Indeed bounded coordinatewise Tietze extension followed by projection onto conv(K) and this retraction extends every continuous map into K from any closed subset of a metric space.

If K contains w strict in any ball, define lambda(z)=dist(z,K)/(tau+dist(z,K)), z'=(1−lambda(z))z+lambda(z)w. For z∈K, z'=z; for every other z in conv(K), its convex representation includes the strict point w with positive weight, so the equality conditions above exclude delta(z')=tau. Thus z→pi_A(z') remains a continuous retraction onto K, and the same absolute retract argument applies. The strict-radius case R_i<L_i excludes all bad hull points immediately.

It remains to classify K assuming it lies entirely on every ball boundary and a bad z0∈conv(K) with dist(z0,A)=tau exists. In this case every R_i=L_i and every |z0−c_i|=e_i:=tau−s_i.

## Equality classification

Let M be the closed convex cone whose intersection with the radius-tau sphere centered at z0 (in coordinates relative to z0) is the full contact set A∩∂B(z0,tau). Existence and convexity of M is the earlier critical contact cone theorem
T15455 (critical contact cone theorem).
Its proof uses the positive-reach metric-distortion bound and equality in radial projection of minimizing paths. A nonempty spherical section of any closed convex cone is either a topological closed ball or a full great sphere, by orthogonal decomposition into lineality and pointed part.

If e_i=0 for any i, then c_i=z0 and R_i=tau. Therefore K is already contained in the contact sphere.

For every index with e_i>0 define the unit vector u_i=(z0−c_i)/e_i. Since s_i<tau, c_i has a nearest point a_i in A. Now
  tau <= |a_i−z0| <= |a_i−c_i|+|c_i−z0|=s_i+e_i=tau.
Thus a_i is an actual contact and a_i=z0−tau u_i; this includes s_i=0, for which a_i=c_i. Consequently −u_i∈M. On the contact sphere, a point q=z0+tau v with |v|=1 belongs to B_i if and only if <u_i,v><=0 for e_i>0; for e_i=0 the constraint is automatic. So whenever K is contained in the sphere, it is exactly the spherical section of the closed convex cone
  M ∩ ⋂_{i:e_i>0} {v : <u_i,v><=0}.                (†)

Now suppose all e_i>0. Put C=cl cone{u_i}, where cone denotes the convex conic hull, including all finite nonnegative combinations and then closure. Since M is closed convex, −C⊂M.

Claim C must be a linear subspace. Otherwise write C=L+(C∩L^perp), with L its lineality, and D=C∩L^perp a nonzero closed pointed cone. Let w be the nearest point to 0 of conv(D∩unit sphere). This compact convex hull excludes 0: any finite strictly positive combination of unit vectors summing to 0 would put some nonzero vector and its negative in D. Hence w≠0, w∈D, and <w,v>>=|w|^2 for all unit v∈D by the convex nearest-point inequality. For each u_i, decompose u_i into its L component and its D component. Therefore <w,u_i>>=0 for every i, with strict inequality for any u_i having nonzero D component. At least one such u_i exists, since otherwise all generators and hence C would lie in L. As −w/|w|∈M, the corresponding actual contact q=z0−tau w/|w| belongs to K by every hemisphere constraint and lies strictly inside at least one ball. This contradicts the all-boundary assumption. The claim follows.

For arbitrary q∈K we have bq:=|q−z0|^2−tau^2>=0 because dist(z0,A)=tau. The ball inequalities, recalling c_i=z0−e_i u_i and R_i^2=tau^2+e_i^2, give
  2e_i<u_i,q−z0> <= −bq <= 0.
Hence q−z0 gives a nonpositive linear functional on every generator and on C. Because C is a linear subspace the functional vanishes on C, so bq<=0. Thus bq=0, q belongs to the contact sphere, and (†) applies. This proof works for infinite families as well: only closure of the cone, compactness of its pointed spherical section, and a finite convex representation of z0 were used.

We have shown in all remaining cases that K is a spherical convex cone section. If it is a topological closed ball, it is an absolute retract. Otherwise the cone is a nonzero subspace and K is a full great sphere of radius tau with center z0, including a two-point S^0. This sphere is not an absolute retract. Its center is unique as a sphere in its own affine span (also for S^0). The theorem follows.

## Exact sharpness for every permitted center noise s

Fix s∈[0,tau], and r>sqrt(tau^2+(tau−s)^2). Choose a circle A of radius T>=tau centered at the origin and choose ball center c=(T−s,0). Then dist(c,A)=s provided T>=s. We choose T>s with
  sqrt(T^2+(T−s)^2)<r<2T−s.
If r<2tau−s, take T=tau; the strict interval hypothesis implies s<tau. If r>=2tau−s, take T=(r+s)/2+epsilon with sufficiently small epsilon>0. Then T>=tau, r<2T−s, while at epsilon=0 the square of the left threshold is (r^2+s^2)/2<r^2, so the first inequality persists.

The radius-r ball centered at c cuts from A a closed proper arc with angular half-width phi∈(pi/2,pi), given by
  cos(phi)=[T^2+(T−s)^2−r^2]/[2T(T−s)].
The two arc endpoints are the two nearest points of K to their midpoint on the complementary gap bisector; the distance is T sin(phi). Indeed the angle to the negative x-axis is minimized at these two endpoints among the retained circle points, and their midpoint lies on that axis because cos(phi)<0. If T=tau, T sin(phi)<tau. In the second case, as epsilon decreases to zero, phi increases to pi and T sin(phi) tends to zero, so choose epsilon still smaller to get T sin(phi)<tau. This proves strict failure of reach preservation for a single actual closed ball of radius r.

For two centers ±c, each at noise s and with the same radius r, the two retained arcs have angular half-width phi∈(pi/2,pi) about antipodal directions. Their intersection consists of two disjoint nondegenerate arcs (the two intervals bounded by the four distinct endpoints). It is neither an absolute retract nor a full great sphere: it has exactly two connected components, each with more than one point, whereas the only disconnected full great sphere is S^0. This proves sharpness of the topology dichotomy at every s. No distinction between formal lifted constraints and actual ordinary balls is involved.

## Literature and scope

Kim, Shin, Chazal, Rinaldo, Wasserman, "Homotopy Reconstruction via the Cech Complex and the Vietoris-Rips Complex", SoCG 2020, https://doi.org/10.4230/LIPIcs.SoCG.2020.54, full proof https://arxiv.org/pdf/1903.06955 (Theorem 9, pp.30–31), prove contractibility of nonempty intersections of OPEN restricted balls up to this same center-dependent threshold. Their proof uses projected line segments and Lemma 37; the threshold and open result are established literature. In contrast this packet establishes closed, equality-inclusive reach preservation, AR-or-great-sphere classification, and the elementary weighted estimate (∗). The closed equality classification is needed since opposite centered balls at the exact threshold already give an equatorial great sphere. We do not claim priority of the stronger closed conclusions without exhaustive literature review.

The earlier exact finite convex-cover corrected nerve theorem for the simpler R_i<=tau regime remains separate. At this larger R_i<=L_i threshold multiple distinct balls can share a problematic hull center, so its private-center argument does not automatically transfer.
