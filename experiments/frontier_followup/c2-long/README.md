# A far-terminal comparison removes the arc loss for rotating lines

Here we prove **the sparse collinear case**: in the depth-m product of
[c2-collapse](../c2-collapse/README.md), retain an arbitrary
$\alpha=\exp(-o(m))$ fraction of the columns, requiring all row
decisions there. Suppose at each t the centres of the retained s
lie on some line, freely varying with t. The joint rational bit
cost is $\Omega(m^2)$; bounded-degree algebraic height $\exp(O(b))$
also suffices in the proof. All estimates are asymptotic for the
contradictory assumption $m\le b=o(m^2)$.

In contrast to the previous argument there are no severity trials
on the scale of the window width. Two close sites need only a
**tiny strict improvement**. A single much later site supplies
exponential gain, eliminating the costly local angular marks.

## 1. Selecting windows

Use the sparse definitions in [COLLINEAR](../c2-collapse/COLLINEAR.md):
$t$ indexes the vertical fibres, $A_t$ the retained labels, $I_v$
the horizontal path block of height v, $x_v$ its data point paired
to the length-v prefix of t. The line is $V+z_s u$ with unit u,
so $F_s(x)=y(x)-L_s(a(x))$, $a=u\cdot x$, $y=|x|^2-2V\cdot x$,
the slope of $L_s$ being $2z_s$. Choose u,V from two retained
centres. Write $U_v=U(I_v)$ for the restricted power range there
and $L(v),Z(v)$ for spans of retained anchor a and retained z.
At each block with at least two retained labels,
$$
 U_v\ge L(v) Z(v)/2.
$$
Indeed the two singleton cross-gaps sum to $2 L(v)Z(v)$ (each
gap here is the difference of two powers at the same singleton;
the sum includes the two negative own powers). More explicitly,
each gap is at most $2U_v$, so use **$U_v\ge L(v)Z(v)/2$**;
this constant suffices everywhere below.

Choose $h\to\infty$ arbitrarily slowly with $bh=o(m^2)$.
Reserve disjoint windows of width $12h$ inside $[m/4,m/3]$
and inside $[5m/12,m/2]$. In each select $f<i<d<j$ in bands
of h successive indices beginning at offsets $h,4h,7h,10h$.
We need a constant fraction of windows in each range with:

1. Over the whole window the ratio of largest to smallest U is
   $e^{o(m)}$. At f and j all children have retained labels and
   $\min U(\text{child})\ge U_v e^{-o(m)}$ for $v=f,j$.
2. At f the common sampling procedure of HULL §§1–2 is available.
   At i,d,j impose the same minimum-child U condition and require their own blocks to have retained siblings on both sides, and at i,d,j
   their path child is bracketed by four retained children on
   either side (in the projection order).
3. U grows by $e^{\Omega(m)}$ between the end of the first range
   and beginning of the second.

Here and below o(m) bounds are uniform over the chosen windows
and retained population. For precision use the sampling of
[HULL](SAMPLE.md): retain fibres of density at least
$\alpha/2$, choose a path uniform on $A_t$. With probability .999
all visited densities are $\ge\alpha/2000$ and in expectation $o(m)$
positions have a child below half parent density. On other positions
conditional probabilities of every child exceed or equal $1/(2q)$.
For counting log-loss, floor U at $e^{-Cb}$ below every positive U. When testing the minimum-child condition require also the stated parent density bound and all child densities at least half of it, so all tested children have at least two retained labels and positive U. Telescoping the clipped log U and the log of the HULL count B costs
$O(b)$ and $O(m)$ respectively. Thus the expected number of such
positions with minimum child U below $e^{-\sqrt{bh}}U_v$ is
$O_q(b/\sqrt{bh})=o(m)$; similarly B drops below a sufficiently
small fixed fraction $\beta$ at arbitrarily small expected
fraction of positions. Windows failing total log-U cutoff
$\sqrt{bh}$ number $o(m/h)$. Positions losing four siblings on
either side cost small expected fraction by conditional descent
(use the entropy chain rule to discard $o(m)$ positions with any
child outside $[1/(2q),2/q]$ in conditional probability). These
estimates and their shifts by one give the required positions with
positive constant probability by Markov, since $q=2^{20}$. Property 3
follows from the contraction $\sum U(\text{child})\le4U(\text{parent})$
over the middle gap by Markov, first for uniform paths then losing
$2/\alpha$.

