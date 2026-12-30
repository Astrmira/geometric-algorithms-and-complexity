# C1: full-dimensional sharp threshold profile locally on hypersurfaces

This extends the three-dimensional nonumbilic focal-ball transfer to every fixed ambient dimension d>=3. Its key is that an angular moment curve needs one fewer explicit tangent coordinate than a Fourier curve: a quadratic coordinate supplies its leading even degree, and exact Hermite remainder subtraction gives the required double roots.

## 1. Statement and imported lower table

Write

  b=floor((d+1)/2)-1 >= 1.

Fix a C² regular embedded hypersurface S in Euclidean R^d, an open relative neighborhood U of a point o, and a positive query-position tolerance eta.

* If d=2b+1 is odd and o is nonumbilic (not all signed principal curvatures equal), there is a prescribed focal ball B0 tangent at o such that all the lower bounds below occur on finite sites in U using actual balls with centers and radii within eta of B0, all sharing its center c0.
* If d=2b+2 is even, no nonumbilic assumption is needed. For **any prescribed radius R0>0**, there is a normal center c0 of a radius-R0 ball tangent at o such that all the same lower bounds occur using actual balls of exactly radius R0, with centers within eta of c0 and all containing c0.

Define H_local(N,r) as the supremum of the minimum number of actual stock marks needed to hit all the allowed local balls containing at least r stock labels among N distinct sites in U; define F_local(epsilon) analogously by density epsilon and arbitrary finite stocks. For each fixed d, as R=N/r->infinity, the local sharp profile is

  H_local(N,r)=(1+o(1)) N(1-exp(-b ln R/r)),
  F_local(1/R)~b R ln R.

A single N-site local sample attains the displayed H lower profile simultaneously on any compact subinterval of 0<r/(b ln R)<infinity.

These are precisely the unrestricted ambient ball profiles from the current main monograph `paper/geometric-transversals/chapters/09-switch.tex`, Theorem `thm:profile` (Threshold profile). This packet imports its established combinatorial lower table and unrestricted upper bound; it does not reprove its probabilistic switch estimates. We prove a new exact local geometric realization of *all its finite lower tables*, including the critical-window construction selecting any b from g independently addressed groups. The resulting unrestricted upper follows immediately by inclusion of allowed local balls in all ambient balls.

The statement does not claim uniformity in a changing dimension or surface, polynomial coordinate precision, or the free one-stock C1 problem over the whole polynomial window. It also does not make the odd-ambient lower exactly fixed-radius.

## 2. The precise finite table to transfer

Main `09-switch.tex`, Section "An exact geometric implementation" (sec:intervalgeom), uses a sufficiently large base C0, a finite digit address h, numbers

  A_z=3^z, B_1=1, B_{i+1}=16 A_{m_i-1} B_i,
  H_h=1+sum_i A_{h_i}B_i, w_h=C0^(-4H_h),
  Y(v)=sum_i C0^(-3 A_{v_i}B_i).

A query with common input a has u=w_a/16 and A=2u/(1+b u²). There are g groups, with up to b selected by a query and an independent output target for each selected group. In the main dense proof g=b and every group selected; the critical proof allows arbitrary g>=b and any b selected. The local coordinate within group j is y=Y(v(h)), where v(h) is the switch-table output word for that stock label. The selected group's target is s=Y(t_j). Main geometry gives the test

  U < 2(w_h/A)-(w_h/A)²,

where on the selected group U is nonnegative and comparable to (y-s)², uniformly in labels and query, and U=0 when y=s. For nonselected groups U has a positive fixed lower bound. Because h<=a gives w_h/A>2, and h>a gives w_h/A<1 with enormous strict digit exponent gaps, the comparison is unaltered by any fixed positive lower/upper multiplicative constants in the squared angular differences. Likewise all nonselected groups are excluded when C0 is large.

Specifically for h>a at highest differing input digit i, put z=h_i>a_i and Delta=H_h-H_a, with 0.6 A_z B_i<Delta<1.1 A_z B_i. Then w_h/A is between 8 C0^(-4Delta) and 16 C0^(-4Delta). At the lowest differing output digit j', the absolute angular difference is within a fixed factor of C0^(-3E), E=A_min(v_{j'},t_{j'}) B_{j'}. The inequality is equivalent to 3E>2Delta: when j'<i the smaller scale makes it false, when j'>i the larger scale makes it true, and when equal levels the bounds 3E>=3 A_z B_i or 3E<=A_z B_i give an absolute gap. Equality of output words gives U=0. This is precisely the existing collecting rule; larger C0 absorbs our uniform constants. The multi-group construction in main sec:switch-groups uses the same tests, with fixed positive separation of groups and no hits from nonselected groups.

