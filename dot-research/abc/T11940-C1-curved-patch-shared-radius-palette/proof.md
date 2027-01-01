# C1: shared start-index physical radii on arbitrary curved C² center patches

This strengthens curved-center realizations 177 and 206–207 in two ways: the exact radius can be chosen independently of the switch output, and arbitrarily many angularly separated copies in the same chart use the **same** radius palette. It gives a genuine finite-palette extremal lower on every nonflat patch and reduces the palette exponent in the fixed-law theorems from 2 to 1. A subsequent packet will address the leading coefficient of this palette phase where the geometry also supplies a sharp upper. This packet does not claim that coefficient in general.

## 1. Statements

Let Σ contain a regular nonflat C² patch and let U be an arbitrarily small open neighborhood of a nonflat point c₀ in that patch. Let J be any open positive-radius interval. With N distinct ordinary physical data points, integer heavy threshold 1≤k≤N, R=N/k, and integer palette budget M≥1, the maximum cost over such stocks and choices of at most M radii in J and centers in Σ∩U has the lower
\[
                  c R\min\{k,\ln(2+R),\ln(2+M)\}.                \tag{1}
\]
Here c>0 can be chosen absolute; how small the physical construction and how large the necessary coordinate precision are may depend on Σ,U,J,N,k,M. The family used is finite, with all true strict sphere signs and a palette of **actual exactly equal** radii for all output queries at a given start. No bit bound is asserted.

This lower and the unrestricted sharp profile give full logarithmic order on every nonflat center patch with an arbitrary polynomial growing palette. In the sphere situation, (1) extends the already known palette lower 178 to arbitrary curved patches; under the tame uniformly safe hypotheses of 196 the matching upper has an additional sublogarithmic term and the same log-palette term (for polynomial palettes their orders agree). No claim of a matching Θ upper for arbitrary non-tame surfaces or all subpolynomial palettes is made.

For the fixed-law constructions 206–207, one may arrange a common palette of at most \(R^{1+o(1)}\) distinct radii at each attaining scale, instead of its previously proved \(R^{2+o(1)}\). The same zero-dimensional law construction, deterministic prefixes and all the threshold/critical-window quantifiers of 206–207 remain valid, by choosing local profiles and exposures as below. This is an existence refinement, not a statement that an arbitrary law already built in 206/207 automatically has smaller palettes.

## 2. Exact radius inversion on a local nonflat chart

Use the oblique root pair (p,c) and local xyz frame of 206 §2. The signed normal direction is the y-axis, the x tangent has positive signed curvature \(\kappa=f_{AA}(0,0)>0\), and the nonzero tangential part of p−c lies along z. Write \(p=(0,dV(\theta_p))\), where \(V(\theta)=(\cos\theta,\sin\theta)\), \(d>0\), and take a sufficiently small angular interval I about the actual oblique angle with cosθ>0. In addition to the conditions of 206, choose the root d in J (with room on both sides) and the small nonzero oblique angle so
\[
                        1-d\kappa/\cos\theta_p\ne0 .
\]
This is always possible: d ranges through an open positive interval, and the excluded equality at any fixed angle removes only one d. The property is open in admissible pairs, hence can be inherited along a sufficiently small recursive construction with nonflat \(\kappa(x(c,p))\) and the continuous frame choices of 206. If desired fix an initially prescribed d in J instead, then choose the oblique angle avoiding the one excluded cosine.

The true centers on the chart have implicit representation
\[
      C(A,\theta)=(A,\lambda(A,\theta)V(\theta)),
       \qquad \lambda(A,\theta)=f(A,B(A,\theta))/\cos\theta,
       \qquad B=f(A,B)\tan\theta .
\]
The implicit function theorem gives a C² branch for small A and compact I; as in 206, \(B=O(A²)\), \(B_A=O(A)\), and
\[
  \lambda=\frac{\kappa}{2\cos\theta}A²+o(A²),\quad
  \lambda_A=\frac{\kappa}{\cos\theta}A+o(A).
\]
These estimates are uniform for a sufficiently small fixed compact I. For the derivative, differentiate the identity \(B_A=f_A\tan\theta/(1-f_B\tan\theta)\); f_A=κA+o(A), f_B=O(A), so the derivative of f(A,B) is κA+o(A). We use positive A only.

