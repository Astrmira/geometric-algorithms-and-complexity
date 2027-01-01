# C1: prescribed-radius center surfaces, stationary-contact classification and safe-family sublog nets

Ordinary physical balls in R^3, with actual centers restricted to a fixed surface and each center assigned one fixed positive radius. This strictly enlarges the same-radius tame-surface theorem T11390/T11535: varying radius contributes both a gradient and a Hessian term to the physical power, and introduces a new tangent critical branch. The result says that a particular degeneracy of a real contact, not merely curvature matching, is necessary for full logarithmic hardness in this restricted model.

## 1. Statement and exact contact formula

Let Sigma be a compact allowed locus in a C^2 embedded two-dimensional surface in R^3, covered by finitely many extendible C^2 graph charts. Take r:Sigma -> (0,infinity) with a fixed positive C^2 chart extension on a neighborhood of every point; these agree with a single local C^2 field on overlaps. Assume the graph and radius functions on the extendible chart neighborhoods are semialgebraic. The more general tame version below uses definability in one fixed o-minimal expansion of the real field instead.

For each c in Sigma the only permitted radius is r(c); the physical query is the open (or closed) Euclidean ball B(c,r(c)). Let P be an arbitrary N-label physical data stock in R^3, k in [1,N], R=N/k. The minimum strong net chooses original data labels to hit every such ball with at least k labels.

For a data site p write F_p(c)=||p-c||^2-r(c)^2. At a stationary boundary contact, F_p(c)=0 and grad_Sigma F_p(c)=0. Put a=grad_Sigma r(c), take a local unit normal n, and let S_n=-dn be the signed shape operator. Then the complete possible physical contacts are precisely

    p = c - r a ± r sqrt(1-||a||^2) n,                         (1)

if ||a|| <= 1; there are no stationary boundary contacts if ||a||>1, and the two merge if ||a||=1. Their intrinsic Hessian, in orthonormal tangent coordinates, is

    (1/2) Hess_Sigma F_p
     = I - aa^T - r Hess_Sigma r ∓ r sqrt(1-||a||^2) S_n.      (2)

Indeed, differentiating F along a surface tangent v gives 2(c-p)·v-2r dr(v), so its vanishing gives p-c tangential component -r a. The boundary equation then gives (1). At a point choose geodesically normal tangent coordinates, or evaluate an intrinsic Hessian using the Gauss formula. The Hessian of squared distance divided by two is I-(p-c)_n S_n; that of r^2 divided by two is aa^T+r Hess r. This yields (2), independent of the arbitrary normal sign. In a general local coordinate parameterization, the Hessian at stationarity is related to the intrinsic Hessian by an invertible congruence, so its definiteness type does not change.

**Safe contact hypothesis:** At every actual stationary boundary contact of an allowed center, (2) is either positive definite (PD) or has a strictly negative direction. Equivalently, there is no positive-semidefinite singular (PSD-singular) matrix of the form (2).

Then there are fixed constants C,c,s depending on the chart/radius family such that every actual N-label stock has a strong net of size

    C R [1 + ln B_s(cR) + log* (2+R)] = o(R ln R),              (3)

as R tends to infinity. Here B_s is the same fixed-order normalized Davenport-Schinzel overhead as T11390; any conventional base of log* changes only constants. There is no uniform bound over varying center surfaces or radius fields; no assumption on stocks, their coordinates, bit lengths, location, or distribution.

For general o-minimal definable C^2 charts and radius, the same theorem holds if every PD stationary contact additionally satisfies ||a||<1. In that case the log* term is unnecessary. Negative-direction contacts may have ||a||=1. We give the two positive-cap methods separately because a genuine new branch appears at ||a||=1.

## 2. Local classification

Fix an allowed center o, translate and rotate so c(x)=(x_1,x_2,f(x)), f(0)=0, Df(0)=0. Write r(x) for the field in this graph chart and r_0=r(0)>0. The exact power is

    F_p(x) = |x|^2 + f(x)^2 - 2 p_T·x - 2 p_n f(x)
                   + |p|^2 - r(x)^2.                         (4)

