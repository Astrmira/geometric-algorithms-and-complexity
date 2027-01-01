# 235. A sharp curvature obstruction to continuum-safe tangent pieces (C1/C2 margin method)

## Scope
This is a geometric lower bound for the safe-piece cover used in packet 234 (fixed-degree logarithmic/signomial charts). It is not a lower bound for strong epsilon nets of unrestricted Euclidean balls, nor for an arbitrary finite-label-only cover. The single query below is a genuine ordinary ball. In dimension d=3 the theorem matches the power of the relative-margin parameter gamma in 234, namely gamma^(-1), up to logarithms.

## Theorem
Fix d>=2 and a positive integer V. For every sufficiently small gamma>0 let
 F(u)=sum_{i=1}^d exp(2u_i),  K={u:F(u)<=d}.
The true open ball is the ball of squared radius d centered at 0 in the positive orthant, under the exact coordinate map x_i=exp(u_i). Its relative sign margin is (d-F)/(d+F).

There is a finite set P_gamma of size Omega_d(gamma^(-(d-1)/2)) in a fixed compact positive-coordinate box of physical R^d, all strictly inside the ball and all with relative margin in [gamma,C_d gamma], such that any collection of convex polytopes, each contained in K and having at most V vertices, whose union contains log(P_gamma), has cardinality Omega_d(gamma^(-(d-1)/2)/V).

The polytopes may have arbitrary orientations, shapes, positions, and real parameters; they need not be full-dimensional or lie inside a common fixed compact set. Allowing the containing region K to be closed only strengthens the conclusion. A version for polyhedra with a fixed bounded number of facets (possibly unbounded) follows by clipping to a fixed cube around the stock; the clipped polytope has a bounded number of vertices depending only on dimension and facet bound.

## Proof
1. Near the point x=(1,...,1), the inner level
 |x|^2=T_gamma=d(1-2gamma)/(1+2gamma)
is a smooth (d-1)-dimensional graph over a fixed sufficiently small box I around (1,...,1) in the first d-1 physical coordinates:
 x_d=sqrt(T_gamma-sum_{i<d} x_i^2).
For gamma sufficiently small, all graph coordinates belong to [1/2,3/2], by continuity and the strict positivity of the radicand at gamma=0 and x_i=1. On this graph the margin is exactly 2gamma and d-F=4d gamma/(1+2gamma).

Take a Cartesian grid of mesh sqrt(gamma) in I. For each grid point, use its graph point to define P_gamma. Then |P_gamma|=Omega_d(gamma^(-(d-1)/2)). Projected first d-1 log coordinates of distinct grid points are separated in at least one coordinate by at least (2/3)sqrt(gamma), by the mean value theorem for log on [1/2,3/2]. Therefore any Euclidean ball of radius C sqrt(gamma) in log space contains at most O_{C,d}(1) elements of log(P_gamma). The same conclusion holds if each last coordinate is independently rounded down with physical error at most c gamma, since this does not change the first d-1 coordinates; then the margins remain in [2gamma,C_d gamma], the points stay in [1/2,3/2], and d-F<=C_d gamma.

2. At any p in this fixed log stock, for arbitrary v in R^d, the Bregman divergence of F is
 D_F(v,p)=F(v)-F(p)-grad F(p) dot (v-p)
         =sum_i exp(2p_i)[exp(2(v_i-p_i))-1-2(v_i-p_i)].
Each summand is nonnegative. There is a universal c>0 such that exp(2t)-1-2t >= c min(t^2,1) for all real t: for |t|<=1 use the positive lower bound on the second derivative over [-1,1], and for |t|>=1 use its monotonicity away from 0. Because exp(p_i)>=1/2, this implies
 D_F(v,p)>=c_d min(||v-p||^2,1).
This global estimate avoids assuming v lies in the compact stock chart.

Suppose p belongs to a safe polytope P=conv(v_1,...,v_s), s<=V, writing p=sum lambda_i v_i with nonnegative lambda_i summing to 1. By cancellation of the linear term,
 sum_i lambda_i D_F(v_i,p)=sum_i lambda_i F(v_i)-F(p)<=d-F(p)<=C_d gamma.
At least one vertex with positive coefficient has divergence <=C_d gamma; for small gamma the estimate implies ||v_i-p||<=C'_d sqrt(gamma). Thus each covered stock point lies within that distance of some vertex of a polytope covering it. The stock separation from step 1 bounds the number of such points per vertex by O_d(1). A polytope covers O_d(V), and the claimed lower bound follows by counting.

For an unbounded safe polyhedron with at most f defining halfspaces, intersect it with a fixed cube containing log(P_gamma). The result is a bounded polytope with at most f+2d inequalities; its vertex count is bounded by a constant depending on d,f. Indeed at any vertex the active normals must span the ambient space, or a nonzero orthogonal direction permits a small segment through it, contradicting extremality. This also handles lower-dimensional sets, by retaining all their defining inequalities. Therefore the preceding lower bound applies to its clipping.

3. Dyadic rational strengthening. For gamma=2^(-2j) and sufficiently large integer j, step sqrt(gamma)=2^(-j) is rational. Use first-coordinate grid values x_i=1+z_i 2^(-j) in a fixed smaller box. Put D=16*2^(2j). Choose integer a_d=floor(D sqrt(T_gamma-sum_{i<d}x_i^2)), and x_d=a_d/D. The last coordinate error is <1/D=gamma/16. The last-coordinate square error is O(gamma); the exact physical inequality |x|^2<=T_gamma gives strict membership and margin>=2gamma. All physical coordinates have common denominator D and numerator O(D), hence bit height O_d(log(1/gamma)); the ball's squared radius is the integer d. The lower-bound argument remains unchanged because projected stock separation is exact and independent of the rounded last coordinate.

## Meaning and limits
Packet 234 constructs safe affine terminal pieces at the sqrt(gamma) scale, then covers them by a bounded number of boxes in suitable fixed frames. For one true origin-centered sphere, no alternative use of bounded-complexity convex polytope pieces, even arbitrarily rotated or with arbitrary coefficients, can improve the gamma exponent of their number on the whole physical robust layer. The mechanism is the positive definite Hessian of the logarithmic sphere power and the (d-1)-dimensional layer. This is an obstruction to continuum-safe convex decomposition, not to shared hitting via nonlocal labels or nonlinear charts. A finite box allowed to contain points outside the continuous true range but no exterior stock labels can evade this argument. In the present one-ball stock all labels are inside the ball and a single selected label hits it, so the result emphatically is not a strong-net lower bound.
