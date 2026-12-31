# Actual iid Danzer–Veronese equivalence in the slow-quotient regime

This supplements 131's deterministic-support equivalence, which deliberately did not snap face points to sample labels at critical thresholds. There is a rigorous simultaneous iid equivalence in a growing but slower quotient window, enough to isolate the effect of genuinely sparse samples from that of the deterministic Danzer problem.

For m≥2 use exactly the fixed analytic Veronese stereographic chart Y and uniform cube probability μ of 131. Let \(P_N\) be its actual iid labels. Write \(R=N/k\). There are constants \(a_m,c_m,C_m>0\) and a probability-one event on which, for all sufficiently large N and **all** integer thresholds k obeying
\[
                 C_m\le R\le a_m(N/\ln N)^{1/(2m)},                 \tag{1}
\]
the unrestricted true ordinary-ball net size satisfies
\[
                  D_m(c_m R)\le\tau_k(P_N)
                          \le C_m D_m(C_m R).                        \tag{2}
\]
Here D_m is the finite convex piercing number of the unit cube from 131. Open and closed balls are included. Every selected point in the upper bound is an actual sample label. The regime (1) is far from k≈ln N for large N; we explicitly do not claim (2) at faster ratios.

## 1. Elementary uniform quadratic small-slab margin

Every allowed ambient ball power on the chart pulls back by 131's positive sign identity to a genuine nonzero quadratic q on the unit cube. Divide q by the maximum absolute value of its affine monomial coefficients (positive). In this normalization its gradient on the cube has Euclidean norm bounded by a fixed L_m, so all q are uniformly Lipschitz there.

There are fixed C,δ_0>0 such that for all these (indeed all normalized nonzero quadratic) polynomials,
\[
              |\{x\in[0,1]^m:|q(x)|\le\delta\}|
                        \le C\sqrt{\delta},\quad 0<\delta\le\delta_0. \tag{3}
\]
A direct proof is useful. Write q=c+Σ b_i x_i+Σ_{i≤j} A_{ij}x_ix_j, with max coefficient absolute value one. Fix tiny constants β=1/(8(m+1)), α=β/(4(m+1)^2). If some quadratic coefficient has magnitude ≥α, then along a coordinate axis (for a diagonal entry) or one of the two unit diagonal directions (e_i±e_j)/√2 (for an off-diagonal entry), the constant directional second derivative has magnitude≥α. In the latter case the two directional second derivatives differ by 2A_ij, so at least one has the required magnitude. On a line segment in the cube parallel to this unit direction the first derivative is monotone with slope of fixed magnitude≥α. The part where its absolute value≤√δ has length O(√δ), and on the at most two remaining monotone portions the derivative magnitude≥√δ implies the slab has total length O(√δ). Integrate over the bounded orthogonal projection of the cube by Fubini. If all quadratic coefficients are small but some linear coefficient has magnitude≥β, its corresponding first derivative has fixed sign and magnitude≥β/2 throughout the cube, giving an even stronger O(δ) bound. If neither, the maximum coefficient must be the constant ±1, and the contribution of the other terms is at most mβ+[m(m+1)/2]α<1/2. Then the slab is empty for δ≤1/4. This proves (3) with a dimension-fixed constant. It makes no convexity or nondegeneracy assumption on q and includes actual sphere/plane limits.

## 2. Two probability-one uniform sample approximations

The inverse parameter labels are iid uniform points in the cube. First, standard VC uniform additive approximation for quadratic sign sets gives
\[
       \sup_q |\mu_N(\{q<0\})-|\{q<0\}||\le
                       C_m\sqrt{\ln N/N}                             \tag{4}
\]
almost surely eventually for all N, and similarly closed inequalities. Indeed the class consists of affine halfspaces on the fixed degree-two monomial lift, hence finite VC dimension, so choosing a sufficiently large constant in the usual uniform VC tail and summing N^-2 suffices. All these masses refer to exact original physical ball signs by 131, never a noisy position model.

