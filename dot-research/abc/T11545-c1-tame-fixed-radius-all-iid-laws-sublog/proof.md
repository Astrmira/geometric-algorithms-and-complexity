# C1: fixed-law sublog at every tame fixed-radius center surface, via the focal concentration defect

This strengthens 192's inverse bound by proving the actual positive focal image is itself a low-complexity carrier. It closes a meaningful fixed-law versus migrating-stock question for arbitrary compact tame center surfaces, including analytic focal tubes and osculating focal circles. No restriction of nonfocality, no restriction of the law's atoms or dimension, and no assertion of a universal finite-stock sublog upper.

## 1. Statement

Use the same compact tame C² embedded center surface Σ and single actual radius r>0 as 192. Write
\[
 Z=\{c+rn:\ c\in\Sigma,\ n\text{ either local unit normal},
                        I-rS_n(c)\text{ PSD-singular}\}
\]
for its compact actual positive focal image, with PSD-singular meaning positive-semidefinite and singular. Here Σ may be covered by finitely many definable chart portions, each extending as a regular C² graph. All normal/curvature data are definable in the same fixed o-minimal structure.

(a) Z is a compact definable set of dimension at most one. For any actual finite N-label stock **on Z**, ordinary balls in R³ of every center and radius have strong nets of size O_{Σ,r}(N/k), even with repeated labels.

(b) For arbitrary physical stocks P_N with empirical measures \(\mu_N\Rightarrow\mu\) weakly, define the concentration defect
\[
                    \Delta=\mu(Z)-\liminf_{N\to\infty}\mu_N(Z)
                                       \in[0,1].
\]
The nonnegativity follows from Z closed and Portmanteau. Then for every k_N with R_N=N/k_N→∞,
\[
 \limsup_{N\to\infty}
       \frac{\tau_r(P_N,k_N;\Sigma)}{R_N\ln R_N}\le \Delta.          \tag{1}
\]
In particular if \(\mu_N(Z)\to\mu(Z)\) this size is uniformly sublog along every sequence of N,k with R→∞.

(c) For **every fixed iid probability law μ on R³**, without atomicity or dimension assumptions, almost surely all prefix stocks and all threshold sequences with R=N/k→∞ satisfy
\[
                     \tau_r(P_N,k;\Sigma)=o(R\ln R).              \tag{2}
\]
The little-o is along the one almost-sure sample sequence, uniformly in the sense that every choice of diverging-R thresholds has the indicated limit. No universal rate uniform in all laws is asserted. The single radius and tameness are essential hypotheses for this argument.

Full logarithmic coefficient one in a weak-stock-limit deterministic sequence now forces both μ(Z)=1 and liminf μ_N(Z)=0. On any subsequence attaining coefficient one, the limiting law concentrates entirely on the focal image while the physical sites' fraction exactly on that image tends to zero: apply (1) on its further subsequences. This is a concrete inverse mechanism for free-center-restricted strong-net hardness.

## 2. The dimension of the positive focal image

In a finite local definable C² graph chart c:U⊂R²→R³ on an open neighborhood of the relevant compact chart piece, the unit normal n is definable C¹, and S_n is continuous definable. The PSD-singular locus K_n of I−rS_n on the compact piece is definable (e.g. trace≥0, determinant=0 for a real symmetric tangent operator). The two signed focal maps \(F_n(u)=c(u)+r n(u)\) are definable C¹, and as maps of tangent spaces
\[
                       dF_n=(I-rS_n)\,dc.
\]
Since c is a regular chart, this gives rank dF_n≤1 **at every point of K_n**, whether or not K_n itself is a manifold. We need dimension control of its actual image rather than of its parameter set.

Suppose dim F_n(K_n)≥2. By definable C¹ cell decomposition that image contains a C¹ embedded cell of dimension d≥2, with a local definable regular parametrization g:V⊂R^d→F_n(K_n) of full rank d. Definable choice applied to the relation F_n(u)=g(v), u∈K_n, chooses a definable function s(v) taking values in K_n. A definable function on an open set is C¹ on a nonempty open subdomain after finite C¹ cell decomposition (take a full-dimensional domain cell). On that subdomain F_n(s(v))=g(v), so the ordinary chain rule gives rank dg≤rank dF_n(s(v))≤1, contradicting rank d≥2. This argument needs only C¹ F_n and avoids claiming the focal image is a smooth curve, which it need not be. The standard definable-choice and C¹ cell decomposition facts were already used in 179/186; convenient explicit statements are Pierzchała 2022, Theorems 2.8 and 2.9, https://doi.org/10.1016/j.aim.2022.108565, or van den Dries, Tame Topology and O-minimal Structures (1998).

Thus each signed local image has dimension≤1. A finite union of such images has dim≤1 and is definable. Compactness was checked in 192; if needed use compact definable chart portions with graph extensions covering Σ, then each local K_n is closed inside its compact portion and each image is compact. This proves the geometric part of (a).

## 3. All actual labels on a tame one-dimensional carrier are easy

More generally let K⊂R³ be a fixed definable set with dimension≤1. It has a finite definable cell decomposition into finitely many zero-dimensional points and one-dimensional injectively parametrized definable graphs on real intervals. To see the parametrization directly, in a cylindrical cell the first free coordinate of a one-dimensional cell is an interval, earlier coordinates are fixed, and each later coordinate is a definable continuous function of it. Use that interval coordinate's order. Compactness of each individual cell is unnecessary.

