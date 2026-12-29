# C3: Arbitrarily permuted separated cylinder arms

**Scope.** This is a refinement of the separated-arm proposition in `paper/geometric-transversals/chapters/12-arms.tex`, compared against main `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`. The quoted proposition assumes the axial order of the arms agrees with their angular circular order. The theorem below allows an arbitrary permutation and arbitrary point precision. It is a restriction on data support, not a result for unrestricted three-dimensional ball nets, and no global novelty claim is made.

## The premise and conclusion

Write points on the unit circular cylinder as \((x,\cos\varphi,\sin\varphi)\). A finite set of \(N\) distinct labels is partitioned into nonempty groups \(P_i\). The axial coordinates of group \(i\) lie in \([a_i,b_i]\), \(a_i>0\), with \(b_{i+1}\le\sigma a_i\). Its angular coordinates have circular distance at most \(\epsilon/4\) from \(\alpha_i\). All distinct centers have circular distance at least \(\delta\), and assume in the first theorem that all indexed centers are distinct. Here \(0<\delta\le1\), \(\epsilon=(\delta/100)^2\), and \(0<\sigma\le\epsilon/100\). The \(\alpha_i\) are **not** required to follow the axial order. For finite \(Y\), let \(\tau_r(Y)\) be the minimum number of its own labels hitting every open ball with at least \(r\) labels of \(Y\); set it to zero for \(r>|Y|\).

**Theorem.** Each Euclidean open ball partially intersects at most four groups. On the remaining groups its complete hits are the union of (i) a small-\(x\) prefix intersected with a circular interval of angular centers and (ii) a single axial interval. Both descriptions ignore the at most four exceptional groups. Consequently, with an absolute implied constant,
\[
 \tau_r(P)\ \le\ O(N/r)+\sum_i\tau_{\lceil r/8\rceil}(P_i),\qquad
 \sum_{r=1}^N\tau_r(P)\ \le\ O(N\log(2N))+8\sum_i\sum_{s=1}^{|P_i|}\tau_s(P_i).
\]
The bound of four partial groups is sharp even with two labels per group. There need not be any constant bound on the number of axial runs of whole hits. Thus merely replacing eleven in the ordered-arm argument by a larger absolute constant cannot prove the result.

## Proof

A ball with center \((u,v,w)\) and radius \(\rho>0\) has power \(f(x)+g(\varphi)\) on the cylinder, where
\[
 f=x^2-2ux,\quad g=K-U\cos(\varphi-\theta),\quad
 U=2\sqrt{v^2+w^2},\quad K=1+u^2+v^2+w^2-\rho^2,\quad W=|K|+U.
\]
Negative power means inside. Define \(H(x)=x(x+|u|)\), strictly increasing at \(x>0\). Unlike \(|f|\), this is a **single** scale across the cancellation region. Always \(|f|\le2H\), and, outside the interval \([|u|/2,4|u|]\), \(|f|\ge(2/5)H\). For \(u\le0\) the lower estimate holds everywhere. For \(u>0\), use \(2u-x\ge x+u\) at \(x\le u/2\), and \(x-2u\ge(2/5)(x+u)\) at \(x\ge4u\). Also \(H(\sigma x)\le\sigma H(x)\).

Set aside the following groups:

1. At most one meeting the cancellation interval when \(u\ne0\), since \(\sigma<1/8\).
2. For \(W>0\), at most one with \(H([a_i,b_i])\) meeting \([\epsilon W/4,5W/2]\). Indeed if one group meets it, the next one's maximum is at most \(5\sigma W/2<\epsilon W/4\).
3. For \(W>0\), groups with \(|g(\alpha_i)|\le\epsilon W\). There are at most two. If \(|K|\ge2U\), \(W>0\), this set is empty. Otherwise the relevant cosines lie in an interval of width \(2\epsilon W/U\le6\epsilon\). On each monotone half circle its preimage has length at most \(\pi\sqrt{3\epsilon}<\delta\), using \(\cos a-\cos b\ge2((b-a)/\pi)^2\) at \(0\le a\le b\le\pi\). Each of these two arcs contains at most one center.

Every group not set aside lies either strictly below or strictly above the scale band in (2). On a low group \(|f|<\epsilon W/2\), while \(|g(\varphi)-g(\alpha_i)|\le U\epsilon/4\), so the sign equals that of \(g(\alpha_i)\). Its negative centers form a (possibly empty or full) circular interval. Low groups, before deleting exceptions, are exactly the axial prefix specified by \(H(b_i)<\epsilon W/4\). On a high group \(|f|>W\), so the sign is that of \(f\), negative precisely at \(x<2u\). The high groups with negative power are thus an axial interval after exceptions are omitted. If \(W=0\), \(g=0\); every group outside the cancellation exception is controlled solely by \(x<2u\). This proves the trace description.

For clarity, the net is **not** required to know the query-dependent exceptions. After their removal the circular interval of centers splits into at most five circular intervals of remaining consecutive centers in the original cyclic list, since each deleted group has just one center position. The high axial interval splits into at most five intervals in the original axial list. Thus the unexceptional whole hits are covered by at most ten pieces each contained in the ball: cyclic-angular intervals intersected with an axial prefix, or plain axial intervals. Only these descriptions, not their locations, are used to build the net.

