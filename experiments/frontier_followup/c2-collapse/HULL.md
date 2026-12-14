# Common projected hulls and the square-over-log bound

**Claim.** For the full depth-$m$ product table ($q=2^{20}$) with ordinary
open balls in three dimensions the maximum bit cost is
$\Omega(m^2/\log m)$. This is for that incidence table, not arbitrary
free point sets. We give the argument first for joint data and queries,
allowing algebraic coordinates of bounded degree and height $\exp(O(b))$.
The original one-sided transfers can then be used unchanged.

We refer to the four [contraction, selection, bend and chord lemmas](CLOSURE.md)
as §§1–4. Their conditional arguments take collapse as input; we do not
use unrestricted collapse to prove the collinear input below.

## 1. Collinear fibres even at subexponential density

Assume $b\ge m$, $b=o(m^2/\log m)$ and $\alpha=\exp(-o(m))$. Retain
an arbitrary $\alpha$ fraction of columns, testing all rows against each
retained column. Suppose in each vertical fibre the retained centres
are collinear. We prove a contradiction. The new issue is that requiring
the **same retained labels** at every start could lose too much density.
We instead synchronize auxiliary **possibly unretained** lower-hull
points, using a single chart parameter space per fibre across all starts.

Use the notation and restricted powers $U$ of the
[sparse exact-collapse lemma](COLLINEAR.md). In particular we keep
fibres $t$ with retained-label fraction at least $\alpha/2$,
write $A_t$ for those labels and take a horizontal path uniform on
$A_t$. For every block take only proper descendant rows with both
retained decisions inside that block when forming $U$; it is zero
for fewer than two labels. The fits are exact, and
$\sum_{D\text{ child of }B}U(D)\le4U(B)$.

Choose $h/\log m\to\infty$, $bh=o(m^2)$. Use §2 windows in
$[m/4,2m/5]$. Replace two steps of the sparse lemma:

* **Charge failures across windows.** At fixed $t$ before conditioning
  on $A_t$, each window's three bands together have failure probability
  $\le e^{-c h}$ for growth, sibling and severity trials, uniformly
  conditional on the horizontal path down to the top of the window.
  This is exactly the contraction expectation, sibling tail and
  integer-guess trial bound of the sparse lemma: each uses only
  descents within this window and polynomially many choices. Count
  growth or severity failures only where the target $U_u>0$.
  By successive conditioning, loss of a quarter of $N$ windows costs
  at most $2^N e^{-chN/4}=\exp(-\Omega(m))$ since
  $N=\Theta(m/h)$. This survives the factor $2/\alpha$; an individual
  window estimate need not. As before, under conditioning with
  probability at least $0.999$ every visited node has retained density
  at least $\alpha/2000$. In conditional expectation only
  $O_q(1+\log(1/\alpha))=o(m)$ positions have a child below half
  parent density, by the entropy chain rule. Exclude such positions
  and the shifts by one needed to enforce the test at $v+1$ too.
  The total variation cutoff $\sqrt{bh}=o(m)$ costs $o(N)$ windows.
* **One more severity.** Let $x_i$ denote the bottom anchor of label
  $i$, independent of the fibre. In that fibre write
  $c_s=V+z_s u$, $u\ne0$, and project **all** anchors by
  $a_i=u\cdot x_i$, $y_i=|x_i|^2-2V\cdot x_i$.
  Then $F_s(x_i)=y_i-L_s(a_i)$ with $L_s$ of slope $2z_s$.
  At every retained $s$ its own score is negative and all other
  anchor scores are nonnegative: its projected anchor is a strict
  lower-hull vertex. The retained $a_i$ are distinct and ordered
  by $z_i$ (subtract the two strict singleton comparisons).
  Hence all retained child intervals are disjoint in this order by
  the disjoint-row separation of §1. Break projection ties among
  the full labels by index. Let $B(D)$ count **all labels of $D$**
  in the closed total-order interval between the extreme retained
  labels of $D$, or zero if empty. This count is monotone on
  inclusion, and on a retained path the sum of its logarithmic drops
  is at most $m\log q$.

On parents with all child densities at least half parent density, a
child minimizing $B$ is taken with conditional probability at least
$1/(2q)$. Thus the expected number of these positions with
$\min B(\text{child})<\beta B(\text{parent})$ is at most
$2qm\log q/\log(1/\beta)$. Choose a **constant** $\beta>0$
sufficiently small. With probability at least $0.99$ these rank
losses cost fewer than $Nh/100$ positions by Markov. Together with
the $o(m)$ density losses they rule out fewer than $N/4$ windows if
one discards windows with $h/4$ such failures in any band. In each
remaining band the earlier sibling and trial losses each cost at most
$h/4$, leaving a usable position. We retain $\Theta(m/h)$ windows
with positive constant conditional probability.

Fix a horizontal path accepted on $\exp(-o(m))$ of all $t$ by restoring
the two density factors and averaging. Its terminal label $s_0$ is
retained on every such fibre. Record the positions, child orders
(increasing $a$) and dyadic bins as in §2, at cost
$O_q((m/h)\log m)=o(m)$. In particular the true margins $g_v,W_v$
of §3 satisfy its within-site and inter-site comparisons. When using
§3, the sibling density test at $v+1$ ensures the row $I_v$ itself
is among the rows priced by $U(I_{v+1})$.

## 2. Synchronizing chords at subexponential cost

At each recorded $f$, independently sample
$N_0=\lceil m^3/(\alpha\beta)\rceil$ labels uniformly without
replacement from $I_f$, adding $s_0$ if absent. This is possible since
$\log N_0=o(m)$ and $f\ge m/4$. For fixed surviving $t$, let
$B=B(I_f)$ and $n_f=q^f$. With probability $1-o(1)$ simultaneously
over the starts:
1. Each child has a sampled **retained** label.
2. If $R_f$ counts samples in the parent retained span, then
   $R_f\le3N_0B/n_f$. In each child's retained span there are at
   least $(\beta/2)N_0B/n_f$ samples from that child.