For any actual open Euclidean ball B (arbitrary center and radius), its inverse image on each interval parameter is definable in a family indexed by the center and radius. By o-minimal uniform component bounds there is a fixed finite s, independent of the ball, such that each inverse image is a union of at most s intervals/points. On the finite stock ordered by this parameter, each such component gives at most one consecutive label run (possibly empty). Repeated spatial labels are kept adjacent, so whole equal-parameter blocks are either selected or excluded exactly. Zero-dimensional cells likewise give at most one run. Concatenate the label orders of all the finitely many cells into one total order. Every ball trace is the union of at most S consecutive runs for some finite S depending only on K, including any coincidences at cell boundaries (cells are disjoint).

For k-heavy traces at least one run has length ≥ceil(k/S). Select every ceil(k/S)-th label from the total order. Any run of that length contains a selected label, and the number selected is at most N/ceil(k/S)≤S N/k (if the stock has fewer than k labels use the empty net). Thus linear size is uniform for all radii, all centers and all actual stock positions on K. This is a strong label net, not a weak net selecting synthetic points. The same argument covers closed balls if desired; here open balls suffice. For K=Z this proves the rest of (a).

## 4. The concentration defect and all-law iid conclusion

For δ>0 partition any stock into three classes:
\[
   E_N=P_N\cap Z,\quad
   F_N=\{p:\operatorname{dist}(p,Z)>\delta\},\quad
   B_N=\{p:0<\operatorname{dist}(p,Z)\le\delta\}.
\]
The exact focal class E_N has the linear upper of §3, even without any center/radius restriction. The far class F_N has the uniform fixed-δ sublog upper from 192 §2, for the actual fixed-radius center family. The near-but-not-on class B_N retains the ordinary unrestricted leading upper of 192 §3.

Along a positive-normalized-limsup subsequence, k→∞ as in 192 (otherwise τ≤N already gives zero normalization). Fix 0<η<1/2 and use thresholds \(k_E=k_F=\lceil\eta k\rceil,\ k_B=\lceil(1-2\eta)k\rceil\). A k-heavy ball contains enough labels in at least one of the three classes since their ceilings sum to at most k+2. Union the three label nets. As in 192, use an empty net for a class smaller than its threshold, and bounded within-class N/k causes a negligible normalized contribution. The exact class cost is ≤C R/η, hence o(R ln R); the far class cost is o(R ln R) for fixed δ,η by its fixed-order DS bound. For near-but-not-on class the sharp free ordinary ball upper gives normalized limsup at most \((1-2\eta)^{-1}\limsup|B_N|/N\), with repeated labels handled by the strict-trace genericization of 192.

Here the difference from 192 is that
\[
 \begin{aligned}
    \limsup |B_N|/N
       &= \limsup \big(\mu_N(\{\operatorname{dist}(p,Z)\le\delta\})
                                        -\mu_N(Z)\big)\\
       &\le \mu(\{\operatorname{dist}(p,Z)\le\delta\})
                                         -\liminf \mu_N(Z).
 \end{aligned}
\]
The inequality is Portmanteau for the first closed set, followed by the elementary limsup difference bound; B_N itself need not be closed. First send δ↓0 using compact Z and finite measure continuity from above, then η↓0. This proves (1). If Z is empty, all data are far in the sense of 191 and its uniform bound applies directly.

For iid sampling from a fixed Borel law μ, empirical weak convergence holds almost surely, and the scalar strong law applied to the bounded indicator 1_Z(p) gives \(\mu_N(Z)\to\mu(Z)\) on a probability-one event, regardless of discontinuity of that indicator at Z. On their intersection, (1) is a deterministic statement for the empirical sequence and simultaneously every choice of thresholds/subsequences. This gives (2) even for laws that charge Z entirely. It also permits deterministic approximations of arbitrary laws whenever weak convergence is strengthened to matching mass on this distinguished closed set.

The sublog statement does not claim linear nets for arbitrary iid laws. The off-image exceptional mass may decay arbitrarily slowly as δ→0, and the tame local constants in the far-class theorem may diverge as δ decreases. This argument gives neither quantitative estimates on that divergence nor uniform rates over laws.

## 5. Genuine difference between this and the free finite-stock problem

The fixed-radius positive tube and analytic osculating-circle constructions 185/187 have complete logarithmic order for finite stocks approaching a true focal point at arbitrarily fine scales. In those constructions Z is definable dim≤1 by §2. Each finite bank has strict physical round-ball inequalities, so after it is constructed its data labels may be chosen distinct and **outside Z** by arbitrary sufficiently small perturbations: the complement of a definable dimension≤1 set is dense in R³, and every finite strict trace bank has an open neighborhood preserving all comparisons. The centers and single radius do not change. Taking the spatial scales to zero gives empirical laws converging weakly to δ_p at the anchoring focal point p∈Z, yet μ_N(Z)=0 for all N. Their concentration defect is thus 1. This is a concrete separation between weak-limit control alone and the mass continuity in (1), and between fixed-law iid and migrating finite stocks. Full-order lower here means the existing Θ order in 185/187, not automatically sharp leading coefficient one.

Non-tame center surfaces and arbitrary variable-radius families were excluded throughout. Positive focal fiber necessity for tame finite-stock hardness is still conjectural; the new theorem shows that even if those positive-dimensional fibers create free finite-stock hardness, no fixed iid data law can reproduce a full-log coefficient there. The physical hard scale must keep some mass off Z even while approaching Z in the empirical limit.

Native controls enumerate exact linear hitting on real rational planar curve cells plus integer three-class threshold roundings; they verify finite ingredients, not definable cell theory or iid limit theorems.
