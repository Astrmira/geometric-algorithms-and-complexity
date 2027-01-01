# Analytic ambient nonfocal patches and a compact smooth-boundary isolated permitted focus with full fixed-radius profile
Status: a boundary mechanism refining T11390 nonfocal tame fixed-radius upper, T11405 osculating focal countermechanism, and T11785 tame flat singleton-fiber construction. The ambient center surface here is genuinely real-algebraic/analytic near its entire used locus. No analytic-flat radial perturbation is used; instead a smooth nonanalytic definable boundary restricts the permitted angular domain. This is not a counterexample to the strictly real-analytic full-rectangular-patch / analytic-boundary version of the conjecture.

## 1. Statements
Let V(v)=((1-v²)/(1+v²),2v/(1+v²)) be the genuine rational unit-circle parametrization. In R³ use the fixed semialgebraic analytic embedded center chart

    C(u,v)=(u,(1+u³)V(v)),   |u|,|v| sufficiently small.

All queried balls below have radius EXACTLY 1.

(A) Any open center patch of this chart permitting arbitrarily small positive u and a fixed open angular neighborhood of v=0 (but not u=0) already attains the full ordinary 3D sharp strong-net profile

    (1+o(1))N (1-exp[-ln(R)/k]), R=N/k→infinity,

and the existing compact critical k/ln R common-stock leading window. At all these allowed centers both principal curvature magnitudes are strictly <1; there is no focal contact there. Thus pointwise nonfocality without compactness / a uniform away-from-focal gap on the actual allowed set is not enough. This does not contradict T11390's compact center hypothesis.

(B) There is also a fixed COMPACT allowed subset of this same analytic center chart, a genuine C∞ regular embedded surface with smooth boundary, definable in R_an,exp, whose only allowed positive PSD-singular focal center is C(0,0), with singleton allowed focal fiber, and which attains the same full sharp radius-one profile. In particular no allowed great-circle focal arc is present. The radial ambient function is exactly 1+u³, analytic and finite-order. The smooth nonanalytic datum is the boundary restricting which centers belong to the carrier.

In both (A),(B) every hard finite witness can have centers arbitrarily near C(0,0), actual distinct data arbitrarily near 0, and every query ball sharing C(0,0) as a common interior point. The ambient chart, allowed set and unit radius are fixed; the finite stock changes as usual. No free C1 polynomial same-stock window or C2 logarithmic-bit claim.

