# C1: sample-dependent two-sheet hyperboloids, both sheets and infinity

The [uniform ellipsoid bound](../c1-uniform-triaxial-ellipsoids/README.md) also holds on any two-sheet hyperboloid in R³, with completely unrestricted positive semiaxes, frames and centers. For N labelled sites of rational Cartesian bit budget ≤N^C on that surface, the minimum strong-net sizes for all balls satisfy

    Σ_{k=1}^N τ_k = O_C(N L²/J^(1/64)),  L=ceil(log₂(2N)), J=log₂(2L).

Both sheets may be used together. This is not a one-sheet or free 3D theorem. The new issue is a pole at infinity simultaneous with two merging axial radicals. A single signed angular template need not work there. We use an arc-local choice of reciprocal coordinate.

## 1. Normal form

Use the cubic identity of [triaxial §1](../c1-uniform-triaxial-ellipsoids/README.md) with distinct **signed** squared axes a<b<0<c. At a,b,c the cubic has signs +,−,+ on generic points, but after division by λ the quadratic has signs −,+,+. Hence the other two roots satisfy u≤a≤v≤b, with equality allowed by continuity. If the negative axes coincide the surface is rotational and [algebraic separation](../c1-uniform-algebraic-separation/README.md) applies. Put

    x=(v−a)/(b−a),  y=(a−u)/(b−a),  δ²=(b−a)/(c−a)∈(0,1).

Evaluation at the three axes gives, on each fixed octant, the test span

    F=A+B(x−y)+C√(xy)+D φ_{−1}+E φ_{−δ²},
    φ_h=√((1+h x)(1−h y)),     0≤x≤1, y≥0.                                  (1)

Indeed the absolute factors at a,b,c are proportional to √(xy), √((1−x)(1+y)) and √((1−δ²x)(1+δ²y)), while squared norm is constant minus (b−a)(x−y). Zero components can take either sign. The precision argument of triaxial §1 permits a common bounded-degree algebraic realization of polynomial height for all coordinates and parameters. In particular all positive values of the algebraic sample coordinates below and their reciprocals have polynomial log spread. As there, (1) satisfies F_xy=(F_x+F_y)/(2(x+y)).

## 2. A pole-choice lemma for monotone zero arcs

Consider a small rectangular chart with axes possibly reversed, where the test G obeys

    G_st = α G_s + β G_t + γ G

with α,β,γ,α_s,β_t uniformly bounded. Positive coordinates with poles need not include zero; use sampled closed hulls away from poles. As in [principal §3](../c1-principal-curvature-missing-scale/README.md), choose the chart small enough that on every subrectangle the alternating corner sum has modulus ≤M/16, M=sup |G| there. The new γ term costs just ||γ||∞ times the area times M. Likewise the bound on sup |G_t| from a zero on every horizontal line gains only ||γ||∞ times the width times M before absorption. Thus the same three-disjoint-slices contradiction applies. On any subarc of a nonconstant strictly monotone zero graph spanning its bounding rectangle, each of the four edge increments from its adjacent zero corner has sup norm between 7M/16 and M, using the alternating sum from each zero corner. Charts with no interior negative region need no pieces.

Suppose in one axis z>0 (fix the other coordinate w), near z=0, the edge functions take the form

    G(z,w)=A(z,w)+b(w) P_u(z),      P_u(z)=1/(√(z²+u²)+z),      0≤u≤z.             (2)

The case u=0 gives 1/(2z). The regular part A, as a function of z, is a linear combination of fixed jointly analytic families in z and compact parameters, with arbitrary coefficients depending on w and the query. The coefficients need not be bounded. Assume |b(w)|≍b₀ uniformly for all w in the chart, b₀≥0 depending on the test. We work with bounded-complexity semialgebraic data throughout. Restrict to 0<z≤η₀ sufficiently small for the uniform Taylor estimate of [principal §2](../c1-principal-curvature-missing-scale/README.md) for A with constants included. For this estimate define

    U(o,w,h)=max_{1≤i≤d} |∂_z^i A(o,w)| h^i/i!.

The increment sup of A along either orientation from o, for length h in the chart, is comparable to U. This follows by including constants and subtracting the initial value.