Define the true squared-radius deviation
\[
    \Delta(A,\theta)=A²+\lambda(A,\theta)^2-2d\lambda(A,\theta).
\]
Its sign for A>0 small is the sign σ of \(g(\theta)=1-d\kappa/\cos\theta\), which by shrinking I is constant and bounded away from zero. Uniformly,
\[
     \Delta(A,\theta)=g(\theta)A²+o(A²),\qquad
     \Delta_A(A,\theta)=2g(\theta)A+o(A).
\]
Thus for all sufficiently small t>0 and every θ∈I there is a unique small positive A=A(t,θ) solving \(\Delta(A,\theta)=\sigma t²\). Existence follows by continuity, uniform positive magnitude at a fixed small A upper endpoint, and strict monotonicity of σΔ. There are constants \(0<a_-<a_+<\infty\) such that \(a_-t≤A(t,\theta)≤a_+t\) uniformly, and \(\lambda/A²\) is bounded between positive constants. Define actual radius
\[
                           r(t)^2=d²+\sigma t².
\]
It lies in J for sufficiently small t, independent of the output θ, and is strictly positive.

For data sites \(p_h=(w_h,dV(\phi_h))\) the actual power equation is **exact**, by cancellation of this true radius:
\[
      |p_h-C(A(t,\theta),\theta)|²-r(t)²
           = w_h²-2A(t,\theta)w_h
                       + 2d\lambda(A(t,\theta),\theta)
                                    (1-V(\phi_h)\cdot V(\theta)).  \tag{2}
\]
The quadratic coefficient in its normalized angular test remains uniformly bounded positive. This is not approximation of an otherwise variable query radius by nearby quantization. The exact scalar inversion assigns the entire angular output bank to one physical radius.

## 3. The shared-radius switch and arbitrarily many isolated angular copies

Use the finite mixed-radix switch geometry of main 09-switch.tex (blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f), sec:intervalgeom. For this proof all radices can be one fixed m. With sufficiently large base C, recall
\[
 H_h=1+\sum_i3^{h_i}B_i,\quad w_h=\xi C^{-4H_h},
 \quad T(v)=\sum_i C^{-3\cdot3^{v_i}B_i},
 \quad B_1=1,\quad B_{i+1}=16\cdot3^{m_i-1}B_i .
\]
The common horizontal contraction ξ>0 may be arbitrarily small after choosing all finite bank parameters. Put t_a=w_a/D for each start a, with D fixed sufficiently large that \(a_+/D<1/4\), and query angle θ equal to the coded output. Then \(A(t_a,\theta)\) is between \(a_-w_a/D\) and \(a_+w_a/D\). In (2) divided by A², with x=w_h/A, the physical in-ball test is \(C_\theta(1-\cos(\phi_h-\theta))<2x-x²\), where \(C_\theta=2d\lambda/A²\) lies in a fixed positive compact interval. Thus if h≤a in the source ordering, x≥4 and the site is strictly out. If h>a then at the highest differing digit i with h_i=z>a_i, there are source bounds
\[
                  .6\,3^zB_i< H_h-H_a<1.1\,3^zB_i .
\]
With the actual A above, \(x\) is between two fixed positive multiples of \(C^{-4(H_h-H_a)}\); in particular x<1 for C large. For the angular code, at the lowest differing output digit j its difference has magnitude between fixed positive multiples of \(C^{-3E}\), \(E=3^{\min(v_j,t_j)}B_j\). On a sufficiently small angular chart the chord-squared criterion is between fixed multiples of that squared difference. As the main source checks, \(3E>2(H_h-H_a)\) iff the desired digit rule holds, and the integer exponent gap is at least one (equal outputs have angular discrepancy zero). All multiplicative constants above are independent of C and the finite digit exponents. Thus sufficiently large C makes every actual sign agree strictly with the full source table, including ties of h/a and equal outputs.

