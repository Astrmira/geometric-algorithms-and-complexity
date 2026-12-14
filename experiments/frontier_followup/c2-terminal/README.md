# A single-label cap and a quadratic precision bound for the full product table

**Theorem (internal proof).** Let $q=2^{20}$. In the full depth-m
product table with ordinary open balls in three dimensions, the
minimum maximum rational bit cost is $\Theta(m^2)$. This applies
even counting just row coordinates, or just centres and squared
radii. It is a claim about the prescribed incidences, not arbitrary
3D hard samples. The result also applies to the full binary and
even-block versions via the usual constant-size bit grouping.
For the joint lower bound allow instead real algebraic scalars
of bounded degree and height $\exp(O(b))$.

We assume $m\le b=o(m^2)$ along a sequence. The main new point is
that the leakage level of each chord can be synchronized by **the
same query** on a whole path, despite unrelated local axes. We
spell out the dependencies on [rotating lines](../c2-long/README.md)
and [collapse](../c2-collapse/README.md) explicitly.

## 1. Inputs and selection

Write $F_{st}(x)=|x-c_{st}|^2-R_{st}^2$, suppressing t within a
fibre. Write $x_v$ for the row of the horizontal path block $I_v$
of height v and the length-v prefix of t. For a node B, U(B) is
the maximum absolute power over labels in B and proper descendant
rows with matching vertical prefix. Write $U_v=U(I_v)$.
By the [sparse rotating-line theorem](../c2-long/README.md), the
[convexification proof](../c2-collapse/README.md) gives constants
$a,c>0$, $a<1/4$, such that on a uniform horizontal and vertical
path with probability $1-e^{-\Omega(m)}$ every visited node of
positive height up to $am$ has its simultaneous normalized
collapse with error $\rho=e^{-cm}$. Indeed the transposed contracted
table still has depth at least $m/2$. If a positive exponential
piercing exponent failed on a subsequence, the density
$\exp(-o(m))$ would contradict the sparse theorem. For arbitrary
real piercing lines use the one-sided line transfer there, or for
the normalized area argument sample an exponentially fine grid
as in [COLLINEAR](../c2-collapse/COLLINEAR.md): any common exact
projected hit is a mixture of at most three centres with short
weights obtained in a constant-size linear system. Polynomial
factors in b are immaterial. Take a small enough for the union
over all proper descendants in that proof.

Use [CLOSURE §§1,3](../c2-collapse/CLOSURE.md) at such nodes:
$\sum_{D\text{ child}} U(D)\le5U(B)$ and, with $b_s$ its
range-one coordinate, the scores at all proper descendants K are
$$
 F_s(x_K)=A_K+B_s+C_K b_s+O(\rho U(B)).
$$
If $C\subsetneq B$ is a path descendant with
$U(C)\ge e^{-o(m)}U(B)$ and every child D of C has
$U(D)\ge e^{-o(m)} U(C)$, the children are ordered in this
coordinate with spans $e^{-o(m)}$ and only $2\rho$ possible end
overlaps. Indeed apply the width proof of §1 to each D directly
in B, obtaining $U(D)\le4U(B)(L_D+2\rho)$. For labels p,r with
at least three intervening children in this order,
$$
 F_p(X_r),F_r(X_p)\ge U(B)e^{-o(m)},\qquad X_p=x_{\{p\}}.
$$
This is §3 there, taking any middle intervening child and using
the span bounds to bound the two interpolation weights. Only
the axis of B is used, not consistency between axes.

At heights w where the path child has four siblings on either
side in the axis of $I_{w+1}$, under the preceding size conditions
for $C=I_w$, we will also use
$$
 F_s(x_w)\le-g_w,\quad
 F_s(x_v)-F_s(x_w)\ge g_w\quad
 (v<w,\ s\in I_{w-1}),\qquad
 g_w=U_{w+1}e^{-o(m)}.                                      \tag{1}
