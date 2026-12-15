# Relative approximations: real exponents and signed weights on both sides

This extends the [crossover argument](../relative-crossover/README.md)
(at commit `935494497257`) for the **direct** shallow trace hypothesis
of [main, note 139](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/139_handbook47_relative_approximations.md).
We give two independent lower-bound arguments. The first removes the integer
dimension and half-dimension restrictions, including when $a$ is arbitrarily
close to one. The second deals with arbitrary signed weights at coarse
accuracy, where a linear-sized spectral block would not account for the
extra logarithm. These are abstract set systems, **not** halfspaces or balls,
and do not change the answer to the original Handbook question with its
extra outer factor of $m$. This is a proof for review, not a novelty claim.

## Statement

Fix reals $a>1$, $b\ge0$, $D=a+b$. On every restriction to $m$ labels assume
that the number of distinct traces of size at most $k$ is at most
$C m^a k^b$ for $1\le k\le m$. Write $\mu(F)=|F|/|X|$ on the finite nonempty
ground set $X$. Ask for an approximation $\nu$ with
$$
 |\nu(F)-\mu(F)|\le\delta\max(p,\mu(F))\qquad(F\in\mathcal F).
$$
Use $L=\delta^2/p^{a-1}$ and
$$
 B=\begin{cases}
       (p\delta^2)^{-1}\log(2+L),&L\ge1,\\
       p^{-a}L^{-D/(D+1)},&L<1.
    \end{cases}
$$

**Theorem.** Fix any $K>0$. For sufficiently small $p>0$, at every
$p^K\le\delta\le1$, the worst-case minimum size of a nonempty unweighted
subset is $\Theta(B)$. Throughout the same range with
$\delta<1$ (uniformly up to but excluding one), the same order holds even if we minimize
the support of **arbitrary real weights** $\nu(F)=\sum_{x\in F}w_x$,
with no sign or normalization constraint. The coarse signed lower bound
needs only $L\ge1$ and $\delta<1$. For $b=0$ both statements hold
without the polynomial accuracy condition.

As in the crossover result the lower bound assumes a sufficiently large
fixed $C$ depending only on $a,b,K$. The upper bound is from §1 there, using a
subset with equal weights. Its §3 gives the unweighted coarse lower bound
including $\delta=1$. At $\delta=1$ zero weights work, so this endpoint
**cannot** be included verbatim for signed weights.

## 1. A patch of dimension $D$ without geometric coordinates

We use the random mask lemma from [crossover §2](../relative-crossover/README.md).
In the notation needed here: for fixed $d>1,J>0$, at most $s^{-d}$
independent Bernoulli-$s$ masks on at most $s^{-J}$ labels, with probability
tending to one as $s\downarrow0$, satisfy simultaneously on all $m$-label
restrictions
$$
 \sum_{i:x_i\ge\lfloor d\rfloor+1}x_i^d=O_{d,J}(m^d),
 \qquad x_i=\text{number of retained labels in mask }i. \tag{1}
$$
In particular the number of distinct traces is $O(m^d)$: count the smaller
traces once globally. We will use this **twice, at different exponents**.

For an integer $u\ge2$ put $q=\lfloor u^D\rfloor$. There is a $q\times q$
zero-one matrix $H$ with the following two properties:

* The full set of $q$ labels and the **complements** of the rows obey the
  direct shallow bound with exponents $a,b$.
* With $\rho=H\mathbf1/q$, $G=H-\rho\mathbf1^\top$, $Q=GG^\top/q$, and
  $W$ a uniform random column of $G$, we have
  $$
   \mathbb E W=0,\quad \operatorname{tr}Q\asymp q/u,\quad
   \operatorname{tr}(Q^2)=O(q/u^2),\quad
   \mathbb E\|W\|^4=O((q/u)^2). \tag{2}
  $$

