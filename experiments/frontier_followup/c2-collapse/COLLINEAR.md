# The one-sided collinear input directly from the contraction and chord lemmas

This is an alternative to invoking the earlier signed-mask machinery.
The order of proof is: prove the **conditional** arguments in
[CLOSURE §§1–4](CLOSURE.md) on any patch with the stated collapse
property, use them here with *exact* collapse, then obtain approximate
collapse for unrestricted centres by [convexification](README.md).
We do not invoke the conclusion of CLOSURE to prove its own premise.

## Sparse exact-collapse lemma

In the same depth-m table retain any fraction $\alpha>0$ of the leaf
cells, with all row decisions required for each retained cell. For
each fixed vertical leaf $t$, let $A_t$ be its retained horizontal
labels; suppose the centres for these labels lie on a line depending
arbitrarily on $t$. Assume the row points, centres and squared radii
are rational of at most $b$ bits with $b\ge m$ (or constant algebraic degree and
height $\exp(O(b))$). Then

$$
 b\, (\log m+\log(1/\alpha))=\Omega(m^2).
$$

In the application the row coordinates are from the full table, hence
the precision convention $b\ge m$ costs at most a constant factor by
distinct anchors. For arbitrary sparse data take $b$ to be the larger
of the actual bit cost and $m$.

Suppose instead $\rho=\log m+\log(1/\alpha)$ satisfies $b\rho=o(m^2)$.
Take $\rho\ll h\ll m^2/b$ (both ratios diverge), so $h=o(m)$.
Use only fibres with $|A_t|/q^m\ge\alpha/2$, at least an $\alpha/2$
fraction of all fibres. Fix one such fibre.

**Exact collapse and masking.** Throughout restrict the labels in any
horizontal block to $A_t$. For $U(B)$ take only proper descendant rows
$K$ for which both $K$ and $B\setminus K$ contain a retained label;
put $U(B)=0$ when at most one label remains. This definition is monotone.
Every disjoint pair of nonempty proper subnodes straddles zero in
its score difference. Writing the centres as $V+z_s u$, for a fixed
nonzero line direction $u$, that difference is affine in $z_s$ with
nonzero slope. The individually normalized differences thus agree up
to sign and translation with the same range-one coordinate. In fact the
fit of §3 is exact for **all** rows by expanding
$F_s(x)=|x|^2-2V\cdot x+|c_s|^2-R_s^2-2z_s u\cdot x$.
No precision for the line parameters is needed.

The §1 contraction $\sum_D U(D)\le 4U(B)$ follows verbatim: omit zero
children and use the positive or negative extremum of each remaining
child, its opposite label, and the corresponding singleton. The child
widths sum to at most one. This works also if a single child carries
all surviving labels.

## Band selection on retained paths

