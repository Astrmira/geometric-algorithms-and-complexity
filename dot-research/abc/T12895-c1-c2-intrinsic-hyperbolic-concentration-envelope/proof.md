# 241. Möbius-invariant hyperbolic concentration envelope for ordinary ball strong nets

## Theorem
Let P be N finite physical labels in fixed Euclidean dimension d, and 0<p<=1. There is one set S of O_d(pN) physical labels (capped at N) such that for every positive-radius actual ordinary open or closed ball B missed by S, every strict internal point y of B (not necessarily a label), and every L>=0,

  #{ x in P intersect int(B) : d_B(x,y)<=L }
         < C_d p^(-1)(1+L).                               (1)

Here d_B is the hyperbolic distance in the Poincare metric of the actual ball:
 cosh d_B(x,y)=1+2 r_B² |x-y|²/(g_x g_y),
 g_x=r_B²-|x-c_B|², g_y=r_B²-|y-c_B|².
It is intrinsic to the ball, not distance in the generating physical ambient hyperbolic space. Actual closed boundary labels are not at finite Poincare distance and are not counted.

The same S as in the relative radial-clearance envelope 238 works, after enlarging its dimension-only constants. Thus (1) is simultaneous over the query ball, its radius, the hyperbolic center chosen arbitrarily inside it, and the whole continuum of hyperbolic radii. There is no bit-height, scale-spread, distribution, normal-direction, or sample general-position assumption. The condition (1) is Möbius-invariant under any transformation taking a considered ball interior onto a bounded ordinary ball interior, by the exact invariant in packet 240.

## Proof by a contained enlarged subball
Normalize B by a similarity to the open unit ball. Let y be internal, rho=|y|<1, and L>0. Write

 T=sinh²(L/2), K=sqrt(T(T+1))=sinh(L)/2,
 A=T(1-rho²).

The closed Poincare ball of center y and hyperbolic radius L is given by

 |x-y|² <= T(1-|x|²)(1-rho²).

Completing the Euclidean square shows that this set C is the closed Euclidean ball with center z and radius s given by

 z=y/(1+A),
 s=K(1-rho²)/(1+A).

It is strictly contained in B. More precisely, its Euclidean gap to the outer unit sphere is

 1-|z|-s
 = (1-rho)[1+(T-K)(1+rho)]/(1+A).

Since T-K<0 and rho<1, the bracket is at least

 1+2(T-K) = (sqrt(T+1)-sqrt(T))² = exp(-L).

Consequently

 (1-|z|-s)/s >= exp(-L)/[K(1+rho)]
              >= exp(-L)/sinh L
              >2 exp(-2L).                                (2)

This uniform bound holds even when the hyperbolic center y tends arbitrarily close to the outer sphere. No assumption about its Euclidean clearance is made.

Take the ordinary open ball C' with center z and radius (1+exp(-2L))s. By (2) its closure lies strictly inside B. All labels of C have relative inward radial clearance in C' at least

 eta_L = exp(-2L)/(1+exp(-2L)).

Thus the missed query B contains a missed ordinary subball C', in which every label counted on the left of (1) is eta_L-deep. Apply the single physical-label net from 238 to this C' and its eta_L, obtaining

 count < C_d p^(-1)[1+ln(1/eta_L)]
       = C_d p^(-1)[1+ln(1+exp(2L))]
       <= C'_d p^(-1)(1+L).

This argument is uniform over all y,L simultaneously because the 238 property is uniform over all original ordinary balls and all relative radial margins. It neither constructs a separate net per hyperbolic center nor assumes any sampling consistency between different Möbius frames. For L=0 the singleton hyperbolic ball is contained in every positive-radius hyperbolic ball of the same center, so let L decrease to zero in the bound; this handles coincident physical labels as well. A closed outer query B also contains the open C' constructed strictly inside its interior, so the same missed implication is valid.

## Consequences
1. Any subset of k strict inside labels of a missed ball having hyperbolic diameter at most L is contained in a hyperbolic ball of radius L centered at any one of these labels; it is likewise bounded by the right side of (1). Consequently the exact same order O_d(min{N,(N/k)(1+L)}) suffices to hit all ordinary balls possessing k labels inside an arbitrary internal hyperbolic ball of radius L, or k labels of hyperbolic diameter <=L. This is a coordinate-independent version of the physical robust-core net. Intersect it with the usual unrestricted bounded-VC bound if stronger.

2. Define the arbitrary-hyperbolic-center profile by replacing the concentric eta-core condition of 239 with "some internal hyperbolic ball of radius L contains k labels", where L>0. A concentric relative Euclidean core of radial clearance eta in B is a Poincare ball centered at the Euclidean ball center, with hyperbolic radius exactly ln((2-eta)/eta). Given L choose eta=2/(exp(L)+1); its profile lower from 239 therefore transfers unchanged, since 1+ln(1/eta) is comparable to 1+L for L>0. Hence:
- in d=1,2 the hyperbolic profile is Theta_d(R);
- in fixed d>=4 it is Theta_d(R min{k,1+ln R,1+L});
- in d=3 the proved lower is Omega(R min{k,1+ln R,sqrt(1+L)}) and the proved upper is O(R min{k,1+ln R,1+L}).
L=0 with distinct stocks and k>1 is excluded from this lower for the same singleton-core reason as eta=1. The square-root upper in dimension three, even for the concentric version, remains a conjecture in 239's separate discovery note, not a theorem.

3. A new intrinsic inverse for any full-log-hard k-heavy ordinary ball family. Suppose the required number of labels is at least c R ln R, R=N/k->infinity. Take p=L_R/k where L_R->infinity and L_R=o(ln R). Removing traces hit by S costs only O_d(R L_R)=o(R ln R), leaving a full-log-hard residual. For each missed B of this residual and every internal y,L,

 #{ hits at Poincare distance <=L from y }/|B intersect P|
       < C_d (1+L)/L_R.

Thus any hyperbolic ball of radius o(L_R) in any of the true query balls contains only o(1) fraction of that ball's labels, uniformly over all hyperbolic centers and gauges. In the open convention all hit labels have finite hyperbolic distance. A greedy maximal set of pairwise hyperbolic distance >L among its actual hits therefore has at least c_d |B intersect P| p/(1+L) elements, because its closed L-neighborhoods cover all hits and (1) bounds each covering count. For closed balls the same packing statement applies to their strict-inside labels, with that actual count in place of |B intersect P|. This proves a genuine intrinsic hyperbolic spread requirement, but only linear logarithmic scale as an unconditional consequence. The fixed physical Pach-Tardos geometry in 240 has a much stronger quadratic logarithmic spread cost for many layers; a universal quadratic law is open.

## Exact controls
The replay parametrizes T by positive rational sinh-half-angle variables of the form T=t²/(1-t²) with rational 0<t<1, so sqrt(T(T+1))=t/(1-t²) is rational. Then exp(-L)=(1-t)/(1+t) and exp(-2L) is rational, enabling an exact check of the completed-square formula and the enlarged physical subball strict containment without transcendental arithmetic. Arbitrary-center y values include points extremely close to the true outer sphere and heavily anisotropic rational orientations. The replay verifies every represented inner sample label lies within the enlarged ball's real eta_L-core. The analytical proof of (2) and the imported 238 margin-net theorem give the universal result; the replay is not a simulation of the hitting-set existence proof.
