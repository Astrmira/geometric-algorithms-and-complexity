# C3: generalized total-positivity criterion for exact interval traces of actual balls on space curves, and osculating-sphere drift in R³

This extends the affine moment-curve criteria of 183/188 to genuine nonpolynomial and non-moment-curve geometric curves, in every odd ambient dimension, using a canonical differential operator from a complete Chebyshev coordinate system. For d=3 it has an intrinsic local Frenet interpretation: the sign of osculating-sphere center drift controls whether every ordinary ball trace has at most two ordered runs. This gives further physical C3 instances for the nested interval harmonic law of 189. It does not settle unrestricted spatial stocks.

## 1. Setup and theorem

Let d=2m−1, m≥1, and I a nonempty real open interval. Let \(\gamma:I\to\mathbb R^d\) be C^{d+1} and suppose that in some affine coordinate frame the functions
\[
                     u_0=1,\quad u_i=\gamma_i,\quad 1\le i\le d
\]
satisfy oriented complete Chebyshev Wronskian conditions
\[
                         W(u_0,\ldots,u_j)(t)>0,\qquad
                       1\le j\le d,\ t\in I.                      \tag{1}
\]
The frame need not be orthonormal for the coordinate basis test; the square norm \(h(t)=|\gamma(t)|^2\) is always the **actual Euclidean norm** in physical space, expressed in those coordinates if needed. Equivalently an invertible affine change of basis of the span of the coordinates can be made to achieve (1) without changing any actual ball family. Since u₁ is strictly increasing here, γ is injective. Finite stocks use distinct parameter values.

Write L for the unique monic linear differential operator of order d+1 annihilating the coordinate span:
\[
                   Lf=\frac{W(u_0,\ldots,u_d,f)}
                                  {W(u_0,\ldots,u_d)} .
\]
Its coefficients may vary with t; norm, radius and center are physical. A ball trace on an ordered stock is a union of runs of consecutive parameter labels.

(a) Every actual open-ball trace on **every** finite stock in I has at most m runs iff
\[
                                Lh(t)\ge0\quad(t\in I).           \tag{2}
\]
The upper also holds when Lh vanishes on an interval; the converse uses a true positive-radius m+1-run witness in any sufficiently small interval where Lh<0.

(b) The entire actual open-ball trace family on every finite stock is **exactly all subsets consisting of at most m runs** iff Lh≥0 and Lh does not vanish identically on any nonempty open subinterval of I. In particular strict positivity suffices. When that hypothesis holds, every prescribed ≤m-run trace is attained by a genuine ordinary ball of positive radius, with strict physical membership/exclusion at all stock labels. This includes arbitrary m-run traces reaching either stock end.