Use §2 windows, for example in $[m/4, 2m/5]$ with spacing unit $h$.
Draw an ordinary uniform path, conditioning it on $s\in A_t$ only
after the following estimates. The growth failure
$U_{a'}/U_u<e^{h/2}$ with $U_u>0$ costs $e^{-\Omega(h)}$ by the
contraction, defining the reciprocal path ratio as zero for a zero
starting product. Sibling tests use a full order of $q$ children
(complete empty positions arbitrarily); losing a quarter of the
positions has the same exponentially small bound. The integer-guess
severity test of §2 is applied only at positive parents and targets
positive $U_u$. A zero minimum means infinite severity; following that
child ends the positive descent. For the correct guess on $U_u>0$
only $O(\log b)$ successes are possible by the same geometric decrease.
Thus the trial failure still costs $e^{-\Omega(h)}$ after all polynomial
unions, since $b=o(m^2)$ and $h\gg\log m$. All three bounds survive
conditioning at cost at most $2/\alpha$.

Under conditioning, with probability at least $0.999$, **all** visited
blocks have density at least $0.001|A_t|/q^m$: sum over first lower-density
blocks, which are disjoint. This implies positivity everywhere on the
working interval for large $m$. Moreover in conditional expectation
only $O_q(\rho)$ positions have some child of less than half its parent's
density. Indeed on a uniform retained leaf the next-digit law in a
visited parent is proportional to its child densities. If a child has
less than half parent density its probability is below $1/(2q)$,
causing a fixed positive relative entropy from uniform. The chain rule
bounds the sum of expected divergences by $\log(q^m/|A_t|)$.
Hence with probability $1-o(1)$ only $o(m)$ positions fail this test;
discard bands losing at least $h/4$ positions and their windows.
The total log variation bound in §2 holds after dropping $o(m/h)$
windows by using the cutoff $\sqrt{bh}=o(m)$ and total range $O(b)$.
We can therefore use $\Theta(m/h)$ windows, choosing each site with
all the tests, **including** the child density test. In particular
every child then has density at least $\alpha/4000$.

Restoring the conditioning costs and averaging gives a fixed horizontal
path accepted for at least $\exp(-O(\rho))$ of all vertical leaves, with
the path label in each such $A_t$. Record windows, positions, orders
and bins as in §2 at cost $O_q((m/h)\log m)=o(m)$. In every recorded
window draw one independent uniform original label in every fourth
child at $f$. For each surviving fibre the probability of availability
of **all** draws is at least
$(\alpha/4000)^{O_q(m/h)}=\exp(-o(m))$.
By averaging fix the draws, retaining a common population $T$ of
density $\exp(-o(m))$. The sampled singleton positions do not depend
on the vertical leaf.

## Applying the actual-power argument

Use §3 on each selected site with zero fit error. At $C=I_v$ and
$B=I_{v+1}$, child minima are positive, and the row of $C$ has both
a retained hit and a retained miss in $B$ **if** a sibling of $C$
is occupied. Ensure this last point during selection by imposing
the child density test also at $v+1$; shifting the set of bad
positions by one still loses $o(m)$ positions. Every witness row
and every singleton employed there has retained representatives.
The orders and the $g_v,W_v$ comparisons are identical. In §4 use
only the common drawn anchors at $f$ for the diameter, chord and
maximum radius $R$. There are at least $q/4>8^3$ such anchors.
When evaluating $H_{t_*}$ on strictly earlier window rows their blocks
contain the retained path label, are strictly inside $I_f$, and miss
retained labels outside that block in $I_f$; the recorded $U$ bounds
therefore apply. The two chord labels belong to the path child at
$j,l$ and their powers still miss every mismatching prefix. No other
retained-label agreement across vertical fibres is used.

All remaining §4 steps hold with $O(b)$ logarithmic ranges: magnitude
exceptions per site are $\exp(2\kappa m+o(m))$ with e.g.
$\kappa=1/1000$; the flag count $O(1+b/m)=o(m/h)$ follows by $bh=o(m^2)$;
the normal marks number $O(1+b)$, so even after union over reveal
choices the half-window loss is $\exp(-\Omega(m))$. The same
contradiction proves the sparse exact-collapse lemma.

## Short choices suffice for the projected-area argument

If desired the application does not require any unrestricted-real
compression theorem. In the projected dyadic boxes of README use a
uniform $2^m\times 2^m$ grid of subrectangle midpoints rather than a
continuous point. After scaling to the unit square, any convex polygon's
sample fraction differs from its area by $O(2^{-m})$: horizontal slice
length is concave on its projection and lies in $[0,1]$, so its extension
by zero has bounded variation; each horizontal interval contributes
at most two sample-spacing errors. Degenerate hulls are harmless.
For each sampled point in the hull choose at most three affinely
independent projected vertices whose convex hull contains it. Their
barycentric weights solve a constant-size linear system, so the
convexly averaged power has the required $O(m)$ arithmetic cost,
including its new centre and squared radius. Apply the lemma to these
pierced cells in the transposed contracted table ($m-f\ge m/2$).
This directly bounds expected normalized area as in README, with the
additional exponentially small grid error. Thus this route uses only
short realizations throughout.