Next choose any finite q≥1 distinct group angles \(\eta_1,\ldots,\eta_q\) in the interior of I, all with room on both sides, and take a sufficiently small fixed angular scale b>0. In group j give site h the angle \(\phi_{jh}=\eta_j+bT(v(h))\) and query start a,output t the angle \(\theta_{jt}=\eta_j+bT(t)\). The horizontal positions w_h are the same across groups, and the radii are still precisely \(r(t_a)\), irrespective of j or t. Fix the finite q and angle positions first, then enlarge C so all angular bands are disjoint and lie inside I; their mutual angular distances have some positive lower bound \(\delta_q\). Within each group the previous exponent comparison is unchanged except for the fixed scale b. For a site of another group, h≤a still gives x≥4. For h>a, x≤C_const C^{-4}→0 uniformly, while the angular term in its normalized test is at least a positive constant times \(\delta_q²\) for small angular chart. Enlarge C once more to make \(2x-x²\) strictly smaller. Consequently every query excludes **all** sites of every other group. All physical sites are distinct (different horizontal powers inside each group, disjoint angles across groups). The entire q-bank uses at most n radii, where n is the number of start addresses in one full table, independent of q.

Just as in 206, every full-table site in the bank, including any angular group, is strictly exposable relative to every other site on the actual common data cylinder: choose actual center \(C(w_h,\phi_{jh})\) and use exact difference (4) of 206. These extra exposing centers are used as auxiliary anchors only, not counted among palette witnesses. All finite actual center/data displacements approach zero around the chosen root pair if the angular interval/group spread and ξ are chosen sufficiently small. They can be made to preserve any previously fixed finite strict comparison. After the palette is fixed, finitely many strict margins permit arbitrarily many distinct sufficiently close replicas at each data site without changing any trace.

## 4. Uniform finite-stock lower for every N,k,M

First suppose \(L=\min\{k,\ln(2+R),\ln(2+M)\}\) exceeds a sufficiently large absolute constant. We invoke a fixed-parameter consequence of main sparse switch lemma (same source as 207 §2, but no new probabilistic transfer here). Choose once a large enough fixed radix m, a fixed tangent s=1/2, sufficiently small fixed ξ_error, and use the proof for every sufficiently large d. There is a deterministic n=m^d full table and a retained subset P of size n' between fixed positive constants times n such that every subset selecting at most (say) n'/3 labels leaves a missed query of at least \(c_0\ln n\) retained labels, for some fixed c₀>0. Indeed the retained count ratio is close to the fixed ρ>0; if omission fraction≥2/3≥s then equation (2) of 207 gives an individual missed gain ≥(v(s)−2ξ_error/s)ln n. Selecting a smaller universal c₀ (e.g. 1/2) gives strict integer slack. Let \(k_0=\lfloor c_0\ln n\rfloor\ge1\); thus every \(k_0\)-net of the retained table costs > n'/3. This is a fixed absolute parameter extraction, not a new switch combinatorial theorem.

