# C1: every positive great-circle focal arc gives the complete sharp unit-radius profile by reciprocal longitudinal coding

This is a new sufficient condition, substantially stronger than the osculating-tube lower (185/187) or scalar signature of 198. It proves the sufficient direction of the **great-circle focal-arc conjecture** proposed in 197, and immediately falsifies the stronger speculative reciprocal-first-harmonic necessity candidate from 198. The proof uses actual radius-r balls on the given center surface and existing main Chapter 9 switch combinatorics, with a new reciprocal-coordinate physical realization. The curvature coefficient along the focal arc may vary arbitrarily within a strictly positive continuous band; no first-harmonic or osculating-tube condition.

## 1. Statement

Fix r>0 and a local C² regular embedded center surface C in R³. Suppose an actual focal point p₀ has a nontrivial **great-circle arc** in its radius-r focal fiber \(c+rn(c)=p_0\) with the inward unit normal n. At some point of that arc, suppose the other principal curvature is strictly less than 1/r (the angular curvature equals 1/r along the fiber). Equivalently the tangent power is PSD-singular of rank one with strictly positive transverse stiffness at that point. This is a true geometric condition on the given center locus, not a limiting template or union of virtual centers.

Then even allowing only actual balls of radius exactly r and centers in **any** prescribed surface neighborhood of that focal-arc point, with physical data in **any** prescribed open neighborhood of p₀, the extremal ordinary 3D strong-net profile is the full sharp unrestricted one:
\[
                     (1+o(1))N(1-\exp(-\ln R/k)),\qquad
                             R=N/k\to\infty .
\]
On every fixed compact positive interval of k/ln R the existing common-stock leading critical-window conclusion of main Chapter 9 holds. All sample sizes, filler and replication may stay in the same prescribed data neighborhood. This is stronger than merely Θ log order; it inherits the sharp b=1 leading constant of that theorem.

We do not claim the original full all-threshold polynomial-width common-stock C1 property, blanket tame finite-fiber upper, or C2 short-bit realization. The necessity direction of 197's great-circle focal conjecture remains unproved.

## 2. Scalar focal model, without a tube restriction

We use 198 §1's exact intrinsic coordinate setup, with radius scaled to one. Along the focal great-circle arc choose coordinates p₀=0, focal centers (0,V(φ)), where V is the unit circle in the yz-plane. With the true longitudinal ambient coordinate x and angular coordinate φ, the regular surface has the local graph
\[
             C(x,\phi)=(x,\mathcal R(x,\phi)V(\phi)),
                \qquad \mathcal R(0,\phi)=1,\quad
                          \mathcal R_x(0,\phi)=0.
\]
The inward signed angular principal curvature is 1, the other one \(-\mathcal R_{xx}(0,\phi)\). Put \(g(\phi)=1+\mathcal R_{xx}(0,\phi)>0\) along a sufficiently small compact angular subarc about the anchor. Thus \(0<g_-\le g(\phi)\le g_+<\infty\). The actual second-order norm expansion is \( |C(x,\phi)|²-1=g(\phi)x²+o(x²)\).

For any finite query parameters (S,φ) and site parameters (X,ω) with \(\omega\in\mathbb R²\), use true centers C(qS,φ) and actual data \(p_q=(qX,q²\omega)\), q>0. The common actual ball radius is one. Directly as in 198, the physical powers divided by q² converge to
\[
                       g(\phi) S²-2XS+X²-2\omega\cdot V(\phi).       \tag{1}
\]
The crucial new observation is that one need not match the centered transverse quadratic \(H(\phi)(S-X)^2\) of the old tube model. Instead use **reciprocal longitudinal parameter coding**, which exactly fits the main switch construction rather than the earlier dual rectangle table. This bypasses the reciprocal-curvature first-harmonic model rigidity.

## 3. New reciprocal-coordinate realization of all finite switch banks

The input is the existing main theorem and finite bank geometry in
Astrmira/geometric-algorithms-and-complexity, paper/geometric-transversals/chapters/09-switch.tex, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, thm:profile, lem:switch and sec:intervalgeom, the dense/sparse/critical b=1 constructions. We do not claim any new dense/sparse combinatorial estimate.