To see the first property take independent Bernoulli-$1/u$ entries in $H$
and apply (1) with $d=J=D$. For $k\ge m/2$ the trivial complement bijection
and the resulting $O(m^D)$ trace bound suffice. For $k<m/2$ every small
complement omits more than $m/2$ labels. There are only $O(1)$ such rows
by (1) when $m\ge2(\lfloor D\rfloor+1)$, and otherwise only $O_D(1)$
distinct traces. The full set adds at most one. Importantly **arbitrary
cloning of columns** preserves the bound: a trace with at most $k$ clones
uses at most $k$ different source labels, and the trace on those source
labels uniquely determines the clone trace. Thus the same patch is usable
on restrictions much larger than $u^D$.

For (2) write $s=1/u$, $P=I-\mathbf1\mathbf1^\top/q$ and
$Z=H-s\mathbf1\mathbf1^\top$, so $G=ZP$. All row means of $H$ lie in
$[s/2,2s]$ with probability $1-o(1)$ as $u\to\infty$, by Chernoff and
$q s\gg\log q$. This gives the trace estimate from
$\operatorname{tr}Q=\sum_i\rho_i(1-\rho_i)$. Since
$0\preceq GG^\top\preceq ZZ^\top$,
$$
 \mathbb E\operatorname{tr}(Q^2)
 \le q^{-2}\mathbb E\operatorname{tr}((ZZ^\top)^2)=O(qs^2).
$$
Indeed the off-diagonal entries of $ZZ^\top$ have second moment at most
$q s^2$, the diagonal ones at most $qs+q^2s^2$, and $qs\ge1$. For a fixed
column $j$, the entries $G_{ij}$ are independent over rows, bounded by one
in magnitude, with second moment $s(1-s)(1-1/q)$. Thus
$\mathbb E_H\mathbb E_W\|W\|^4\le qs+q^2s^2$. By Markov with sufficiently
large constants, both moment bounds can be fixed simultaneously with the
trace estimates and (1). At the finitely many remaining $u$ use $H=I_q$
and enlarge the constants; $q\ge2$ makes the trace positive.

The point of taking *complements* is that a high-complexity random deletion
is cheap on shallow restrictions, while its centered value is recovered
with bounded coefficients from two genuine queries:
$$
 G_{ij}=(1-\rho_i)-\mathbf1_{\{H_{ij}=0\}}. \tag{3}
$$

## 2. Fine accuracy: assembling the patches

Take $L<1$, $u=\lceil L^{-1/(D+1)}\rceil$, $q=\lfloor u^D\rfloor$,
$R=\lfloor c_0 p^{-a}\rfloor$, $N=Rq$, with small fixed $0<c_0<1$.
Then $N=\Theta(B)$ and
$$
 Npu\delta^2\le c_0\, 2^{D+1}. \tag{4}
$$
The condition $\delta\ge p^K$ ensures $N\le p^{-J}$ for some fixed $J$;
this is needed **only for the outer use of (1)**.

Draw $R$ independent Bernoulli-$p$ masks on $N$ labels. In each mask
assign an independent uniform source label from $[q]$ to each member,
independently even across masks. Include as queries every mask itself
and its pulled-back complement rows from §1, all zero outside that mask.
With probability $1-o(1)$ every mask has at most $2Np$ labels since
$Np\gg\log R$. Also (1) for $d=a$ implies the required shallow trace bound:
on any restriction count traces of size at most $\lfloor a\rfloor$ once;
larger ones sum to at most a constant times
$k^b\sum_{x_i>\lfloor a\rfloor}x_i^a=O(m^a k^b)$ by the cloning property.

Form an $N\times N$ matrix $A$ by (3), using the mask row for the constant
term. A random column $V$ consists of $R$ independent blocks, each zero
off its mask and distributed as $W$ inside. With $v=Np/u$ and
$Q_*=\mathbb E VV^\top$ this gives
$$
 \operatorname{tr}Q_*\asymp v,\qquad
 \operatorname{tr}(Q_*^2)=Rp^2\operatorname{tr}(Q^2)=O(v^2/N),\qquad
 \mathbb E\|V\|^4=O(v^2).