## 2. Actual curvature and compact domain with an isolated allowed focal point
For R(u)=1+u³, parameterizing the circle by angle rather than the equivalent rational parameter has inward normal

    n=(R',-V)/sqrt(1+R'^2),
    kappa_u=-R''/(1+R'^2)^(3/2),
    kappa_v=1/[R sqrt(1+R'^2)].

These are the ordinary first/second-form principal curvatures for a rotational graph with orthogonal longitudinal/circular directions, using S=-dn. At every small positive u, R>1 so 0<kappa_v<1, and kappa_u<0 with |kappa_u|<=6u<1. Hence both signed focal possibilities are excluded. At u=0 the inward curvatures are exactly 0 and 1, inward normal=(0,-V), and actual focal site c+n=0. The Hessian of sphere power on the tangent plane is PSD-singular of rank one and positive longitudinal stiffness there, as in T11665.

For the compact case choose small fixed a>0 with 2a<1/6, and define

    psi(v)= v exp(-1/v²) for v≠0, psi(0)=0,
    D={(u,v):(u-a)²+psi(v)²<=a²},
    S=C(D).

Choose a small enough that the whole D fits in a regular chart of C. Indeed u∈[0,2a], and psi is a smooth odd strictly increasing function, unbounded at infinity, with psi'(v)=exp(-1/v²)(1+2/v²)>0 for v≠0 and all derivatives zero at 0. Thus |v|<=psi^{-1}(a)→0 as a→0. The domain D is compact with smooth boundary: for its boundary equation the u derivative is 2(u-a), nonzero unless u=a, and when u=a we have psi(v)=±a≠0 so its v derivative 2psi psi' is nonzero. Its interior is connected (vertical or horizontal sections and monotonic psi, or use the homeomorphism (u,v)↔(u,psi(v)) to a disk). Only u=0,v=0 satisfies the inequality at u=0. The chart C is regular, injective on the chosen small rectangle, and extends analytically across D; it maps D to a C∞ regular embedded compact surface with boundary. Both C and the ambient cylinder perturbation are semialgebraic/analytic; psi and D are definable in R_an,exp (van den Dries–Macintyre–Marker o-minimality, doi:10.2307/2118545). No analytic boundary claim is made at the tip.

By the exact curvature formulas, all allowed u>0 points in S are nonfocal, and the only allowed positive PSD-singular focal center is C(0,0), whose actual focal site is 0. It is a singleton within the permitted center set. There is NO hidden allowed arc at the boundary; every other point has u>0. The ambient extension DOES have the whole u=0 great-circle fiber, but the allowed set does not. This is the precise distinction from the conjecture for an actual full regular analytic chart.

## 3. Exact unit-ball switch bank with contracted angles
Use the existing Chapter9 switch combinatorics and reciprocal bank implementation of T11665-C1-great-circle-focal-sharp/switch-proof.md, and T11785 §3's angular contraction argument. The source main is paper/geometric-transversals/chapters/09-switch.tex, thm:profile, lem:switch, sec:intervalgeom, sec:switch-groups; b=1. We do not claim its combinatorial sharp bounds as new.

Fix any one finite switch bank (radices, input/output map, distinct group offsets). Write A_z=3^z, B_1=1, B_(i+1)=16 A_(m_i-1)B_i, H_h=1+sum_i A_(h_i)B_i, and H_* the finite maximum across its relevant addresses. For a large integer M put epsilon=1/M, C0=M^4, w_h=C0^(-4H_h), T(v)=sum_i C0^(-3 A_(v_i) B_i). Keep fixed distinct small group offsets b_j and row/query output arguments y=b_j+T(v(h)), s=b_l+T(t), bounded for the entire finite bank. Use contracted unit vectors W_y=V(epsilon y), W_s=V(epsilon s).

Define reciprocal horizontal addresses X=C0^(4H_h), S=L C0^(4H_a) for start a, with L=8. Let q=C0^(-20H_*), actual site and reference cylinder center

    p=(qX, q²X² W_y/2),    bar c=(qS,W_s).

The exact reference radius-one power is

    |bar c-p|²-1 = q² X² f + q⁴ X⁴/4,   x=S/X,
    f=x²-2x + 1-W_y·W_s.                                  (1)

For completeness the angular contraction has not changed the source switch rule. If h<=a, x>=L and f>0. Otherwise Delta=H_h-H_a>=1, x=L C0^(-4Delta)<1, so the negative horizontal magnitude is between x and 2x. For same-group different output at first differing level j with E=A_min(v_j(h),t_j)B_j, the actual dot defect is

    1-W_y·W_s = 2 epsilon² (y-s)² /[(1+epsilon² y²)(1+epsilon² s²)]

and lies within fixed constant factors of C0^(-6E-1/2), since epsilon²=C0^(-1/2). The source gap 6E-4Delta is a nonzero even integer (by the radix level comparisons in T11665 / T11785). Adding 1/2 cannot reverse its sign. Equal output defect is zero; different groups have defect at least c C0^(-1/2) and thus dominate the possible positive threshold <=2L C0^-4. Consequently for all sufficiently large M, the finite intended exact switch signs are realized by f, with |f|>=c0 C0^(-4H_*) for a fixed c0>0. In (1), q⁴ X⁴/4<= C0^(-64H_*)/4, whereas the leading term absolute magnitude is >=c0 C0^(-44H_*), since X>=1. Thus reference physical powers have the same signs with margin >=c1 C0^(-44H_*) for all large M.

Now use ACTUAL allowed centers

    c=(u,(1+u³)W_s),   u=qS>0.

This is exactly the fixed analytic ambient chart at v=epsilon s, no approximation of radii. Since u<=L C0^(-16H_*), radial center displacement is u³<=L³ C0^(-48H_*). The exact power change from bar c is bounded by 2||bar c-p|| u³+u^6; centers/sites bounded, so it is O(C0^(-48H_*)), strictly smaller than the certified reference margin for sufficiently large M. All physical switch signs therefore survive. All finite query centers are admitted in the open patch (A) for large M, since u>0 and v→0.

## 4. Every bank also lies inside the fixed smooth-boundary compact carrier
For the compact D of §2 we need psi(v)² <=2 a u-u². We have 0<u<=a for large M, and u>=L C0^(-20H_*). Also |v|<=C_2/M for a constant C_2 fixed by the finite offsets; hence

    psi(v)² <= C_2² M^-2 exp(-2M²/C_2²)

(with zero at v=0). This decays faster than every inverse power of M, whereas a u>=a L M^(-80H_*) is polynomial for the fixed finite bank. Thus for all large M, psi(v)²<a u<=2 a u-u², and every genuine switch query center lies strictly in the allowed interior. The axis point u=0 is never a query center in the hard finite witness; it is only the focal limit. All data p→0 and centers c→C(0,0), so desired localization/common interior point follows. The new flatness is exclusively in the **boundary admission inequality**, not in the radial sphere-power perturbation, which has finite analytic order three.

The same source dense/sparse finite switch banks as T11665/T11785, including arbitrarily many isolated groups, replication and filler, are therefore exact on this one fixed compact S. Distinct row addresses/group vectors give distinct actual sites. Finite strict replication can remain close to 0; filler labels can be taken on the axis at negative x, where ((u-x)²+(1+u³)²-1)>0. Thus exact N,k rounding works as in the source, and its entire sharp b=1 pointwise lower and compact critical window transfer. General ordinary-ball upper applies by restriction. This completes both statements.

## 5. Scope and prior mechanisms
T11405 previously transferred a reference-cylinder/tube bank through a second-order matching great-circle arc actually included in the center locus; T11665 permits arbitrary positive transverse coefficient on an allowed great-circle fiber. T11785 gave a tame C∞ nonanalytic *ambient* radial perturbation with singleton focal fibers at fixed allowed angular chart. Here the ambient cylindrical perturbation 1+u³ is analytic finite-order in the transverse u direction, and the smooth nonanalytic boundary selects only one actual focal center; this is different from claiming finite-order angular defect at an interior focal singleton suffices. The allowable centers lie on the approaching analytic sheet with nonfocal interior. Compactness alone does not rescue a necessity conjecture if arbitrary tame smooth-boundary subsets of an analytic surface are allowed. If the intended conjecture requires a full regular analytic surface patch across every focal point or analytic boundary, this construction is outside those hypotheses and those versions remain open. In particular it is not a semialgebraic carrier counterexample: the compact admission domain uses exp. The open nonfocal statement uses a semialgebraic chart and is simpler. The lower-bound table and leading profile are existing main Chapter9 results; this note gives an additional geometric admission/error mechanism and sharp scope correction, not new combinatorial estimates.

## Native control
The independent script uses exact BigInt dyadic and rational arithmetic for actual radius-one powers at the analytic center C(u,v)=(u,(1+u³)V(v)), two finite contracted switch depths with distinct output groups. It verifies both reference and actual physical signs, common interior point, and the smooth-boundary admission inequality with a purely exact exponential-versus-dyadic certificate: for |v|<=1/M, psi(v)²<=2^(-2M²-2log2 M) < a*u. No approximation of the nonrational boundary or of the true query radius; only a proven sufficient admission inequality. Very high bit heights are deliberate and not a C2 precision result.