Choose distinct positive base scalar coordinates t_g in [1,2] for the g groups, with fixed positive separation before choosing C0. Replace each group's angular site by scalar t=t_g+Y(v(h)). For a selected group, its target scalar is s_j=t_g+Y(t_j). For sufficiently large C0 all t,s are in [1,3] and the fixed group separation persists. Thus t-s_j=y-s in the matched group. Our goal is to implement exactly the same U comparison using the surface's local quadratic pencil.

## 3. Local hypersurface power pencil

Put o at zero with principal tangent coordinates X_1,...,X_{d-1} and normal Z=f(X). With signed principal curvatures kappa_i,

  f(X)=sum_i kappa_i X_i²/2+o(||X||²).

Given finitely many tangent stock labels z and strict tests

  Q_T(z)+L·z+C<0,
  Q_T(z)=sum_i (1-T kappa_i) z_i²,

each is exactly reproducible for sufficiently small common epsilon on the actual surface labels (epsilon z,f(epsilon z)). Use center (-epsilon L/2,T) and squared radius ||c||²-epsilon² C. If T is nonzero the radius is positive for small epsilon. The actual power divided by epsilon² tends to the displayed test uniformly over the finite table. In the fixed-radius variant T=R0>0, instead set normal center T_epsilon=R0+epsilon² (C-||L/2||²)/(2R0) and actual radius exactly R0. Then the same normalized limit holds. For T in a small neighborhood of a prescribed positive focal value, centers and radii as well as their limiting normal values can be made arbitrarily near the focal ball, with its center a common strict interior point.

We can choose arbitrarily severe but fixed common tangent anisotropic coordinate scales depending on the finite table before this final epsilon scaling.

## 4. Moment curve and Hermite division

For distinct selected scalar targets s_1,...,s_b put the monic degree-2b polynomial

  P_s(t)=prod_{j=1}^b (t-s_j)².

For any polynomial q(t), its remainder rem_s(q) on division by P_s has degree <=2b-1 and is exactly its Hermite interpolation of values and first derivatives at these targets. In particular q-rem_s(q) vanishes to order at least two at each target.

Let the angular tangent label coordinates be alpha_j t^j on one principal axis per j. The angular part of Q_T is

  q_T(t)=sum_j alpha_j² (1-T kappa_j) t^(2j).

On division by P_s, terms with j<b have zero quotient, the j=b term has quotient exactly its scalar coefficient, and the terms j>b have polynomial quotients of degree 2j-2b. These latter quotients have coefficients uniformly bounded for target scalars in [1,3]: ordinary monic polynomial division is polynomial-continuous in the coefficients of P_s, which lie in a fixed compact set. Thus they are bounded uniformly for t in [0,3], even at repeated-target limits (our actual selected groups have distinct targets).

## 5. Odd ambient dimension: quadratic supplies missing top coordinate

There are 2b tangent axes. Reserve one physical principal axis x and use the remaining 2b-1 axes for angular indices j=1,...,2b-1. Orient the normal and set x to a principal direction such that kappa_x>0 and there is another principal direction with kappa_b<kappa_x; assign that direction to angular index j=b. This is possible at a nonumbilic point by selecting a nonzero principal curvature of maximum absolute value and orienting it positively, breaking multiplicity ties as necessary. Put T0=1/kappa_x>0. In a fixed small interval [T0-d0,T0] the coefficient q_b(T)=1-T kappa_b is bounded below by a positive constant, and all coefficients q_j(T) are bounded.

Take alpha_b=1. The scales for j<b may be arbitrary positive constants because their terms contribute no quotient. Choose the scales alpha_j for j>b sufficiently small, using the uniform monic-division quotient bounds from section 4, that the sum of their absolute quotient contributions is at most half the minimum of q_b(T). Thus

  U_T(t) = q_T(t)-rem_s(q_T)(t) = P_s(t) K_T(t),

where K_T(t) is between two fixed positive constants for all selected target lists and t in [0,3], T in this interval. Let C_T=U_T(0)=P_s(0)K_T(0)>0. It also has fixed positive lower and upper bounds since all s_j are in [1,3]. These bounds are independent of the digit base, which may now be chosen to achieve the strict switch comparisons.

The coordinate alpha_x w_h is the actual tangent horizontal label. Choose one common alpha_x sufficiently large after the finite horizontal A values are fixed. For every query solve

  alpha_x²(1-T kappa_x) / C_T = 1/A²

for T in [T0-d0,T0), possible by the intermediate value theorem: the ratio is zero at T0, positive at T0-d0, and grows arbitrarily there with common alpha_x. The denominator stays positive throughout; choose alpha_x large enough for the smallest finite A and all finite target lists. T can be chosen in the interior, and d0 can be arbitrarily small before all choices, so all actual normal centers are near the same focal value.

