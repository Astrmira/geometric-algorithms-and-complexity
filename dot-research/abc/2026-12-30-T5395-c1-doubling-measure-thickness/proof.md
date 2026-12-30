# C1: empirical sublogarithmic bounds for locally measure-thick singular laws

## Scope

Let \(\mu\) be a fixed compactly supported atomless law in \(\mathbb R^d\), \(d\) fixed. Put \(E=\operatorname{supp}\mu\) and \(D=\operatorname{diam}E\). We consider independent observations \(P_n=(X_1,\ldots,X_n)\), and strong ball nets using **only the observed labels**. The inverse threshold is \(R=n/k\).

We isolate a sufficient geometric-measure condition not requiring absolute continuity. Say a measurable set \(G\subseteq E\) is measure-thick with constants \(c,h>0\), if
\[
 \mu(B(z,r/16))\ \ge c\,\mu(B(p,2r))
 \quad\text{for every }p\in G,\ 0<r\le h,\ z\in B(p,3r).          \tag{1}
\]
All these constants are independent of the actual sample and threshold. Replacing \(c\) by a smaller value, take \(c\le1\). Let \(g\) be any number in \([0,1]\) for which there exist countably many such measurable sets with their masses tending to \(g\) (or with liminf at least \(g\)); their constants need not be uniform.

Then almost surely, uniformly along all integer threshold sequences with \(k/\ln n\to\infty\) and \(R\to\infty\),
\[
 \limsup\frac{\tau_k(P_n)}{R\ln R}\ \le C_d(1-g).               \tag{2}
\]
In particular if \(g=1\), the expression tends to zero. This excludes full-logarithmic empirical strong-net hardness of any such fixed law throughout every fixed power window. The conclusion also holds uniformly for a prescribed polynomial number of starting offsets, by adjusting the logarithmic minimum threshold in the proof.

One new class satisfying \(g=1\) is any atomless doubling measure supported on a solid cube giving no mass to its boundary. More generally, consider a globally doubling \(\mu\) on \(E\) such that \(\mu\)-almost every point satisfies the local relative support-hole vanishing condition
\[
                  \frac{\sup_{z\in B(p,t)}\operatorname{dist}(z,E)}{t}
                   \longrightarrow0 \quad (t\downarrow0).
\]
Then (2) holds with \(g=1\). A support-hole threshold at a fixed sufficiently small constant, as used below, already suffices.

We give explicit genuinely singular, compactly supported, atomless, doubling distributions on a solid three-dimensional cube whose Hausdorff dimension **as measures** is arbitrarily close to zero, and for which this almost-sure empirical sublog bound holds. Thus neither singularity, nor even a very small measure dimension, alone is sufficient to produce the unrestricted C1 all-scale logarithmic coefficient.