Indeed $B/n_f\ge\alpha/2000$ and the mass of each child's
retained labels inside $I_f$ is at least $\alpha/(4000q)$.
Each child span contains at least $\beta B$ original labels from
that child. Sample-count variances are bounded by their means,
so even Chebyshev plus a union over $O(qm)$ choices suffices.
Fix samples preserving at least half the population by averaging.

Record all sample orders and lower-hull vertices, **jointly over all
starts**. These are determined by signs of pair differences and
three-point orientation tests in the six variables $(u,V)$, with
fixed tie rules for identical coordinates. The tests are of bounded
degree and their number is $\exp(o(m))$. Lifting to the fixed list
of monomials and counting faces of a hyperplane arrangement (zero
signs included) therefore costs $o(m)$ bits in total. This step does
not record any masks or the fibre-dependent $L_s$.

For each start record the dyadic bin $2^a\le R_f<2^{a+1}$, at cost
$O(\log m)$ bits since $R_f\le q^m$. In sample ranks **relative to
the known rank of $s_0$**, the entire parent span lies within
$[-2^{a+1},2^{a+1}]$. Each child span contains a consecutive
sample-rank interval of length at least $\beta 2^a/6$ (count all
sampled labels between its two original retained extrema).
Consequently a mesh of integer step
$\lfloor\beta 2^a/20\rfloor$ hits every such interval, and only
$O(1/\beta)$ mesh indices are possible. Here $2^a$ tends to infinity
uniformly by the child-span lower bound.

Use child ranks $4,16,28,\ldots$ up to $q-3$, numbered from one.
For each such rank $k$, record one mesh index hitting its child span.
These extra records cost $O_{q,\beta}((m/h)\log m)=o(m)$ bits.
Thus one class $T$ of density $\exp(-o(m))$ survives. Starting at
the recorded cut take the first sampled lower-hull vertex at or to
its right. It exists since the sampled retained anchor in child $k+1$
is a strict lower-hull vertex. This selected anchor lies between
sampled retained vertices in children $k-1$ and $k+1$, in every
fibre in $T$. Its label is fixed within $T$, even if not retained.
Using the total order for cuts and breaking identical hull-point ties
deterministically suffices: projected coordinate inequalities between
the brackets can be weak.

## 3. The new chords have the same quantitative guarantees

Take all these fixed selected anchors as the common cloud. As there
are more than $8^3$ of them, choose a chord $P,Q$ of length at most
a quarter of their diameter by the §4 cube argument. Their ranks are
ordered identically across $T$, and are strictly separated in $a$
by intervening sampled retained anchors. At each $t$ separately choose
$p,q'$ sampled retained labels in the first and last children of $I_f$.
For either power its value at **every** selected anchor is between
zero and $W_f/8$: it is a miss, and the lower hull lies below the
chord between its two sampled retained brackets, whose values are
bounded by $U(I_f)$. Subtracting an affine line preserves convexity.

Between $P,Q$ take two sampled retained labels $i,j'$ with at least
three full intervening children, in this order. They exist since
selected child ranks differ by at least twelve. Along the sampled
lower hull the function $y-L_p(a)$ is increasing to the right of
its strict minimum at the anchor of $p$. Moreover
$$
 F_p(x_{j'})-F_p(x_i)
 = F_i(x_{j'})-F_i(x_i)+2(z_i-z_p)(a_{j'}-a_i)
 \ge g_f,
$$
by §3 of CLOSURE at the two retained labels. Thus
$F_p(Q)-F_p(P)\ge g_f$. Reflection gives $F_{q'}(P)-F_{q'}(Q)\ge g_f$.
This proves both the strict reversal needed for the convex combination
and the $2g_f$ chord gap. At $j,l$ both labels are in the path child
and have the same matched and unmatched bounds as before. Each earlier
tested row on the path contains the common retained $s_0$ and misses
other retained labels in $I_f$, so the horizontal transport bound also
holds.

Now §4 applies unchanged, with radius $R$ over this common selected
cloud. The labels $p,q'$ need not be fixed across $T$: at a miss
both of that fibre's powers miss, and at a freeze the horizontal
functional is taken only from the fixed leaf. The $O(b)$ logarithmic
ranges are polynomial; flags cost $O(1+b/m)=o(m/h)$; all reveal
exclusions together still have exponentially small probability. This
contradiction proves the claimed sparse collinear impossibility.

## 4. Back to unrestricted balls

For $b=o(m^2/\log m)$ apply the new collinear result to the
transposed contracted table of depth $m-f\ge m/2$ in README.
Use the final grid paragraph of COLLINEAR, replacing $O(m)$ arithmetic
cost by $O(b)$: a sampled projected hit has a convex representation
by at most three original centres with weights from a bounded-size
system, and the sampled midpoint mesh error is exponentially small.
If no fixed positive exponential piercing exponent existed, some
subsequence would have density $\exp(-o(m))$, contradicting §3 above.
Thus the two-axis area bound is $O(b^2 e^{-a m})$ plus exponentially
small grid error. Since $b$ is polynomial, README gives collapse
at heights up to $dm$ with error $e^{-cm}$ for fixed positive $d,c$.

Finally apply §§1–4 on the full table with the same choice
$\log m\ll h\ll m^2/b$. The total log cutoff $\sqrt{bh}=o(m)$
loses $o(m/h)$ windows. The trial and grouping costs, magnitude
bounds and flag counts are just as in the sparse proof, now without
any masking issues. This gives the stated contradiction for arbitrary
centres and radii.