There are at most two stationary sites on the boundary sphere |p|=r_0, as in (1). By the hypothesis and continuity, choose a sufficiently small enlarged chart disk |x|<4H and small disjoint fixed neighborhoods of those sites such that each site's class has either Hess F_p >= c I throughout the enlarged disk (with fixed c>0), or a fixed direction e with d_e^2 F_p <= -c throughout. At a PD site p_0, F_{p_0}(0)=0 and grad F_{p_0}(0)=0, hence F_{p_0}(x)>=c |x|^2/2. Shrink the site neighborhood (after H is chosen) so F_p(x)>0 on H<=|x|<=3H, by compactness and continuity. Thus any nonempty local cap of this positive class is a genuine small convex disk wholly inside |x|<H, not a cap clipped by the query-center patch boundary. All estimates can be taken with slack and hold on a slightly larger data neighborhood than actually assigned.

For the remaining data, choose an inner query-center patch |x|<h, h much smaller than H and the chosen site-neighborhood radii. Write delta_h=sup_{|x|<=h}(||c(x)||+|r(x)-r_0|), which tends to zero. Sites with |p|<r_0-delta_h belong to every actual query ball in this patch; one original label from this class is enough. Sites with |p|>r_0+delta_h belong to none. In the remaining annulus, excluding the stationary-site neighborhoods, the gradient at zero is bounded away from zero uniformly for small h: on |p|=r_0 its only zeros are exactly the listed stationary sites; compactness and continuity extend the positive lower bound to a small annulus. If there are no stationary sites the argument holds on the whole annulus. Split by a coordinate and sign of a dominant gradient component at zero. On sufficiently small outer coordinate rectangles containing the inner patch, that component keeps its strict sign uniformly, by continuity (the relevant data lie in a compact annulus). Thus each such class is uniformly monotone in a fixed direction.

The same classification works if some dangerous stationary sites are known absent from a data class through a fixed positive neighborhood exclusion: those site classes are empty and need no Hessian estimate. This observation will be used separately in a focal-image mass inverse.

## 3. Graph classes: negative or transverse contacts

For a transverse class fix the monotone coordinate as vertical. Its cap in the inner query rectangle is an epigraph or subgraph of a one-variable threshold, obtained by clipping at the endpoints of a larger outer rectangle; full/empty slices use the outer endpoints. For a negative Hessian direction use that direction as vertical instead. On each vertical outer interval F_p is strictly concave, so {F_p>=0} is empty or one closed interval (possibly a point or full). Its exact open cap is the union of the lower and upper graph portions outside that interval; empty superlevel gives a full vertical slice. These statements are exact inside the inner patch, not Taylor approximation.

All threshold functions and their domains are definable by quantifying the exact power inequalities on that outer interval. Uniform definable cell decomposition and finite component counts supply a fixed bound L on the number of continuous C^1 graph pieces over open intervals and isolated base-parameter point pieces per actual data label. For any two graph functions and constant vertical shift, the equality components are bounded by a fixed s, since that equality is a uniformly definable relation. Apply the partial-graph envelope net lemma of T11390 §2 (including arbitrary open endpoints, coincident pieces, and singleton base-parameter pieces). It gives a dual net O(R[1+ln B_s(cR)]) in each orientation/set of pieces after splitting the heavy threshold by fixed constants. Every selected piece corresponds to its original data label; the total number of pieces is at most L N. At a heavy query, the count of distinct labels covered by any one category is at least the allocated fraction in some category, so a selected containing piece indeed hits an original data label. There is no need to return virtual graph points.

## 4. PD contacts not tangent to the center surface: genuine pseudo-disks

Let p_0 have nonzero normal component p_{0,n} (equivalently ||a||<1 in (1)). Uniform positive Hessian on the enlarged disk, together with the positive outer rim above, makes every nonempty open cap a convex disk with smooth simple closed boundary and nonzero gradient there. Ignore empty caps. For any two distinct sites p,q in this one class, let v=p-q, bar p=(p+q)/2. At a common cap-boundary point, subtract the exact powers (4), including the identical radius field:

    v_T·(x-bar p_T)+v_n(f(x)-bar p_n)=0.                       (5)

