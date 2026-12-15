# A common sample: coarse thresholds take a maximum, fine thresholds can add

This answers a sharpness question left by [note 141 on main](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/141_relative_profiles_and_spectral_inverse.md)
and extends the [single-threshold crossover](../relative-crossover/README.md).
It concerns **abstract direct trace counts**, not a geometric realization by
balls or the original Handbook convention. Mathematical argument for review,
not a priority or formal verification claim.

## 1. Statement

Fix real $a>1,b\ge0$, put $D=a+b$. On every $m$-label restriction
assume that the number of **distinct** traces of size at most $k$ is
at most $C m^a k^b$ for $1\le k\le m$. Given a finite nonempty table of
$p_i,\delta_i\in(0,1]$, one nonempty unweighted subset $S$ must satisfy
$$
 |\mu_S(F)-\mu_X(F)|\le\delta_i\max(p_i,\mu_X(F))
 \qquad\text{for every $i$ and every query $F$}.
$$
Here $\mu_Y(F)=|Y\cap F|/|Y|$.

Keep one **actual** entry of minimum $\delta$ per occupied bin
$(2^{-j-1},2^{-j}]$ of $p$ (break ties arbitrarily). The retained
requirements are necessary, and meeting them with half their tolerances
suffices for the original table. On these entries put
$$
 L_i=\delta_i^2/p_i^{a-1},\quad
 B_i=\begin{cases}
   \log(2+L_i)/(p_i\delta_i^2),&L_i\ge1\quad\text{(coarse)},\\
   p_i^{-a}L_i^{-D/(D+1)},&L_i<1\quad\text{(fine)}.
 \end{cases}
$$
For empty groups use zero. Define
$$
 H=\max_{\rm coarse} B_i,\qquad
 M=\begin{cases}
 (\sum_{\rm fine}B_i^{D+1})^{1/(D+1)}, & b>0,\\
 \max_{\rm fine} B_i,& b=0,
 \end{cases}\qquad T=\max(H,M).
$$

**Theorem.** The worst-case minimum size is $O_{a,b,C}(T)$ for **every**
table, with no dependence on its length. For each fixed $K>0$ the order
is $\Theta(T)$ if the retained fine entries satisfy $\delta_i\ge p_i^K$
and $C$ is a sufficiently large constant depending on $a,b,K$.
For $b=0$ the lower bound needs no accuracy restriction.
When all $\delta_i<1$, the same orders apply to minimum support even
for arbitrary signed weights, with no normalization condition. At all
$\delta_i=1$ zero weights would trivially work.

**A necessary growing price.** For $b>0$ take a large $B$, dyadic
$p_i$ in $[B^{-1/a}, B^{-1/(2a)}]$ and set
$\delta_i^2=p_i^{a-1}(p_i^{-a}/B)^{(D+1)/D}$, omitting equality
$p_i^{-a}=B$. Every single price is $B$ and the precisions are polynomial
in $p_i$. One common sample costs
$\Theta(B(\log B)^{1/(D+1)})$ in the worst case. Thus replacing the
fine norm by a maximum is false even with signed weights. Conversely an
arbitrarily long list of coarse entries costs only its maximum up to constants.

## 2. A simultaneous coloring lemma