Use its actual finite coding parameters as usual. For a finite radices bank, identity/suffix-move table and output address v(h), with input h, define
\[
 \begin{split}
      A_z&=3^z,\quad B_1=1,\quad B_{i+1}=16 A_{m_i-1}B_i,\\
      H_h&=1+\sum_i A_{h_i}B_i,\qquad
      w_h=C_0^{-4H_h},\qquad
      T(v)=\sum_i C_0^{-3A_{v_i}B_i},
 \end{split}
\]
where C₀ is sufficiently large, all quantities chosen for this finite bank before the final geometric scale q. Distinguish the base C₀ from the surface chart C. For a query with start address a use a horizontal parameter
\[
                         A=w_a/L,\qquad L>\max\{4/g_-,2\}
\]
with fixed finite L independent of q and independent of the bank size (it depends only on the chosen angular arc's lower g bound). For one table let y=T(v(h)) for the data label, s=T(t) for the query output. For several b=1 groups use small distinct angular-coordinate offsets \(b_j\) exactly as in the source, with y=b_j+T(v(h)) and s=b_{\rm selected}+T(t). Choose those small offsets or a common angular shrink so that the entire finite set of angles represented by the rational unit-circle map
\[
              V(z)=((1-z²)/(1+z²),\,2z/(1+z²))
\]
after a fixed rotation into the normal-circle frame lies inside the given local great-circle subarc. This rotation has no effect on the dot products. We can and do choose all |y|,|s|≤1/8 by small offsets and large C₀. Here s is the rational circle parameter and the actual chart φ is its associated angle.

Now choose the **actual data label parameters** and **actual query-center parameter**
\[
                 X_h=1/w_h,\qquad
                 \omega_{h,j}=\tfrac12 X_h^2 V(y),\qquad
                 S_a=1/A=L/w_a .
\]
These quantities can be extremely large but are all finite for the finite bank. They are fixed before the final scale q. Substitute them into the real scalar model (1) and divide by the positive X_h². This gives the exact limiting sign comparison
\[
       g(\phi)(w_h/A)^2-2(w_h/A)+1-V(y)\cdot V(s)<0 .               \tag{2}
\]
In other words the horizontal ratio in the main primal switch realization is recovered by **inverting both longitudinal parameters**. The circle term is independent of the site scale after this division. The g coefficient need only lie in a fixed positive finite interval; no reciprocal-harmonic law (2 of 198) enters.

We verify the margin logic explicitly. If h≤a in the source's digit order, then w_h/w_a≥1 and x=w_h/A≥L>4/g_-. Thus \(g(\phi)x²-2x>0\); the angular term is nonnegative, so the site is strictly excluded.

If h>a, let i be their highest differing input digit and z=h_i>a_i, Δ=H_h−H_a. As in main sec:intervalgeom,
\[
          .6 A_z B_i<\Delta<1.1 A_z B_i,\qquad
          x=L C_0^{-4\Delta}.
\]
With C₀ chosen large enough depending on L and g_+, we have g_+ x<1, so the membership threshold \(2x-g(\phi)x²\) lies strictly between x and 2x (allowing equality with upper only in limit x→0, which is not an actual finite bank value). The exact unit-circle identity
\[
                  1-V(y)\cdot V(s)=
                  \frac{2(y-s)^2}{(1+y²)(1+s²)}
\]
bounds the angular term between fixed positive multiples of (y−s)² uniformly on the chosen interval. For the selected group, equal outputs give exactly zero angular term and strict inclusion. Otherwise let j be the earliest differing output digit and \(E=A_{\min(v_j(h),t_j)} B_j\). Main's same exponentially separated digit sum gives \(\frac12 C_0^{-3E}\le |y-s|\le2 C_0^{-3E}\). Thus (2) is equivalent to \(3E>2\Delta\) for sufficiently large C₀. The integer exponent gap absorbs fixed g,L constants, and the level comparisons are exactly the original switch ones: if j<i the condition fails, if j>i it holds, at the same level it holds iff the common minimum output digit is at least z. Together with the equal-output case and h>a this is precisely main's switch rule. A fixed nonzero common angular contraction (if used to place the colors within the arc) only changes those fixed numerical constants.

For any different group the |y-s| separation is bounded away from zero for that finite bank, independently of the horizontal ratio, once C₀ is large after the finite offsets. When h>a the horizontal threshold is \(O(L C_0^{-4})\), so these labels are strictly excluded; h≤a was already excluded. This proves every source switch comparison with a strict finite margin at the limiting model.

Choose q sufficiently small **after** this finite table, angular offsets and geometric constants are fixed. Its physical centers \(C(qS_a,\phi)\) lie on the actual center surface and have unique positive actual x coordinates for distinct start addresses (different outputs may share the same x, as in the source). Their angular positions lie inside the chosen arc neighborhood; q small puts x near zero. Actual sites
\[
                          p_{h,j}=(qX_h,q²\omega_{h,j})
\]
are distinct because differing input addresses give distinct X, and differing group offsets give distinct output-circle vectors. As q→0 all their coordinates tend to the true focal point. By (1) the true physical powers have every strict source comparison simultaneously for one sufficiently small q. This is exactly the required finite bank of genuine radius-one balls with centers restricted to C. Arbitrarily large X_h,S_a and extremely small finite q are allowed; no short-bit promise is being used.

Strict finite replication is available by moving each actual label to arbitrarily many distinct nearby points retaining the finite witness signs, without changing true centers or radius. Leftover filler labels can stay arbitrarily close to the focal point: choose X<0 with the same \(\omega=X² V(y)/2\) (for any fixed y). Every S_a>0 makes the horizontal expression \(g(S_a/X)^2-2(S_a/X)>0\) after division by X², so the filler is strictly outside every limit query; choosing the common q small preserves this. One may choose finitely many distinct negative X fillers, or replicate nearby with strict signs. These choices cover all the finite copies/retained-label/filler operations used in main b=1; multiple independent dense copies coded by an extra leading identity digit are simply more finite switch bank radices and follow exactly the same sign proof.

## 4. Exact profile and relation to earlier focal theorems

The finite bank in §3 reproduces the entire actual source incidence matrix for every choice of finite radices, table, retained-label and group data. Thus main Chapter 9's dense and sparse estimates with b=1 transfer without any loss of leading constants. In particular the dense proof, critical-window simultaneous mesh, and small/large threshold and rounding arguments all use only those finite switch traces and strict finite copies, so the lower equals the existing full \( (1+o(1))N(1-\exp(-\ln R/k))\) leading profile. The unrestricted ordinary 3D upper remains available. Scaling both centers and data by arithmetic factor r restores the arbitrary actual common radius and preserves exact all membership comparisons. Because the C₀ and q choices are finite-bank-dependent but the center surface and its prescribed angular neighborhood are fixed, this yields the requested pointwise and compact-critical-window conclusions. No uniform bound on q or coordinate precision is claimed.

In particular take the analytic genuine surface of revolution
\[
                  C(x,\phi)=\left(x,\big[1+\mu x²\big] V(\phi)\right),
                  \qquad \mu\ne0,\quad G=1+2\mu>0
\]
in a sufficiently small compact center chart. It has a genuine great-circle focal arc x=0 and constant positive transverse coefficient G≠1. As noted in 198, its reciprocal \(1/G\) cannot equal \(1-\kappa\cdot V(\phi)\) on an open angular interval for any fixed κ, so it does **not** have the osculating-tube signature and is excluded by the exact natural polynomial transform of 198 §3. Nevertheless §3 above gives it the full sharp profile. This is an explicit real analytic counterexample to the more restrictive speculative signature-necessity suggestion in 198 §5. Its exact-transform rigidity theorem remains true: the new reciprocal longitudinal coding is nonlinear and preserves the actual finite switch **signs**, not an identity converting the two quadratic power polynomials into the natural tube form. (More precisely X=1/w and S=1/A as above.)

The positive tube and analytic osculating great circle of 185/187 satisfy our now-weaker geometric condition as subcases; their previous lower was only full logarithmic order from the dyadic rectangle table. The new proof also improves their b=1 lower to the full Chapter 9 leading coefficient where their focal arc is a genuine great circle (e.g. straight tube and the R=1+x³ osculating example; every regular radius-matched spine tube has normal-plane great-circle fibers). A non-great-circle positive small-circle focal example (197 §4) remains outside the condition; the necessity conjecture of 197 survives but still needs proof or counterexample. The fixed-law sublog theorem of 193–195 is entirely compatible: all constructed finite stocks migrate towards the focal point with arbitrary q depending on bank size and are not prefixes of one iid law.

Native controls compare **actual** rational radius-one ball powers on two explicit radial graphs, constant G≠1 and a nonconstant positive analytic g, to the full finite digit-switch rule including separate groups, fillers and two arbitrarily small common q scales. The actual radius is exactly one, with the true data and center vectors given above. The controls do not measure the probabilistic asymptotics of source switch estimates, which are existing main theorems rather than newly inferred here.