Since the class is sufficiently near p_0 and |x|<H, |f(x)-bar p_n|>=|p_{0,n}|/2. The numerator x-bar p_T is bounded, although it need not be O(H). Therefore |v_n|<=C_0||v_T||, v_T!=0, with C_0 fixed independent of H sufficiently small and site differences. Normalize e=v_T/||v_T|| and lambda=v_n/||v_T||. In rotated tangent coordinates z=e·x,t=e_perp·x, all common-boundary points obey

    z + lambda f(z e+t e_perp) = B,     |lambda|<=C_0.         (6)

Choose H sufficiently small relative to C_0 and graph derivatives. The left side has z derivative >=1/2 and t derivative O(H) on the enlarged rectangle |z|<=2H, |t|<=H. If one root (z_0,t_0) exists in |x|<H, for every |t|<=H the value difference at z_0 is O(H^2). Monotonicity and IVT give a unique solution z=psi(t) within O(H^2) of z_0, inside the enlarged rectangle. Any other common boundary point in |x|<H lies on this same graph. Implicit differentiation gives psi'=O(H), psi''=O(1), uniformly. Since grad F_{p_0}(0)=0, the class is tiny and Hessians bounded, ||grad F_p||=O(H) on that rectangle (take site-neighborhood radius <=H). Thus along the equality curve,

    d²/dt² F_p(psi(t)e+t e_perp)
       >= c||(psi',1)||² - ||grad F_p|| |psi''|
       >= c-O(H)>0.                                          (7)

A strictly convex function on an interval cannot have three distinct zeros. Hence cap boundaries have at most two common points. This includes tangencies and excludes coincident nonempty boundaries for different physical sites. The caps are a true pseudo-disk family, so the usual linear dual pseudo-disk epsilon-net theorem gives O(N/k) selected original sites. See T11390 §4 and its primary references (Kedem et al., DCG 1986 DOI 10.1007/BF02187683; Varadarajan, SoCG 2009 DOI 10.1145/1542362.1542366), or the linear-union-complexity special case of the standard dual sampling theorem. No generic equality curve estimate relies on approximate balls.

This method is deliberately not applied when p_{0,n}=0. In that branch the ratio in (6) need not be bounded; a different method is required.

## 5. Semialgebraic PD contact including ||a||=1: uniform locally fat caps

On each entire positive class the Hessian satisfies cI<=Hess F_p<=CI with fixed positive c,C. Work in the enlarged chart disk. Any nonempty cap K={F_p<=0} within the positive rim has a unique minimum x_* in |x|<H, depth b=-F_p(x_*)>0 (ignore caps with no open interior). By shrinking the site neighborhood, x_* lies arbitrarily near the origin and b arbitrarily small: this follows from F_{p_0}>=c|x|²/2, uniform convergence F_p->F_{p_0} and the positive rim. The exact second-derivative Taylor bounds along segments then give

    D(x_*,sqrt(2b/C)) subset K subset D(x_*,sqrt(2b/c)).        (8)

The inner disk is inside the enlarged chart because b is small, and the outer bound holds for every x in K. In particular K is compact convex and uniformly fat in the stronger local sense, despite arbitrary size. To see it directly let a0=sqrt(2b/C), b0=sqrt(2b/c). For x in K and a disk D(x,L) not containing K, L<=2b0. Set t=L/(4b0)<=1/2. Convexity gives the disk D((1-t)x+t x_*,t a0) within K. Its center distance from x plus its radius is at most 2t b0=L/2, so this disk is inside D(x,L). Its area divided by that of D(x,L) is (a0/(4b0))²=c/(16C). Hence K is locally gamma-fat uniformly, with gamma=c/(16C). All shapes are defined by a fixed semialgebraic formula with p as real parameters, using the fixed graph/radius functions, and a fixed enlarged disk. Semialgebraic quantifier elimination implies a constant algebraic description: finitely many polynomial inequalities of fixed bounded degree, uniform in p. The nonempty K have smooth simple boundary by strict convexity and no zero-level critical point.

Use the **dual** epsilon-net theorem for families of locally gamma-fat planar objects of constant algebraic description, Aronov, de Berg, Ezra, Sharir, *Improved Bounds for the Union of Locally Fat Objects in the Plane*, SIAM J. Comput. 43(2) (2014), DOI 10.1137/120891241, Theorem 5.1 (published PDF https://pure.tue.nl/ws/files/4039816/45571335877125.pdf). It explicitly gives a subfamily of O(epsilon^-1 log* epsilon^-1) hitting every planar point contained in at least an epsilon fraction of the objects. Local fatness and constant algebraic description are defined in its introductory setup. This gives O(R log*(2+R)) for our actual cap labels; no primal/dual interchange is being assumed without a theorem. The argument also works for non-tangent PD sites; §4 is stronger there and does not need semialgebraic description.

For a merely o-minimal (not necessarily semialgebraic) field we do not invoke this constant algebraic-description theorem. Our extended tame statement therefore assumes all PD contacts have nonzero normal component and uses §4 alone.

## 6. Exact boundary conventions and repeated labels

All original query-center locations remain allowed and fixed. For the local proof, choose finitely many center representatives of distinct original traces on the local patch. Because the allowed radius at each representative is positive, every equality site belongs to the small annulus near the anchor's boundary sphere. Before applying geometric estimates, one can perturb an equality site p slightly in the radial direction p from the anchor (or its negative): for all query centers in the small inner patch the derivative of the power with respect to this movement is uniformly strictly positive (or negative), since |p| near r_0>0 and ||c(x)|| small. For open traces use the outward direction, for closed traces use inward. Choose perturbation small enough to keep every originally strict representative inequality strict and every assigned data class in its quantitative enlarged neighborhood. This makes all representative signs strict simultaneously for that label; generic tiny perturbation further gives distinct sites even if original labels coincide. Deep interior or always excluded labels with no equality need only a tiny distinctness perturbation, or can be retained without it. This does not require changing the actual radius field or query-center coordinates. Apply the local net proof to these auxiliary cap labels, then map them back to the original labels. Every original trace has its representative and all its exact label memberships agree. This handles open or closed boundaries in the pseudo-disk method without independent cap shifts that would invalidate (5). It also gives compact closed semialgebraic caps in §5: only labels with some strictly contained representative need appear, so their minima are strictly negative; their closed and open memberships coincide at all representatives. No selected point outside the actual original trace is ever needed.

## 7. Assemble and delimit

For each local query-center patch, the number of classes (stationary at most two, transverse at most four, universal/empty, and boundedly many graph-piece orientations) is fixed. Split the heavy threshold among this constant number. If k is smaller than the class count, all labels cost O(R) with a fixed constant; otherwise use integer ceilings, and a heavy query has a heavy class/category. The ratio for each class or bounded-multiplicity piece family is at most a fixed multiple of R. Combine the class nets. A finite subcover of the compact allowed center set gives (3), since ln B_s(cR)=o(ln R) for fixed s, and log*(2+R)=o(ln R). Finite sums over local charts and constants depend on Sigma,r only.

This proves a true physical contact obstruction for a fixed two-parameter center/radius family. Full-log worst-case hardness within a semialgebraic such family requires some PSD-singular stationary boundary contact (1)-(2). The earlier constant-radius result is the special case a=0,Hess r=0. The present theorem does not establish that PSD-singular contacts are sufficient, does not require that a whole open patch satisfy a focal match, and does not close unrestricted C1 or C2. The gradient-critical PD contacts are not classified as dangerous in the semialgebraic case, precisely because physical convexity plus the locally-fat dual theorem handles them. For definable nonalgebraic fields, the additional hypothesis on that branch is explicit. Native controls below verify exact contact/Hessian formulas and uniform safe/unsafe examples for actual prescribed-radius graph powers; the theorem itself is analytical, not inferred from these controls.
