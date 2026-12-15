# One geometric family across all accuracies: central slabs

A threshold table can be hard even when **all** its fine scales are much
more accurate than any fixed power of their masses. For integer $a\ge2$
and $b=1$ we remove the polynomial-precision condition in the
[common-sample theorem](../relative-many-scales/README.md). The entire fine
lower bound is realized by central slabs, not just by abstract range spaces.

Two details matter. The [tilted-slab construction](../relative-tilted-slabs/README.md)
counts traces at **one fixed** width. Here a point-dependent width gives
a genuine extra spectral direction, yet a change of variables counts all
widths at once by the hyperplane zone theorem. We also normalize the
finite differences by their individual mesh sizes; the off-scale operator
bound then sums, without a factor for the number of scales.

## Result

Fix $D=a+1\ge3$ integral. On a nonempty finite $X$ write
$\mu(F)=|F\cap X|/|X|$. For a finite nonempty table of
$0<p_i,\delta_i\le1$ require, simultaneously,
$$
  |\nu(F)-\mu(F)|\le\delta_i\max(p_i,\mu(F)) \quad(i,F).
$$
Either $\nu$ is the empirical measure of a nonempty subset without
repetitions, or it uses arbitrary real weights on the labels, without
sign or normalization constraints. As [there](../relative-many-scales/README.md#1-statement),
keep one entry of minimum $\delta$ per occupied bin $(2^{-j-1},2^{-j}]$.
On these entries put
$$
 L_i=\delta_i^2/p_i^{a-1},\quad
 H=\max_{L_i\ge1}\frac{\log(2+L_i)}{p_i\delta_i^2},\quad
 B_i=p_i^{-a}L_i^{-D/(D+1)}\quad(L_i<1),\qquad
 M=\left(\sum_{L_i<1} B_i^{D+1}\right)^{1/(D+1)}.
$$
Empty parts have price zero. Consider all central slabs
$$
             F_r=\{x\in\mathbb R^D: |r\cdot x|\le1\}.
$$

**Theorem.**

1. On every $m$-point restriction this geometric family has $O_D(m^a k)$
   distinct traces of size at most $k$, $1\le k\le m$.
2. For $M$ sufficiently large, some $X$ of $\Theta_D(M)$ points and
   $\Theta_D(M)$ central slabs with pairwise distinct traces on $X$ force
   **every** set of weights of support at most $c_D M$ to violate the
   given tolerances on at least $c_D M$ different slabs. The points and
   slab coefficients can be rational with $O_D(\log M)$ bits per coordinate.
   No relation between mass and precision is needed.
3. Consequently for the **abstract** hereditary direct trace bound
   $\Pi(m,k)\le C m^a k$ with sufficiently large fixed $C$, the worst-case
   minimum subset size is $\Theta(\max(H,M))$ for **every** table. The same
   order holds for minimum signed support if all $\delta_i<1$.
   Indeed [the upper bound](../relative-many-scales/README.md) was
   unconditional, and the coarse lower bound already holds for abstract
   systems by [the crossover](../relative-crossover/README.md) and
   [the signed extension](../relative-real-exponents/README.md).
   Bounded prices need just nonemptiness or a full-set query.

For central slabs themselves this gives the sharp order $\Theta(M)$ when
$H=O(M)$ and $M$ is large, including all-fine tables. It does **not**
supply a matching logarithmic coarse lower bound for central slabs.
For example, choose $J$ large and masses $2^{-1},\ldots,2^{-J}$. Set
$B=2^{J^2}$ and $\delta_i^2=p_i^{a-1}(p_i^{-a}/B)^{(D+1)/D}$.
The joint cost for central slabs is $\Theta(BJ^{1/(D+1)})$ versus
$\Theta(B)$ individually, even though every $\delta_i$ is below $p_i^K$
for any fixed $K$ once $J$ is sufficiently large.

This concerns the direct trace exponents, not the extra factor of $m$ in
[the original Handbook convention](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/139_handbook47_relative_approximations.md).
It is a proof for review, not a priority claim or formal verification.

## 1. The zero-depth cells escape to infinity

Restrict to $m$ labels $x_j$. If $m<D$ the assertion is immediate.
Every realized trace can be made strict by slightly shrinking $r$.
Keep one strict witness per trace and perturb the labels, preserving those
tests, so any $D$ normals are independent and no $D+1$ signed hyperplanes
$r\cdot x_j=\pm1$ meet. These are generic conditions for distinct labels;
the two signs for any one label are parallel.

Every full-dimensional chamber in this arrangement has a vertex in its
closure (the normals span, so its closure contains no line), and at most
$2^D$ chambers meet each vertex. Define depth at a vertex by the number
of **strict** inequalities $|r\cdot x_j|<1$. A chamber of depth $\le k$
can be charged to a vertex of depth $\le k$.

On any $s$ labels, every vertex $v$ of depth zero belongs to the closure
of an unbounded chamber: $(1+t)v$ lies strictly outside every strip for
all $t>0$. All these chambers meet at least one of the $2D$ coordinate
hyperplanes at levels $\pm R$ for sufficiently large common $R$.
The [zone theorem of Edelsbrunner, Seidel and Sharir](https://doi.org/10.1137/0222031)
on each such hyperplane therefore gives $O_D(s^{D-1})$ depth-zero
vertices. If desired, first fix the finitely many interior crossing
witnesses with their strict signs on the far hyperplanes. A generic small
perturbation of the arrangement preserves them and each charged simple
vertex with the same incident chamber sign pattern. This avoids requiring
a general-position convention for the parallel pairs.

Sample each **label**, keeping its two hyperplanes together, with probability
$\rho=1/(k+1)$. Each original vertex of depth at most $k$ survives at depth
zero with probability at least $\rho^D(1-\rho)^k\gtrsim_D k^{-D}$:
keep its $D$ defining labels and omit its strict conflicts. The expected
number of depth-zero vertices is $O_D((m/k)^{D-1})$ by the binomial
moment bound, since $m/k\ge1$. This proves part 1.

## 2. Grids for many widths, on common points

Only fine entries are used below. Let $f_i=p_i\delta_i$ and
$v_i=p_i/(M f_i^2)$. Then
$$
 p_i^{-a}v_i^D=B_i^{D+1}/M^D,\qquad \sum_i p_i^{-a}v_i^D=M.
 \tag{1}
$$
Also $p_i^{-a}\le B_i\le M$, so dyadic sparsity gives
$\sum_i p_i^{-a}=O_D(M)$. Drop $v_i<\tau$ for a sufficiently small
fixed $\tau>0$, retaining at least half the budget in (1). Keep the
heavier parity of the bin indices: at least $M/4$ remains and the upper
endpoints $P_i$ of distinct retained bins differ by a factor of at least 4.

Set $\ell=D+2$, take a fixed integer $H_0>8\ell$, and put
$$
 u_i=\max(2,\lceil v_i\rceil),\qquad h_i=P_i/(H_0u_i).
$$
All constants below depend only on $D$ unless indicated otherwise.
Choose a small positive $\epsilon<1/4$ later. Drop entries with
$h_i>\epsilon/4$; these have $P_i\gtrsim\epsilon$ and
$u_i=O(1/\epsilon)$, so for fixed $\epsilon$ their total budget is bounded
independently of $M$. For $M$ sufficiently large, use every tuple on
the product grid of positive multiples of $h_i$ in
$$
 0<t<1/2,\qquad 0<s_1<\epsilon,\qquad
 0<s_j<1/2\ (2\le j\le a-1),\qquad P_i/2<z<P_i .
$$
Let $N_i$ count tuples and $N=\sum_i N_i$. Since $u_i\asymp v_i$ and
$P_i\asymp p_i$,
$$
 N_i\asymp\epsilon P_i h_i^{-D}\asymp\epsilon p_i^{-a}u_i^D,
 \qquad N\asymp\epsilon M,\qquad
 h_i^{-1}=O((N/\epsilon)^{1/(D-1)}).                    \tag{2}
$$
The comparison constants are independent of $\epsilon$.

Draw $N$ independent points
$$
 x=(1,w,y)/\eta\in\mathbb R^D
$$
with the $a-1$ coordinates of $w$ and the scalar $\eta$ mutually independent,
of fixed smooth compactly supported probability densities in $(0,1)$
and $(1,2)$ respectively. Take $y$ independent uniform on $[-5,a+7]$
of length $T$. For each tuple use the $\ell+1$ genuine central slabs
$$
   |y-t-jh_i-s\cdot w|\le z\eta,\qquad 0\le j\le\ell,           \tag{3}
$$
with normal $(-t-jh_i,-s,1)/z$. All tested intervals in $y$ are inside
its sampling interval. The independent coefficient $\eta$ is important:
it smooths the separation in **width**, including for equal ordinary slopes.

## 3. A scale-independent spectrum

Make a row per tuple of the matrix $A$ by summing (3) with coefficients
$h_i^{-1/2}(-1)^j\binom\ell j$. For a random column $V$ put
$Q=\mathbb E VV^\top$. With
$$
 g(v)=\sum_{j=0}^{\ell}(-1)^j\binom\ell j{\bf1}_{v\le j},
$$
each entry off boundaries is
$$
 \frac1{\sqrt{h_i}}\sum_{\sigma=\pm1}\sigma
 g\left(\frac{y-t-s\cdot w-\sigma z\eta}{h_i}\right).
$$
This nonzero bump $g$ is supported in $[0,\ell]$, and its moments
through degree $\ell-2$ vanish by finite differences of powers.
The two bumps do not overlap. Thus $Q$ has constant positive diagonal
$2\int g^2/T$, and $\|V\|^2=O(N)$ deterministically off boundaries:
per $(s,z)$ only $O_D(1)$ intercepts contribute, at squared cost $O(1/h_i)$
each, and there are $\asymp1/h_i$ intercepts. Shortening a slope, not
the intercept range, keeps the constants independent of $\epsilon$.

**Off-scale estimate.** Compare a signed bump on scale $i$ to another
on scale $j$; use primes for the second tuple, $\sigma,\sigma'$ for signs.
Write
$$
 d=\|(s-s',\sigma z-\sigma' z')\|_\infty,\qquad
 \beta=\ell-\tfrac12>D.
$$
For $d>0$ their normalized inner product is at most
$$
 C (h_i/d)^\beta(h_j/d)^\beta                             \tag{4}
$$
in magnitude. Condition on every coordinate of $(w,\eta)$ except one
with difference coefficient of magnitude $d$. Change $y$ and that
coordinate to the two bump arguments $v,v'$. The normalized Jacobian
factor is $\sqrt{h_i h_j}/d$, with constant $1/T$ from $y$.
The remaining density is evaluated at an affine function of $v,v'$
with slopes of magnitudes $h_i/d,h_j/d$. Taylor subtract through
degree $\ell-2$ first in $v$, then in $v'$; both polynomials integrate
to zero. The mixed remainder is bounded by the density derivative
of order $2\ell-2$ times $O((h_i h_j/d^2)^{\ell-1})$ on the fixed bump
support, proving (4).

For fixed first tuple and signs, a shell $r\le d<2r$ with
$r\ge\max(h_i,h_j)$ has at most $O((r/h_j)^D)$ contributing tuples on
scale $j$: all slopes and signed widths lie in intervals of length
$O(r)$, and simultaneous bump support forces $|t-t'|=O_D(r)$.
Thus its row sum is at most
$$
 C (h_i/r)^\beta(h_j/r)^{\beta-D}.                           \tag{5}
$$
On one scale start dyadic shells at $h_i$. At $d=0$ there are only
$O(1)$ contributing intercepts and each term is bounded by Cauchy–Schwarz.
Across scales start at $\max(P_i,P_j)/4$, since distinct occupied widths
are separated by at least this much even with like signs. Summing (5)
over doubling shells costs at most
$C(\min(P_i,P_j)/\max(P_i,P_j))^{\beta-D}$ across this pair of scales.
Summation over $j$ is geometric. Consequently $\|Q\|_{\rm op}=O_D(1)$,
not a bound growing with the table length.

The columns are independent. By (2) and the column bounds,
$\operatorname{tr}(A^\top A)\gtrsim N^2$ with probability $1-o(1)$ by
Chebyshev, and
$$
 \mathbb E\operatorname{tr}((A^\top A)^2)
 =N\mathbb E\|V\|^4+N(N-1)\operatorname{tr}(Q^2)=O(N^3).
$$
By Markov the second trace is $O(N^3)$ with probability at least $3/4$.
On both events at least $\alpha N$ singular values are at least
$\alpha\sqrt N$ for a constant $\alpha>0$ independent of $\epsilon$:
discard squared singular values below a sufficiently small multiple
of $N$ and apply Cauchy–Schwarz to the remaining sum.

## 4. Real weights, distinct failures, and the input size

Each raw slab has probability $O(p_i)$, so all have sampled counts
$O(Np_i)$ with high probability by Chernoff and a union bound:
$p_i\ge M^{-1/a}$, $a>1$, and there are $O(N)$ tests.
After identifying literally identical normals, different raw slabs have
symmetric difference probability $\gtrsim \min_i h_i$. Indeed for unequal
widths the difference of lengths suffices conditionally on $(w,\eta)$;
widths of one grid differ by at least its mesh and different grids are
separated. At equal width the center displacement is $\Delta t+\Delta s\cdot w$.
Either this has magnitude at least $h_i$ identically, or a coordinate of
$\Delta s$ has magnitude at least $h_i$, in which case bounded density gives
magnitude at least $c h_i$ with constant probability. For intervals of
equal length the symmetric difference length is twice the lesser of
the displacement magnitude and the length. As $N\min_i h_i\gg\log N$
by (2), with high probability all pairs differ on $\gtrsim N\min_i h_i$
sampled points. Fix these and the spectral events simultaneously.

Let $Z$ be a uniformly random subset of $\lfloor N/2\rfloor$ of these
points. With high probability all distinct traces remain distinct on $Z$.
By [note 142, §§2–3, inequality (4)](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15/notes/142_spectral_characterization_under_restriction.md)
we can simultaneously require
$$
 \operatorname{dist}\!\left(A{\bf1}_Z,
 \operatorname{span}\{Ae_j:j\in S\}+\operatorname{span}\{e_r:r\in E\}\right)
 \ge c_1 N
$$
for every two sets of column and row indices $S,E$ of cardinalities at
most $\gamma N$ each. Indeed $2\gamma N\le\alpha N/2$, so each failure
has probability $\exp(-\Omega_\alpha(N))$; a union bound over
$\exp(O(\gamma\log(1/\gamma)N))$ choices works with $\gamma$ small.
Both $c_1,\gamma$ are independent of $\epsilon$.

Fix such $Z$ as the ground set. Suppose weights with support $S$ of size
at most $\gamma N$ succeed on all but $\gamma N/(\ell+1)$ distinct raw
slabs, and extend $w'=|Z|\omega$ by zero. Remove the combined rows
touching any failed slab; there are at most $\gamma N$ since each normal
in (3) occurs at most $\ell+1$ times. On every remaining row the error
in $A({\bf1}_Z-w')$ is at most
$$
 C N f_i/\sqrt{h_i}
 \le C' N \sqrt{u_i/(M v_i)}
 \le C''\sqrt\epsilon\,\sqrt N ,
$$
using (2) and the actual frequencies on $Z$ of order at most $p_i$.
The removed coordinates can be absorbed in the span for $E$. Choosing
$\epsilon$ small before taking $M$ large contradicts the distance bound.
This proves part 2.

Finally, the sampled parameters $w,\eta,y$ may be rounded to a grid of
step $N^{-4}$ before taking the hard restriction. With high probability
all $O_D(N^2)$ raw boundary tests have margin $>10D N^{-4}$ and all
pairwise $y$ separations exceed $10N^{-4}$ by the bounded conditional
density. Impose these events before fixing the sample. Rounding preserves
incidences and distinct points. The dyadic $P_i$ and the meshes have
polynomially bounded denominators by (2), so all claimed rational
coordinates and normals use $O_D(\log M)$ bits.

**Scope and checks.** No unrestricted-ball result or all-real-exponent
precision theorem follows here. Run `python -B check.py` for
[finite checks](CHECK.txt) of the parallel-pair arrangements, random
restriction identity, two-width overlap integrals and price algebra.
These do not certify the asymptotic existence argument.