The monograph already has stronger empirical sublog results for absolutely continuous laws in \`paper/geometric-transversals/chapters/11-log-moments.tex\`, proposition \`prop:ac-blocks\`. The purpose of this note is the singular local-measure criterion, not to improve that AC theorem.

## 1. Uniform counting controls

For any fixed \(q>0\), with probability one, eventually in \(n\) the following implications hold simultaneously for all integers \(k\ge D_q\ln n\) and all open balls \(B\), for a sufficiently large constant \(D_q\):
\[
 \#(P_n\cap B)\ge k/2 \ \Longrightarrow\ \mu(B)> k/(16n),       \tag{3}
\]
\[
 \mu(B)\ge q k/n\ \Longrightarrow\ P_n\cap B\ne\varnothing.   \tag{4}
\]
These are standard relative VC consequences; they also follow directly from the following double-sample proof, included so actual observed labels are guaranteed even when the law is singular.

For (3), if an offending open ball exists, use a rational inner approximation including all finitely many hits, with no extra probability mass. Pick an offending rational ball in a fixed enumeration; this justifies conditional ghost-sample statements. In an independent \(n\)-observation ghost sample its hit count \(Y\) has mean at most \(k/16\), so \(Y\le k/4\) with probability at least \(3/4\). Condition now on the pooled \(2n\) observations, then uniformly split into two \(n\)-subsets. A trace with original count \(X\ge k/2\) and ghost count \(Y\le k/4\) has at least \(k/2\) total indices and at least \(2/3\) first-half share. The hypergeometric tail bounds its chance by \(\exp(-k/36)\). There are \(O_d((1+n)^{d+2})\) pooled traces by the paraboloid lift; union and divide by ghost success probability.

For (4) an empty offending ball admits a rational inner approximation of mass \(>qk/(2n)\), still empty. With probability at least \(1/2\) for large enough \(qk\), a ghost sample has at least \(qk/4\) hits. The probability that all \(h_B\ge qk/4\) indices of a fixed pooled trace lie in its second half is at most \(2^{-h_B}\) under a random split. Again union over the polynomial trace count. Summing these two failure bounds over \(k\ge D_q\ln n\) gives a summable series in \(n\), for sufficiently large fixed \(D_q\). Borel–Cantelli proves (3)–(4). A polynomial number of prescribed contiguous block offsets adds only a polynomial factor to these bounds.

There is no assertion here about an exponentially large offset set; we use only the displayed logarithmic threshold. Atomlessness guarantees all observed sites are distinct almost surely.

## 2. Actual sample stencils from a measure-thick set

Fix a measure-thick set \(G\) with constants \(c,h\) in (1). Work on a realization for which (3)–(4) hold with \(q=c/16\), and the proportion of observations in \(G\) tends to \(\mu(G)\). Let \(P_G=P_n\cap G\). Use balls having at least \(k/2\) good labels first.

The following elementary Euclidean stencil works. If a ball \(A\) of radius \(r>0\) contains \(p\), every ball \(B\) of radius \(R_B\ge r/2\) intersecting \(A\), with center \(a\), satisfies \(\|a-p\|\le R_B+2r\). Along the segment \(pa\), the point \(u\) at distance \(\min(\|a-p\|,9r/4)\) from \(p\) is either the center, or has distance at most \(R_B-r/4\) from \(a\). Hence \(B(u,r/4)\subseteq B\).

Choose once a finite \(1/32\)-net \(W\subset B(0,3)\) of \(\overline B(0,9/4)\). (Its size depends only on \(d\).) The locations \(z=p+rw\) cover all possible \(u\) to distance \(r/32\). If **actual sample labels** are available from all the balls \(B(z,r/16)\), choose one from each; at least one is at distance at most \(3r/32<r/4\) from the proper \(u\). This same stencil hits every such intersecting ball. Notice that \(R_B/r\) has no upper bound.

For the family of balls of radius \(r\le h\) with at least \(k/2\) good labels, choose one of radius at most twice the current radius infimum and remove all balls intersecting it. The infimum for this specific empirical family is positive once \(k/2\ge2\), since the sample is finite and distinct. For a chosen ball \(A\), choose an actual good sample hit \(p\in P_G\cap A\). By (3),
\[
 \mu(B(p,2r))\ge\mu(A)> k/(16n).
\]
The containment uses \(p\in A\). Thus by (1) every mini-ball \(B(p+rw,r/16)\), \(w\in W\), has mass at least \(c k/(16n)\). Implication (4) at \(q=c/16\) provides actual sample labels for the entire stencil. Every removed ball has radius at least \(r/2\) and is hit by that stencil. Chosen balls are pairwise disjoint and each charges at least \(k/2\) disjoint good sample labels. All small-radius good-heavy balls are therefore hit by at most \(C_d |P_G|/k\) actual labels.

Large balls of radius greater than \(h\) cost a fixed \(O_d((1+D/h)^d)\) additional labels. Partition a bounding cube into cells of diameter at most \(h/2\), and select one actual good sample reference \(p\) from each cell containing a good label. A ball of radius greater than \(h\) containing any good label in that cell intersects the auxiliary ball \(A=B(p,h)\). No heaviness is required of this auxiliary ball. But compact support gives a constant
\[
                         m_h=\inf_{p\in E}\mu(B(p,2h))>0.
\]
Indeed cover \(E\) by finitely many open \(h\)-balls centered at support points; if \(p\) is in one, that whole ball lies in \(B(p,2h)\), and each of their positive masses can be bounded below by their positive finite minimum. By (1) at radius \(h\) all corresponding stencil mini-balls have mass at least \(c m_h\). For \(k/n\) sufficiently small this is at least \(qk/n\), so (4) again provides real sample labels. The geometric stencil hits the large ball. This gives the fixed cell-count cost.

The remaining balls of at least \(k\) sample labels have at least \(k/2\) bad labels outside \(P_G\). The usual finite VC net, choosing from those bad labels, gives
\[
 \tau_k(P_n)\le C_d\left[
 \frac{|P_G|}{k}+(1+D/h)^d+
 \frac{n-|P_G|}{k}\ln\!\left(2+\frac{n-|P_G|}{k}\right)
 \right]                                                        \tag{5}
\]
for every eligible threshold simultaneously, with no contribution if the bad-heavy family is empty.

For a fixed \(G,c,h\), divide (5) by \(R\ln R\). As \(k/\ln n\to\infty,\ R\to\infty\), eventual eligibility follows from (3)–(4) and \(k/n\to0\). The first two terms vanish, and the upper limit of the last is at most \(C_d(1-\mu(G))\) by the strong law. Take the intersection of these probability-one events for the assumed countably many \(G\), and take the limit of their masses. This proves (2). The finite threshold estimates hold on one event for each \(G\), so they give uniform conclusions on every fixed power window rather than just a separate probability-one statement for each preselected threshold trajectory. For polynomially many offsets the sample-good fractions for each fixed \(G\) are also uniformly controlled to any fixed error by a binomial exponential tail and union; hence the asserted polynomial-offset extension holds.

## 3. Doubling makes local support mesh into actual mass mesh

Assume \(\mu(B(y,2t))\le\Lambda\mu(B(y,t))\) for every \(y\in E,\ t>0\). Define
\[
 G_s=\{p\in E:\ \operatorname{dist}(z,E)\le t/128
                  \text{ for all }0<t\le s,\ z\in\overline B(p,t)\}.
\]
As before \(G_s\) is measurable (closed) by continuity and the equivalent countable radius conditions. For \(p\in G_{4h}\), \(r\le h\) and \(z\in B(p,3r)\), choose a nearest support point \(y\). Then
\[
 \|z-y\|\le r/32,\qquad
 B(y,r/32)\subseteq B(z,r/16),\qquad
 B(p,2r)\subseteq B(y,8r).
\]
The last containment uses \(\|y-p\|\le3r+r/32\). Eight applications of the doubling inequality (factor 256) give
\[
 \mu(B(z,r/16))\ge\mu(B(y,r/32))\ge
 \Lambda^{-8}\mu(B(p,2r)).
\]
Thus \(G_{4h}\) is measure-thick with constants \(c=\Lambda^{-8}\), \(h\). If the local relative support-hole ratio tends to zero at \(\mu\)-almost every point, then these sets exhaust full mass as \(h\downarrow0\), giving \(g=1\). More generally the upper limit in (2) is at most a dimensional constant times the mass not covered by \(\bigcup_{m\ge1}G_{1/m}\).

If \(E=[0,1]^d\) and \(\mu\) gives full mass to its interior, take the compact interior exhaustion as the good sets, since every sufficiently small ball around an interior point lies inside the support. This proves the solid cube doubling case, without an assumption of Lebesgue density of \(\mu\).

## 4. Explicit singular examples of arbitrarily small measure dimension

Take the distribution \(\nu_a\) of the triadic expansion
\[
                     X=\sum_{j=1}^\infty \xi_j 3^{-j},
 \qquad \Pr(\xi=0)=\Pr(\xi=2)=a,\qquad
        \Pr(\xi=1)=1-2a,\quad 0<a<1/3 .
\]
The digits are independent. All triadic cylinder intervals have positive mass. The distribution is atomless because all individual word masses tend to zero along an infinite address (possible double addresses at triadic endpoints form a countable null set). Its support is the whole interval \([0,1]\).

### 4.1 Exact adjacent-cell estimate and doubling

Write \(p_0=p_2=a,\ p_1=1-2a\), and \(L=(\max_i p_i)/(\min_i p_i)\). Any two adjacent level-\(j\) triadic intervals have mass ratio in \([L^{-1},L]\): adding one to the base-three integer address changes one digit to its successor and changes a trailing string of \(2\)'s to \(0\)'s. The equal first and last digit probabilities make the entire carried suffix contribute ratio exactly one. This is why allowing arbitrary unequal product digit probabilities would not suffice for the same conclusion.

For an interval ball \(B(x,r)\) centered at \(x\in[0,1]\), \(0<r\le1\), choose a triadic cell length \(b\) with \(b\le r/4<3b\). The intersection with \([0,1]\) contains at least one entire such cell, up to its null endpoints. The outer interval \(B(x,2r)\cap[0,1]\) meets at most 50 cells of that level because \(r/b<12\). Each such cell differs in index by at most 50 from the chosen cell. Hence
\[
                   \nu_a(B(x,2r))\le 50L^{50}\,\nu_a(B(x,r)).
\]
For \(r>1\) the estimate is immediate. Denote this constant by \(\Lambda_1\).

In dimension three take the product \(\mu_a=\nu_a^{\otimes3}\). Its support is \([0,1]^3\), with no boundary mass. An inner axis box of coordinate half-side \(r/2\) lies inside the Euclidean ball \(B(p,r)\), and \(B(p,2r)\) lies inside the outer coordinate box of half-side \(2r\). Two one-dimensional doublings in each coordinate give
\[
                         \mu_a(B(p,2r))\le \Lambda_1^6\mu_a(B(p,r)).
\]
So the law is globally doubling as required in section 3. It follows that its iid empirical samples satisfy (2) with \(g=1\).

### 4.2 Singularity and measure dimension

By the strong law of large numbers, for \(\nu_a\)-almost every unique triadic digit address, the asymptotic relative frequency of \(0\) equals \(a\ne1/3\). For ordinary Lebesgue measure the frequency is \(1/3\) almost surely, because the uniform triadic digits are independent. The set with frequency \(a\) is consequently a \(\nu_a\)-full but Lebesgue-null set. Thus \(\nu_a\), and also \(\mu_a\), are singular.

The measure dimension here means \(\inf\{\dim_H Z:\mu_a(Z)=1\}\), not the Hausdorff dimension of the whole support (which is three). Put
\[
                    H(a)=-2a\ln a-(1-2a)\ln(1-2a).
\]
At level \(j\) a triadic cube in \([0,1]^3\) is a word of \(j\) triples of digits, and its mass is the product of those triple probabilities. The strong law for the logarithms of these positive probabilities gives \(-j^{-1}\ln(\text{cube mass})\to3H(a)\) at \(\mu_a\)-almost every address. For each \(\eta>0\), eventually every containing cube of such an address has mass at least \(\exp(-j(3H(a)+\eta))\). At every level there can be at most \(\exp(j(3H(a)+\eta))\) cubes of that mass. Cover, for every \(j\ge J\), the set whose inequalities hold at all levels \(j\ge J\) by these cubes of diameter \(\sqrt3\,3^{-j}\). This proves its Hausdorff dimension is at most \((3H(a)+\eta)/\ln3\). Union over \(J\) covers a full-measure set. Letting \(\eta\downarrow0\) (and intersecting the full-measure cover sets) yields a full-measure set of dimension at most \(3H(a)/\ln3\).

As \(a\downarrow0\) this upper bound tends to zero. We need no matching lower dimension result here. This proves that the explicit singular distributions satisfying the empirical sublog theorem can have measure dimension arbitrarily close to zero. They remain fully supported on the solid cube, where the relative weak-to-strong local replacement is effective.

## 5. Independent exact controls and novelty boundary

The separate \`c1_nonporosity_support_empirical_sublog\` packet has 8,260 exact physical intersecting-ball and snapped-stencil controls, including radius ratios up to \(2^{180}\), and a real integer-stock greedy bank. This note uses those genuine Euclidean stencil inequalities with the slightly looser \(r/16\) snap, which still leaves strict inward margin.

The new \`replay.js\` independently tests the mass geometry, using integer triadic cylinder weights for four distinct probability laws, including very biased singular ones. It checks 118,056 adjacent cell ratios through eight-digit carries, 15,120 actual interval mass doubling inequalities on exact triadic endpoints, and 1,628 products of exact triadic box masses. In the last check, work at a common triadic mesh \(b\) with \(r=32b\). The cube centered at \(z\) of half-side \(b\) is strictly inside \(B(z,r/16)\); the cube centered at \(p\) of half-side \(2r\) covers \(B(p,2r)\). Their exact product masses, combined with the proved doubling constant, bound the physical ball-mass ratio as claimed. These are independent actual-law mass bounds, not an approximation based on arbitrary weights assigned to false incidences. The reported entropy numerics just illustrate the analytic dimension estimate; its proof uses the displayed exact entropy function and the strong law.

The criterion requires genuinely positive **nearby mini-ball mass**, not merely an everywhere dense support; the latter alone suffices for the previous ideal support-net theorem but may not provide actual finite-sample labels at scale \(k/n\). Nor does singularity of the law, without checking local mass comparability, establish the new empirical upper bound. These statements leave free finite-stock C1 and the possible genuinely thin singular all-scale law unresolved.
