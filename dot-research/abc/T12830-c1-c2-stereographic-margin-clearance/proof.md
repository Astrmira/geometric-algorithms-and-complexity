# 237. Stereographic affine-margin and physical radial-clearance bridge

## Exact compact chart
In fixed dimension d>=1, fix any similarity frame x=(p-o)/ell, ell>0, on physical Euclidean labels. Put

  Phi(x)=(2x, |x|²-1)/(1+|x|²) in the unit sphere S^d in R^(d+1).

Write an actual ball in the frame with center c and radius r>0. Its power g(x)=r²-|x-c|² has the exact affine representation

 g(x)/(1+|x|²)= b+w dot Phi(x),
 a=r²-|c|²,   b=(a-1)/2,   w=(c,-(a+1)/2).

Direct calculation gives |w|²-b²=r²>0, so w is nonzero and |b|<|w|. A strict actual ball trace is precisely the positive affine cap trace, and equality is exact at actual ball-boundary labels. The signed hyperplane clearance on the lifted sphere is

 delta(x)=(b+w dot Phi(x))/|w|.

It is the actual Euclidean signed distance of the lifted point to its defining affine hyperplane, not geodesic distance along the sphere.

For use in the general finite-feature palette (packet 236), take positive features 1 and 2+Phi_i(x), i=1,...,d+1. Every feature is in [1,3] on all physical space; the dynamic ratio D is at most 3, independent of data precision, spread, or chosen scale. The coefficient of the constant is b-2 sum_i w_i, and the remaining coefficients are the w_i. Consequently their absolute term sum S obeys

 |w| <= S <= |b|+5 sum_i |w_i| <= (1+5 sqrt(d+1))|w|.

Thus for each actual inside label its relative margin rho=f/S satisfies

 delta/(1+5 sqrt(d+1)) <= rho <= delta.

In particular an arbitrary fixed family of similarity frames on possibly overlapping subsets of a stock, with total incidence Delta N, has the 236 one-net simultaneous affine-clearance envelope with D=3. With sample-density parameter p0, net size O_d(p0 N), every missed cap in each such frame has fewer than

 C_d p0^(-1)(1+ln(2Delta)+ln(1/gamma))

inside labels of lifted hyperplane clearance at least gamma, simultaneously for 0<gamma<=1. Use gamma/(1+5 sqrt(d+1)) in the original relative-margin bound. Closed physical ball boundary labels have zero margin.

The same statement extends to any fixed future-light-cone preserving Lorentz projective frame on S^d. Namely represent x on S^d by (1,x) and let M be an invertible linear map preserving the Lorentz form t²-|x|² and the future light cone. Write M(1,x)=s(1,x'), s>0. The affine query covector L=(b,w) is transformed as L M^(-1); its evaluation on (1,x') is L(1,x)/s, hence signs including equality are preserved exactly. The Lorentzian norm of the covector is preserved, so a proper affine cap remains a proper cap, with orientation as transformed. The shifted features of x' retain ratio at most 3. No classification of all conformal sphere maps is needed for this algebraic class.

## Local physical clearance bound
Now suppose the chart subset lies within physical distance ell of its anchor o, so its normalized coordinates obey |x|<=1. Let a physical ball have radius R_ball>0 and physical inside clearance H(p)=R_ball-|p-c_phys|>0. Write r=R_ball/ell, h=H(p)/ell. For an inside label, |c|<=r+1 and

 g=h(2r-h)>=r h.
 |a+1|=|g-2c dot x+|x|²+1| <= g+2r+4,
 |w|<=|c|+|a+1|/2<=g/2+2r+3.

It follows that

 delta = g/[(1+|x|²)|w|]
       >= g/(g+4r+6)
       >= g/(g+6(r+1))
       >= z/(z+12),       z=h min(r,1).

The final inequality uses r/(r+1)>=min(r,1)/2 and g>=rh. In particular delta>=min(z,1)/13, where in physical units

 z = H(p) min(R_ball,ell)/ell².

This is a genuine clearance bound in a fixed normalized metric frame, independent of bit height. If R_ball>=ell, then z=H(p)/ell. If R_ball<ell, the factor R_ball/ell is necessary to this estimate: a tiny ball may be very small in the chart even at its center. One must not interpret this lemma alone as a simultaneous assertion about all query-adapted frames.

For every local chart with the same incidence condition and every missed ball, the one-net tail bound above thus also controls the number of inside labels with z>=eta, for all 0<eta<=1, using the adjusted constant gamma=eta/13. For charts where all points lie within ell of o, the physical normalization is exact, not a tangent approximation.

## Scope
The feature ratio is uniformly bounded even on arbitrary unbounded real stocks after stereographic mapping. The quantitative physical interpretation is local in ell; a ball much smaller than a fixed chart's radius may have little normalized clearance. A separate multiscale cluster argument is needed to obtain the actual relative radial clearance H/R_ball simultaneously across arbitrary query radii. This is developed in packet 238. Neither statement says that boundary labels (margin zero) are easy to hit, or that full-log-hard unrestricted 3D ball stocks do not exist.

The exact replay checks physical powers, spherical affine evaluations, Lorentz coefficient identity, positive feature ratios, and the local bound by rational squared-distance comparisons. The analytic derivation is the universal argument.