Choose n=m^d as the largest such power of m at most \(\min\{M,R/4,\exp(k/(2c_0))\}\). If L is larger than an adequate absolute threshold, d is large enough for the source theorem, \(k_0≤k\), and \(\ln n=\Theta(L)\): the logarithm of the minimum is \(\min\{\ln M,\ln(R/4),k/(2c_0)\}\), differing from L only by absolute factors/additive constants; taking the largest m-power loses at most fixed ln m. Put \(\ell=\lceil k/k_0\rceil≤2k/k_0\) and \(q=\lfloor N/(\ell n')\rfloor\). Since n'≤n≤R/4 and ℓ≤2k/k₀ with k₀≥1, \(\ell n'≤N/2\), hence \(q≥N/(2\ell n')\).

Use §3 with q angular groups of the same retained table, and replace each retained site by ℓ distinct microscopic points with exactly the same finite trace memberships. Every missed \(k_0\)-heavy retained site trace in a group becomes k-heavy in the actual data (ℓk₀≥k). A net selecting only one or more representatives from at most n'/3 original retained sites in a given group fails; any selected actual point serves at most one original retained site. Each real witness excludes all other groups, so any actual k-net costs >qn'/3. Add the remaining N−qℓn' filler points far outside the finite union of witness balls so they cannot help hit the prescribed queries. If data localization is desired as well, the old bank itself has a common strict excluded local filler site: choose a horizontal value w_f≥4 max_a A(t_a,θ) over the finite witnesses, still arbitrarily small by ξ contraction, and use an angle in I; (2) then has strictly positive sign for every witness. Arbitrarily many nearby fillers are possible. All labels may therefore remain in the desired data neighborhood. The required lower is
\[
       \tau>qn'/3≥N/(6\ell)≥R k_0/12=\Omega(R L).
\]
At most n≤M true radius values were used for all q groups.

For the remaining bounded-L case it suffices to construct \(\lfloor R\rfloor\) pairwise disjoint k-heavy finite-stock traces with just one radius in J. Here is a direct physical construction that does not rely on the nonflat hard-bank geometry. Take any positive r₀∈J. On the smooth surface choose a regular short normal-section center curve \(c(t)=(t,f(t,0),0)\) in a local frame, signed normal vector within this plane and choose its sign so the signed curvature κ_curve at t=0 is nonpositive. In a smaller compact interval, signed κ_curve<1/r₀, uniformly with a positive gap (by continuity). Define \(p(t)=c(t)+r₀ n(t)\) for its planar unit normal. For each t, the function of s \(D_t(s)=|c(s)-p(t)|²-r₀²\) has D_t(t)=D_t'(t)=0, and \(D_t''(t)=2|c'(t)|²(1-r₀κ_{\rm curve}(t))>0\). After shrinking the parameter interval, \(D_t''(s)\) remains uniformly positive for all s,t there by continuity. Thus centers c(t_i) for any distinct t_i give each own p(t_i) exactly on its radius-r₀ sphere and all other p(t_j) strictly outside. Move each p(t_i) slightly inward toward its own center, maintaining every finite strict cross-exclusion, and replace it by k distinct sufficiently near points strictly inside its own ball and outside every other ball. This uses precisely one actual radius. Additional filler points can be placed outside all witness balls; therefore every net needs ≥floor R≥R/2 labels. If requiring all data in an arbitrary neighborhood of the offset p(0), choose a nearby outward-normal point \(p(0)+\epsilon n(0)\) first. For t close enough, this point lies strictly outside all radius-r₀ balls by continuity; use microscopic fillers there. All these choices are made inside the allowed center patch. This proves (1) for every N,k,M.

## 5. Fixed-law palette improvements

The inductive anchor distances and angles in 206–207 can begin with the open nonvanishing-\(g\) condition of §2, and stay in that same open joint neighborhood by taking the summed actual displacements sufficiently small. For each parent, at each stage, replace its old geometric realization by §3's exact shared-start-radius realization. Choose local small scales *after* the finite bank and isolation neighborhood are given. The extra exposing centers (from actual distance comparison) continue to exist and yield the same strict descendant trace preservation. The abstract dense/sparse source tables, Bernoulli occupancy and deterministic prefix arguments are unaffected.

In 206 the dense local bank has q copies, n=m^d, size qn and threshold q, which can now be realized as q angular groups sharing exactly n radii (or as a bank including a leading identity digit, giving at most qn radii; both sufficient). With P_previous parent cells, the number of radii at that stage is at most P_previous n. Since ln P_previous=o(ln n), \(R=P_{\rm previous}n(1+o(1))\), this is \(R^{1+o(1)}\) (indeed O(R) in the ideal nonrounded ratio). In 207 the local full sparse bank has n cells and no extra groups, giving P_previous n radii. The critical sample size \(N_j\sim\rho_j P_{\rm previous}n\), \(k≤j\ln N_j\), \(|\ln\rho_j|+\ln P_{\rm previous}=o(\ln n)\) as already imposed by choosing d sufficiently large, hence log palette≤(1+o(1))lnR uniformly in that entire growing critical window. The same common stage palette works at every one of its thresholds.

The strict actual range and physical net scopes of the old theorems remain unchanged; only the new actual radius inversion and exact cross-copy shared-palette mechanism are added. Native controls verify actual algebraic sphere centers, both signs σ (safe and beyond-center-sphere), exact equality of the squared radius across all outputs/groups, and every true finite switch sign via rational comparisons of its positive square-root center coordinate. They do not rely on floating point or infer universal C² properties experimentally.
