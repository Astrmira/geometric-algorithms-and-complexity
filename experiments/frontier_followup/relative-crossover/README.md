# Relative approximations: the sharp crossover near the affine scale

A follow-up to [note 139 on main](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/139_handbook47_relative_approximations.md).
This is about the **direct trace count**, not a second solution to Handbook 47.6 question 9.
It is a mathematical argument for review, not a priority or a formal-verification claim.

## Result

For every nonempty finite ground set $X$ and family $\mathcal F$, write
$\mu(F)=|F\cap X|/|X|$. We ask for the smallest nonempty subset $S\subseteq X$
without repetitions satisfying
$$
 |\mu_S(F)-\mu(F)|\le\delta\max(p,\mu(F))\qquad(F\in\mathcal F).
$$
Fix real $a>1,b\ge0,D=a+b$ and a uniform constant $C$. Assume that on
**every** restriction to $m$ labels the number of distinct traces of size at most
$k$ satisfies
$$
 \Pi(m,k)\le C m^a k^b,\qquad 1\le k\le m. \tag{H}
$$

Set $L=\delta^2/p^{a-1}$ and let
$$
 B(p,\delta)=
 \begin{cases}
 (p\delta^2)^{-1}\log(2+L),& L\ge1,\\
 p^{-a}L^{-D/(D+1)},&L<1.
 \end{cases}
$$

**Theorem.** The worst-case minimum size is $O(B)$ for $0<p,\delta\le 1$.
For sufficiently small $p$ the bound is tight up to constants in the following cases:

1. **Whole coarse side** $L\ge1$ for all real $a>1,b\ge0$, including $\delta=1$.
2. **All accuracies** for $b=0$, including noninteger $a$.
3. **Both sides, polynomial accuracy** when $D$ is integral and
   $\lfloor D/2\rfloor\le a$. More precisely for every fixed $K>0$
   this includes all $\delta\ge p^K$. In the high-accuracy part the examples
   even exclude small supports with arbitrary real weights.

Upper constants can depend on $C,a,b$. For the lower bounds there is a
sufficiently large fixed trace constant $C_0$ (depending on $a,b$ and in part 3
also on $K$); the constructions obey (H) with $C=C_0$.
These are **abstract** systems. In particular part 3 includes $(a,b)=(2,2)$
but does not give a lower bound for actual balls in three dimensions.

