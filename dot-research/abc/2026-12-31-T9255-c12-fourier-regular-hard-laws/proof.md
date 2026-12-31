# Fourier-regular hard laws: near-maximal Fourier dimension and full-dimensional Salem variants

This strengthens packet 86 without changing its actual Euclidean ball geometry. It is a harmonic-analysis property of the *same* single limiting law. The finite lower input, strict physical bank normalization, random spatial parent placements, smooth pushforward-density proof and iid transfer are exactly those of 86. No new critical full-log finite lower bound is asserted.

## 1. Statement

Under the finite short-bit lower assumption (1) of 86 at exponent β∈(0,1], for every prescribed 0<s<3 there is one compact atomless singular probability μ with the ambient s-Frostman, exact linear normalized sphere/plane power slab bounds and sparse measure/iid lower of 86A, and additionally
\[
 |\widehat\mu(\xi)|\le C_s(1+|\xi|)^{-s/2}\qquad(\xi\in\mathbb R^3).
 \tag{1}
\]
The Fourier convention here is \(\widehat\mu(\xi)=\int e^{i\xi\cdot x}d\mu(x)\); a normalization by 2π changes constants only.

In the full-local-dimension variant 86B, with its arbitrary prescribed divergent loss g(R), one may require (1) for **every** fixed s<3 simultaneously on that same μ, with its own constant C_s. The support is compact of Lebesgue measure zero, has local mass dimension 3 at every support point and Fourier dimension 3 (in the usual range [0,3]); in particular it is a full-dimensional singular Salem support carrying a measure with all these decays. It still has the exact uniform linear sphere-power slab bound from 86, and the hard lower Ω(R(ln R)^β/g(R)) on unbounded scales, including iid.

For β=1/2 these conclusions are unconditional by main's existing unit-aperture primal short-bit lower, as cited in 85/86. For β=1 they remain conditional on the original free critical C2 question. The lower is sparse, not all scales. By Fourier inversion, when s>2, all one-dimensional orthogonal projections onto unit directions additionally have uniformly bounded Hölder-continuous densities of any fixed Hölder exponent 0<γ<s/2−1: integrate the Fourier bound along that line with weight |t|^γ. Uniformly bounded sphere-power densities are the separate result of 86; no Fourier decay of arbitrary nonlinear power pushforwards is claimed in this note.

## 2. Exact conditional Fourier identity

For each generation let ν_j be the equal-mass discrete probability on the centers of its actual original cubes, and set
\[
 D_j(\xi)=\widehat\nu_j(\xi)=P_j^{-1}\sum_{C\text{ at level }j} e^{i\xi\cdot c_C}.
\]
We keep a fixed common ambient orientation of all cubes and bank similarities (translations and positive scalar homotheties). This is precisely permitted in 86; no rotations are needed.

At any transition, the conditional expected center law of a child relative to its parent center is one translation-invariant probability K_j that is identical for every parent. In a benign step of branching q_j³, it is the uniform measure on the deterministic subcube-center offsets, convolved with the uniform random shift cube of half side
\[
 h_j=(1-8\zeta_j)r_{j-1}/q_j .
\]
Indeed each subcube's displacement from its center is uniform in that same centered cube. In a hard step, K_j is the equal-mass measure on the fixed scaled normalized bank offsets, convolved with the uniform common translation cube of half side
\[
 h_j=(1-8\zeta_j)r_{j-1}.
\]
The fact that the latter shift is common to all children of one parent does not change this expectation. Every actual displacement satisfies the same cube-containment and strict sign conditions established in 86.

It follows exactly, conditionally on the previously fixed layout, that
\[
 \mathbb E(D_j(\xi)\mid\mathcal H_{j-1})=D_{j-1}(\xi)m_j(\xi),
 \qquad m_j(\xi)=\widehat K_j(\xi).
 \tag{2}
\]
The discrete grid or bank offset factor has modulus at most one. The uniform shift cube factor is \(\prod_{\ell=1}^3 \operatorname{sinc}(h_j\xi_\ell)\), with \(\operatorname{sinc}(0)=1\). At least one coordinate has absolute value at least |\xi|/√3, and in both steps \(h_j\ge c r_j\): the benign child half side is \(\zeta_j r_{j-1}/q_j\), the hard half side is \(\zeta_j r_{j-1}n^{-A}\), with \(\zeta_j<1/100\). Therefore
\[
 |m_j(\xi)|\le\min\{1,C/(|\xi|r_j)\}.
 \tag{3}
\]
All offsets and scale parameters here are predetermined by the schedule and bank choice, regardless of the earlier chosen parent centers.

## 3. Simultaneous density and Fourier layout selection

