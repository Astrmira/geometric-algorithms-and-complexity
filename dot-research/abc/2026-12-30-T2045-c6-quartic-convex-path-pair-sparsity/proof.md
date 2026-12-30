# Sparse pair exposure along a convex path in the quartic moment normal fan

## Statement

Let \(Y\) be an arbitrary finite convex real-valued function on any interval \(J\subseteq\mathbb R\). On labels \(z=1,\ldots,k\), put
\[
H_{\tau}(z)=z^4-\tau z^3+\tfrac12Y(\tau)z^2 .
\]
Form the undirected graph \(G\) on all \(k\) labels, connecting any pair \(a<c\) for which there exist \(\tau\in J\) and a line in z through their two sample heights that lies weakly below **all** \(k\) samples. Equivalently the pair simultaneously maximizes \(Xz-z^4+\tau z^3-\tfrac12Y(\tau)z^2\) for some freely chosen \(X\in\mathbb R\) and \(\tau\in J\). The result includes all weak ties; no genericity or simple-switch assumption is imposed.

Then
\[
|E(G)|=O(k\log(2+k)),\qquad \alpha(G)=\Omega(k/\log(2+k)).
\]
In particular for equally spaced quartic-moment local labels, the convex-path normal bank cannot expose all pairs or force a polynomially small independent set. The condition on \(Y\) is essential to the argument; it does not restrict arbitrary paths in full three-parameter normal space.

Motivation: in the higher-order version of a three-parent fiber construction, arranging A and C mean heights as convex envelopes and shrinking their difference can yield a B bank of this form, with \(X\) set by their difference and \(Y\) by their mean. The theorem is a purely proved statement of the displayed parameter model, not a classification of all actual three-parent inscribed arrangements.

## 1. Weak lower support cages the extra roots

Consider a pair \(a<c\) with neither endpoint extreme, and with \(c-a\ge2\). If it is weakly lower supported at \(\tau\), let \(\ell(z)\) be the line through the two heights. The residual
\[
H_{\tau}(z)-\ell(z)=(z-a)(z-c)q(z)
\]
has exactly those known factors and a monic quadratic q. Its weak nonnegative sign at all integer sample sites gives
\[
q(a-1)\ge0,\quad q(a+1)\le0,\quad
q(c-1)\le0,\quad q(c+1)\ge0.
\]
The two inner sites may coincide when the gap is two. A monic quadratic with these signs has two real roots \(r\le s\), with
\[
r\in[a-1,a+1],\qquad s\in[c-1,c+1].
\]
This includes possible coincident roots or boundary ties: the sublevel set \(\{q\le0\}\) is the closed root interval, and the outer sites lie weakly outside it.

Comparing the cubic and quadratic coefficients in the factored residual gives
\[
\tau=a+c+r+s,\qquad
Y(\tau)/2=ac+(a+c)(r+s)+rs.
\]
Writing \(S=a+c\), this yields
\[
|\tau-2S|\le2,\qquad
|Y(\tau)-Y_0(a,c)|\le 6(a+c)+2\le12k+2,\quad
Y_0(a,c)=2S^2+4ac.
\]
Indeed \(r=a+u,s=c+v\) with \(|u|,|v|\le1\); the error in the second half-height coefficient is \((a+c)(u+v)+av+cu+uv\), of magnitude at most \(3(a+c)+1\). No condition on X is needed.

## 2. Only linearly many widely separated pairs in one interval stock

For a stock \(1,\ldots,L\), restrict to pairs with gap at least \(L/4\). For \(L<8\) their total number is already \(O(L)\); for \(L\ge8\), ignore the at most \(2L\) pairs incident to the two extreme sites. The remaining pairs have gap at least two, so §1 applies.

For a fixed integer sum \(S=a+c\), all eligible parameters lie in the window \(I_S=[2S-2,2S+2]\). The ideal center height \(Y_0=2S^2+4a(S-a)\) is strictly increasing with \(a\le S/2\). On the allowed wide-separated subrange consecutive candidate integer a's have center heights separated by at least \(L\): the discrete difference is \(4(S-2a-1)\), and if both consecutive candidates obey \(c-a\ge L/4\), this is at least \(L+4\); skipping integers can only increase it.

All actual supporting \(Y(\tau)\) values and their \(Y_0\)'s belong to \([-32L^2,32L^2]\) by the preceding bounds. Define \(Z(\tau)\) as \(Y(\tau)\) clipped to that interval. A convex function on an interval is nonincreasing then nondecreasing (either part may be empty, and the minimum may be at a boundary or unattained). Its clipped version has the same monotonicity type and total variation at most \(128L^2\), regardless of its original range or whether its domain is bounded. At every parameter supporting one of our pairs, clipping leaves Y unchanged.

Within \(I_S\cap J\), the range of clipped Z has diameter at most its variation \(V_S\). Every supported pair of that fixed sum has center height \(Y_0\) in the range enlarged by \(14L\) on each side, by §1. Their \(Y_0\)'s are spaced by at least L, so the number of distinct supported wide-separated nonextreme pairs for sum S is at most \(29+V_S/L\). There are at most \(2L\) different sums. Moreover the windows of a fixed parity of S have disjoint interiors (adjacent windows touch at endpoints); variation additivity along an interval implies
\[
\sum_S V_S\le2\operatorname{Var}(Z)\le256L^2 .
\]
Together with the extreme pairs this bounds the count by \(316L\), and in particular \(320L\) suffices uniformly, also for \(L<8\). This is an actual bound on distinct exposed pair identities, not on the number of switch events.

## 3. Translate any consecutive label block and sum scales

A consecutive substock of original labels \(z=p+1,\ldots,p+L\) can be written \(z=p+j\). Expand the residual polynomial in j: its leading coefficient stays one, the cubic parameter becomes \(\tau'=\tau-4p\), and the quadratic parameter
\[
Y'(\tau')=Y(\tau)+12p^2-6p\tau
\]
is again convex. The linear and constant terms do not affect pair exposure. Thus the \(320L\) count of pairs with distance at least \(L/4\) applies to every consecutive block, for the inherited path; any edge of the full stock is also exposed on its substock.

Partition pair distances into dyadic ranges \([d,2d)\) with \(d=1,2,4,\ldots\). Partition the label order into consecutive blocks of length d (last may be shorter). Every pair of this distance range has its first endpoint in some block and its second endpoint in that block or one of the next two. Their union is a consecutive window of length at most \(3d\), and the pair distance is at least d, hence at least one quarter of the window length. The count of such pairs in the window is \(O(d)\) by §2. Summing over at most \(\lceil k/d\rceil\) windows gives \(O(k)\) pairs per dyadic range; summing ranges gives \(O(k\log(2+k))\).

Finally the elementary independence bound \(\alpha(G)\ge k^2/(k+2|E|)\) follows by selecting vertices that precede all their neighbors in a uniform random permutation and applying Cauchy–Schwarz to the expected size \(\sum_v1/(1+\deg v)\). This proves the second claim without relying on any external result.

## Limits

The proof uses equal spacing for the root cages and height-spacing estimate; it covers any consecutive translation and, by scaling, any equally-spaced stock. It gives no bound for arbitrary nonuniform abscissae, a nonconvex Y path, a different B lifted moment bank, or a union of many independent convex paths belonging to different macro triangles. It does not negate the genuine quadratic three-parent facet count obtained with multiple repeated B visits along a fixed adjacent-pair fan.