We use the shallow packing estimate of [note 139 §3.1](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/139_handbook47_relative_approximations.md):
on $m$ labels, for size at most $K'$ and mutual symmetric differences
greater than $t$, $0<t<K'$, the count is $O(m^a (K')^b/t^D)$.
If $K'>m$ use $\min(K',m)$ and use the empty representative alone
when $t\ge\min(K',m)$. Bounds remain valid for $t<1$.

On $n$ labels take $k_i=np_i\ge1$, $z_i=p_i^{-a}/n$. With at most a fixed
number of $p_i$ per dyadic bin, give each $z_i\le1$ a positive weight
$w_i$, $\sum w_i\le 1$. There is a balanced coloring (one odd label
may be set aside) giving, on **each** $|F|\le 2^l k_i$, $l\ge0$,
absolute signed sum at most a constant times
$$
 2^{l/2}\sqrt{k_i}
 \begin{cases}
 (z_i/w_i)^{1/(2D)}, &z_i\le1,\\
 \sqrt{\log(2+z_i)}, &z_i>1 .
 \end{cases}                                                    \tag{1}
$$
Only integer $l$ up to covering $n$ are needed. The classification by
$z_i$ is recomputed at this $n$, **not** necessarily the table's original
classification by $L_i$.

The issue is not a separate bound for each threshold. A single partial
coloring followed by repair would require a different leftover size for
each large $z_i$. We protect some constraints across many stages of one
random walk, switching each scale to local repair at its own time.

### 2.1 Walk and a maximal bound

Pair labels arbitrarily, assigning opposite signs via one variable per pair.
For a difference of two indicators at Hamming distance $\le t$, the paired
coefficient vector has entries bounded by 2 and squared norm $\le 2t$.
Start the variables at zero in $[-1,1]$. Freeze within $n^{-3}$ of either
endpoint, rounding only once at the end. A final error $O(1)$ per original
row is harmless since $\sqrt{k_i}z_i^{1/(2D)}
=(n^{a-1}k_i^b)^{1/(2D)}\ge1$.

With $r$ live variables we may impose at most $r/4$ homogeneous linear
conditions on the next increment. We use the sub-isotropic walk of
[Bansal, Theorem 2.5 and §4.1](https://arxiv.org/pdf/1811.01597).
For clarity here are proofs of the particular properties used. There is
a matrix $U$ supported on the allowed subspace with
$$
 0\preceq U\preceq I,\quad \operatorname{tr} U\ge r/2,\quad
 U\preceq 4\operatorname{diag}(U).
$$
Indeed for every test $G\succeq0$ there exists such a $U$ satisfying the
last inequality **against $G$**: after rescaling $G$ to unit diagonal
on its nonzero coordinates there are at most $r/4$ eigenvalues above 4
by the trace. Pull back the remaining subspace by the diagonal scaling,
including zero coordinates, and intersect with the allowed directions.
Its dimension is $\ge r/2$; take the orthogonal projection onto it.
Then $\operatorname{tr}((G-4\operatorname{diag}(G))U)\le0$.
Separation of the compact convex set of $U-4\operatorname{diag}(U)$
from the negative semidefinite cone would yield a contrary PSD test;
this proves simultaneous existence.

Take $d=n^{-6}U^{1/2}\xi$ with fresh independent fair signs $\xi$.
It stays in the box; expected increase of squared norm is
$\ge n^{-12} r/2$ until stopping. Thus the walk stops almost surely
if it continues taking steps whenever not stopped. Threshold crossings
below overshoot by at most $2n^{-5}$.

For any fixed vector $c$ with $|c_j|\le2$ and $s=\sum c_j^2>0$,
from any starting time the conditional probability of ever reaching
$|c\cdot(x-x^0)|\ge t$ is at most
$$
 2\exp(-c_*t^2/s)                                               \tag{2}
$$
for an absolute $c_*>0$ **for the integer coefficient vectors used here**.
To see this for $0<t\le 2s$ (larger is impossible by integrality), use
$\lambda=t/(256s)$ and exponentiate
$$
 Y=\lambda c\cdot(x-x^0)-32\lambda^2\sum_j c_j^2 (x_j^2-(x^0_j)^2).
$$
With $v=\sum_j c_j^2\mathbb E[d_j^2\mid x,\text{past}]$ its increment
has mean $-32\lambda^2 v$. The linear part has conditional second moment
$\le16\lambda^2 v$ since $64\lambda |c_j|\le1$. The quadratic part has second moment at
most $32\lambda^2 v\cdot32\lambda^2(4n^{-11})$, since
$\|d\|^2\le n^{-11}$. By the triangle inequality in $L^2$, the increment
has second moment $\le25\lambda^2 v$ for $n\ge2$. Its magnitude is below
one. Hence $e^Y$ is a supermartingale by $e^u\le1+u+u^2$ on $[-1,1]$.
At a positive crossing $Y\ge\lambda t-32\lambda^2s$; stop there and
repeat with $-c$ to prove (2). This works across arbitrary adaptive
constraint changes, not only inside one stage.

### 2.2 Global constraints, until a scale's own switch

Index a stage by $h\ge0$ whenever $m_h/2<r\le m_h$ with $m_h=n2^{-h}$.
Empty stages can be skipped. For each $z_i>1$ set
$$
 h_i=\lceil 3\log_2(z_i)/(a-1)\rceil .
$$
Protect that scale globally up to but not including stage $h_i$.
For each $l$ take $K'=2^l k_i$ and, on the **original** labels, maximal
separated families at distances $K'2^{-j}$, $j\ge1$, with empty root at
$j=0$. Link each representative to a nearest coarser representative;
stop below distance 1 where all traces are represented. Each link has
length at most $2K'2^{-j}$; by packing there are at most
$$
 C_1 n z_i 2^{-al}2^{Dj}
$$
links at level $j$. Give each link a **cumulative** barrier on absolute
paired discrepancy from zero
$$
 A\sqrt{K'2^{-j}(\log(2+z_i)+j)}.
$$
When reached, impose orthogonality to this link until the switch.
Stop the whole walk unsuccessfully if at any time the number of protected
links at their barriers exceeds $m_h/32$. No updates are taken under
an excessive number of constraints. On success the telescoped error
through the switch is $O_A(\sqrt{K'\log(2+z_i)})$; overshoots are
absorbed since $K'2^{-j}\ge1/2$ at every used level.

For scale $i$ let $N_i$ count all such barrier hits before its switch,
even on a stopped run. By (2), for any sufficiently large prescribed $P$,
choosing $A$ large gives
$\mathbb E N_i\le\epsilon n z_i(2+z_i)^{-P}$ with arbitrarily small
$\epsilon>0$. This sums the geometric tails in $l,j$.
While protected, $m_h\ge n z_i^{-3/(a-1)}/2$.
Thus the probability of *any* global overload is bounded by
$$
 64\sum_{i:z_i>1}z_i^{3/(a-1)}\mathbb E N_i/n < 1/4
$$
by Markov and dyadic sparsity, uniformly over the table. Using separate
high-probability estimates per stage on the cumulative discrepancy would
not give the same argument.

### 2.3 Local constraints and retries without rewinding the walk

The local scales at stage $h$ are all $z_i\le1$ and those with $h\ge h_i$
that have switched. Give them budgets $\beta_i=c_0w_i$ and
$\beta_i=c_0/z_i$, respectively, with $\sum\beta_i\le1$ by a fixed small
$c_0$. At the beginning of a local attempt, restrict to the live pairs
(at most $2m_h$ labels). For each such $i,l$ put
$$
 t=B(m_h^{a-1} k_i^b\, 2^{(b+1)l}/\beta_i)^{1/D}.
$$
Take the same packing chains now on these labels at radii $t2^{-j}$,
$j\ge0$, ending below 1. Level zero uses empty root as parent, and
costs at most $C_2 B^{-D}m_h\beta_i 2^{-l}$ links by packing.
If the radius is already at least the size bound use only the empty
representative. Impose level zero **exactly** for all increments in this
attempt. The count at higher levels grows by at most the factor $2^{Dj}$
over the displayed bound. Use barriers
$A'\sqrt{j t2^{-j}}$ for $j\ge1$, measured from the attempt's start;
impose orthogonality to each link when hit. Thus even a truncated attempt
costs $O(\sqrt t)$ per row by telescoping.

End an attempt at stage change, a global stop, or a local overload
(more than $m_h/32$ local constraints). In the last case if still in the
same stage, **keep the current point** and rebuild only the local chains,
starting a new attempt. Throughout, before every update the number of
constraints is at most $m_h/16<r/4$. Choose $B$ large for the exact
constraints to cost at most $m_h/128$. By (2) conditionally on the start
of any attempt the expected number of additional local hits is at most
$$
 C_3 B^{-D}m_h\sum_i\beta_i\sum_{l\ge0}2^{-l}
 \sum_{j\ge1}2^{Dj}e^{-c_2(A')^2 j}\le m_h/128
$$
for large enough $A'$. Hence the probability of needing another attempt
in the stage is at most $1/2$. The probability any stage uses more than
$h+5$ attempts is at most $\sum_{h\ge0}2^{-h-5}<1/4$. No conditioning or
discarding of trajectories has entered the global maximal estimate.
There is therefore a successful realization with all these attempt bounds.

With $\rho=(a-1)/(2D)>0$, each local attempt costs at most
$$
 C_4\,2^{l/2}\sqrt{k_i}(z_i/\beta_i)^{1/(2D)}2^{-\rho h},
$$
since $b+1\le D$. For $z_i\le1$ sum $(h+5)2^{-\rho h}$ over all stages.
For switched scales sum from $h_i$, gaining
$O((1+\log z_i) z_i^{-3/(2D)})$ against
$(z_i/\beta_i)^{1/(2D)}=O(z_i^{1/D})$.
The residual factor is bounded. With §2.2 this proves (1).

## 3. Upper bound from the coloring

While $n>A_0 T$, apply (1) and retain the positive member of each pair.
All $k_i\ge1$ by the definition of $T$. The change in frequency divided
by $\max(p_i,\mu(F))$ is bounded by a constant times the $l=0$ expression
in (1) divided by $k_i$: use the first covering $l$ and absorb an odd
leftover by the same estimate.

For $b>0$ the fine entries have $z_i\le1$ and can take
$w_i=c_1(B_i/M)^{D+1}$; the relative change is at most
$O(\delta_i(M/n)^{(D+1)/(2D)})$ by substitution.
For $b=0$, replace all fine requirements by one sufficient absolute error
$\min_{\rm fine}p_i\delta_i$ at $p=1$ with constant weight, giving the
same estimate since $B_i=(p_i\delta_i)^{-2D/(D+1)}$.
Coarse entries with $z_i\le1$ receive $w_i=c_1\sqrt{z_i}$ (choose $c_1$
small so all weights sum to at most 1). Their relative change is
$O(1/\sqrt{k_i})$. For coarse entries with $z_i>1$ use
$z_i\le L_i/\log(2+L_i)$. In either coarse case the bound is
$O(\delta_i\sqrt{H/n})$. Steps thus cost at most
$e_n\delta_i$ in relative units, with $e_n=O(\sqrt{T/n})$.
Going backwards, $n$ at least doubles. Choose $A_0$ large so
$\exp(\sum e_n)-1\le1/2$; telescoping with the current denominator
$\max(p_i,\mu(F))$ gives the desired half tolerances. If already small,
use the entire set.

## 4. Lower bound: make many scales coexist on the same labels

The [single-threshold results](../relative-real-exponents/README.md)
already give $\Omega(H)$ and handle $b=0$, including the unweighted
endpoint by [crossover §3](../relative-crossover/README.md).
Only unbounded budgets matter: bounded ones need the trivial nonempty
sample, or a full-set query for signed weights when all $\delta_i<1$.

Assume $b>0$ and $M$ large. For fine entries put
$$
 f_i=p_i\delta_i,\qquad v_i=p_i/(M f_i^2),\qquad
 p_i^{-a}v_i^D=B_i^{D+1}/M^D,\qquad
 \sum_{\rm fine}p_i^{-a}v_i^D=M.                              \tag{3}
$$
Every $p_i^{-a}\le B_i\le M$; dyadic sparsity gives
$\sum_{\rm fine}p_i^{-a}=O(M)$. Discard $v_i<\tau$ for a sufficiently
small constant $\tau$; at least $M/2$ of (3) remains. On retained scales
$\delta_i\ge p_i^K$ implies $p_i\le(\tau M)^{-1/(2K+1)}$.
**This last polynomial bound on the retained masses is the only use of
the accuracy cutoff.** In particular the same proof works if any fixed
positive proportion of (3) remains on $p_i\le M^{-\epsilon}$ for fixed
$\epsilon>0$, by choosing $\tau$ accordingly.

For each retained scale use
$$
 u_i=\max(2,\lceil v_i\rceil),\quad q_i=\lfloor u_i^D\rfloor,\quad
 R_i=\lfloor c p_i^{-a}\rfloor,\qquad N=\sum_i R_i q_i\asymp cM
$$
with small constant $c>0$ fixed before taking $M$ sufficiently large.
On $N$ common labels take $R_i$ independent Bernoulli-$p_i$ masks
at each scale, independently across scales.

In each mask use the [complement patch in §1 here](../relative-real-exponents/README.md)
with parameter $u_i$: assign every member an independent uniform source
label among $q_i$ choices. Include the mask and its $q_i$ pulled-back
complement queries. We recall two features of that construction:

* On $x$ members these queries have $O(x^D)$ distinct traces for $x\ge1$.
  For $k<x/2$ there are **$O(1)$** traces of size at most $k$ when
  source labels are distinct, but not necessarily under arbitrary cloning.
  What we need under cloning is the bound below.
* Subtracting a complement row from a multiple in $[0,1]$ of the mask
  gives a centered row. A uniform source yields a centered column $W_i$
  with covariance $Q_i$, where
  $\operatorname{tr}Q_i\asymp q_i/u_i$,
  $\operatorname{tr}(Q_i^2)=O(q_i/u_i^2)$,
  $\mathbb E\|W_i\|^4=O((q_i/u_i)^2)$.

**Clones and deep masks.** If $x>2k$, a trace of size at most $k$ uses
at most $k$ distinct source labels. If there are at most $2k$ different
source labels among the $x$ members, the total count is $O(k^D)$.
Otherwise the distinct-source small-trace property gives $O(1)$.
Thus under arbitrary cloning the local bound is always
$O(\min(x,k)^D)$ for $x\ge1$. This stronger estimate than
$O(x^ak^b)$ is needed to sum the deep side.

### 4.1 One hereditary trace constant, not one per scale

Fix a restriction of $m$ labels and write $x$ for a mask's retained count,
$\mu_i=mp_i$. Globally count all traces of size below
$r_0=\lfloor a\rfloor+1$ just once, at cost $O(m^a)$.
For $x\ge r_0$ with $x\le A\mu_i$, $A>e^2$ fixed, the aggregate cost is
$$
 O\left(\sum_i p_i^{-a}\min(mp_i,k)^D\right)=O(m^ak^b).
$$
Split at $p_i=k/m$: the geometric exponents on the two sides are $b>0$
and $-a<0$.

For all other masks we claim, simultaneously on all restrictions,
$\sum_{i,j} x_{ij}^a{\bf1}_{x_{ij}\ge r_0,\ x_{ij}>A\mu_i}=O(m^a)$
with probability tending to one. This suffices since
$\min(x,k)^D\le x^a k^b$. Here is the multiscale tail argument.
Write $p_*=\max_i p_i$, so $N\le p_*^{-J}$ for fixed $J$.
Take $\lambda=c_2\log(1/p_*)/m^{a-1}$ and $0<\eta<1-a/r_0$.
As in [crossover §2](../relative-crossover/README.md), for small $c_2$
and $A\mu_i<x\le m$,
$\lambda x^a\le\eta x\log(x/(e\mu_i))$: minimize
$y^{1-a}\log(y/(ep_i))$ on $[Ap_i,1]$ at an endpoint.
For one summand $Y$ this gives
$$
 \mathbb E e^{\lambda Y}-1
 \le\lambda\sum_{x\ge r_0,\ x>A\mu_i}x^a(e\mu_i/x)^{(1-\eta)x}
 \le C_5\lambda\mu_i^a\min(\mu_i^\xi,\mu_i^{-1}),
 \qquad \xi=(1-\eta)r_0-a>0.
$$
For $\mu_i\le1$ factor out $\mu_i^{(1-\eta)r_0}$; for larger means
the series is an exponentially decreasing tail times a polynomial.
The minimum factor sums to a constant by dyadic sparsity. Independence
now bounds the log moment of the whole sum by $O(\lambda m^a)$.
Markov at a sufficiently large multiple of $m^a$ gives failure
$\le p_*^{(J+2)m}$; sum over $\le N^m$ restrictions and over $m$.
This proves the required uniform shallow bound.

### 4.2 Normalize the spectrum before combining scales

Form the $N\times N$ matrix $A$ of centered rows, multiplying scale $i$
by $\sqrt{u_i/p_i}$ and setting all entries outside each mask to zero.
A random column $V$ has independent centered blocks. Its covariance $Q$
has blocks $u_i Q_i$, so
$$
 \operatorname{tr}Q\asymp N,\quad \operatorname{tr}(Q^2)=O(N),\quad
 \mathbb E\|V\|^4=O\left(N^2+\sum_i R_i q_i^2/p_i\right)=O(N^2).
$$
The last step uses $R_i p_i\ge1$ uniformly for large $M$; all constants
are independent of $c$. For independent columns, Chebyshev gives
$\operatorname{tr}(A^\top A)=\Omega(N^2)$ with high probability, and
$\mathbb E\operatorname{tr}((A^\top A)^2)=
 N\mathbb E\|V\|^4+N(N-1)\operatorname{tr}(Q^2)=O(N^3)$.
By Markov and Cauchy–Schwarz we can fix a realization with $\Omega(N)$
singular values $\Omega(\sqrt N)$ and the trace property of §4.1.
We also require each mask size $\le2Np_i$, simultaneous with high
probability by Chernoff since $p_i\ge M^{-1/a}$, $a>1$.

By the [hard restriction argument of crossover §4](../relative-crossover/README.md)
there is a subset $Z$ of between $N/3$ and $2N/3$ labels such that for
all real $w$ supported on at most $\gamma N$ labels,
$\|A(\mathbf1_Z-w)\|_2\ge c_3 N$ for absolute-in-$c$ positive constants
$\gamma,c_3$. This uses projection away from a candidate support and a
union bound over supports, not a claim that high rank alone makes the
original uniform distribution hard.

On $Z$ a query from scale $i$ has frequency at most $6p_i$. If weights
worked, scale them by $|Z|$ to give $w$. Every combined error is at most
$$
 12N f_i\sqrt{u_i/p_i}=12N\sqrt{u_i/(M v_i)}
 =O_\tau(\sqrt{cN}).
$$
Choosing $c$ small contradicts the norm lower bound. This proves (3)'s
joint price, finishing the theorem.

For $b>0$ we do **not** assert the lower bound for arbitrary tables
whose fine budget is concentrated on superpolynomial precisions.
No assertion on Euclidean balls follows from these abstract lower bounds.
Run `python -B check.py` for the [finite checks](CHECK.txt); they test
identities and small examples, not the asymptotic existence claims.