For a fixed ξ, each parent contributes to D_j a complex random variable of modulus at most 1/P_(j−1), because it has that mass and its offspring average complex exponential has modulus at most one. Contributions are independent across parents conditional on the earlier fixed layout. Real and imaginary Hoeffding, with a union bound, gives
\[
 \Pr(|D_j(\xi)-m_j(\xi)D_{j-1}(\xi)|>e_j/2\mid\mathcal H_{j-1})
 \le4\exp(-c P_{j-1}e_j^2).
 \tag{4}
\]
Both the random D_j and its conditional mean are uniformly Lipschitz functions of ξ with constant at most √3, since all actual child centers remain in the root cube [-1,1]³. Cover the frequency ball |\xi|≤r_j^−2 with a mesh of radius e_j/(16√3). Its cardinality is at most C(1+r_j^−2/e_j)^3. Thus success on the mesh yields the uniform bound
\[
 |\varepsilon_j(\xi)|=
 |D_j(\xi)-m_j(\xi)D_{j-1}(\xi)|\le e_j
 \quad(|\xi|\le r_j^{-2})
 \tag{5}
\]
with failure probability at most
\[
 \exp(O(1+L_j+|\ln e_j|)-cP_{j-1}e_j^2),\qquad L_j=-\ln r_j.
\]

For the fixed-s theorem choose a number s_F<3 sufficiently close to 3 as specified below, and set e_j=r_j^{s_F/2}. Choose the benign density ratio and small hard padding constant δ of 86 so that also
\[
 s_0>s_F(1+\delta).
 \tag{6}
\]
This is possible by choosing s_b close enough to 3 and δ sufficiently small; the other strict restrictions (15) of 86 can hold at the same time. Then the same inequalities from 86,
\[
 Q_{j-1}=\ln P_{j-1}\ge s_0L_{j-1},
 \qquad L_j\le(1+\delta)L_{j-1},
\]
give
\[
 P_{j-1}e_j^2=\exp(Q_{j-1}-s_FL_j)\ge
 \exp((s_0-s_F(1+\delta))L_{j-1}).
 \tag{7}
\]
This grows exponentially in L_(j−1), dominating the log mesh and all stage index losses. The initial deterministic grid can be sufficiently fine that Fourier-mesh failure in (5) is less than 1/4 at every stage, as is the smooth-density mesh failure in Section 4 of 86 after a corresponding enlargement of its initial q_0. Their union has conditional probability less than 1/2. Thus we choose at each stage one layout satisfying both requirements. This is an existence choice of actual finite child translations at each step, not an assumption that independent stages survive undisturbed, and not separate incompatible limiting laws.

The schedule and all physical strict signs, full local density selection, and hard lower properties of 86 are preserved. In particular the Fourier additional condition does not change P_j, r_j or alter the log ratio controlling the hard lower.

## 4. Frequency-dependent damping from a finite block

Fix target s<3. Choose a small 0<η<1/4 and s_F<3 so that
\[
 (1-2\eta)s_F>s.
 \tag{8}
\]
Choose a fixed integer M with Mη>s/2. When choosing δ above, require additionally
\[
 (1+\delta)^M<(1-\eta)/(1-2\eta).
 \tag{9}
\]
For any big T=|\xi|, let j_* be the last index with \(L_{j_*}\le(1-\eta)\ln T\). There are at least M preceding indices for large T. The next stage crosses that bound and each log-ratio jump is at most 1+δ. Consequently the last M indices \(j_*-M+1,\ldots,j_*\) all satisfy
\[
 (1-2\eta)\ln T\le L_j\le(1-\eta)\ln T.
 \tag{10}
\]
At each of these stages, (3) gives \(|m_j|\le C T^{-\eta}\), and (5) applies to ξ because \(L_j\ge(1-2\eta)\ln T>\tfrac12\ln T\). Its allowed error is at most \(T^{-(1-2\eta)s_F/2}\). The initial D just before this block, regardless of any earlier resonance peaks, has modulus at most 1. Iterating (2),(5) through the M stages thus yields
\[
 |D_{j_*}(\xi)|\le (CT^{-\eta})^M+
 T^{-(1-2\eta)s_F/2}\sum_{h=0}^{M-1}(CT^{-\eta})^h
 \le C_s T^{-s/2}
\]
by (8) and the choice of M.

For all later stages (5) continues to apply at that same ξ, and |m_j|≤1. Also \(L_j\) increases by at least a fixed positive amount at each step. Their summed errors are bounded by a geometric series starting below \(C T^{-(1-2\eta)s_F/2}\). Hence \(|D_j(\xi)|\le C_s T^{-s/2}\) for all j≥j_*. Couple the centers with the final address law: the final support point in a depth-j cube is within √3 r_j of its center, so ν_j→μ weakly. Passing to the limit proves (1) for large T, and adjusting the constant covers bounded T. This argument does not require that each individual stage Fourier multiplier has power-law decay sufficient on its own. The repeated small-frequency-log jumps furnish an actual block of M dampers, while only much later mesh errors need be small.

## 5. Full Fourier dimension in the full-local-dimension schedule