Second, almost surely eventually every point of the cube is at Euclidean distance at most
\[
                          r_N=C'_m(\ln N/N)^{1/m}                   \tag{5}
\]
from an actual parameter label. Partition each axis into equal intervals of lengths between \(h_N/2\) and \(h_N\), using ceil(1/h_N) intervals with \(h_N=C''_m(\ln N/N)^{1/m}\), so no truncated tiny edge cells occur. Every cell has probability mass ≥c_m h_N^m, and the chance any of the O(h_N^-m) cells is empty is at most O(h_N^-m)exp(-c_m N h_N^m), summable over N for large C''_m. Borel–Cantelli gives (5) uniformly over all sufficiently large prefixes, including boundary parameter points. Endpoint assignments may be half-open; any point belongs to or is within the closure of an occupied cell.

In the entire regime (1), \(R\sqrt{\ln N/N}=o(1)\) uniformly because m≥2. Therefore (4) implies that every true ball trace with at least k=N/R labels has parameter mass≥3/(4R) for all sufficiently large N; likewise every quadratic trace of mass≥2/R has ≥k labels.

## 3. Upper: deterministic inside-margin piercing and actual-label snapping

Choose a dimension-fixed small γ>0 so that (3) at \(\delta=\gamma/R^2\) is ≤1/(4R). For any actual missed k-heavy ball, its normalized q<0 or q≤0 trace has mass≥3/(4R), and
\[
                        K'=\{q\le-\delta\}\cap[0,1]^m
\]
has mass≥1/(2R). This is still a genuine quadratic inequality. The deterministic proof of 131 section 4 in fact provides a piercing set H_R in the parameter cube hitting **all** quadratic sublevels (open or closed) of volume≥1/(2R), not just those with positive leading sphere coefficient. It has size at most C_m D_m(C_m R): use convex nets on the cube and every lower-dimensional face, with the negative-Hessian direction projection certificate and fixed threshold factors from 131. Thus H_R hits K' independently of q. Its points are allowed to be on the cube boundary; no sample is assumed there.

For every point h∈H_R choose a nearest actual parameter label \(\hat h\) satisfying (5), and purchase the corresponding original physical Y(\hat h); repeats can be dropped. For x,y in the cube, normalized |q(x)-q(y)|≤L_m|x−y|, uniformly. By taking a_m small enough in (1), \(L_m r_N\le \gamma/(2R^2)=\delta/2\) throughout the regime. If h∈K' then
\[
                         q(\hat h)\le -\delta/2<0.
\]
Equation (4) of 131 is a positive multiplier of this exact sign, so the snapped physical label lies strictly in the original actual ball, including when the original query was closed. Thus the purchased labels are a true k-net of the stated size. This proof uses actual margin *after* piercing; merely approximating boundary support net coordinates would not justify an iid upper.

No computability assumption on an optimal Danzer net is intended; (2) is an existence equivalence.

## 4. Lower: actual ellipsoid balls from every convex body

For any compact convex K in the parameter cube of volume≥C'_m/R (choose C'_m large enough), John's theorem gives an inscribed ellipsoid with uniform volume≥2/R even after a fixed homothetic shrink for the open convention. By (4) this actual ellipsoid trace contains ≥k labels for every N,k in (1). By the exact map (3),(4) of 131 it is the trace of one genuine ordinary ambient sphere. Thus every actual k-net projects to a point piercing K. Since this applies simultaneously to every such convex body, its size is at least \(D_m(R/C'_m)\). This proves the lower half of (2).

Consequently for the restricted directed limsup with R in (1) tending to infinity, the iid leading coefficient vanishes iff the deterministic finite Danzer function is o(Rln R), just as for the deterministic law itself. For the reverse direction choose arbitrary large real R_j along a nonvanishing Danzer limsup and take N_j sufficiently large with k_j near N_j/R_j in the admissible window; monotonicity of threshold and fixed-factor constants preserve a positive limsup. This neither bounds nor characterizes the iid directed limsup where R is much larger than (1), in particular where k≈ln N. That critical actual-label question remains independent of merely snapping deterministic nets.

The accompanying finite replay checks normalized derivative alternatives, genuine near-boundary margin preservation and the actual Veronese power sign after snapping. These are arithmetic controls, not a claim to construct new optimal Danzer nets or a simulation of the a.s. count.
