# Quadratic precision at subexponential column density

For the depth-m prescribed product table of
[c2-terminal](../c2-terminal/README.md), ordinary three-dimensional
open balls, the rational bit lower bound $\Omega(m^2)$ persists
on **every** fraction $\alpha=e^{-o(m)}$ of the columns with
their full decisions. Equivalently, some absolute $c,c'>0$ force
$b\ge c m^2$ whenever $\alpha\ge e^{-c'm}$ and m is large
(otherwise diagonalize). The one-sided and fixed-degree algebraic
conventions are as before. By the
[radial rounding argument](../c2-terminal-masks/MARGIN.md),
outside an $e^{-\Omega(m)}$ fraction of query columns even the
one-sided radial depth in a real realization is at most
$D\exp(-\Omega(m^2))$, D the data diameter. This addresses the
table, not arbitrary free ball samples.

Suppose $m\le b=o(m^2)$, $\alpha=e^{-o(m)}$. We use the notation
and prior estimates of [the full proof](../c2-terminal/README.md)
and its [mask extension](../c2-terminal-masks/README.md).
All subexponential bounds below are uniform, from the same size
cutoffs. Put $\kappa=\min(a/10^4,c/100)$ with c the collapse exponent, $\xi=e^{-\kappa m/100}$ and
$\epsilon>0$ sufficiently small compared with $\kappa$. Choose
$h\to\infty$ with $bh=o(m^2)$; there is **no** constraint
involving $h/\log(1/\alpha)$.

## 1. One global chord, many auxiliary charts

Use the mask extension through selection, before its joint
representative step. Take windows of width $15h$ and five bands
starting at offsets $h,4h,7h,10h,13h$, for
$f<i<d<k<j$. Use $B=I_{j+1}$ for horizontal fits (take a single deterministic fitted axis and order per B,t independently of r) and
$C=I_f$; demand the same interior condition at k as at i,d,j.
In particular (1) of the full proof holds at all four.
Call $W=U_{j+1}$ for this window, $W_l=U_{l+1}$ for the terminal
site l (the j of a retained last-range window). All the W and U
within a retained window at the designated sites and one above
are comparable within $e^{o(m)}$ for the individual t. At a
positive fraction of path pairs at least half the windows in
each range survive. Indeed the additional sibling loss is
$16/q$ per window, with the small-child and variation losses
still $o(1)$; one may fix all band positions before selecting
paths by averaging.

For every possible C sample a list of $\lceil m^3/\alpha\rceil$
uniform horizontal labels in each child. Fix lists so every
tested child of density $\ge\alpha/4000$ at every t has a
retained entry (union bound over $e^{O(m)}$ tests).
Use the first retained entry per child. These representatives
are common for **all** path labels r within the same C at a
given t. Include them all and r in the local singleton cloud.
The pivot argument uses the same lists, retaining its bounds.

For each r partition the eligible vertical leaves by retained
window lists, child orders, pivot sides, selected start and end
windows and the chosen representatives of the **one** start
window. This takes $e^{o(m)}$ classes. Also partition by the
four-parameter arrangement of the full proof, now on
$F_{rt}(X_s)$ at **all sampled labels** s from all starts f
on this path (including middle and final), plus $s=r$.
Record signs, zeros and relative bins of ratio $1+e^{-\epsilon m}$
of nonzero absolute values. The number of hyperplanes is
$e^{\epsilon m+o(m)}$ since there are $e^{o(m)}$ anchors, so
there are $e^{4\epsilon m+o(m)}$ cells including faces.
This comparison is valid even when s itself is absent at t.

Within each class T use the common start chord, with fixed
origin O, axis e, projected vectors $Z_v$, length $z_v$,
distance $r_v=|x_v-O|$ and planar cloud $P_t$ in the notation of
the full proof. We call it global. All middle and terminal tests
strictly separate their prefix in this cloud: the start cap is
synchronized, and later matched gains swamp it by the intervening
growth. In detail $N_t(x_v)$ on a match lies in
$[U_{v+1}(t)e^{-o(m)},2U_{v+1}(t)]$, while the maximum miss
cap is exponentially smaller than the lower endpoint for
**every** t. Here and below all $N_t$ use the same global
mixture unless explicitly stated otherwise.

Separately, for each individual middle or terminal window,
partition by **that window's representatives only**, costing
$e^{o(m)}$ subclasses. The local chord and its arrangement cap
are common or synchronized there. Its U values are comparable
within $e^{o(m)}$ over the subclass by the cap bounds.
Consequently the magnitude lemma of the full proof applies
there to every designated later site in the same window.
Discarding exponentially few paths gives
$$
 r_v\ge \tfrac12 e^{\kappa m}\max(\sqrt W,
             \max_s |X_s-X_r|),                            \tag{4}
$$
for these cloud labels s, by including the two global start
anchors in each cloud (both are retained in C). Use the
same assertion with $W_l$ at l. Indeed the radius about the
local origin exceeds $e^{\kappa m}$ times the cloud radius and
$\sqrt W$ up to subexponential factors for W; if needed run
the magnitude test at $2\kappa$ so the stated constants hold.
The bad-prefix count is $e^{4\kappa m+o(m)}$ per site and
subclass against at least $q^{D/8-O(1)}$ prefixes at its level.
We never intersect all these representative choices into a
joint subclass.

Restrict each T to leaves passing all these magnitude tests; drop the auxiliary partitions. Apply the full proof’s fine marks on the **global** cloud,
discarding exponentially few paths; (4) supplies the support
estimates even without U synchronization across T. Remove
windows with a same-next-h-digit perpendicular extreme as
there. For all but an exponentially small set of paths this
costs fewer than a quarter of available middle windows by
disjoint reveals. On surviving comparisons v to w the
difference $\Delta_v$ of the full proof is positive and at most
$2U_{v+1}(t)$, since the competing match has positive N.
Moreover $\Delta_w-\Delta_v\ge U_{v+1}(t)e^{-o(m)}$
from **t's own** nested gain at w, with the competitor going
from above to below the common threshold. Thus exactly as
before $r_w/r_v>1+\xi/3$ and for w=l
$(r_l/r_v)^2\ge e^{a m/21}$. No size comparison with the
competing fibre is needed. Telescoping as in the full proof
ensures $r_j/r_i\le e^{o(m)}$ outside a vanishing fraction
of the remaining windows. Also $z_v/r_v\le e^{-10\kappa m}$
at all these middle sites by the support ratio with l and
$z_l\le r_l$.

## 2. Packing gives an exponential excess

At every surviving i we can impose
$$
 W_l/W\le e^{-10\kappa m}(r_l/r_i)^2.                      \tag{5}
$$
Indeed within an i-prefix of T split into dyadic bins for W
of upper endpoint w, and take one offending representative per
distinct l-prefix in a bin. In the global plane their coordinate
along $n_i=Z_i/z_i$ spans $O(w/z_i)$ by the matching power
identity. At its terminal normal each representative beats every
other by at least $W_l e^{-o(m)}/z_l$, hence by at least
$e^{-10\kappa m-o(m)} w/z_i$ by failure of (5) and the fine
support ratio. Split by the sign of the perpendicular coordinate
of the terminal normal. For any pair of like sign the one
disfavoured in that coordinate pays the full gap by the first
coordinate. Thus at most $e^{10\kappa m+o(m)}$ offending
l-prefixes occur per i-prefix including all bins, negligible
against $q^{l-i}$.

All exponential exceptions so far are measured in the **full**
vertical law per r, summed over the arrangement classes and
individual auxiliary partitions as appropriate. The exponents
before that sum are independent of sufficiently small epsilon.
Thus they are negligible also under the original sampled pair
law (loss at most $4/\alpha^2$). Keep a positive fraction of
pairs with at least a fixed fraction (say $1/4$) of all middle
windows surviving. In what follows, goodness of a pair at
a window includes all preceding tests.

## 3. Changing the singleton origin defeats determinant cancellation

For each good pair in a middle window use $Y_v=x_v-X_r$,
$R=|Y_i|$, and the linear functional
$p(Y)=Y_i\cdot Y/R^2$. Put $s_v=|Y_v|^2/R^2$.
Thus $R=(1+O(e^{-\kappa m}))r_i$. For $v=i,d,k,j$ the
global axis estimates and (4) give
$$
 p_v=p(Y_v)=\pm\sqrt{s_v}+O(e^{-\kappa m+o(m)}),\quad
 1\le |p_v|+O(e^{-\kappa m+o(m)})\le e^{o(m)},
$$
and their absolute values are pairwise separated by at least
$\xi/5$. At l, $|p_l|\le\sqrt{s_l}$ and
$s_l\ge e^{a m/22}$. Let $q_+$ and $q_-$ be the two extreme
representatives of C in its fitted order. Define linear forms
$$
 H_\pm(Y)=2(c_{q_\pm t}-c_{rt})\cdot Y/W.
$$
These are the corresponding $F_r-F_{q_\pm}$ differences of
rows, normalized. They are $O(1)$ at the four middle sites and
$O(W_l/W)$ at l. All chosen pivots are well inside C.

Write $H=H_+$. Demand
$$
 |\det[(p_v,s_v,H(Y_v))]_{v=i,d,k}|\ge\xi^6.               \tag{6}
$$
We claim that for fixed C,t **at most four child positions**
contain a good label r failing (6), even if the global chords
or choices of other windows differ. Suppose two such labels
r,r' are separated by at least four positions. Their three
physical sites coincide. Their origins differ by
$O(e^{-\kappa m})R$ by (4), using any common retained
representative of C and the triangle inequality (the two R
values are then comparable). Thus their p and s entries differ
by $O(e^{-\kappa m+o(m)})$.

On all common fitted proper descendants, the normalized
$F_{r'}-F_{q_+}$ equals an additive constant plus $\lambda$
times the normalized $F_r-F_{q_+}$ up to $e^{-cm+o(m)}$,
where $\lambda=(b_{r'}-b_{q_+})/(b_r-b_{q_+})$ and
$|\lambda|,|1/\lambda|\le e^{o(m)}$ by the intervening widths.
The normalizer W, node B and fitted coordinate are the same.
Consequently the last column for r' equals $\lambda$ times
the one for r **minus** the constant vector
$\lambda H(X_{r'}-X_r)\mathbf1$ up to that error.
Its constant multiplier has absolute value $\ge e^{-o(m)}$:
in either order, the r-power increases from its own singleton
to the other by at least the cross gap, while the right
extreme decreases if r' is to the right; if r' is to the
left, use instead the following direct comparison. In the
simultaneous fit the row coefficients of the two singleton
rows differ in absolute value by at least $e^{-o(m)}W$,
by subtracting the two separated singleton decisions, and
$|b_r-b_{q_+}|\ge e^{-o(m)}$. This latter argument covers
both orders.

The absolute determinant of $[p,s,\mathbf1]$ is at least
a constant times $\xi^3$, by the Vandermonde formula and
the squared-coordinate approximation. Subtracting the two
allegedly small determinants contradicts this lower bound
times $e^{-o(m)}$. This proves the claim.

At each tested window, conditional on C,t under the original
path law, a child has probability at most $2/q$ whenever
the child balance holds. Thus the expected fraction of good
but determinant-failing windows is at most $8/q$. The earlier
positive fraction can here be taken above $1/4$: before fixing
positions the single-range expected losses from sibling and
pivot events are below $.05$ per range, all other selection
losses are $.001+o(1)$ or negligible, and later extreme
losses cost at most one quarter of retained middle windows.
Thus after discarding failures of (6) a positive fraction of
pairs still retain at least $1/8$ of all middle windows.

## 4. A common two-dimensional quotient without common labels

Fix r, its arrangement class and a middle window. Restrict to
a k-prefix, retaining all t good for that window and satisfying
(6). Fixing this set for each prefix is legal before choosing
the random continuation: it is computed on the entire subtree.
The basis $Y_i,Y_d,Y_k$ is common there. To see it really is
a basis, replace the s column in (6) by the linear functional
$$
 G_t(Y)=2(c_{rt}-X_r)\cdot Y/R^2.
$$
The change is $O(W/R^2)\le e^{-2\kappa m+o(m)}$ by (4) and
the true powers at the three rows and $X_r$. Thus the new
determinant is at least $\xi^6/2$, proving independence.

Use coefficients A in this physical basis. Write
$P(A)=\sum A_v p_v$ and $S(A)=\sum A_v s_v$ for
$v=i,d,k$. For an arbitrary physical vector Y write $A(Y)$
for its coefficients. Cramer's rule applied to $p,G_t,H$
has loss at most $\xi^{-7}$; all basis evaluations are
$e^{o(m)}$. In particular,
$$
 |A(Y_j)|\le\xi^{-8},\qquad
 |A(Y_l)|\le\xi^{-8}s_l,\qquad
 S(A(Y_v))=s_v+O(e^{-\kappa m}s_v)\quad(v=j,l).           \tag{7}
$$
Indeed $|G_t(Y_l)-s_l|=O(W_l/R^2)$ and the H bound at l
uses (5); even $W_l/W\le e^{o(m)}s_l$ would suffice.
The last estimate follows by replacing $G_t$ with S on
basis entries. These estimates are for a matching t, hence
apply to each occupied test row in this subtree.

Choose a Euclidean unit vector E in coefficient space spanning
$\ker P\cap\ker S$, a common line. Nonzero singular values
of the two-row matrix are at least $\xi^2$ by the i,d minor.
For $Y^+=X_{q_+}-X_r$, (4) gives $|p(Y^+)|\le O(e^{-\kappa m})$
and $|G_t(Y^+)|\le e^{-2\kappa m+o(m)}$ by the singleton
powers. Also $H(Y^+)\ge e^{-o(m)}$ by the two cross gaps.
Hence
$$
 A(Y^+)=a_t E+O(e^{-\kappa m/2}),\qquad
 e^{-o(m)}\le |a_t|\le\xi^{-8}.                            \tag{8}
$$
Indeed first bound its norm by Cramer, then project by P,S
and use the two-row singular value bound. The lower bound
uses the basis H evaluations. It follows $|H(E)|\ge\xi^9$,
where evaluating on E means evaluating on its physical vector.
On the basis $H_-$ is a **negative** multiple of H up to
$e^{-cm+o(m)}$, by the common fit, with multiplier absolute
value between $e^{-o(m)}$ and $e^{o(m)}$. Thus the two
center displacements bracket zero on E.

Choose $t_*$ minimizing W in this subtree, write $W_*=W(t_*)$.
The common four-parameter arrangement gives
$$
 |2(c_{rt}-c_{rt_*})\cdot Y^+|\le O(e^{-\epsilon m}W(t)).
$$
Indeed subtract the two differences on $X_{q_+}$ and $X_r$,
both energies of size at most W at t. The other t need not
retain $q_+$. On the three basis rows the same centre
difference evaluated on $Y_v$ is $O(W(t)+W_*)=O(W(t))$,
without using the arrangement. Substitute (8) in the last
display and in $H(Y^+)\ge e^{-o(m)}$, then cancel $|a_t|$:
$$
 |2(c_{rt}-c_{rt_*})\cdot E|=o(1)\,W(t)
              \min(|H(E)|,|H_-(E)|).
$$
The ratio is exponentially small; the order of cancellation
avoids comparing epsilon with the determinant exponent.
So at every t we can blend the r power with one of its two
extreme powers, with nonnegative weights summing to one, so
that the mixed centre $c_t'$ has exactly the same value on E
as $c_{rt_*}$. The mixture is fixed for this t throughout
the rest of this window.

## 5. One terminal mark after recentering

Define the fixed linear functional
$$
 B_0(A)=
 [2(c_{rt_*}-X_r)\cdot E/R^2]\, (E\cdot A).
$$
Its norm is $O(W_*/R^2)$ since $S(E)=0$ and $G_{t_*}$
agrees with S on the basis up to that error. Thus the mixed
functionals
$$
 A\mapsto 2(c_t'-X_r)\cdot Y(A)/R^2 - B_0(A)
$$
annihilate E and can be written as scalar products with planar
points $D_t$ in coordinates $(P(A),e^{-\kappa m/4}S(A))$.
Here $Y(A)$ denotes the physical vector with those coefficients.

For each occupied j- or l-prefix v within this k-prefix let
$A=A(Y_v-Y_k)$, $Z=(P(A),e^{-\kappa m/4}S(A))$ and
$T_v=s_v-s_k-B_0(A)$. The test
$$
 D_t\cdot Z>T_v
$$
selects exactly the v-prefix. Indeed this simply says that
the mixed power is lower at $x_v$ than at $x_k$. On matches
this follows from genuine nesting (1), since all the mixed
labels lie in C. On misses the first row $x_k$ is a hit
for both labels while $x_v$ misses both. In particular no
common absolute intercept for the mixed powers is required.

At j the positive threshold is at most $e^{o(m)}$ and
$|Z|\ge\xi/5$ by separation of absolute projections and
(7). The maximum scalar product at this Z is at most
$T_j+O(\max W/R^2)\le e^{o(m)}$ since every matching
power is bounded and all nonmatches are below threshold.
At l the threshold is at least $s_l/2$, whereas
$|Z|\le 3e^{-\kappa m/4}s_l$ by (7) and $s_l\ge e^{a m/22}$.
Both recentering errors are negligible by (4) and (7).

Thus support at the j unit normal is below
$e^{\kappa m/8}/2$ and support at its l descendant normal
exceeds $e^{\kappa m/8}$. The closed normal chain of that
j-prefix in the planar cloud contains both normals. As in
[c2-long §4](../c2-long/README.md), marking the boundaries
of the union of arcs where points of length at least
$e^{\kappa m/8}$ project to at least half that level uses
only O(1) marks; each lies in at most two disjoint chains.
There are therefore O(1) possible j-prefixes per k-prefix
in this restricted subtree. If there is only one such
prefix it is counted directly.

In the full vertical law, for each fixed r and class, the
conditional chance of a permitted j-prefix after k is
$O(q^{-h})$. Passing at least an eighth of all middle windows
has probability $e^{-\Omega_a(m)}$ by disjoint reveals and
a union bound over window subsets. The class count
$e^{4\epsilon m+o(m)}$ and original pair-law cost
$4/\alpha^2$ do not absorb this loss. This contradicts §3,
proving the claim.