The high-accuracy expression is the bound in note 139,
$p^{-(D+a)/(D+1)}\delta^{-2D/(D+1)}$.
At $L=1$ the scale is $p^{-a}$. Simply taking the better of that
polynomial bound and uniform VC sampling does not give the answer:
for $L=\log(1/p)$ the new logarithm is of order $\log\log(1/p)$,
rather than $\min(L^{1/(D+1)},\log(1/p))$.
References for the separate methods:
[Handbook, packing Lemma 47.1.9 and problem 9](https://arxiv.org/pdf/1702.03676),
[Dutta–Ghosh, Theorem 7](https://arxiv.org/pdf/1412.3922),
[Csikós–Mustafa, uniform sampling](https://doi.org/10.1016/j.ipl.2022.106250).
The last comparison is with random sampling as a sufficient guarantee; our
upper bound chooses the sample using the system.

## 1. One almost-complete coloring, then a cheap repair

We use the following elementary form of the entropy method. On $h$ free signs
$Z$, round $\langle w,Z\rangle/(2c\|w\|_2)$ to its nearest integer for each
nonzero constraint $w$. Its entropy in nats is at most
$$
 H(c)=C_1\begin{cases}1+\log(1/c)&0<c\le1,\\
                         e^{-c^2/4}&c>1.\end{cases}
$$
Indeed for small $c$ compare with probabilities proportional to $e^{-c|l|}$
on the integers (expected absolute rounded value is $O(1/c)$); for large $c$
the probability of absolute value at least $l\ge1$ is at most
$2e^{-c^2(2l-1)^2/2}$, and $-s\log s=O(\sqrt s)$, with the zero atom contributing
at most the remaining mass.

If the sum is at most $E$, a joint fiber $A$ has uniform cube mass at least
$e^{-E}$. For $f(Z)=\operatorname{dist}_{\rm Ham}(Z,A)$, each bit changes $f$
by at most one. Bounded differences gives
$\mathbb E f\le\sqrt{hE/2}$ by the lower tail at zero. The upper tail at
$\mathbb E f+\sqrt{hE}$ has probability at most $e^{-2E}$ for $E>0$;
thus some point in $-A$ has distance at most $2\sqrt{hE}$ from $A$.
For $E=0$ the fiber is the whole cube. Taking half the difference of the
corresponding two signs **in $A$** gives a partial coloring with at most
$2\sqrt{hE}$ uncolored signs and error at most $c\|w\|_2$ per constraint.

Fix $n\ge2$, $1\le k\le n$. Pair labels arbitrarily and use opposite signs on
each pair, setting aside one odd label. Group rows by *initial* size:
$j=0$ for size at most $k$, $j\ge1$ for $(2^{j-1}k,2^jk]$.
On any $m$ active paired labels, a maximal $t$-separated subfamily of traces
in group $j$ has at most
$$
 C_2m^a(2^jk)^b/t^D \tag{1}
$$
members when $0<t<\min(m,2^jk)$. Use the shallow packing lemma above with
$\phi(m,k)=O(m^{a-1}k^b)$, or note 139 §3.1; $t<1$ follows directly from (H).
Above this size threshold use just the empty trace. At successive scales
halving $t$, connect every representative to a coarser one within distance
$2t$ (terminate at the empty trace). At $t<1$ all distinct traces occur.
Pair subtraction makes each edge a constraint of norm at most $2\sqrt t$.
A row sum telescopes along its path. We freely ignore zero constraints.

First record the **repair** available starting on any $m$ paired labels:
on group $j$ the cost is at most
$$
 C_3(m^{a-1} k^b 2^{j(b+1)})^{1/(2D)}. \tag{2}
$$
Indeed, at a partial step with $r$ labels still free use scales
$t_i=A(r^{a-1}k^b2^{j(b+1)})^{1/D}2^{-i}$, $i\in\mathbb Z$,
and thresholds $c_i=2^i$ for $i\le0$, $c_i=B_0\sqrt i$ otherwise.
By (1) the entropy sum is bounded by
$C_2 A^{-D}r\sum_j2^{-j}\sum_i2^{Di}H(c_i)$.
Choose $B_0$ for convergence and $A$ large enough for this to be at most
$r/128$. The partial coloring leaves at most half the signs uncolored.
Since $\sum_i2^{-i/2}c_i$ converges, the path cost is (2) with $r$ replacing
$m$, and summation over the geometric decrease proves (2) because $a>1$.

Now put $z=n^{a-1}/k^a$. Use just one **initial** partial coloring at
$t_i=2^jk\,2^{-i}$, $i\ge1$, with empty root at $i=0$. Set
$c_i=B_1\sqrt{\log(2+z)+i}$. The entropy cost is at most
$$
 C_2 n z\sum_{j\ge0}2^{-aj}\sum_{i\ge1}2^{Di} H(c_i)
 \le n(1+z)^{-2/(a-1)}
$$
by choosing $B_1$ sufficiently large. Thus only
$m=O(n(1+z)^{-1/(a-1)})$ labels require repair, while the first path cost
is $O(\sqrt{2^jk\log(2+z)})$. The repair is $O(\sqrt{2^jk})$ because
$m^{a-1}/k^a=O(1)$ and $b+1\le D$. This is why one does **not**
pay the initial logarithm once per partial-coloring step.

Choose either repair alone or the two-stage coloring. With $k=pn$ and
discarding the odd label and all negative signs, $n'=\lfloor n/2\rfloor$;
for the current and next frequencies $x,x'$,
$$
 |x'-x|\le e_n\max(p,x),\quad
 e_n=C_4\min\left\{
 (pn)^{-1/2}(p^{-a}/n)^{1/(2D)},
 \sqrt{\frac{\log(2+p^{-a}/n)}{pn}}\right\}. \tag{3}
$$
Here $z=p^{-a}/n$, the factors $2^{j/2}$ or $2^{j(b+1)/(2D)}$ are
absorbed by $\max(1,x/p)$ up to constants, and the odd-label error $O(1/n)$
is absorbed by either branch as $k\ge1$ and $n^{a-1}k^b\ge1$.

Halve while $n>A_0 B(p,\delta)$. Then $pn\ge1$. On $L<1$ the first term
at the stopping threshold is $O(A_0^{-(D+1)/(2D)}\delta)$;
on $L\ge1$ the second is $O(A_0^{-1/2}\delta)$ since $p^{-a}/B=L/\log(2+L)$.
Going backwards, errors decrease at least geometrically by $1/\sqrt2$
per step. Choose $A_0$ so $\sum e_n\le\delta/3$. Iterating (3) loses
a factor at most $\exp(\sum e_n)-1\le\delta$ times the original
$\max(p,x)$. This proves the upper bound.

## 2. Random masks are cheap on every restriction

Let $N\le p^{-J}$ for fixed $J$, $R\le p^{-a}$ and independently include
each of $N$ labels in each of $R$ masks with probability $p$. With probability
$1-o(1)$, simultaneously for every nonempty $Y$ of size $m$, writing
$x_i=|Y\cap M_i|$ and $r=\lfloor a\rfloor+1$,
$$
 \sum_{i:x_i\ge r}x_i^a\le C_J m^a. \tag{4}
$$

To see this, fix $Y$, put $\mu=mp$, and choose $0<\eta<1-a/r$.
The terms $x_i\le A\mu$ cost at most $A^a m^a$ for a fixed $A>e^2$.
For $X\sim\operatorname{Bin}(m,p)$ and
$W=X^a{\bf1}_{X\ge r,\,X>A\mu}$ take
$\lambda=c\log(1/p)/m^{a-1}$ with fixed $c>0$ sufficiently small. Then
$$
 \lambda x^a\le\eta x\log(x/(e\mu)),\qquad A\mu\le x\le m.
$$
Indeed $y^{1-a}\log(y/(ep))$ for $y=x/m$ has its minimum on $[Ap,1]$
at an endpoint; both endpoint values are at least $\tfrac12\log(1/p)$
for small $p$. Using $e^v-1\le ve^v$ and the binomial mass bound gives
$$
 \mathbb E e^{\lambda W}-1\le
 \lambda\sum_{x\ge r,\ x>A\mu}x^a (e\mu/x)^{(1-\eta)x}
 \le C'\lambda\mu^a.
$$
For $\mu<1$ factor out $\mu^{(1-\eta)r}$ and sum the convergent series;
for $\mu\ge1$ dominate by a geometric tail with a polynomial factor.
By independence the log moment of the sum is at most $C'\lambda m^a$.
Markov at $(C'+B)m^a$ bounds failure by $p^{cBm}$; choose $cB>J+1$
and sum over at most $N^m$ restrictions of each size. This proves (4).

In particular the masks alone have $O(m^a)$ distinct traces: count traces
smaller than $r$ globally, and apply (4) to the others. There is a more
useful consequence: **inside each mask independently** put any family
satisfying (H) with a common local constant. Its union over all masks
still satisfies (H) with a new constant: again count small traces globally,
and sum $O(x_i^a k^b)$ on large restrictions, replacing $k$ by
$\min(k,x_i)$ locally. This step cannot just bound the number of full rows.

## 3. The coarse side and the entire $b=0$ case

Take $L\ge1$, $N=\lfloor c B(p,\delta)\rfloor$ with a small fixed $c>0$,
$R=\lfloor p^{-a}\rfloor$. Use the masks themselves. Here
$N\le O(p^{-a})$ and $Np\to\infty$ uniformly:
$\log(2+L)/L$ decreases, and $L\le p^{1-a}$. For a fixed sample of
size $1\le s\le N/8$ consider a row with frequency $x$ on the sample
and $y$ on the complement. It violates the requirement whenever
$$
 x\ge(1+4\delta)p,\qquad y\le p.
$$
In fact the total frequency is at most $(x+7p)/8$, and
$(1+4\delta)(7-\delta)>7(1+\delta)$ for $0<\delta\le1$.

The second event has probability bounded below by an absolute constant.
For a centered binomial $Z$ of variance $\sigma^2\ge1$, expansion gives
$\mathbb E Z^4\le4\sigma^4$, hence $\mathbb E|Z|\ge\sigma/2$ by interpolation.
Its negative part has expectation at least $\sigma/4$, so use Cauchy–Schwarz.
For the first event, set $v=sp$. Its probability is at least
$$
 c_1\min(1,v)\exp(-C_5\delta^2 v). \tag{5}
$$
If $v\ge1$, tilt the independent coins to probability
$q=p(1+4\delta+4/\sqrt v)\le9p$. Their count has variance at most $9v$
and exceeds or meets the target with probability at least $7/16$
by Chebyshev. The likelihood ratio has second moment under $p$ equal to
$(1+(q-p)^2/(p(1-p)))^s\le \exp(O(1+\delta^2v))$. Cauchy–Schwarz gives (5).
If $v<1/6$ take exactly one success; for $1/6\le v<1$ take exactly five,
possible for small $p$ and of probability at least $(v/5)^5 e^{-2v}$.

For $v<1$, failure to find a violating row costs at most
$\exp(-\Omega(s p^{1-a}))$, summable even after multiplying by $N^s$.
For $v\ge1$, uniformly the expected number of violations is at least
$c_2 p^{-a}(2+L)^{-C_5 c}$. Choose $c$ small so $C_5 c\le1/2$
and this is at least $3N$ (use $\inf_{L\ge1} L/(\sqrt{2+L}\log(2+L))>0$).
Independence across masks and a union bound over $2^N$ samples finish.
Together with (4) this proves part 1.

For $L<1$, $b=0$, let $u=L^{-1/(a+1)}$, $p'=p/u$, $\delta'=\delta u$.
Then $(\delta')^2=(p')^{a-1}$, and for every $x\ge0$,
$\delta\max(p,x)\le\delta'\max(p',x)$. Apply part 1 at the crossover
$(p',\delta')$ to get the lower bound $(p')^{-a}=p^{-a} L^{-a/(a+1)}$
up to constants. This uses **no** polynomial relationship between $p,\delta$.

## 4. The other side: many independent halfspace patches

Assume $L<1$, $d=D\in\mathbb Z$, $\lfloor d/2\rfloor\le a$, $\delta\ge p^K$.
Let $u=\lceil L^{-1/(d+1)}\rceil$, $R=\lfloor c_0 p^{-a}\rfloor$ and
$N=R u^d$, for a small fixed $c_0>0$ to be chosen. Thus $N=\Theta(B)$,
$N\le p^{-J}$ for some fixed $J$, $Rp\to\infty$, and
$$
 Np u\delta^2\le c_0\,2^{d+1}. \tag{6}
$$

Sample the $R$ masks as in §2. With probability $1-o(1)$ each has size
at most $2Np$ by a binomial upper tail and a union bound. Inside each
mask place independent random points in $\mathbb R^d$, redrawing even
when a label occurs in several masks. The halfspace shallow trace bound
$O(m^{\lfloor d/2\rfloor}k^{d-\lfloor d/2\rfloor})$ implies (H) locally
since $k\le m$; see the
[halfspace argument in chapter 3](../../../paper/geometric-transversals/chapters/03-shallow.tex).
By (4) the whole system satisfies (H). We only need the halfspaces below.

### Local differences with summable correlations

Set $h=d+2$, $T=d+h+1$. The random point is $(w,y)$ with $d-1$
independent coordinates of $w$ drawn from any fixed smooth probability
density supported inside $(0,1)$, and $y$ independently uniform on $[0,T]$.
In each patch take the queries
$$
 {\bf1}_{uy\le t+s\cdot w+j},\qquad
 s\in\{0,\ldots,u-1\}^{d-1},\quad t\in\{0,\ldots,u-1\},\quad j=0,\ldots,h
$$
and zero outside that mask. For each $(s,t)$ combine these rows with
coefficients $(-1)^j\binom hj$. Write
$g(z)=\sum_{j=0}^h(-1)^j\binom hj{\bf1}_{z\le j}$, so the combined
entry is $g(uy-t-s\cdot w)$. This function is nonzero, supported in
$[0,h]$, and $\int z^l g(z)\,dz=0$ for $0\le l\le h-2$ by the $h$th
difference of $j^{l+1}/(l+1)$. Integrals over $uy$ cover the full
translated support. Thus each entry conditional on membership is centered
with second moment $\int g^2/(uT)=c_d/u$.

The conditional second-moment matrix of one patch has operator norm
$O(1/u)$. Indeed for two different slopes, write $m=\|s-s'\|_\infty$;
the correlation (unscaled product expectation) is
$$
 \frac1{uT}\int g(z)\,
     \mathbb E_w g(z+t-t'+(s-s')\cdot w)\,dz.
$$
It vanishes for $|t-t'|>(d-1)m+h$. Integrate first over a coordinate of
slope difference $\pm m$. This is the integral against $g(v)$ of a
translated, possibly reflected density at scale $m$. The derivative of
order $h-1$ of that density is $O(m^{-h})$ uniformly in the translation.
Taylor through degree $h-2$ and the vanished moments yield
$O(1/(u m^h))$ for the correlation. There are $O_d(m^{d-2})$ such
slopes at distance $m$ and $O_d(m)$ relevant shifts. The absolute row
sum is $O(1/u)$, including the $O_d(1)$ overlapping shifts of the same
slope. This proves the assertion.

### A linear singular block

Let $A$ be the $N\times N$ matrix of combined rows. Its columns are iid;
write $V$ for one, $Q=\mathbb E VV^\top$, and $v_0=Np/u$.
The patch blocks of $Q$ are independent in origin and have zero cross terms
by centering. Thus
$$
 \operatorname{tr}Q=c_d v_0,\qquad
 \|Q\|_{\rm op}=O(p/u),\qquad \mathbb E\|V\|^4=O(v_0^2).
$$
For the last estimate, each active patch contributes at most $O(u^{d-1})$
to the squared norm since at most $h+1$ shifts overlap per slope; the
number of active patches is binomial with mean $Rp\ge1$.
Independence and Chebyshev give $\operatorname{tr}(A^\top A)\ge c_d N v_0/2$
with probability tending to one. Also
$$
 \mathbb E\operatorname{tr}((A^\top A)^2)
 =N\mathbb E\|V\|^4+N(N-1)\operatorname{tr}(Q^2)=O(N v_0^2).
$$
With positive probability this trace is at most a constant times $N v_0^2$
and both mask properties and the previous trace bound hold. Fix such a draw.
Discard squared singular values below $c_d v_0/4$. By Cauchy–Schwarz
at least $\alpha N$ singular values remain above $\alpha\sqrt{v_0}$,
where $\alpha>0$ is independent of $c_0$.

### A hard restriction, not just a high-rank matrix

For completeness use the projection argument of
[note 142 §§2–3](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/142_spectral_characterization_under_restriction.md).
Take $z$ of independent fair bits, $Z$ its support. Fix any candidate support
$U$ of at most $\gamma N$ labels, even outside $Z$. Project away the span of
the corresponding columns with projection $P_U$. By intersecting the large
right singular subspace with the preimage of the retained subspace, $P_U A$
still has at least $\alpha N/2$ singular values at least $\alpha\sqrt{v_0}$
for $\gamma<\alpha/2$. Let $Q_U$ project onto these right directions.

For any projection of rank $r\ge\alpha N/2$, choose $\lceil r/2\rceil$
pivot columns successively with residual norm at least $\sqrt{r/(2N)}$
after orthogonalizing against the preceding ones; the sum of squared residuals
is the remaining rank. Reveal nonpivot bits first, then pivot bits in reverse
order. Along each orthonormal residual direction the two possible projected
values differ by at least $\sqrt{r/(2N)}$; unrevealed earlier pivots are
orthogonal to this direction. With conditional probability at least $1/2$
the squared component is at least $r/(8N)$. Hence except with probability
$e^{-\Omega_\alpha(N)}$ at least a quarter of pivots succeed (iterate the
conditional bound $\mathbb E[e^{-I}]\le(1+e^{-1})/2$ for each success
indicator). Consequently $\|Q_U z\|\ge c_\alpha\sqrt N$.
Union bound over $\exp(O(\gamma\log(1/\gamma)N))$ supports with sufficiently
small fixed $\gamma$. We can fix $N/3\le |Z|\le 2N/3$ with
$$
 \|A(z-w)\|_2\ge c'_\alpha\sqrt{N v_0}\quad
 \text{for every real $w$ supported on at most $\gamma N$ labels}. \tag{7}
$$

Restrict the ground set to $Z$, preserving (H). Every actual query has
frequency at most $6p$ there. If real weights of such small support
approximated these frequencies to the stipulated tolerances, multiply
the weights by $|Z|$ to obtain $w$. Each combined error in (7) is at most
$6\cdot2^h Np\delta$. Its ratio to $\sqrt{v_0}$ is at most
$6\cdot2^h\sqrt{c_0 2^{d+1}}$ by (6). Choose $c_0$ small enough to
contradict (7). This proves part 3.

**Limits.** This construction does not settle the high-accuracy lower bound
for general nonintegral $D$, for $a<\lfloor D/2\rfloor$, or when $b>0$
and $\delta$ is superpolynomially small in $p$: the mask proof explicitly
uses $N\le p^{-J}$. None of the lower bounds for the abstract class implies
a corresponding Euclidean-ball lower bound. The accompanying check only
tests finite identities and inequalities, not the existence theorem.

Run `python -B check.py` to reproduce [the finite checks](CHECK.txt): exact
binomial tests including the endpoint, vanishing moments and energies,
and a 12-label synthetic patch system with all restrictions and all real
two-sparse supports checked by integer or rational arithmetic.
