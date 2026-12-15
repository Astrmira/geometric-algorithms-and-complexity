# Fine relative approximations from thin families of tilted slabs

This is a follow-up to [the crossover](../relative-crossover/README.md)
and [the real-exponent bound](../relative-real-exponents/README.md).
The latter's fine side used $\delta\ge p^K$ when $b>0$. Here we remove
**all** dependence between the parameters for every integer $a\ge2$ and
$b=1$, and realize the fine lower bound by actual affine slabs. The small
angular aperture in one coordinate is essential to this proof.

## Statement

Write $D=a+1$, $L=\delta^2/p^{a-1}$, and assume $p>0$ sufficiently
small, $0<L\le1$. There is a point set and a finite family of slabs
in $\mathbb R^D$ such that

* on **every** restriction to $m$ points the number of distinct traces
  of size at most $k$ is $O_a(m^a k)$, for $1\le k\le m$;
* every real weight vector $\omega$ satisfying
  $$
    \left|\sum_{x\in F}\omega_x-\frac{|F|}{|X|}\right|
        \le \delta\max(p,|F|/|X|)\qquad(F\in\mathcal F)
  $$
  has support $\Omega_a(B)$, where
  $$
      B=p^{-a} L^{-D/(D+1)}
       =p^{-(D+a)/(D+1)}\delta^{-2D/(D+1)}.
  $$

The points and slab coefficients can be rational with $O_a(\log B)$ bits
per coordinate. No positivity or normalization of the weights is assumed.
The matching unweighted subset upper bound is [note 139, Theorem A](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/139_handbook47_relative_approximations.md).
For instance $a=2$ gives $\Theta(p^{-5/4}\delta^{-3/2})$ in three dimensions,
even for $\delta=\exp(-1/p)$.

Together with the preceding coarse result this gives the sharp two-parameter
order for the **abstract direct trace class** with these exponents at all
accuracies (at $\delta=1$ only the unweighted version). The geometric
realization here covers the **fine** side, not the logarithmic coarse side.
We do not claim this shallow bound for all slabs, for balls, or for
arbitrary exponents. This is a mathematical argument for review, not a
priority or formal verification claim.

## 1. Counting: eliminate the unrestricted parameters first

Write the point as $(w,\eta,y)$ with $w\in[0,1]^{a-1}$, $0\le\eta\le1$.
Take a common vertical half-width $P>0$, $c=2^{-a-2}$, and the queries
$$
 |y-t-s\cdot w-z\eta|\le P,\qquad
 (t,s)\in(0,1)^a,\quad z\in(0,cP).                     \tag{1}
$$
We need only a finite list of queries for which no tested point lies on a
boundary; the random construction below has this property almost surely.

On a restriction of size $m$ consider the parameter box cut by the $2m$
boundary hyperplanes. Every trace in question occurs in a full-dimensional
chamber. For counting we may perturb the affine functions infinitesimally,
preserving all these strict tests and ensuring general position together
with the box faces (parallel pairs stay parallel); we may even allow
$|\eta|\le2$. Indeed a feasible intersection cannot use a parallel pair,
and for every other fixed subset, the rank or concurrency degeneracies
are avoided by generic normals and intercepts. Thus each chamber has a
vertex of its closure, at most $2^D$ chambers meet a vertex, and a vertex of
a shallow chamber is strictly inside at most $k$ slabs. Vertices on the
two $z$ endpoints cost $O_a(m^a)$ by choosing the remaining $a$ constraints.

Consider an interior-in-$z$ vertex. Its $D$ defining equations are drawn
from signed boundaries and the $2a$ ordinary box faces. Successively
eliminate the $a$ coordinates $t,s_1,\ldots,s_{a-1}$. At each step choose
as pivot a remaining **defining** equation with maximum absolute coefficient
of the current coordinate. The pivot is nonzero by nonsingularity.
Importantly, this is not the maximum over the whole arrangement.