Fix a horizontal path working for an $e^{-o(m)}$ fraction of t.
Record windows, positions and child orders at a cost
$O_q((m/h)\log(2h))=o(m)$. Keep the first usable f as global
start $f_0$, a final late j as terminal $l$, and use the other
early windows. By HULL §§1–2 and the
[mesh increment observation](SAMPLE.md), at every
recorded f there is a common list of lower-hull anchors in ranks
$4,16,28,\dots$ of the children, each between sampled retained
anchors from the neighboring ranks, simultaneously on $e^{-o(m)}$
of t. (Use the identical sample sizes and arrangement count:
the earlier condition $h\gg\log m$ is no longer needed.) Include
the retained path anchor in the samples. All these projected hulls
are ordered by a, with strict separation between selected anchors.

## 2. A synchronized threshold from secants

Fix a recorded f. Reserve at both ends of its list a dozen anchors;
choose P,Q in the middle at distance at most a quarter of the
cloud diameter by the $8^3$ cube subdivision. The list has far
more than enough entries. Orient their order increasingly in a.
Write $G$ for their projected secant. Use six other secants through
disjoint consecutive pairs of reserved anchors, in order
$$
 A_0,A_1,A_2,\quad G,\quad A_3,A_4,A_5.
$$
All successive secants have increasing slopes, and successive
intersections lie between their corresponding pairs. Let $a_*$ be
the intersection abscissa of $A_1,A_4$ (between these pairs),
$c_t=G(a_*)-A_1(a_*)\ge0$. The gaps
$A_1(a_*)-A_0(a_*)$ and $A_4(a_*)-A_5(a_*)$
are at least $U_f e^{-o(m)}$.

Here are the quantitative details. Any two retained labels with
three intervening children have singleton cross-scores each at
least $U_f e^{-o(m)}$ by the exact bend in
[CLOSURE §3](../c2-collapse/CLOSURE.md); its proof uses no
condition on window width, just property 1 and ordered disjoint
intervals. Hence their a and z differences are respectively at least
$U_f e^{-o(m)}/Z(f)$ and $U_f e^{-o(m)}/L(f)$. In every gap of
successive selected anchors there are two such retained anchors,
strictly in between. Their supporting slopes bound secants farther
left and farther right by convexity. Consequently any two disjoint
ordered selected pairs have slope difference at least
$U_f e^{-o(m)}/L(f)$, and intervening a gap at least
$U_f e^{-o(m)}/Z(f)$. Multiply, using $L(f)Z(f)\le2U_f$.
In particular $A_1-A_0$ already has the stated size at the right
endpoint of the $A_1$ pair (it is nonnegative at the left endpoint);
likewise on the other side. Also $a(Q)-a(P)\ge L(f)e^{-o(m)}$.

For each selected secant and two retained labels bracketing it,
a point hit by both lies strictly below the secant: on its right
use the left support, on its left the right support. A point missed
by both lies above or on the secant **outside** the retained bracket
interval: the nearer retained support beats the extrapolated
secant there, by convexity and its strict win at its anchor.
Use external retained brackets strictly beyond each pair in projected order, with disjoint brackets; these are available from the intervening sampled retained children and the spare children at both ends, even if a selected anchor is itself retained.

Put $N_t(x)=G(a(x))-y(x)$. If the row matches every retained
label of the block, then
$$
 N_t(x)\ge c_t+U_f e^{-o(m)}.
$$
Indeed use $A_0$ on the right of $a_*$, $A_5$ on the left.
If the row misses every retained label, then $N_t(x)\le c_t$:
on the left of $a_*$ use $A_1$ unless inside its bracket, in which
case $A_2$ is usable and above G; on the right use $A_4,A_3$.