Repeat group indices by mass (number of labels); sort by center angle, ties within a group arbitrarily. For threshold \(t\ge2\), partition the label list into consecutive blocks of length \(\lfloor t/2\rfloor\) (possibly a last short one) and select a label of smallest axial-group coordinate in each block. Any heavy three-sided query consisting of a prefix of axial groups and an angular interval meets the axial prefix in some complete angular block: its at most two partially included blocks carry strictly fewer than \(t\) labels altogether. The selected label is then inside both ranges. The argument also works for a wrapping interval. More explicitly, if its complement is internal to a single block, then that block is the only partial block and the assertion still holds. Singletons and \(t=1\) are handled by selecting all labels. A separate uniform rank net hits axial intervals of mass at least \(t\). Total cost is \(O(N/t)\), independent of the permutation or block sizes.

For each \(r\), take these two nets with \(t=\lceil r/20\rceil\), and union them with local optimal \(\lceil r/8\rceil\)-nets. If at least \(r/2\) hits belong to the complete unexceptional pieces, one of the at most ten pieces has at least \(t\) labels. Otherwise one exceptional group has at least \(\lceil r/8\rceil\) hits. Summing over \(r\) proves the integral bound. The statements concern a net chosen **separately for each \(r\)**.

## Four actual partial groups

Let \(q=2^{-30}\), \(h=2^{-18}\), and use angular centers \(0,\pi,\pi/2,3\pi/2\), in this axial order. Group 0 has \(x=3/4,9/8\) and angle zero. Group 1 has \(x=q,3q/2\) and angle \(\pi\). Groups 2 and 3 lie at \(x=q^2,q^3\), respectively, with each of their two points obtained from its own angular center by the rational rotations through \(\pm 2\arctan h\). The four groups satisfy the assumptions with \(\delta=1\), \(\epsilon=10^{-4}\), \(\sigma=10^{-6}\): \(2\arctan h<\epsilon/4\). Choose \(u=1/2\), \(U=5q/4\), transverse center \((U/2,0)\) and squared ball radius \(1+u^2+(U/2)^2\), so power is \(x^2-x-U\cos\varphi\). At group 0 the two powers have opposite signs. At group 1 they are \(q/4+q^2>0\) and \(-q/4+9q^2/4<0\). At the two low groups \(|\cos\varphi|=2h/(1+h^2)>h\) with opposite signs; \(q^2<Uh\). Both groups split. All points and the squared radius are rational, with no tie.

For comparison, for any \(m\) pick \(m\) well-spaced angular centers in a compact arc with \(\cos\varphi>1/2\) and \(m\) in one with \(\cos\varphi<-1/2\), alternating positive/negative groups in axial order. Use any singleton \(0<x_i\le1/4\) per group with the required geometric spacing for their minimum angular separation. The ball of center \((0,1/2,0)\), squared radius \(5/4\), has power \(x^2-\cos\varphi\) and takes every other group. Even after deleting a fixed number of exceptions the number of axial runs can diverge.

## Consequences and a local-density variant

If each group individually admits \(\tau_s(P_i)\le C|P_i|/s\) for every integer \(1\le s\le |P_i|\), then \(\tau_r(P)=O((1+C)N/r)\). This includes groups each supported on one transverse circle or one generator: their ball traces are cyclic intervals or intervals. Thus such shuffled assemblies cannot achieve an unbounded logarithmic premium even at one growing \(R=N/r\) in the regime \(r\gg\log R\). If only \(\sum_s\tau_s(P_i)\le C |P_i|\ln(2|P_i|)\) is known, the integral statement implies \(O((1+C)N\ln(2N))\) per assembled sample. Compared to the unrestricted ball maxima on any fixed band \([N^a,N^b]\) with \(0<a<b<1\), this gives \(\Omega_{a,b,\eta,C}(\ln N)\) such samples for a fixed comparison fraction \(\eta>0\): integrate \(H(N,r)\asymp(N/r)\ln(N/r)\) over that band. This does not exclude arbitrary samples unconstrained by this support decomposition.

In fact, replace pairwise center separation by **at most \(d\) indexed centers in any open arc of length \(\delta\)**, counting angular multiplicity. The exceptional count becomes \(e=2+2d\), and—with arbitrary tie order fixed once—at most \(2(e+1)\) unexceptional pieces suffice. Centers of equal angle have identical low classification; deleting a group splits the chosen angular list, so the three-sided net is defined combinatorially on the fixed cyclic **index** order even for equal angles. The same proof gives \(O((e+1)N/r)+\sum_i\tau_{\lceil r/(2e)\rceil}(P_i)\). Constants do not depend on the input precision. The sharp four-group witness only claims sharpness at \(d=1\).

## Reproduction

Run `node replay.js` (standard ECMAScript, BigInt, no dependencies) and compare with `results.json`. The replay evaluates actual squared ball powers and the independent coarse decomposition on six angular permutations, checks every heavy three-sided range of the test orders at every threshold, and checks all eight strict signs of the four-split witness. It is a control on the proof, not a proof about arbitrary balls by itself.