There are $O_a(m^a)$ ordered pivot lists. For any fixed list replay the
elimination, dropping, at every step, all constraints with coefficient
larger in absolute value than the pivot. No other defining equation of
a vertex using that list is lost. When a slab supplies a pivot, drop
both its boundaries after substitution; the other boundary cannot be
defining. In the surviving slab inequalities the new $z$ coefficient is
the old one minus the pivot's coefficient times a multiplier
of magnitude at most one. Hence its magnitude, and that for a surviving box face, is
at most $2^{a+1}$ after all steps. The two sides of each surviving slab
are still separated by $2P$ in function value. Across the whole $z$
interval the affine function varies by at most $2^{a+1} cP <2P$.

Thus along the resulting line every surviving slab is empty, full, or
a one-sided interval. Among their interior endpoints at strict depth at
most $k$ there are at most $2(k+1)$: sort the intervals growing to the
right by increasing endpoint and those growing to the left by decreasing
endpoint. Earlier intervals in each order contain all later endpoints
strictly. Coincident endpoints can instead be counted as a single value.
A surviving constant constraint cannot supply the last independent
equation. The ordinary box faces add at most $2a$ choices. Discarding
constraints can only decrease strict depth. Each list therefore accounts
for $O_a(k)$ vertices, proving the required hereditary count without a
factor depending on $P$ or on the number of points.

## 2. The fine-scale spectrum

Put $u=\lceil L^{-1/(D+1)}\rceil\ge1$. Take $P$ dyadic in $(p/2,p]$,
$l=D+2$ and a fixed integer $H$ so large that $H>8l$ and $cH\ge4$.
Use grid spacing $h=P/(Hu)$. Choose independent points with $w,\eta$
having independent coordinates of smooth probability density compactly
supported in $(0,1)$ and $y$ independently uniform on $[-2,a+4]$, length $T$.
Let $\epsilon_0\in(0,1/4)$ be a small constant fixed later. Use the
Cartesian product of positive grid multiples of $h$ in
$$
 0<t<1/2,\quad 0<s_1<\epsilon_0,\quad
 0<s_i<1/2\ (2\le i\le a-1),\quad 0<z<cP.
$$
Let $N$ be the number of grid tuples and also the number of sampled points.
For small enough $p$ (after fixing $\epsilon_0$),
$$
 N\asymp_a\epsilon_0\,p^{-a}u^D,\qquad
 Npu\delta^2=O_a(\epsilon_0),\qquad Nh\longrightarrow\infty.       \tag{2}
$$
Here $u^{D+1}L\le 2^{D+1}$. All implicit constants used to choose
$\epsilon_0$ are independent of it. For each tuple include the queries
(1) with intercepts $t+jh$ for $0\le j\le l$.

Form an $N\times N$ matrix $A$ by combining those queries at a tuple
with coefficients $(-1)^j\binom lj$. Write
$$
 g(v)=\sum_{j=0}^l(-1)^j\binom lj{\bf1}_{v\le j},\qquad
 v=(y-t-s\cdot w-z\eta)/h.
$$
Off boundaries the entry is $g(v-P/h)-g(v+P/h)$. The two bumps are
disjoint since $2P/h>l$; $g$ is supported on $[0,l]$, is nonzero, and
$\int v^j g(v)\,dv=0$ for $0\le j\le l-2$ by the finite differences
of powers. The support in $y$ is contained in its sampling interval.
Consequently a random column $V$ has zero mean and each diagonal entry
of $Q=\mathbb E VV^\top$ equals $c_D h$ with $c_D=2\int g^2/T>0$.

In fact $\|Q\|_{\rm op}=O_a(h)$. For each of the four bump pairings
write $r$ for the difference of the $(s,z)$ grid indices, $d=\|r\|_\infty$,
and $\Delta$ for the difference of the $t$ indices plus $0$ or $\pm2P/h$.
The corresponding term, up to sign, has the form
$$
 \frac hT\int g(v)\,\mathbb E g(v+\Delta+r\cdot(w,\eta))\,dv.