$$
For clarity, for each s take the two bend witnesses of CLOSURE
§3, one on either side of s in intervening siblings. Both powers
at $x_w$ are negative by at least $2g_w$, on reducing $g_w$.
They miss $x_v$. The first inequality follows by the singleton
interpolation there; the second follows by interpolating their
**row differences**, affine to error $O(\rho U_{w+1})$.
This uses no comparison of fitted axes for v and w.

Choose $h\to\infty$ slowly enough that $bh=o(m^2)$, and put
$D=\lfloor am\rfloor$. Place windows of length $12h$ in each of
$[D/8,D/4]$, $[3D/8,D/2]$, $[5D/8,3D/4]$, selecting
$f,i,d,j$ in bands of width h starting at offsets $h,4h,7h,10h$.
In each range keep a fixed positive fraction fulfilling:

* Total log U increase per window $\le\sqrt{bh}=o(m)$.
  Each of the four sites has all child U at least
  $e^{-\sqrt{bh}}$ times its own. At i,d,j require (1).
* At f use the axis of $B=I_{j+1}$; require the pivot condition
  of §2 below.
* Between the end of each range and start of the next U grows by
  at least $e^{a m/20}$.

Here is one precise way to select. For a uniform path and t,
first also choose each of the four site positions uniformly
in its band independently of the path. The fraction of windows
lost to total variation is $O(b/(\sqrt{bh}\cdot(m/h)))=o(1)$.
Among all heights the expected number with too small a child is
$O_q(b/\sqrt{bh})=o(m)$ by telescoping and probability at least
$1/q$ of choosing a minimizing child at every parent. Thus
uniform site selection costs $o(1)$ expected fraction there.
At each site the path child is uniform conditional on the
parent, its ancestry and t. The sibling losses cost $8/q$ per
site and the pivot loss below at most $0.02$. For this conditional
bound count failures only on nodes satisfying the hypotheses,
which at f depend only on $I_f$, t and ancestry, not s below f.
The two intervening growth tests fail with exponentially small
probability by the contraction and Markov (on descent multiply
by the indicator that all encountered parents were good).
Markov and a union bound over the three ranges thus suffice
to retain at least half their windows with positive probability.

Fix a horizontal leaf r and site positions working for a
positive fraction of t by averaging. Record surviving windows,
orders of children at f and pivot choices as below at
$O_q(m/h)=o(m)$ bits. Use one start $f_0$ in the first range
as global chord, all retained middle windows as local chords,
and the j of one last-range window as terminal l. Use the
terminal window's own chord only for magnitude. All ambient
rows and anchors are original, with no subsetting of horizontal
labels in this second stage.

## 2. One pivot label across all windows

Fix $C=I_f,B=I_{j+1}$; all the comparisons here use the fitted
axis of B. Select one predetermined label from each child of C,
and name the first and last representatives L,R. Positions refer
to child ranks. Let g be a sufficiently small common lower bound
on the preceding singleton cross-scores for all pairs with
position distance at least four. For definiteness take one tenth
of their minimum over **all** labels in the eligible child pairs, not just the representatives. Thus $g\ge U(B)e^{-o(m)}$. All occurrences
of $O(\rho U(B))$ here are negligible compared to g.

