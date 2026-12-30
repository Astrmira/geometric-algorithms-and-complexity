# A5 phase transition at zero target inner-product threshold

## Statement

For fixed d>=2 and 0<alpha<pi/3, consider smooth (or merely continuous) injective maps of S^{d-1} to a unit Euclidean sphere S^{D-1} with

    sign(Phi(x)·Phi(y)-b)=sign(x·y-cos alpha) for all directions x,y.

Here b is the TARGET inner-product threshold, not the source margin or a physical radius parameter. Let N_alpha=alpha^{-(d-1)} and take alpha->0. The previous A5 result treated b=1/2, giving sharp logarithmic dimension while preserving exact ties. A new asymptotic phase transition holds at b=0:

1. Every fixed 0<b<=1/2 has sharp D=Theta_{d,b}(1+log(1/alpha)). More uniformly for b>0 in that interval,

    D <= C_d min(N_alpha, b^{-2}(1+log N_alpha)),
    D >= c_d max(1+log N_alpha, N_alpha/[1+b N_alpha]).

2. At b=0, the sharp order is D=Theta_d(N_alpha). The same order holds, with constants adjusted, when 0<b<=c/N_alpha for any fixed c. This is a qualitatively different power law from every fixed positive b.

3. Negative b is feasible down to scale -c_d/N_alpha (sufficient), and impossible below scale -C_d/N_alpha (necessary). More precisely for any -c_d/N_alpha<=b<0 our smooth injective construction gives D=Theta_d(N_alpha); for b<-C_d/N_alpha no map into ANY dimension exists. The precise intermediate negative constant is not determined. For the intermediate positive b regime the displayed general lower and upper are not claimed to match.

All upper constructions preserve exact continuum boundary ties. The linear-dimension construction below is a smooth bi-Lipschitz embedding of the scale-truncated chord metric, with constants uniform in its stated b range. This is a general exact threshold conversion theorem, not a change of the original Euclidean navigation threshold 1/2.

## 1. Independent spherical code and rank obstructions

Take a maximal set of unit directions separated by at least 2alpha in geodesic distance (for sufficiently small alpha); the caps of radius 2alpha cover the sphere, so its size m>=c_d N_alpha. This is the standard surface area estimate from integrating sin^{d-2}(t) near zero (for d=2 the circle length version). Any two distinct members are strictly farther than alpha. Their unit images have dot STRICTLY less than b.

For b<=1/2, their mutual distances >=1 and hence ambient volume packing m<=3^D gives D>=log_3 m.

At b<=0, m<=D+1: otherwise there are nonzero real coefficients c_i with sum zero and sum c_i Y_i=0 (D+1 linear constraints). Both positive and negative coefficients occur. Writing the positive-weight sum of vectors equal to the negative-weight sum with signs reversed, their mutual dot is strictly negative by the strict pairwise negative hypothesis, contradicting its equality with the nonnegative squared norm of this common vector. Thus D>=m-1. If b<0, nonnegativity of ||sum Y_i||^2 gives additionally

    0 <= ||sum Y_i||^2 < m + b m(m-1),

so b> -1/(m-1), yielding the necessary negative scale.

For b>=0, use the m by m unit Gram matrix G of these vectors, whose rank <=D and trace m. For any off-diagonal entry g in [-1,b],

    (g+1)(g-b)<=0, hence g^2<=b-(1-b)g.

Since sum of the off-diagonal entries is >=-m (sum of all entries is the squared norm of the vector sum), we obtain

    tr(G^2) <= b m^2 + 2(1-b)m.

Cauchy over the nonzero eigenvalues gives rank(G)>=(tr G)^2/tr(G^2)>=m/[b m+2(1-b)]. This proves the displayed uniform lower, and in particular the linear regime near zero. No deep spherical coding estimate is needed.

## 2. The logarithmic upper with positive b

Use the previous graph-color / low-coherence patch construction with threshold a=cos alpha, chord delta=sqrt(2-2a), radius r=delta/3, maximal r/2-separated net, patch graph adjacency radius delta+2r and degree Delta=O_d(1). The number N of centers now can be bounded sharply N<=C_d N_alpha by disjoint spherical caps of chord radius r/4 (again use the fixed-dimensional surface area estimate).

For target b>0, choose eta=b/(8Delta), beta=eta/4, global squared baseline b0=b-eta>=0, edge block V(x)=(sqrt(eta-beta a),sqrt(beta)x), and the private norm completion. We have L(x)<=Delta||V||^2<=5b/32. As in the previous proof c(x)^2<=(1-b+eta)M, M=Delta+1. Per-patch local squared norm is <=5b/32+(1-b+eta)M<=M. Proper block-conflict coloring with O_d(1) colors and within-color sign codes of coherence tau=eta/(2M) give exactly the same adjacent-patch formulas and a nonadjacent-patch error <=eta/2. The threshold now is b, because b0+eta=b. All the preceding true/tie/miss arguments and the proportional far leakage bound apply verbatim with b replacing 1/2. Code length O_d(b^-2(1+log N)), yielding the stated upper. Smooth weights and private local U_i of the preceding smooth-stable packet may be used. This logarithmic upper is useful for fixed positive b, but degenerates at zero; the next different baseline repairs that.

## 3. Linear-dimension construction including b=0 and small negative b