$$
For $d\ge1$ integrate first in a coordinate with coefficient $\pm d$.
Convolving a translate of its rescaled density with $g$ yields a function
whose derivative of order $l-1$ is $O_a(d^{-l})$. Taylor through order
$l-2$ and the vanished moments of the outer $g$ give $O_a(hd^{-l})$.
For fixed $r$ at most $O_a(d+1)$ intercepts contribute, since
$|\Delta|\le (D-1)d+l$ is necessary. There are $O_a(d^{D-2})$ such
differences at distance $d$, and $l>D$. At $d=0$ only $O_a(1)$
intercepts contribute, each $O_a(h)$. This bounds every absolute
row sum even with the two displaced side lobes.

For any point only $O_a(1)$ intercepts per slope yield nonzero entries.
The number of intercepts per slope is $\asymp 1/h$, so deterministically
$\|V\|^2=O_a(Nh)$. This is why we shortened a **slope**, not the intercept
interval. With $v_*=Nh$, independent columns now give
$$
 \mathbb E\operatorname{tr}(A^\top A)=c_D N v_*,
 \qquad \mathbb E\operatorname{tr}((A^\top A)^2)
 =N\mathbb E\|V\|^4+N(N-1)\operatorname{tr}(Q^2)=O_a(Nv_*^2).
$$
By Chebyshev the trace is at least half its expectation with probability
$1-o(1)$; by Markov the second trace is at most a suitable constant times
$Nv_*^2$ with probability at least $3/4$. Every original slab has true
probability $2P/T$; with probability $1-o(1)$ every sampled count is
$O_a(Np)$ by Chernoff and a union bound, since $Np\gg\log N$ uniformly
for $a\ge2$. Also with probability $1-o(1)$ every boundary margin is
greater than $10D/N^4$ by the bounded conditional density in $y$ and
$O_a(N^2)$ tests. The sampled points remain distinct after rounding to
multiples of $N^{-4}$ with probability $1-o(1)$, by the same bound on
pairwise $y$ differences. Fix all good events simultaneously; the
rounding preserves the incidence matrix. Taking $P=2^{\lfloor\log_2 p\rfloor}$,
$1/p,u$ are polynomially bounded in $N$ and the denominator of $P$
is at most $2/p$; hence this proves the bit assertion.

After discarding squared singular values below $c_Dv_*/4$, the remaining
sum is at least $c_D N v_*/4$. Cauchy–Schwarz with the second trace
therefore leaves $\alpha N$ singular values at least $\alpha\sqrt{v_*}$
for a fixed $\alpha>0$ independent of $\epsilon_0$.

## 3. Force a hard ground set

Use [the hard restriction argument, §4](../relative-crossover/README.md)
on $A$, not on the matrix of raw slab incidences. There is a subset $X$
of between $N/3$ and $2N/3$ points, with indicator $x$, for which
$$
 \|A(x-w')\|_2\ge c_1\sqrt{Nv_*}
 \quad\text{for every real $w'$ on at most $\gamma N$ labels}.       \tag{3}
$$
Indeed projecting out any $\gamma N$ columns leaves at least $\alpha N/2$
large singular values; for independent fair bits the projection on these
right directions has norm $\Omega_a(\sqrt N)$ except with probability
$e^{-\Omega_a(N)}$ by [note 142 §2](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/142_spectral_characterization_under_restriction.md).
Union bound over supports and use concentration of the bit sum, choosing
$\gamma$ small. Neither $c_1$ nor $\gamma$ depends on $\epsilon_0$.

Apply the requested accuracy on $X$ and extend $w'=|X|\omega$ by zero.
All original slabs have frequency $O_a(p)$ there. Every combined error
is at most $O_a(2^l Np\delta)$. Dividing by $\sqrt{v_*}$ gives
$O_a(\sqrt{Npu\delta^2})=O_a(\sqrt{\epsilon_0})$ by (2).
Choose $\epsilon_0$ sufficiently small; (3) is impossible. This proves
the fine lower bound at every accuracy in its range.

Run `python -B check.py` to reproduce [finite checks](CHECK.txt). They check
the pivot counts against an enumerated arrangement, finite-difference
cancellation and displaced lobes exactly. They are not a proof of the
asymptotic existence argument.