We record two other facts. The slope of G is intermediate between
the two extreme retained supporting slopes, so $N_t=C_t-F_{mix}$
for a convex combination of the extreme powers, with $C_t$ their
mixed value at P and Q. At both P,Q these extreme scores are
in $[0,U_f]$ by convexity using the neighboring retained anchors
and by the singleton misses. Thus $0\le C_t\le U_f$. For a matched
site v later in this or a subsequent window,
$N_t(x_v)\le 2U_{v+1}$. Further $c_t\le O(U_f)$:
each of G and the other secants differs from the extreme left
support by $O(U_f)$ throughout the block's projected interval,
using that bound at its own endpoint and slope span $2Z(f)$.
For $v=i,d,j$ and terminal l we will use also the stronger
$$
 N_t(x_v)\ge U_{v+1} e^{-o(m)}.
$$
For i,d,j in the **same** window this follows already. For j in
any later window including terminal l, apply the path-child
conclusion of the bend lemma at j to both extreme retained powers
at f; both their labels lie in the path child. The same argument
works at i,d of subsequent windows if required by imposing the
minimum-child and sibling tests there too; we do so from the start.

Finally all positive $c_t$ for each f may simultaneously be
synchronized to relative error $e^{-\epsilon m}$ for any small
fixed $\epsilon>0$, separating zeros. Indeed each is a fixed-degree
rational function of $(u,V)$ with log range $O(b)$; use signs
against $O((1+b)e^{\epsilon m})$ geometric thresholds and the
same fixed-dimensional arrangement count as HULL. This leaves a
population T of density at least $e^{-K\epsilon m-o(m)}$, for an
absolute K. Thus for every later selected v the projected powers
$N_t(x_v)$ over its occupied vertical prefix exceed **all** values
outside by at least $U_{v+1}(t)e^{-o(m)}$ for each matching t:
for the same window use $c_t$, for later windows use the stronger
bend and also the gap at f (if $U_{v+1}$ is much larger than $U_f$
the leakage is negligible). To use this last comparison explicitly,
also synchronize $U_f$ up to $e^{o(m)}$ by binning
$(a(Q)-a(P))\cdot(\mathrm{slope}(A_4)-\mathrm{slope}(A_1))$
dyadically. It lies between $U_f e^{-o(m)}$ and $4U_f$ and costs
only $O(\log m)$ bits **jointly** by the arrangement. Do this also
at terminal-window f. All U of each selected window therefore
agree up to $e^{o(m)}$ over T.

## 3. Global marks, local gains

For each selected start f separately, write O for the chord midpoint,
e its unit direction, $\ell$ the half length. As in CLOSURE,
$$
 N_t(x)=2P_t\cdot Z-r^2+\ell^2,
 \qquad r=|x-O|,\quad Z=\operatorname{proj}_{e^\perp}(x-O).
$$
Put $z=|Z|$, $n=Z/z$. Choose a small fixed $\kappa$, say
$10^{-3}$, and $\epsilon$ much smaller so $K\epsilon<\kappa/100$.
All powers and projections here use actual data, not fitted scores.

For each site v=i,d,j or l use its **own** window chord first.
Take R to be the maximum distance from O of the selected cloud,
the retained path anchor and all selected anchors from earlier
starts. Every such anchor has $|N_t|\le2U_f$: the earlier sampled
anchors are actual singleton points in $I_f$, whether retained or
not. For unretained earlier anchors, use convexity on their own sampled
hull: each power at that anchor is bounded above by its values at
the earlier retained brackets (both priced by current U), and
nonnegative by the singleton misses. Take the same R maximum
across t since the anchors are fixed. Thus $\ell\le R/4$.
By the [typical magnitude count](../c2-rotating/README.md)
except for $e^{2\kappa m+o(m)}$ prefixes at v,
$$
 r_v>e^{\kappa m}\max(R,\sqrt{U_{v+1}^{max}}),
$$
where max is over T. Indeed the separation-to-score ratio above
is $e^{-o(m)}$ and all quantities have log range $O(b)$.
Consequently for **any** earlier selected chord, including the
global one, the distances $r_v$ differ from the distance to
the fixed path anchor by relative $O(e^{-\kappa m})$ (the current
R controls both), and
$$
 S(n_v)=\max_{t\in T}P_t\cdot n_v
 =\frac{r_v^2}{2z_v}(1+O(e^{-2\kappa m})).