In the 86B variable-padding construction we know \(Q_j/L_j\to3\), \(L_j/L_{j-1}\to1\). At each transition replace \(s_F\) in the allowed Fourier error by a **predetermined-by-scale** value
\[
 s_{F,j}=\min\{3,\ Q_{j-1}/L_j\} - L_j^{-1/2}
\]
once this quantity is positive; use any fixed small positive value for finitely many initial indices. These values depend only on branching and contraction sizes, not on the random parent placements. They tend to 3, and
\[
 P_{j-1}e_j^2=\exp(Q_{j-1}-s_{F,j}L_j)\ge \exp(\sqrt{L_j}),
 \qquad e_j=\exp(-s_{F,j}L_j/2).
\]
To remove the finitely initial exception, keep the original fixed high s_0 and sufficiently fine initial grid from 86. At every stage \(Q_{j-1}/L_j\) is already bounded below by a fixed constant >2 by its original invariant, and L_j can be made sufficiently large initially for s_(F,j)>0. Hence the displayed formula and bound hold at every stage. The square-root exponential uniformly dominates the log mesh count. This permits the same joint layout selection as in Section 3 while the s_(F,j) tend to 3.

Now for any given s<3 choose η,s_F,M as in (8), and apply the block argument only at sufficiently large T that all those late indices have s_(F,j)≥s_F and all consecutive log-ratio jumps meet (9) with a small enough effective δ. Such a T exists by the two limits; the locations of finite hard stages do not matter. The same proof gives (1) for that fixed s. Since the layout conditions were chosen with s_(F,j), not with any particular s, this is one compact law with the Fourier decay for all s<3 (each separate fixed constant may change). The full local mass dimension, singularity, linear power slab bound, and the loss-g lower on unbounded scales are unaffected.


## 6. Consequence for actual iid Delaunay graph storage

The same laws can have superpolylogarithmic expected Delaunay edge growth relative to the sample size, despite the exact linear slab bound and even full Fourier dimension. This is a consequence of the previously proved genuine Delaunay-density-to-net inequality (packet 64, Section 2), not a converse that would make all dense Delaunay laws hard.

Indeed (3) of 86 implies that every fixed Euclidean plane and sphere has μ-mass zero. By conditioning sequentially, distinctness, no three collinear, no four coplanar and no five cospherical all hold almost surely in every finite iid sample. Thus the actual GP Delaunay inequality applies. Suppose at a sparse mass scale R the measure net lower is H(μ,R)≥c R f(R), where f(R)→∞ (for example \(f(R)=\sqrt{\ln R}/\ln\ln(16+R)\) in the full-Salem version). Draw N=ceil(C R ln R) iid actual support labels with C sufficiently large. The usual relative VC sampling bound for ordinary balls (see 81 Section 7) gives, with probability 1−o(1), that every ball of μ-mass at least 1/R has at least k=floor(N/(2R)) actual sample labels. Hence on that event the sample's minimum k-net is at least H(μ,R). Set R'=N/k≈2R. With \(D_k(P_N)\) the expected number of actual GP Delaunay edges of an independent 1/k Bernoulli subset of this realized stock, the prior genuine inequality states
\[
 \tau_k(P_N)\le C_1R'[1+\ln(2+D_k(P_N)/R')].
\]
The lower therefore forces \(D_k(P_N)\ge c_1R\exp(c_2 f(R))\) on the same high-probability event (changing constants and taking sufficiently large R). Averaging the actual Bernoulli subset over iid data, its cardinality M is binomial of mean R' and its labels conditional on M are iid μ. If \(d_m=\mathbb E e_m\) for m iid sites, then
\[
 \mathbb E d_M\ge c_3 R\exp(c_2 f(R)).
\]

For l≥m≥2 the exact backward Delaunay inclusion gives
\[
 d_m\ge \frac{m(m-1)}{l(l-1)}\,d_l.
\]
To see it, every genuine edge of an l-site GP stock remains a genuine edge when its two endpoints survive a uniformly chosen m-subset: its original empty sphere still witnesses it, or the surviving tiny stock has all pairs. Average over the subset and stock. Take m=floor(R). On M≥m this bounds d_M by d_m M(M−1)/(m(m−1)); its expectation multiplier is O(1) because R'≈2R. The tail M<m has exponentially small probability by Chernoff and d_M≤M(M−1)/2≤m² there. Consequently along these comparable integer scales
\[
 d_{\lfloor R\rfloor}\ge c_4R\exp(c_2f(R)).
\]
In particular choosing the full-Salem construction with \(g(R)=\ln\ln(16+R)\) gives one compact singular law with local and Fourier dimension 3, uniform sharp power-slab control, but expected genuine iid Delaunay edge counts exceeding \(m(\ln m)^a\) for every fixed a at an unbounded common sequence of m. This addresses real auxiliary Delaunay graph complexity, not the running time or recall of an arbitrary approximate nearest-neighbor index; it does not contradict a sparse ANN graph's possible existence.