$$
The last estimate uses $(Rp+(Rp)^2)(q/u)^2=O(v^2)$; $Rp\to\infty$.
This Frobenius bound, rather than a uniform operator bound, suffices.
Independence of columns gives with probability tending to one
$\operatorname{tr}(A^\top A)\ge c Nv$ by Chebyshev, and
$$
 \mathbb E\operatorname{tr}((A^\top A)^2)
   =N\mathbb E\|V\|^4+N(N-1)\operatorname{tr}(Q_*^2)=O(Nv^2).
$$
Fix a realization with both mask properties, the trace lower bound and a
constant-times-expectation upper bound for the last quantity. Removing
squared singular values below $cv/2$ leaves sum at least $cNv/2$, hence by
Cauchy–Schwarz at least $\alpha N$ singular values exceed or equal
$\alpha\sqrt v$ for a fixed $\alpha>0$ independent of $c_0$.

Apply the [hard restriction argument in crossover §4](../relative-crossover/README.md)
to this matrix. Explicitly, projecting off any $\gamma N$ columns leaves
at least $\alpha N/2$ large singular values for $\gamma<\alpha/2$. The
projection small-ball lemma in
[main, note 142 §2](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/142_spectral_characterization_under_restriction.md)
applied to the retained right singular directions of a fair bit vector
$z$ bounds failure by $\exp(-\Omega_\alpha(N))$. Union over
$\exp(O(\gamma\log(1/\gamma)N))$ supports with sufficiently small $\gamma$
gives some $Z=\operatorname{supp}(z)$ of size between $N/3$ and $2N/3$ with
$$
 \|A(z-w)\|_2\ge c_1\sqrt{Nv}
 \quad\text{for every real $w$ of support at most $\gamma N$}.
$$
On this restriction each actual query has frequency at most $6p$. If
weights with such support achieved the prescribed error, scale them by
$|Z|$ to obtain $w$. Then (3) bounds each combined error by $12Np\delta$.
By (4) its ratio to $\sqrt v$ is at most $12\sqrt{c_0 2^{D+1}}$.
Choose $c_0$ sufficiently small to contradict the displayed lower bound.
This proves the fine side.

## 3. Coarse accuracy: forcing failures even with signed weights

Now $L\ge1$ and $0<\delta<1$. Use $N=\lfloor c B\rfloor$ labels
and $R=\lfloor p^{-a}\rfloor$ independent Bernoulli-$p$ rows as queries,
with a small fixed $c>0$. These obey the trace bound by (1) at $d=a$.
Uniformly, $Np\to\infty$: if $\delta^2\le p^{(a-1)/2}$ use
$\log(2+L)\ge1$, otherwise $\log L\ge (a-1)\log(1/p)/2$.
Choose $c$ small enough that $R\ge N$.

**Near one, use hitting rather than prediction.** For $1/2<\delta<1$ a
support must hit every row of frequency $\ge p$, no matter how tiny
$1-\delta$ is: zero on such a row gives strictly too much error. Fix any
support of size $r\le N/4$. A fresh row misses it with probability
$(1-p)^r\ge\exp(-2Np)$. Independently the remaining $n=N-r$ labels give
at least $Np$ successes with probability $\ge \exp(-C Np)$: tilt their
success probability to $2p$, for which the mean is at least $3Np/2$ and
Chebyshev gives success probability at least $1/2$ for small $p$. The
likelihood ratio has second moment $(1+p/(1-p))^n\le\exp(2Np)$ under the
original law, so apply Cauchy–Schwarz. Therefore every fixed support fails
each independent row with probability at least
$\exp(-C' Np)\ge(2+L)^{-4C'c}$. Take $4C'c\le1/2$ and $c$ small enough
that $R/\sqrt{2+L}\ge 2N$, possible since
$\inf_{L\ge1}L/(\sqrt{2+L}\log(2+L))>0$. Union over $\le2^N$ supports
finishes this regime. At $\delta=1$ this hitting implication disappears.