Write $E(p,q)=F_p(X_q)$. For labels $p<q<r'$ at successive
position gaps at least four we have
$$
 E(p,r')\ge E(p,q)+5g,\qquad E(p,r')\ge E(q,r')+5g,          \tag{2}
$$
also after reversal. For the first, the difference of rows
$X_{r'},X_q$ evaluated at q is at least $10g$ and at $r'$
negative, hence by approximate affinity it increases to the left
up to negligible error. For the second, the difference
$F_p-F_q$ increases from negative at $X_p$ to at least $10g$
at $X_q$; it continues increasing at $X_{r'}$ because
$C_{X_{r'}}<C_{X_q}<C_{X_p}$, by subtracting the singleton decisions
in the fit (recall the sign in $+C_K b_s$).

Allow a candidate path label r at least 2100 positions from
each extreme. Let $Q_r^+$ and $Q_r^-$ be representatives 2064
positions to its right and left. We require one side to be good:
$$
 E(R,Q_r^+)\ge E(r,Q_r^+)+2g
 \quad\text{or}\quad
 E(L,Q_r^-)\ge E(r,Q_r^-)+2g.                             \tag{3}
$$
If two failing labels r,s had positions separated by at least
4140, say r on the left, (2) would imply
$E(R,Q_r^+)\ge E(s,Q_s^-)+5g$ and
$E(L,Q_s^-)\ge E(r,Q_r^+)+5g$, contradicting both failures.
Thus the excluded set, even counting **every** child admitting
any failing r, has size at most $4200+4140<0.02q$.

Record the good side and reflect the axis if needed to make
it right. Take the representatives at offsets $4,8,\ldots,2060$
from r. Among these 515 anchors two, labelled p and q' in that
order, have distance at most one quarter of the diameter of
all anchors in C: use the $8^3$ cube subdivision. Write
$P=X_p,Q=X_{q'}$. The pair is fixed by this order and the
data, not by any further dependence on t. By (2) and (3),
$$
 E(R,q')\ge E(r,q')+2g,\qquad E(L,q')\ge E(r,q')+5g.
$$
Define the cap
$$
 A_t=E(r,q')=F_{rt}(Q).
$$

Mix the two genuine powers of r and $q'$ by convex weights
making the mixture equal at P,Q. The coefficient of $q'$ is
$\ge e^{-o(m)}$ because $E(r,q')-E(r,p)\ge5g$ and the opposite
difference for the other power is positive, at most $2U(B)$.
The common value $C_t$ satisfies
$0\le C_t\le A_t-U(B)e^{-o(m)}$ by evaluating at P for the
lower bound and at Q for the upper bound. Set
$$
 N_t=C_t-F_{mix}.
$$
On a miss of both labels this is at most $A_t-U(B)e^{-o(m)}$.

For a match of the entire block C at $v=i,d,j$ use the second
mixture equal at P,Q of the powers of L,R. It exists by (2).
At Q its common value is at least $A_t+2g$. The two mixtures,
each subtracted from its own common value, differ on all proper
descendants K of B by at most
$O(\rho U(B)e^{o(m)})$. Indeed the difference between the mixtures
is a constant plus $C_K$ times the difference of their mixed
$b_s$ coordinates, up to $O(\rho U(B))$. Its variation from P to
Q is zero, and $|C_P-C_Q|\ge10g$ by the singleton comparisons
and axis width one. Fix the additive gauge $C_P=0$ by absorbing a linear term into $B_s$. All $C_K$ have magnitude $O(U(B))$ by taking
the fit difference at the axis extremes. Thus
$$
 N_t(x_v)\ge A_t+g.
$$
This is the only place needing a change of mixture. **No such
fit is used across distant windows.** For later-range matched
rows (1) directly gives $N_t(x_v)\ge g_v$ since both original
labels are in the path child and $C_t\ge0$. Furthermore for any
two later tested levels v<w with a match at both,
$N_t(x_w)>N_t(x_v)$ by (1).

For each f the cap lies between $U(B)e^{-o(m)}$ and $U(B)$.
Simultaneously for all windows synchronize the caps to ratio
$1+e^{-\epsilon m}$, at cost $O(\log m+\epsilon m)$ bits:
the powers $F_{rt}(Q)$ are affine in the **same four scalars**
$(c_{rt},|c_{rt}|^2-R_{rt}^2)$, with all anchor positions fixed,
and the geometric thresholds have count $O((1+b)e^{\epsilon m})$
per window. Count all faces of the hyperplane arrangement.
We retain a population T of density
$\ge e^{-K\epsilon m-o(m)}$ for an absolute K. In particular
every window's U values are synchronized within $e^{o(m)}$.
For each chord, on every tested matching row of its own window
or a later range, $N_t$ exceeds the whole population's maximum
cap by at least $U_{v+1}^{max} e^{-o(m)}$; on misses it is at most
that cap. Indeed in the same window the exponential synchronization
beats the gap, and between ranges the intervening growth beats
all cap variations. The superscript max is over T.

## 3. Passing to the far-terminal contradiction

Here are the precise substitutions into
[c2-long §§3–4 and Audit details](../c2-long/README.md).
Choose $\kappa=a/10^4$, then $\epsilon$ sufficiently small.
Use the global chord for all middle sites; use each local chord
only for its own i,d,j and terminal l. For magnitude use the
terminal site's own window chord as well. For a given chord
take $O=(P+Q)/2$, unit direction e from P to Q, half-length
$\ell$ and cloud radius $R_0=\max_{s\in I_f}|X_s-O|$.
Then $\ell\le R_0/4$. The polynomial $N_t$ vanishes at P and Q
and has quadratic part $-|x|^2$. Thus exactly
$$
 N_t(x)=2P_t\cdot Z-r_x^2+\ell^2,\quad
 Z=\operatorname{proj}_{e^\perp}(x-O),\quad r_x=|x-O|.
$$
Here $P_t\in e^\perp$. Every cloud anchor satisfies
$|N_t|\le2U_f$ by the first mixture. On matched sites
$N_t(x_v)\le2U_{v+1}$ by the same mixture, and §2 supplies
separation by a common threshold (the maximum cap), with gap
$U_{v+1}^{max} e^{-o(m)}$. Thus the shifted magnitude argument
of c2-long, using one test representative per occupied prefix
in T, applies for each site's own window. Except for
$e^{2\kappa m+o(m)}$ prefixes per site, $r_v=|x_v-O|$ exceeds
$e^{\kappa m}\max(R_0,\sqrt{U_{v+1}^{max}})$. Because the one
cloud contains all earlier anchors and the fixed path anchor,
changing to an earlier chord changes distance by relative
$O(e^{-\kappa m})$.

Set $z_v=|Z_v|$, $n_v=Z_v/z_v$. The global fine marks for
each chord (computed on **all T**, not separately on short
prefixes) give support comparable to $r_v^2/(2z_v)$ with relative
error $O(e^{-2\kappa m})$, and support ratio $1+O(\xi^4)$
in one quadrant along surviving nested comparisons, with
$\xi=e^{-\kappa m/100}$. In detail the power identity gives the
first estimate and the strict gap places the maximizing face
in the matched prefix. Projected points of that prefix are
strictly separated from all others; hence their closed normal
chain contains all descendant maximizing directions. Drop chains
meeting the $O((1+b)\xi^{-6})$ fine marks of c2-long §3,
costing at most two prefixes per mark. All these counts are
exponentially negligible because the tested levels are at
least $D/8$; if a prefix has no competitors it is discarded too.

For the global chord compare consecutive surviving middle sites,
even across windows. For a local chord compare i,d,j and each
to l. In the notation $\Delta_v=N_t(x_v)-N_{t'}(x_v)$ of c2-long
§3, the first mixture is unchanged over the comparison.
Consequently (1) and §2 give
$\Delta_w-\Delta_v\ge U_{v+1}^{max}e^{-o(m)}$ for $w>v$,
where t matches w and t' is the favorable perpendicular
extreme matching v but missing w. Indeed t's powers strictly
increase in N, and t' goes from above to below the cap.
As there, the resulting $z_w/z_v>1+\xi$ forces
$r_w/r_v>1+\xi/3$; for w=l we also have
$$
 (r_l/r_v)^2\gtrsim z_l/z_v\ge
 e^{-o(m)} U_{l+1}^{max}/U_{v+1}^{max}\ge e^{a m/21}.
$$
Discard a whole middle window whenever the next h digits at
any of its three sites agree with a perpendicular extreme in
either chart. This removes the exception for **all** subsequent
comparisons from any remaining site. Under the full law the
conditional bound is $4q^{-h}$ per disjoint reveal, even
though the extremes were computed from T. Thus losing a quarter
of the retained middle windows costs $e^{-\Omega_a(m)}$. On
the others global distance increases, so total log range $O(b)$
permits $r_j/r_i\le e^{o(m)}$ in all but $o(m/h)$ windows by
the same $\sqrt{bh}$ cutoff as before.

Finally the **exact affine function**
$H_t=F_r-F_{q'}$ replaces the horizontal projection in c2-long §4.
Write u for its linear part, $D_t=u/(u\cdot e)-e$.
At the chord $|H_t(Q)-H_t(P)|\ge5g$ by (2) and the reversed
comparison of the other power. Throughout the middle window
and at l one has $|H_t(x_v)|\le2U_{v+1}$ for matching t and
$|H_t(O)|\le2U_f$ by affinity. Consequently
$$
 |e\cdot(x_v-O)+D_t\cdot Z_v|\le
 O(\ell) e^{o(m)} U_{v+1}/U_f .
$$
This is the entire horizontal input of c2-long §4, now including
the terminal row **without any common fitted coordinate**.
At i,d,j it costs $e^{-\kappa m+o(m)}r_i$. At l dividing by
$z_l$ costs at most $e^{-\kappa m+o(m)} r_i/z_i$, by the
displayed terminal comparison cancelling the U ratio.

For clarity freeze any $t_*$ in the occupied d-prefix before
the j reveal, and put $M_v=r_v/z_v$. Then
$M_d/M_i\le1-\xi/8$, $M_l/M_i\le e^{-4\kappa m}$, and
$M_j/M_i\ge e^{-o(m)}$. The two directions i,d have absolute
determinant at least $c'\xi M_i/|D_t|$ from their separated
absolute projections (they lie in one quadrant); all pairs
among i,d,j,l have determinant at most $4M_i/|D_t|$.
Thus the i,d constraints shared by t and the frozen leaf imply
$|(D_t-D_{t_*})\cdot n_v|\le
 O(\xi^{-1}e^{-\kappa m+o(m)}) M_i$ for j,l.
The single frozen linear map
$(I+D_{t_*}D_{t_*}^T)^{1/2}$ on Z and its inverse on the
projected points yield supports at most $e^{o(m)}r_i$ at j
and at least $e^{\kappa m/2}r_i/4$ at l, as in c2-long §4.
On the d-prefix subset the j-chain must therefore touch one
of O(1) boundary marks at the **single** level
$e^{\kappa m/4}r_i$. These depend on the d-prefix only.
Passing a fixed fraction of windows has full-law probability
$e^{-\Omega_a(m)}$ by disjoint h-digit reveals, contradicting
the retained density for sufficiently small $\epsilon$.

## 4. Precision conventions

The proof uses only a constant number of operations at a time
on charged algebraic inputs for log-size bounds, apart from
counting choices. Convexification, when needed, selects short
representatives as in §1. For data alone, choose separating
powers for each column using a linear system in three centre
coordinates and the free scalar $|c|^2-R^2$, after strictifying
misses. Fixed dimension gives a solution of $O(b)$ bits by
elimination; every column has a hit, giving positive squared
radius. For queries alone, use the original strict hit and weak miss
conditions on each row separately. The usual fixed-dimensional
sign-cell sample bound for quadratic inequalities gives $O(b)$
algebraic row positions (or use the active-sphere argument
of note 90). These suffice for the joint lower bound. If strict
decisions are desired, nonzero hit margins for the resulting
algebraic rows are $2^{-O(b)}$ or larger; shrink all squared
radii by a smaller common dyadic and round on a sufficiently
fine $O(b)$-bit dyadic grid. Thus either one-sided
budget transfers. Integer or rational radii themselves imply
short squared radii as well. The matching upper order is supplied
even by the [integer-radius construction](../c2-compass/README.md).
