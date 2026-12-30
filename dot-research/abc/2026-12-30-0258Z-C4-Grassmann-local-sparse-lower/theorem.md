# Local sparse-palette obstruction for both-eigenvalue subspaces of arbitrary multiplicity

## Statement and scope

Fix d>=3 and 1<=k<d, let l=d-k, and consider translates of normalized ellipsoids with quadratic forms
    Q_U = a I + (b-a) P_U,   0<a<b,
where the actual allowed k-dimensional subspaces U belong to a finite palette in the real Grassmannian. Distance between subspaces may be measured by operator norm of projector difference (locally comparable to principal-angle cap size).

For every fixed gamma>0 and small epsilon, there are finite actual palettes S_epsilon with each subspace within O(gamma sqrt(epsilon)) projector distance of a fixed U0 and finite stocks satisfying
    H_epsilon(S_epsilon) >= Omega_{a,b,d,k,gamma}(epsilon^{-(d-2)/4}).
The sqrt-epsilon packing number of these actual palettes is O(1) for any fixed scale factor, and is 1 if gamma is chosen small enough for that factor. The palette is allowed to depend on epsilon. This extends the rank-one local sparse obstruction to every eigenvalue multiplicity; the exponent d-2 refers to the rank-one rotation-pair family below, not the full Grassmann manifold dimension k(d-k). No matching upper for arbitrary k or assertion of the full dimension exponent is claimed.

## Rank-one rotation family and exact norm gap

Fix complementary orthogonal subspaces U0 and W0, dim U0=k, dim W0=l. For unit vectors u in U0 and w in W0 define
    E(u,w)=cos(theta) u+sin(theta) w,
    U(u,w)=(U0 intersect u^perp) direct-sum span(E(u,w)).
This is a rotation in the single plane span(u,w), leaving the other k-1 directions unchanged. Its projector differs from P_U0 by operator norm sin(theta); this follows from the 2x2 rotation block. It is the graph of tan(theta) w u^T over U0, so the resulting subspaces are distinct for distinct ordered pairs (u,w) in positive hemispherical patches (simultaneous sign reversal is excluded).

Choose alpha-separated azimuth packs A in a fixed small patch of S^(k-1) and B in a fixed small patch of S^(l-1), each with all mutual inner products nonnegative. The sizes are Omega_k(alpha^{-(k-1)}) and Omega_l(alpha^{-(l-1)}), by a grid in a bi-Lipschitz spherical chart (one unit sign if dimension zero). Index all product pairs i=(u_i,w_i), and let actual palette consist of U_i=U(u_i,w_i). For the site ray choose unit v_i=(u_i+w_i)/sqrt(2).

The projection norm at U_j is, with A_ij=u_i dot u_j, B_ij=w_i dot w_j,
    ||P_{U_j} v_i||²
      = (1-A_ij²)/2 + (cos(theta) A_ij+sin(theta) B_ij)^2/2.
The own-axis value is 1/2+sin(theta)cos(theta). Their exact difference is
    sin(theta)cos(theta)(1-A_ij B_ij)
      + sin²(theta)(A_ij²-B_ij²)/2.
Since (1-AB)^2-(A-B)^2=(1-A²)(1-B²)>=0, |A-B|<=1-AB for |A|,|B|<=1; hence |A²-B²|<=2(1-AB). Thus the difference is at least
    sin(theta)(cos(theta)-sin(theta))(1-A_ij B_ij).
For distinct product pairs, one spherical separation is at least alpha, the other inner product is nonnegative and <=1, so A_ij B_ij<=cos(alpha). For small theta,alpha the gap in the squared projection is at least theta alpha²/16.

Put theta=gamma sqrt(epsilon), alpha=K epsilon^{1/4}, with fixed K sufficiently large that (b-a) gamma K²/16 > 4 b. Let
    M=a+(b-a)(1/2+sin(theta)cos(theta))
be the own squared norm of v_i in Q_{U_i}. The other-axis squared norms are at most M-g with g=(b-a)theta alpha²/16>4b epsilon. For small epsilon we have positive M-g, M<=b, and
    M/(M-g) > 1+4epsilon > (1+epsilon)^2.
Choose the common radius rho in the nonempty strict interval
    (1+epsilon)^2/M < rho² < 1/(M-g).
The stock puts +/-rho v_i for each product pair.

Any substock of at most m-1 points omits an entire target pair i (m=|A|*|B|). In the actual allowed body Q_{U_i}, all remaining points then fit strictly centered, by the uniform other-axis norm bound. The full stock at every actual U_i contains its own antipodal pair whose average translated squared distance is rho²M+z^TQ_{U_i}z>(1+epsilon)^2, so fails every enlarged allowed shape. Hence H_epsilon>=m=Omega(alpha^{-(d-2)})=Omega(epsilon^{-(d-2)/4}). Subspaces all within sin(theta) of U0, so their pairwise projector distance <=2sin(theta); compact local packing gives the claimed bounded-scale packing (and choosing gamma small gives one).

No guard subspaces, extra orientations, or common-center assumptions beyond the verified centered fit are used. This is not a statement for fixed S as epsilon varies, nor does it identify the full Grassmann manifold local-cap worst-case exponent, which remains separate.

## Exact rational physical controls

The replay uses positive rational stereographic azimuth grids in the two orthogonal subspaces, with (k,l)=(2,2),(2,3),(3,3), and rational latitude from Pythagorean t=1/20000. Use unnormalized rational v_i=u_i+w_i, whose squared length is 2, and adjust the common radius interval accordingly. It builds the actual rotated projector via its defining orthogonal directions, and computes its literal action on each site ray, checking equality with the projection formula. Pairwise projector distance is at most 2sin(theta)<sqrt(epsilon) for epsilon=10^-7, giving packing 1. Rational own and maximum-other squared norm, exact nonempty radius interval, rational radius choice, all actual other-site strict fits and own antipodal translation obstructions are checked. The finite controls are independent of the asymptotic product packing argument.