Choose the normalized horizontal linear term to be -2(w_h/A). Choose the angular linear coefficients and constant to subtract the polynomial rem_s(q_T); its degree <=2b-1, so all its nonconstant monomials are available among the angular tangent coordinates, with constant -rem_s(q_T)(0)=C_T. Divide the resulting pencil test by C_T>0. It is exactly

  (w_h/A)²-2(w_h/A)+U_T(t)/C_T < 0.

On a selected group U_T/C_T is comparable to the squared matching scalar difference: the other b-1 target factors are bounded above and below by nonzero constants due to fixed group separation, and K_T/C_T is uniformly positive and bounded. On nonselected groups it is bounded below by a positive constant. The equality case is exact. The main strict switch comparisons from section 2 therefore hold. This gives the entire finite lower table on one tangent stock for the common anisotropy, with an independent query for every input and target list. Apply section 3 with T near T0 to put the table on the actual hypersurface inside U with all balls near its focal ball and sharing c0.

## 6. Even ambient dimension: full angular degree available and fixed radius

There are 2b+1 tangent axes, one horizontal x and angular indices j=1,...,2b. Fix the desired actual radius R0>0. Orient the normal so that some principal kappa_x<=0 (always possible, including zero), and use x as that axis. With T=R0 the horizontal coefficient q_x=1-R0 kappa_x>=1 is positive. No other curvature sign restriction is needed.

Set alpha_x=1. For each query's A choose the desired common constant C=q_x A²>0. Let C_min be the minimum over the finite query table. Choose all angular scales alpha_j sufficiently small that the quotient K(t) in

  q_T(t)-rem_s(q_T)(t)=P_s(t) K(t)

has absolute value at most C_min/(8 max_s P_s(0)), uniformly over the finite or interval-constrained selected target lists and all t in [0,3]. This follows from the monic-division bounds; each quadratic coefficient tends to zero with its scale. Unlike odd ambient dimension, the explicit angular coordinate t^(2b) is available among the linear features.

For each query set

  lambda=C/P_s(0)-K(0)>0,
  U(t)=lambda P_s(t)+q_T(t)-rem_s(q_T)(t).

Now U(0)=C exactly, and

  U(t)/C = [P_s(t)/P_s(0)] [1+(K(t)-K(0)) P_s(0)/C].

The bracket is between 3/4 and 5/4 by the chosen angular scaling. The angular polynomial correction lambda P_s-rem_s(q_T) has degree <=2b, hence can be implemented by the angular linear coefficients and common constant. Take the horizontal linear coefficient -2C/A and divide the whole test by C. This again gives exactly the normalized test from section 5, with the same uniform squared-distance and nonselected-group comparability. These comparison constants do not depend on the tiny angular scales (which can be chosen after the digital base), so there is no circular choice of base.

Apply the fixed-radius version of section 3 with T=R0. All actual balls have exactly the prescribed radius, centers arbitrarily near c0=(0,...,0,R0), and contain c0. The entire finite lower table, including group choice, is preserved.

## 7. Transferring the exact leading profile

The proof of main Thm thm:profile uses exactly the preceding dense b-independent-table implementation for its leading F term, and the selectable b-of-g-group version in its critical compact window. Our construction preserves each such finite table exactly, with the same number of stock labels and the same permitted query choices. Copies produced by the main proof's extra digit are part of the same finite table. Any extra equal-clone or padding operations in that proof can be performed on the tangent stock before the final surface scaling: perturb clones within the finite strict margins, and put spare labels outside the finitely many tests (large horizontal values suffice because their quadratic coefficient is positive). All remain in the desired surface neighborhood after shrinking.

Therefore every asymptotic lower bound supplied by these constructions transfers without any degradation of the leading term, simultaneously when the main theorem uses one table for its compact critical interval. For the regime of thresholds far above the critical range its same dense constructions and cloning argument apply, and below the critical range its main monotonic argument from the compact critical interval applies. At fixed ambient dimension b, R=N/r->infinity forces N->infinity, so no additional bounded-N/b dimension-uniform construction is needed for our stated limit. The upper bounds follow from the existing unrestricted ambient theorem. This proves the announced local profile, with exactly the restrictions and quantifiers stated in section 1.

## 8. Independent exact controls

The companion replay uses actual finite switch tables of the specified form with selectable groups, exact monic polynomial division, and convex quadratic pencil parameters. It checks every repeated-target value and derivative, strict signs for both selected and nonselected groups, and the original literal collecting rule on all used labels. It then realizes actual physical balls on rational polynomial hypersurface graphs, checking strict powers after common scaling, actual fixed radii in even dimensions, and common focal-center containment. The imported large-table probabilistic lower theorem is not being numerically rederived; the replay checks the new geometric transfer independently.