Use the same patch net and graph. Set lambda=1/8 and choose actual regular simplex unit vectors s_i in R^{N-1}, i=1,...,N, with inner product -1/(N-1) for i!=j. One explicit realization is sqrt(N/(N-1))(e_i-1/N 1) in the codimension-one subspace of R^N. Define

    g=max(b,0), off=lambda/(N-1),
    eta=b-g+off, beta=eta/4,
    baseline feature: (sqrt(g), sqrt(lambda) sum_i w_i(x)s_i).

This is defined for all 0<=b<=1/2 and for negative b>=-off/2, ensuring eta>0. The new baseline dot for x,y is EXACTLY

    g-off + [lambda*N/(N-1)] sum_i w_i(x) w_i(y).

This negative cross-patch baseline is the essential new ingredient. It is not a negative squared coordinate or an indefinite Gram kernel: it is the ordinary positive semidefinite simplex Gram.

Give each patch-graph edge one mutually orthogonal shared block V(x)=(sqrt(eta-beta a),sqrt(beta)x), with coefficient w_i+w_j as before. All blocks are orthogonal to the simplex subspace and first coordinate. Give each patch an independent mutually orthogonal private block c(x) w_i(x) U_i(x) with the private tangent map U_i=(1,(x-c_i)/r)/sqrt(1+||x-c_i||^2/r^2). Use the smooth hats from the prior smooth-stable packet. Set c(x)>0 by exact unit norm completion of the baseline and shared blocks, via division by sum w_i(x)^2. This is valid since baseline squared norm <=g+lambda and shared local energy <=Delta*(5eta/4)<=5lambda/4 (eta<=off, Delta<=N-1). Therefore the missing squared norm is at least 1-g-lambda-5lambda/4>=7/32. All coefficients are continuous and smooth. No sign-code compression is used; the total dimension <=1+(N-1)+(d+1)(N+|E|)=O_d(N_alpha).

Let S=sum_i w_i(x)w_i(y). If x,y satisfy the strict near comparison, all active pairs are same or adjacent. The distinct adjacent weight is 1-S, and shared identical patch contribution at i includes deg(i)*v(x,y), where v=eta+beta(x·y-a)>eta. Since every patch has degree>=1, total shared contribution is at least v. The simplex baseline is at least g-off; all active common private block dots are positive. Thus the full dot >=g-off+v>b, using g-off+eta=b. If x·y=a, all active pairs are distinct adjacent and S=0. Their shared contribution is exactly v=eta, giving EXACT b. If x·y<a, active supports are disjoint, S=0. Let W be the total adjacent pair weight. Then the full dot is exactly g-off+W*v; here v<eta and v>0 (beta=eta/4, a<1). Since W<=1, it is strictly below b. Consequently every directed threshold sign is preserved, including all ties whatsoever, even at b=0 or negative b.

The negative feasibility scale follows from N<=C_d N_alpha: b>=-c_d/N_alpha with sufficiently small c_d ensures b>=-lambda/[2(N-1)]. The necessary scale in section 1 has the same order. This leaves constants at the negative boundary open.

## 4. Smoothness and quantitative stability of the linear construction

For the same private-block argument of the previous smooth-stable packet, both coefficient vectors a_i=w_i(x)c(x), b_i=w_i(y)c(y) have squared norm at least k0=7/32. All distinct private blocks are orthogonal globally, not just on neighboring patches. If sum a_i b_i<=k0/2, their coefficient difference squared is >=k0. Otherwise every shared active patch's inverse coordinate estimate gives ||U_i(x)-U_i(y)||>=||x-y||/(4r), and summing the exact private difference identity yields

    ||Phi(x)-Phi(y)||^2 >= (7/1024) min(1,||x-y||^2/r^2).

For a far pair exact target sign b<=1/2 also gives separation >=1. Smooth hat derivatives O_d(1/r), a positive radicand uniformly bounded below, and the simplex weighted-sum derivative bound sqrt(lambda) sum |Dw_i| give the upper Lipschitz and differential upper O_d(1/r), exactly as in the smooth-stable packet. This proves smooth injective immersion with truncated-distance bi-Lipschitz constants uniform in the considered b. In particular the dimension upper is not achieved through discontinuous hashing.

## 5. Independent exact simplex-baseline controls

The replay uses actual rational unit directions in d=3,4 and two source thresholds (stereographic t=1/4,1/8). For each sphere stock it tests four target thresholds: b=0, b=-lambda/[2(N-1)], b=1/(10N), and b=1/8. It uses explicit simplex Gram arithmetic, rational squared hat weights (the C-infinity argument is independent), rational shared block and private normalization radicals with outward intervals at 2^-100. It verifies exact varying baseline norm, unit completion, every threshold sign, equality and the universal clipped squared-distance lower 7/1024, independently from the sign-code checker.

16 actual threshold banks, 1,184 rational sites counted across banks, and 43,344 unordered geometric pair comparisons (5,104 near, 38,176 far, 64 exact ties), all of which also pass the metric lower certificate. 2,328 shared-patch near, 2,776 disjoint-patch near, 3,472 mixed adjacency far. Output dimensions use the explicit simplex and actual edge blocks. Run node A5-target-threshold-dimension-phase-replay.js and compare data JSON. This finite control does not purport to close the intermediate positive b spherical-code gap or sharp negative cutoff constant.