$$
Here $z_v>0$ for any prefix with competitors, and the maximizers
are all in the v-prefix by §2.

Use $\xi=e^{-\kappa m/100}$. For every chord globally, mark the
quadrant boundaries and boundaries of unions of arcs
$P_t\cdot n\ge\lambda/(1+\xi^4)$ for $|P_t|\ge\lambda$,
using consecutive levels of ratio $1+\xi^4$ across the positive
support range. There are $O((1+b)\xi^{-6})$ marks since each
arc has length $\gtrsim\xi^2$. Every occupied prefix at a later
tested level is a strictly separated subset of the projected
points by §2. Hence at most two corresponding closed normal
chains meet a mark (for a segment or a point there are at most
two disjoint strictly exposed groups). Drop these prefixes.
On the remaining chains every tested descendant support differs
from the ancestor by a factor $1+O(\xi^4)$ by the threshold test,
and their directions lie in one quadrant. All magnitude and
mark losses combined have exponentially small probability under
the full vertical law since the prefix depths exceed $m/4$.

Take nested tested sites v<w, using the same earlier chord.
For a matching t, $N_t(x_w)>N_t(x_v)$: as a function of the
retained slopes the difference $F_s(x_w)-F_s(x_v)$ is affine
and strictly negative at retained labels on both sides of the
path child at w, as w hits and v misses. This holds at the mixed
slope too. Among all t' in the v-prefix choose the two extremes
perpendicular to $n_v$. If the w-prefix avoids them, take the
one favorable to $n_w$. By §2, writing
$\Delta_a=N_t(x_a)-N_{t'}(x_a)$,
$$
 0<\Delta_w\le (z_w/z_v)\cos\angle(n_w,n_v)\,\Delta_v,
 \qquad
 \Delta_w-\Delta_v> N_{t'}(x_v)-N_{t'}(x_w)
 \ge U_{v+1}^{max}e^{-o(m)}.
$$
The last inequality follows from the c threshold at f and
the strong bend at v, now for the same t'. Since
$\Delta_v\le2U_{v+1}^{max}$, we obtain
$z_w/z_v>1+\xi$, hence $r_w/r_v>1+\xi/3$.
For terminal w=l and any early v we get moreover
$$
 (r_l/r_v)^2\gtrsim z_l/z_v\ge
 e^{-o(m)} U_{l+1}^{max}/U_{v+1}^{max}\ge e^{\Omega(m)}
$$
by §1, with an absolute exponent larger than $10\kappa$.

Apply the short comparisons to consecutive early sites
$i,d,j,i_{next},\dots$ with the global chord and, inside each
window, also with its local chord. Use terminal comparisons
locally for v=i,d,j. For the short comparisons losing a fixed
small fraction of windows to extreme exceptions costs probability
$e^{-\Omega(m)}$: conditional on each v-prefix under the full
uniform vertical law, the next h digits land in one of the two
exceptional continuations with probability at most $2q^{-h}$.
For global and local together add these probabilities. For terminal
comparisons even the union bound suffices. The exponent for the
short losses can be chosen independently of $\epsilon$, by taking
a fixed fraction of the $\Theta(m/h)$ windows. But a short
exception might interrupt the global monotonicity needed to
control $r_j/r_i$. For this purpose use instead the following
sparse subsequence argument.

Discard the **starting** site v whenever its next h digits agree
with either extreme, hence discard its window. From every remaining
v **all** later tested sites spaced by h avoid the extreme, so
the distances using the global chord are increasing along the
remaining subsequence. Their log range is $O(b)$. Therefore
$r_j/r_i\le e^{\sqrt{bh}}=e^{o(m)}$ on all but $o(m/h)$ remaining
windows (up to an immaterial constant transferring to the local
chord). All the short inequalities transfer with $1+\xi/4$.

## 4. Freezing through a very distant level

In one such early window use its local chord. On any d-prefix
freeze any $t_*$ of T, independently of the continuation. Write
$D_t=u_t/(u_t\cdot e)-e$ and $M_v=r_v/z_v\ge1$, using u from the
fibre. For v=i,d,j,l the matched projection is bracketed by the
extreme retained anchors in $I_{v+1}$: take the sibling test
on both sides at v+1, imposed in §1 also for those shifted
positions, and compare their supports with a hit. Thus
$$
 |e\cdot(x_v-O)+D_t\cdot Z_v|\le
 2\ell L(v+1)/|a(Q)-a(P)|
 \le R\,e^{o(m)} U_{v+1}/U_f.
$$
Indeed $|a(Q)-a(P)|\ge L(f)e^{-o(m)}$ and
$L(f) Z(f)\ge U_f e^{-o(m)}$ by §2, while
$Z(v+1)\ge Z(f)$. This also holds for $t_*$ at i,d.
For v=i,d,j the right side is $\le e^{-\kappa m+o(m)}r_i$.
For l divide by $z_l$ and apply the strong terminal comparison
$z_l/z_i\ge e^{-o(m)} U_{l+1}/U_{i+1}$; hence
$$
 |D_t\cdot n_l|\le M_l+ e^{-\kappa m+o(m)}M_i.
$$
Since supports agree to $1+O(\xi^4)$,
$M_v/M_i=(1+O(\xi^4))r_i/r_v$. In particular $M_i$ is exponentially
large (compare l), $M_d,M_j\ge e^{-o(m)}M_i$ and
$M_d/M_i\le1-\xi/8$.

For i,d the absolute projections on $D_t$ therefore differ by at
least $\xi M_i/10$: they are $\sqrt{M_v^2-1}$ up to
$e^{-\kappa m+o(m)}M_i$. Since both directions are in a common
quadrant their absolute determinant is at least
$c\xi M_i/|D_t|$ by taking their difference. All pairs among
i,d,j,l have determinant at most $4M_i/|D_t|$ by projection onto
$D_t$. Thus by Cramer's rule, extrapolating the i,d bounds,
$$
 |(D_{t_*}-D_t)\cdot n_v|
 \le O(\xi^{-1} e^{-\kappa m+o(m)})M_i\qquad(v=j,l).
$$

Put $B=(I+D_{t_*}D_{t_*}^T)^{1/2}$ in the quotient, transforming
$Z$ to $BZ$ and $P$ to $B^{-1}P$. Restrict the points to the
frozen d-prefix. At j the new vector has length
$(1+o(1))r_j$ by the projection estimate; at l it has length
at most $z_l M_i e^{-\kappa m/2}$ by the terminal estimate and
$M_l/M_i\le e^{-4\kappa m}$. Thus the new supports at the two
transformed normals satisfy
$$
 S'_j\le e^{o(m)} r_i,\qquad S'_l\gtrsim e^{\kappa m/2} r_i.
$$
Indeed the maximizers are still in their respective matching
prefixes; scalar products before normalizing are unchanged.

The radius $r_i$ is known at the d-prefix. **Only one level**
$\lambda=e^{\kappa m/4}r_i$ is needed. Mark boundaries of the
union of arcs of transformed points of length at least $\lambda$
whose projection is at least $\lambda/2$. There are O(1)
boundaries. The j and l normals belong to the same j normal
chain in the transformed subset but are on opposite sides of
this test. Thus only O(1) j-prefixes per d-prefix can pass. Under
the full vertical law the conditional probability is $O(q^{-h})$.
This applies even if the chosen $t_*$ has none of the good path
properties: only its i,d matches were used. The d-to-j reveals
are disjoint between windows, so passing even a fixed positive
fraction costs $e^{-\Omega(m)}$, independently of $\epsilon$.
Choosing $\epsilon$ sufficiently small contradicts the density
of T after all earlier losses.

## Audit details

* The density is relative to **all** $q^{2m}$ leaf cells. No density
  is assumed separately per fibre. Discarding all fibres below half
  the mean loses at most half the original retained cells. Choosing
  t uniformly among remaining fibres and then the conditional path
  costs at most $4/\alpha^2$ relative to the full product law. The
  population T after the fine arrangement need not itself have
  subexponential inverse density; all subsequent exception estimates
  compare with the **full uniform** vertical law, with a fixed
  exponent independent of sufficiently small epsilon.
* To spell out the miss test: if $a\le a_*$ then
  $G(a)-A_1(a)\le c_t$ because the difference is increasing.
  When a lies in the closed $A_1$ bracket, it is strictly to the
  left of the $A_2$ bracket by construction. There $f\ge A_2(a)$
  (here f denotes the projected point ordinate), while
  $A_2(a)\ge G(a)$ since G has higher slope and is no higher at
  the left endpoint of the $A_2$ chord. On $a\ge a_*$ the
  difference $G-A_4$ is decreasing; inside the closed $A_4$
  bracket use $A_3\ge G$ to its left in chord order, evaluating
  to the **right** of both chords. The same inequalities hold at
  bracket endpoints, so no tie assumption is needed. If the common
  threshold is nonzero its spread is $O(e^{-\epsilon m}\max_T U_f)$,
  negligible relative to every matching gap, because
  $\max_T U_f/\min_T U_f=e^{o(m)}$. For a later window write
  $G_0=U_{v+1}(t)e^{-o(m)}$ for its bend gain. If
  $G_0>2\max_T c_t$, use $G_0/2$; otherwise the original local
  gap $U_f(t)e^{-o(m)}$ still dominates $U_{v+1}(t)e^{-o(m)}$
  after adjusting the o(m).
* For the magnitude argument use one representative per occupied
  tested prefix **of T**, not one per leaf. Write W for a constant
  times maximum U in this window, g for the common gap, with
  $W/g=e^{o(m)}$. For $R^2\le16W$ and a small row
  $r\le e^{\kappa m}\max(R,\sqrt W)$, the own product
  $|2P_t\cdot Z|\le O(e^{2\kappa m}W)$. Bin the dominant signed
  coordinate of $P_t=x(1,y)$ in its own signed chart by ratio
  $1+c e^{-2\kappa m}g/W$ for a small constant c. Three in one
  bin are impossible: at the middle y's own test one extreme
  projects at least as well after division by x; restoring x loses
  less than g. A zero vector can occur for at most one prefix.
  For $R^2>16W$ evaluate the product at the farthest anchor:
  $x_t=2P_t\cdot Z_{anchor}\asymp R^2$ with span at most $2W$.
  Divide the scores by $x_t$; each now has a fixed term plus a
  multiple of one free normalized coordinate and the term
  $(\ell^2-r^2)/x_t$. The own score is at least g and at most W,
  with advantage at least g; to apply this normalization with
  **nonzero** miss caps, first subtract the common maximum miss
  threshold $c_{max}=\max_T c_t$ from every score. Then the own
  shifted score is at least g, all competitors nonpositive. Split
  own tests by sign of the free-coordinate coefficient. For any
  two of like sign choose the one disadvantaged by the coordinate
  order. The reciprocal difference must exceed a constant times
  $g e^{-2\kappa m}/R^4$ since
  $|\ell^2-r^2-c_{max}|=O(e^{2\kappa m}R^2)$; the reciprocal
  span is $O(W/R^4)$. These bounds give the claimed number of
  prefixes. Constant factors in W and the radius cutoff do not matter.
* A strictly separated nonempty proper subset of a planar cloud
  occupies consecutive vertices around its convex polygon: the
  separating line cuts the boundary twice. Its closed chain here is
  the union of the closed normal cones of those vertices, hence a
  single arc. If no vertex is selected, no descendant direction
  can maximize there. A mark lies in at most two such chains of
  disjoint subsets, by the two endpoints of an exposed edge.
  All later occupied descendants maximize only within their own
  prefix by the strict score gap, hence in the ancestor chain.
  The very same argument works on the d-prefix alone after the
  common invertible transformation: scalar products are unchanged
  before normalization and all earlier strict separations restrict
  to this subset. If there are at most two j-prefixes in that subset,
  count both as exceptions directly.
