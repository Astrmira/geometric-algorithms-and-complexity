# Strongly separated self-similar supports: linear ball nets for arbitrary uniformly positive cylinder weights

This is a direct dynamical consequence of the diffuse-doubling physical ball theorem 104. It allows nonuniform and nonstationary weights, does not need an Ahlfors law, and can have arbitrarily small positive dimension. It is a model class, not the unrestricted free C1 statement.

## 1. Statement

Let \(K\subset\mathbb R^d\) be the nontrivial compact attractor of a finite iterated similarity system
\[
 f_i(x)=a_i O_i x+b_i,\qquad 0<a_i<1,\quad i=1,\ldots,L,\ L\ge2,
\]
with **strong separation**: the compact \(f_i(K)\) are pairwise disjoint. Let μ be the pushforward of any symbolic probability on the address space for which there is a fixed p₀>0 satisfying
\[
 \mu(K_{wi})\ge p_0\,\mu(K_w)\quad
 \text{for every cylinder }K_w=f_w(K)\text{ and child }i.
 \tag{1}
\]
At the root μ(K)=1. Unique addresses hold by strong separation, so these are ordinary actual disjoint child subsets, not just symbolic weights. Positive Bernoulli weights give (1), as do uniformly positive nonstationary or history-dependent conditional weights. The proof does not use independence of successive symbolic digits or an exact entropy dimension.

Then for all ordinary ambient Euclidean balls,
\[
 H(\mu,R)=\Theta_\mu(R)\quad(R\ge1),
 \qquad
 \tau_k(P_N)=\Theta_\mu(N/k)
\]
almost surely for one iid sequence, simultaneously at every sufficiently large prefix N and every integer 1≤k≤N. The net always consists of chosen support/actual label points. No orientation, center, radius or arithmetic restriction is put on the ranges.

## 2. Doubling from one fixed ancestor

Write \(a_{\min}=\min_i a_i>0,\ a_{\max}=\max_i a_i<1,\ D_0=\operatorname{diam}K>0\), and \(g=\min_{i\ne j}\operatorname{dist}(f_iK,f_jK)>0\), by compact strong separation. Let a_w be the product similarity ratio of a word. For any x∈K and r>0, take the minimal prefix w of its address with
\[
 a_wD_0\le r/2
\]
(including the empty prefix if r/2≥D_0). Then \(K_w\subset B(x,r)\) physically, since x∈K_w and diam(K_w)≤r/2<r. If w is nonempty, minimality gives \(a_w>a_{\min}r/(2D_0)\).

Choose a fixed integer M sufficiently large that
\[
 g\,a_{\min}a_{\max}^{-M}/(2D_0)>2 .
\]
If w has more than M symbols, take its ancestor u by deleting M suffix symbols. Then \(g a_u>2r\). For any point y of \(K\setminus K_u\), its address and that of x first differ at children of some proper ancestor v of u. Strong separation at that ancestor gives \(|x-y|\ge g a_v\ge g a_u>2r\). Thus \(B(x,2r)\cap K\subset K_u\). If w has at most M symbols take u to be the root and this inclusion is automatic. In either case iterating (1) through at most M child probabilities yields
\[
 \mu(B(x,2r))\le\mu(K_u)\le p_0^{-M}\mu(K_w)
                      \le p_0^{-M}\mu(B(x,r)).
\]
This is the genuine ambient-ball doubling estimate. For w empty the same conclusion is trivial. No approximate metric on the symbolic tree has replaced the Euclidean distances.

Also the compact support of μ is all K, because every cylinder is positive and arbitrarily small cylinders about each point exist. Its atoms have zero mass since (1) and L≥2 imply child weights ≤1−p₀, and hence every nested cylinder mass along a fixed address tends to zero.

## 3. Hyperplane diffuseness in the affine span

Let V=aff K have intrinsic dimension m≥1. For m≥2 (and indeed for m=1 with its relative hyperplanes), choose a fixed affine-independent collection of m+1 points \(p_0,\ldots,p_m\in K\). Its minimum width over all unit directions in V is some w₀>0: the direction-dependent maximum minus minimum projection is continuous on the compact relative unit sphere and cannot vanish because the points span V. Every cylinder K_w has affine span V, as it is a same-dimensional similarity copy contained in K; the induced map V→V is a similarity.

For every x∈K and sufficiently small r choose the same minimal word w as in Section 2. All the m+1 points \(f_w(p_i)\) lie in the actual B(x,r), with width at least a_w w₀ > \(a_{\min} w_0 r/(2D_0)\) against every unit relative normal (orthogonal rotations do not alter minimum width). Against any relative affine hyperplane L in V, at least one of their distances to L is at least half this width. Thus S=K is uniformly hyperplane diffuse in the affine span, with a fixed positive constant independent of x,r and of the digit weights.

If m≥2, identify V isometrically with R^m. Every ambient open ball restricts to either the empty set in V or an ordinary open ball in V at the projected center and radius \(\sqrt{\rho^2-d(c,V)^2}\) (positive when nonempty). Conversely every relative ball is realized by an ambient ball with center in V. Hence the ordinary-ball trace family on the support is exactly unchanged by passing to the affine span. Apply the diffuse-doubling theorem 104 in dimension m to obtain both required assertions.

If m=1, true ambient ball traces on the line are ordinary intervals. The nonatomic ordered law has a linear-size support quantile net at every mass threshold (take separated successive cdf levels of gap less than 1/R). Disjoint intervals of mass comparable to 1/R give the matching lower. In a finite distinct prefix, selecting every k-th point in sorted order hits all intervals of length at least k in labels; disjoint consecutive k-label blocks give a matching lower, with harmless endpoint and final-block constants. This proves the same assertions in dimension one directly.

## 4. Scope

The only dynamical properties used were a single fixed strong separation gap, uniformly bounded contraction ratios and the positive conditional child weight. The weights may vary arbitrarily over the tree subject to (1). In particular this is not just the usual uniform Bernoulli / Ahlfors case. The theorem does not cover general self-affine systems, overlapping similarities whose weights destroy doubling, or nonstationary geometries with branch contractions tending to zero. Relaxing uniform diffusion or doubling is genuinely important because those excluded settings can sustain the high-bit hierarchical geometric hard constructions. No unrestricted simultaneous-window lower or B2 line is implicated.