(c) In d=3 let a physical C⁴ curve be locally parameterized by arclength with nonzero curvature κ and nonzero torsion τ. Its coordinate span automatically has condition (1) on a sufficiently small interval after choosing an orthogonal coordinate frame (and flipping its last axis if needed). Define \(\rho=1/\kappa,\ \sigma=\rho'/\tau\), and osculating sphere center
\[
                    C_{\rm osc}(t)=\gamma(t)+\rho(t)N(t)+\sigma(t)B(t)
\]
using the actual unit Frenet normal and binormal. Then the monic operator defined above satisfies the intrinsic identity
\[
                    Lh=2\kappa\tau(\rho\tau+\sigma')
                         =2\kappa\tau\, C_{\rm osc}'\cdot B.       \tag{3}
\]
So the sign of the actual osculating-sphere center's binormal drift times torsion is the geometric criterion for two-run ball traces on these intervals. If positive throughout a sufficiently small interval, actual ball traces are exactly ≤2 runs. If negative at a point, every sufficiently small neighborhood contains a genuine three-run ball-stock witness. At zero drift this criterion still supplies an upper if nonnegative; whether complete two-run realizability holds is exactly the no-zero-open-interval condition in (b).

With the exact m-run trace family, the nested C3 harmonic phase theorem 189 transfers directly to such physical stocks (actual free radii), yielding e.g. 1/ln2 for fixed m over its polynomial threshold window. The trace condition is local or global according to where (1) and (2) hold. We do not assert every torsionful curve automatically has the global Wronskian orientation or every actual spatial stock lies on such a curve.

## 2. Generalized Rolle factorization and ordered determinant signs

Here is a self-contained argument for the relevant Chebyshev facts. Define \(D_0 f=f\). Recursively let
\[
             w_j=(D_{j-1}u_j)',\qquad
                         D_j f=(D_{j-1}f)'/w_j,\quad j=1,\dots,d .
\]
The weights are well defined and strictly positive under (1). Indeed start with w₁=u₁'>0. For every initial Wronskian one can delete the first constant column and first evaluation row, then factor the common w₁ from the remaining derivative-function Wronskian, giving
\[
             W(1,u_1,\ldots,u_j)
                       =w_1^j W(D_1u_1,\ldots,D_1u_j).
\]
The standard equality \(W(w f_1,\ldots,w f_j)=w^j W(f_1,\ldots,f_j)\) follows by the lower triangular Leibniz row operations, so requires no unproved total positivity assumption. Since D₁u₁=1, iterate the same factorization. At stage j the original principal Wronskian equality is \(\prod_{i=1}^j w_i^{j+1-i}\); all earlier factors were positive and W>0, forcing w_j>0. Inductive definitions also give D_j annihilating all u_i for i<j and D_j u_j=1.

Therefore \((D_d f)'\) is a linear differential operator of order d+1 annihilating every u_i, with a strictly positive leading coefficient. The Wronskian formula for L is its positive scalar monic normalization: uniqueness follows from solving the invertible d+1 coordinate derivative matrix for the lower-order coefficients. In particular
\[
                    (D_d h)'=\alpha(t) Lh(t),\qquad \alpha(t)>0.   \tag{4}
\]
Generalized Rolle is immediate by repeatedly differentiating a function and dividing by positive w_j. If f has n distinct zeros, D_j f has at least n−j distinct zeros when n>j (unless that derivative becomes identically zero, in which case there are even more). A nonzero coordinate combination with highest nonzero coefficient i has D_i f a nonzero constant, hence at most i distinct zeros. Thus at any d+1 distinct parameters, the coordinate evaluation matrix is invertible. Its determinant is positive for ordered rows: continuous nonzero determinant on the connected ordered tuple domain has constant sign, and choosing closely spaced increasing parameters near a point shows its sign is the positive Wronskian sign. This last fact follows by Taylor expansion up to d and subtracting derivative-row linear combinations, leaving Wronskian times the positive Vandermonde factor divided by factorials (or standard divided differences).

Now let h satisfy \(Lh>0\); then \((D_d h)'>0\), so any combination involving a nonzero coefficient of h has at most d+1 distinct zeros by generalized Rolle. Consequently the augmented evaluation determinant
\[
          \det \big[ (u_0(t_i),\ldots,u_d(t_i),h(t_i))\big]_
                                                     {i=1}^{d+2} \tag{5}
\]
is nonzero for ordered distinct rows and positive by the same connectedness/coalescence argument: its augmented Wronskian is \(W(u_0,\ldots,u_d)Lh>0\).

If merely Lh≥0, perturb h analytically in the argument (not the actual curve): choose a function v with \((D_d v)'=1\). This exists on I by taking \(D_d v=t\) and recursively integrating \(D_{j-1}v=\int w_j D_jv\), yielding C^{d+1} under the given coordinate regularity. Then \(h+\varepsilon v\) has strictly positive monic L for ε>0, so its ordered augmented determinants are positive. Passing ε↓0 shows (5) nonnegative for h itself. If Lh≥0 and vanishes on no open interval, then (5) in fact cannot equal zero: a zero determinant would give a coordinate interpolant a with h−a zero at d+2 ordered rows. Generalized Rolle makes D_d(h−a) have at least two distinct zeros. Its derivative equals \((D_d h)'\ge0\), since D_d a is constant, so it is nondecreasing. Two zeros force it to be identically zero between them, contradicting the no-zero-open-interval condition via (4). Hence the ordered augmented determinant is strictly positive. All of these arguments are about evaluation matrices on finite genuine parameter stocks, not fictitious weighted point sets.

Conversely on any open subinterval with Lh<0 the entire argument for strict positivity applied to −h gives strictly **negative** ordered augmented determinant of (u,h) there.

## 3. Upper on runs and physical violations

For any actual ball, its power along the curve is \(F=h-a\) with \(a\in\mathrm{span}\{u_0,\ldots,u_d\}\): in physical orthonormal coordinates \(a=2c\cdot\gamma+(r²-|c|²)\), and an invertible affine coordinate frame does not alter this span. Membership means F<0.

Suppose Lh≥0 and an actual ball has m+1 or more runs. Choose d+2=2m+1 increasing actual labels alternating between negative power and nonnegative excluded power, negative at both ends. In the determinant (5) for these labels, subtracting the coordinate combination a from its last column replaces h by F without changing the determinant. Expand along that column:
\[
             \det[u,h]=\sum_{i=1}^{2m+1}
                       (-1)^{i+2m+1} F(t_i)
                               \det[u(t_j)]_{j\ne i}.
\]
Every ordered coordinate minor is strictly positive. At odd i the cofactor sign is positive and F strictly negative; at even i it is negative and F nonnegative. Thus the determinant is strictly negative, contradicting its nonnegativity. This handles exact excluded boundary equalities without genericity assumptions, and proves the upper in (a).

If Lh<0 at a point, on a small neighboring interval it is strictly negative. Choose d+1=2m distinct increasing cuts in that interval. By the invertibility above there is a unique coordinate combination a interpolating h at all cuts. For any t off those cuts in that interval, compute the augmented determinant with rows of the cuts then t. Last-column replacement by h−a leaves F(t) times the positive ordered coordinate determinant at the cuts. Moving the t-row into sorted order multiplies by \((-1)^j\), where j is the number of cuts greater than t. Ordered augmented determinants are strictly negative, so the sign of F(t) is \(-(-1)^j\). Thus F is strictly negative in each of m+1 alternating intervals, including both ends outside the cuts, and strictly positive in between. Choose a finite increasing stock with one label in each successive negative/positive interval to obtain m+1 runs. The interpolant indeed defines a ball power: express a in actual Euclidean coordinates as \(2c\cdot\gamma+a_0\), and put \(r²=|c|²+a_0\). Since F at a chosen label is negative, \(|\gamma-c|²-r²<0\), hence r²>0. We therefore have a genuine positive-radius violating ball, with all selected and excluded comparisons strict. This proves the converse in (a).

## 4. Exact all-run realization and the zero-interval obstruction

Suppose Lh≥0 and it vanishes on no open interval. For any finite ordered stock and prescribed trace of at most m runs, select cut pairs in the open neighboring parameter gaps delimiting every selected run (including gaps before first and after last stock label when needed). Pad with extra disjoint cut pairs in a small parameter interval exterior to the stock, so the total cut count is 2m. All cuts are distinct and in I. This is possible even for the empty trace, since I is open and the stock finite. Interpolate h by a coordinate span function at those cuts.

As in §3, the ordered augmented determinants are now strictly positive. The same last-column and row-order calculation gives sign \((-1)^j\) at any off-cut t in I, so the odd alternation intervals are exactly the prescribed m runs in the continuum, with extra padded intervals containing no stock label. The actual ball radius is positive because even for an empty stock trace the residual is strictly negative somewhere between actual cuts on the curve. Thus every prescribed ≤m-run stock subset is attained by a physical ball with strict signs. Upper was §3.

Conversely if Lh<0 anywhere, (a) gives an extra run and the exact identification fails. If Lh≥0 but identically zero on some open interval J, the monic linear ODE Lh=0 on J has solution space precisely span(u_0,...,u_d) (existence/uniqueness of the C⁰-coefficient linear ODE, or from (4) recursively integrate D_j). Thus every ball power on J is a coordinate combination and has at most d distinct zeros unless identically zero. On 2m+1 increasing labels in J, prescribe an alternating subset of m distinct singleton internal runs, with positive-excluded endpoints. Any realizing ball with possible excluded equalities may have its squared radius decreased slightly, preserving all strict included comparisons and making all original exclusions strictly positive (choose decrement less than the original positive radius squared and less than the finite included margin). This still represents a coordinate combination. Strict alternating signs give at least 2m=d+1 distinct zeros by the intermediate value theorem, contradiction. Hence not all ≤m-run traces are available in such an interval. This proves (b), including the distinction between nonnegative and strict generalized positivity.

## 5. Actual osculating-sphere drift identity in three dimensions

Let d=3 and γ be unit-speed C⁴ with κ>0, τ≠0. At an anchor choose the coordinate axes T,N,B from the Frenet frame, flipping the last axis if necessary. Then the first coordinate derivative is 1 at the anchor, the initial Wronskian W(1,u₁,u₂) equals κ>0, and the full coordinate Wronskian W(1,u₁,u₂,u₃) equals the oriented determinant det(γ',γ'',γ''')=κ²|τ|>0. Continuity makes all positive on a sufficiently small interval. Any translation of coordinates changes h by a coordinate combination and does not change Lh, so (1) and the sign test are intrinsic there.

The actual osculating sphere center at t is \(C_{\rm osc}=\gamma+\rho N+\sigma B\), \(\rho=1/\kappa,\ \sigma=\rho'/\tau\). Its radius squared \(\rho²+\sigma²>0\) gives power
\[
          F(u;t)=|\gamma(u)-C_{\rm osc}(t)|²-(\rho(t)^2+\sigma(t)^2).
\]
With center/radius held fixed at t when differentiating in u, the derivatives of F in u through order three vanish at u=t:
- zeroth, first and second follow from \(\gamma-C_{\rm osc}=-\rho N-\sigma B\), \(\gamma'=T,\ \gamma''=\kappa N\);
- third equals \(2[-\rho\kappa'-\sigma\kappa\tau]=0\), by \(\gamma'''=-\kappa²T+\kappa'N+\kappa\tau B\) and \(\sigma=\rho'/\tau=-\kappa'/(\kappa²\tau)\).

At each t, F in u is h minus an affine coordinate combination. The monic L annihilates that combination, and the vanishing through third derivative at u=t implies \(Lh(t)=\partial_u^4 F(u;t)|_{u=t}\). Differentiate the identity \(\partial_u^3 F(t;t)=0\) with t, keeping track of the moving sphere center. The radius term is independent of u and disappears at order three; the derivative of the affine term \(-2C_{\rm osc}(t)\cdot\gamma'''(u)\) with respect to t at fixed u is \(-2C_{\rm osc}'(t)\cdot\gamma'''(u)\). Thus
\[
                   0=Lh(t)-2 C_{\rm osc}'(t)\cdot\gamma'''(t).
\]
By the Frenet formulas
\[
   C_{\rm osc}'=
     (1-\rho\kappa)T+(\rho'-\sigma\tau)N+(\rho\tau+\sigma')B
                  =(\rho\tau+\sigma')B .
\]
Substitution yields exactly (3). The expression is orientation-invariant under ambient reflection since both τ and the signed binormal drift reverse; arclength direction changes likewise preserve the monic fourth-order sign. This is an intrinsic physical sphere center drift law, not a coordinate fit.

For examples, a circular helix with constant κ>0 and τ≠0 has \(Lh=2\tau²>0\); on sufficiently small intervals (indeed one can choose ECT affine coordinates on any interval shorter than half a turn) its free ordinary 3D ball traces are exactly the complete two-run family. A curve whose prescribed analytic κ,τ are \(\rho^{-1}=(1-t²)^{-1},\ \tau=1\) near 0 exists as an analytic unit-speed space curve by integrating the elementary Frenet linear ODE with orthonormal initial frame and then integrating T. It has \(\rho\tau+\sigma'=1-t²-2<0\), hence a genuine three-run witness in every sufficiently small neighborhood. A torsionful spherical curve has constant local osculating sphere center (the existing sphere contacts all derivatives), hence Lh=0, so the exact all-two-run trace family is unavailable on that interval, as (b) predicts.

The proof uses complete Chebyshev coordinates as a geometric hypothesis; it is not a claim that any smooth curve has a fixed global order with at most two ball-run intervals or that the nested constant transfers to arbitrary curves without its sign restriction.

## 6. Exact rational physical controls

Use actual polynomial curves \(\gamma(t)=(t+t²,t²,t³+\lambda t^4)\) on a tiny positive interval. For λ=1/2, (1) holds and Lh at 0 is positive; for λ=2, (1) holds and Lh at 0 is negative. In fact coordinate Wronskians are \(1+2t,2,2(6+24\lambda t)\) and monic operator
\(L f=f^{(4)}-\frac{24\lambda}{6+24\lambda t} f^{(3)}\),
since u₀,u₁,u₂ have no third/fourth derivatives, and u₃'s third/fourth give the displayed coefficient. At t=0 this gives Lh=48−48λ. On sufficiently small intervals the sign persists. These are genuine degree-four non-affine-moment curves. Native exact rational interpolation checks all ≤2-run subsets of a small stock in the positive case, using actual ball centers/radii and strict inequalities, and actual alternating three-run witnesses on the negative case. It also checks ordered augmented determinant signs. The analytical theorem, including the osculating identity, is not inferred from these finite controls.