At each point (z,w) of the monotone arc choose **regular mode** if U(z,w,z)≥b₀/z, otherwise **pole mode**. This evaluates a jet only; no real extension of the arc by z is required. Cut the graph into intervals of constant mode on both axes, using uniform semialgebraic finiteness. A split of the graph gives boundedly many pieces of the same type after removing bottom rectangles and retaining boundary intervals separately. For regular mode take the fixed sample coordinate X=z; for pole mode take X=1/z, reflecting axes as needed. We claim that on either type, from each fixed starting point, the edge increment sup on each subarc is comparable to a positive power of the oriented X-length with boundedly many switches and a fixed finite menu of powers. Constants multiplying the powers may depend on the starting point and query.

Write s≤T for the two z endpoints of a subarc, w_s,w_T for the other coordinates there. Let K>2 be a sufficiently large fixed constant.

* If T/s≤K, use z=s₀ξ where s₀ is the fixed starting z, so 1/K≤ξ≤K. The pole is now s₀^(−1)/(√(ξ²+(u/s₀)²)+ξ), analytic with compact parameters even when u/s₀→0. In X=1/z use instead ξ=s₀ X. The regular part is also an analytic family on this rescaled segment. The finite-jet increment estimate holds uniformly on the whole segment: for clarity, apply the small-length result first on a fixed sufficiently short initial fraction, and for longer lengths use Gronwall on the derivative vector on the bounded interval for the upper bound; the initial short segment controls all Taylor terms at bounded lengths by a fixed factor. Compactness is needed only on the actual scaled domain 1/K≤ξ≤K, 0≤s₀≤η₀ and 0≤s₀ξ≤η₀ (or 0≤s₀/ξ≤η₀); the functions extend to a neighborhood there. Transforming back multiplies the powers by fixed start-dependent factors.
* If T/s>K in pole mode, use the edge at w_T. On that whole interval the A increment sup from T is at most C U(T,w_T,T)≤C b₀/T. Meanwhile P_u(s)−P_u(T)≍1/s since u≤s. For K large this proves M≍b₀/s, equivalently M≍b₀|ΔX|. Both starting orientations inherit the estimate by the four-edge comparison. Pole mode is impossible when b₀=0.
* If T/s>K in regular mode, use the edge at w_s. Its regular increment sup is at least c U(s,w_s,T−s)≥c(K−1)b₀/s. The pole increment is ≤C b₀/s on **either** edge. Thus for K large it is negligible compared to M and to both actual edge sups. Consequently on the starting edge the actual sup is comparable to U(o,w_o,T−s), for either start o=s or T. If b₀=0 this conclusion is immediate.

This proves the claim since each maximum of Taylor powers has boundedly many switches and the ratio boundary is crossed at most once per fixed start and orientation. On the remaining interval z≥η₀ ordinary compact analytic estimates suffice. The same reasoning applies independently on the other axis, even if both need pole mode.

To see why the claim suffices, the sup of the increment on the starting edge varies continuously with the subarc length and is positive for a nontrivial subarc. Thus across a bounded number of switches the ratio of its values at 0<h₁≤h₂ is bounded below by c(h₁/h₂)^d' and above by C(h₁/h₂)^(1/d') for some fixed d': apply the power bounds at the endpoints of each segment, use continuity at the breaks, and multiply. In particular half-length retention and small-fraction decay hold uniformly. The two starting edges have comparable sups by their common M. This gives the central included rectangle and two-axis power comparison of [principal §4](../c1-principal-curvature-missing-scale/README.md). All clips and order comparisons still have bounded format. Only the fixed two lists z and 1/z are used, not a coordinate list per query. When an axis is bounded below by u>0, the proof works on its closed domain starting at u; on a zero coordinate outside (2) handle the line by interval nets. When 0≤z≤u with u>0 and a radical √(z²+u²), scale by z=uξ instead, using the ordinary compact analytic estimate for ξ∈[0,1].

## 3. Applying the lemma at the two ends

Use the two charging rules of [triaxial §2](../c1-uniform-triaxial-ellipsoids/README.md).

**Corner x+y≤η².** With D₀=x−y, W=x+y and K_h=−W²/[4(φ_h+1+hD₀/2)], use exactly the corner expansion of triaxial §3 with

    16 (K_{−δ²}−K_{−1})/(1−δ²) = W² D₀ + O(W⁴).

The difference quotient extends analytically through δ=1, since K_h is analytic in h throughout [−1,0] near x=y=0. The error and its first angular derivative are uniform by Taylor expansion in W and differentiation in h. Thus the same orders 0,2,4,6 and the same rescaled exceptional charts work. The point x=y=0 is separate.