**For $0<\delta\le\delta_0=1/2$ use two separate count intervals.**
Fix a support of size $r\le N/4$ and any fixed real weights on it. For a
fresh random row, condition on its bits on the support. The prediction is
now fixed. With probability at least $1/2$ over these bits their count $x$
is at most $2Np$ by Markov. Given such bits, let $Y$ count the successes
on the remaining $n=N-r$ labels and write $\mu=np$,
$t=(x+\mu)/N\le3p$. The two events
$$
 Y\le\mu,\qquad Y\ge\mu+H_0\delta Np
$$
require disjoint prediction intervals: the former requires a prediction at
most $t+3p\delta$, the latter at least
$t-3p\delta+(1-\delta)H_0\delta p$, by monotonicity and the minimum slope
$1-\delta$ of $x\mapsto x-\delta\max(p,x)$. Take $H_0>6/(1-\delta_0)$.
The first event has constant probability by the centered-binomial fourth
moment argument of crossover §3. For the second use the tilted probability
$$
 p'=p+(H_0\delta Np+A\sqrt\mu)/n.
$$
For fixed sufficiently large $A$ depending on $H_0$, and then small $p$,
the tilted variance is at most $(2+2H_0)\mu$, so Chebyshev gives tilted
probability at least $1/2$. The likelihood ratio has second moment under
the original law $(1+(p'-p)^2/[p(1-p)])^n\le\exp(O_{H_0}(1+\delta^2 Np))$.
By Cauchy–Schwarz and the good-support-bit event, every such fixed prediction
rule fails a fresh row with probability at least
$$
 \beta=c_2\exp(-C_2\delta^2Np)\ge c_2(2+L)^{-C_2 c}. \tag{5}
$$

**Why the continuum of weights costs no extra precision factor.** If some
weights of support $\le N/4$ work, keep a column basis of their image,
say $r$ independent columns. In the corresponding $\mathbb R^r$ the $R$
row intervals define a nonempty compact polytope: the column map is
injective and maps it into a bounded box. At a vertex, $r$ independent
rows are tight with a choice of side on each. Thus one candidate is
determined by those column indices, those row indices and sides, and just
the **full bits on those rows**, since these bits determine their true
frequencies. This includes $r=0$ with the empty choice. For each fixed
choice reveal only those rows, skip singular choices, and test the resulting
weights on the independent remaining rows using (5). The probability any
support works is at most
$$
 \sum_{0\le r\le N/4}\binom Nr\binom Rr 2^r e^{-\beta(R-r)}
 \le \exp\{O(N\log(eR/N))-\tfrac34\beta R\}.
$$
Take $C_2 c\le1/2$. Since $N/R\asymp c\log(2+L)/L$,
$$
 \frac{N\log(eR/N)}{\beta R}
 \le C_3 c\,\frac{\log(2+L)}{\sqrt L}\,
                 \log(C_4 L/c)
$$
uniformly for $L\ge1$ and sufficiently small $p$. Its supremum tends to
zero with $c$, and $\beta R\to\infty$. Thus a fixed $c$ works. The row
trace event and the nonexistence of such weights hold jointly with
probability tending to one.

Finally when $b=0$ and $L<1$, set $u'=L^{-1/(a+1)}$,
$p'=p/u'$, $\delta'=\delta u'$. Then $(\delta')^2=(p')^{a-1}$,
$\delta'\to0$ and $\delta\max(p,x)\le\delta'\max(p',x)$.
The coarse signed result at this new crossover gives $\Omega((p')^{-a})=
\Omega(B)$ without any lower cutoff on $\delta$.

**Remaining scope.** For $b>0$ this argument does not cover superpolynomially
small $\delta$ on the fine side: the exponent $J$ in the outer mask lemma
would be unbounded. At $\delta=1$ zero weights work identically.
No Euclidean realization is implied.

Run `python -B check.py` for exact finite checks of complement traces under
cloning, moments, the combined-row identity, and signed vertex enumeration.
These are sanity checks, not an asymptotic proof.