**Neck η^(−2)≤y≤δ^(−2).** This region occurs only for δ≤η. Set Y=1/√y, x=sin²θ. In YF use Y, Y^(−1)−xY, sin θ, cos θ√(1+Y²) and

    −8[√((1−δ²x)(Y²+δ²))−Y−(δ²/2)(Y^(−1)−xY)]/δ⁴
       = Y^(−3) · 2(1+xY²)² /
         [√((1−δ²x)(1+δ²/Y²))+1+(δ²/2)(Y^(−2)−x)].

The last multiplier is bounded above and below positively with bounded angular derivative for δ≤Y≤η. The same angular dominance argument at orders 1,−1,0,−3 applies. For an exceptional annulus Y=ρt, 1/2≤t≤1, λ=δ/ρ≤t, multiply (1) by ρ². Use s=√x or √(1−x) on the respective half intervals as in triaxial §4. The formerly moving factor is now ρ²√(1−ρ²λ²x)√(1+λ²/t²), uniformly analytic; the other terms and mixed coefficients are unchanged from that proof.

**Far end y≥δ^(−2).** Put t=1/(δ√y)∈(0,1] and G=δt F. Then

    G=Aδt+B(δxt−1/(δt))+C√x+D√(1−x)√(1+δ²t²)
       +Eδ√(1−δ²x)√(1+t²).
    G_xt= [δ²xt G_x + (δ²t²/2)G_t − (δ²t/2)G]/(1+δ²xt²).

The coefficients are regular even at t=0. After x=x(s), the coefficient of G_s is unchanged and those of G_t,G are multiplied by x'(s). In t this is (2) with u=0 and constant b=−2B/δ. The regular terms are uniform analytic families with arbitrary coefficients. In x≤1/2 take s=√x; in x≥1/2 use z=√(1−x). At δ≤1/2 the other radical is uniformly analytic. Otherwise set u=√(1−δ²)/δ and use

    √(1−δ²x)=δ√(z²+u²)=δ(z+u²P_u(z)).

For z≥u this is (2) with |b(t)|=|E|δ²u²√(1+t²)≍|E|δ²u². The remaining terms are uniform analytic functions of z with possibly unbounded coefficients depending on t. For z≤u use z=uξ. Here u≤√3 and the actual domain uξ≤1/√2 keeps the other radical away from its singularity. This also keeps the mixed coefficients and their required derivatives bounded. These coordinates cover the simultaneous degenerations t→0 and δ→1.

**Remainder.** It has y≤η^(−2), x+y≥η²; use t=√y and the same two x substitutions. Equation (3) of triaxial §2 has uniformly bounded coefficients on the indicated compact domain. Only √(1−δ²x) may need the pole-choice argument in z at δ>1/2. Use the same rationalization as above; now |b(t)|=|E|δu²√(1+δ²t²)≍_η |E|δu². The t-axis is ordinary analytic. Values on boundaries of regions can be assigned once.

## 4. Assembly

All ordinary and pole charts can be restricted to a fixed grid of sufficiently small boxes in their original variables (or ξ in the z≤u regime). Choose boxes with a fixed margin away from any remaining denominator zero such as x+y=0 in the remainder. Use the full sampled hull on each positive pole interval, with (2) valid throughout that hull whenever required. Other coordinate clips only restrict the assigned labels. The uniform chart constants used in §2 refer to one-axis families: a divergent coefficient in the transverse variable is harmless because that variable is fixed during each Taylor estimate. For strips the mixed equation itself is uniformly bounded on the full box, regardless of these divergent coefficients. All parameter and chart tests are semialgebraic of bounded format; in particular the mode split is obtained by finitely many fixed jet inequalities. Piecewise axis inversions preserve the order and true membership comparisons as in [principal §4](../c1-principal-curvature-missing-scale/README.md).

For each orientation and coordinate choice use the combined translated lists of [umbilic §3](../c1-umbilic-and-regular-quadrics/README.md) for all occupied boxes. If a reciprocal axis is unbounded over the boxes, normalize each assigned finite coordinate list affinely by its sampled extrema first (constant lists need intervals only); these affine parameters preserve the heights, finite power menu and bounded definability. Every query needs only boundedly many dominant angular traces and boundedly many actual pieces on its exceptional annuli and remaining boxes. All nets use only the original labels. This gives the stated integrated bound independently of the signed axis gaps.
