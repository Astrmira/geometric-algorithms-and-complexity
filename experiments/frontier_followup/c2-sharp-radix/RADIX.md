# Sharp second term for equal-width levels

Retain the parabolic-grid hypotheses of README.md. Suppose in addition
that **all horizontal nodes of the same height have the same diameter**,
as for ordered additive digit weights. The vertical coordinates remain
arbitrary, all rows free. Then the optimum is
$$
 B_A=k^2/3+(2/3+o(1))k\log_2 k.
$$
The upper construction is valid also for unrestricted horizontal grids.
The matching second-order lower bound here uses equal widths.

### More economical packing

In the construction of README.md replace $C$ by $2048k$. At positive
multiples of three use $G_i=16L_i$ instead of $16CL_i$. If $k$ is
divisible by three multiply $G_{k-1}$ by $k$; otherwise multiply
the outward root scale $\theta$ by $k$. Multiply $R$ by $k$
(relative to the formula with the updated parameters). Nothing else
changes. Indeed the smaller gaps are the ones adjacent to a split
row, which only needs $16L_i$ to exclude outsiders; gaps still
increase. The root has the old accuracy, while at $i<k$ the span
of the vertical block is at least $1/(4U)$ from its highest varying
digit. The ideal margin is thus at least $2b\delta\ge1/(16kU^2)$,
more than the rounding, residual and $5/(2048kU^2)$ distance error
together. The large gap exponent sum is $k^2/3+O(k)$; only
$2k/3+O(1)$ levels pay $\log_2 k$, with $O(k)$ remaining costs.
See `radix.py` and `RADIX.txt` for exact integer replay.

### Vertical regularity forced by the leading term

Write logs in base two. Assume $B_A\le k^2/3+2k\log k$ or we are
done. At vertical depth $j<k$ let $W$ be the width of a uniformly
random node, and set
$$
 D_j=\mathbb E\log(D/W)-j.
$$
It is nonnegative and nondecreasing: for the two relative child widths
$p,r$, the conditional contribution to $D_{j+1}-D_j$ is
$-\frac12\log(4pr)\ge0$. At every $8\le i\le k-8$, among the
four vertical grandchildren of a narrowest depth-$(i-2)$ node, take
one of the interior two. Its enlarged width is at most
$D 2^{2-i-D_{i-2}}$. Thus the proof in README.md gives
$$
 \log(L_{i+2}/L_{i-1})\ge 2i+2D_{i-2}-O(1).
$$
Summing over all $i$ charges each log increment at most three times.
Hence $\sum_{j=6}^{k-10}D_j=O(k\log k)$, and
$D_{\lfloor k-k/\log k\rfloor}=O(\log^2 k)$.

For all but $o(k)$ levels $i$ in the indicated range there exists
a vertical node of depth $i-2$ with width $W\le \min(D/8,D 2^{2-i}\log^2 k)$ satisfying:

1. The gap between its first two grandchildren divided by $W$ is at most
   $\eta=\log^4(k)/k$.
2. All child-width ratios through the next **four** descents
   lie between $1/4$ and $3/4$.

Indeed the conditional contribution above is at least a constant
times the relative gap, using $2\sqrt{pr}\le p+r$.
A width ratio outside the indicated interval also costs a fixed
positive constant. Thus up to depth $\lfloor k-k/\log k\rfloor-3$
the sum over levels of failure probabilities for a sampled parent
is $O(\log^2(k)/\eta+\log^2 k)=o(k)$ by a union bound over the
at most fifteen parents, counting their average losses with multiplicity
at most eight per depth per starting level. The omitted tail is $o(k)$.
We may require the node to be interior by discarding the two boundary
nodes at each level; at most eight nodes can violate $W\le D/8$ (also summable probabilities). The additional width cap costs at most $1/\log^2 k$ probability per level by disjointness of spans.

### The two types of horizontal step

Write $d_i=\log(L_i/L_{i-1})$ for $i\ge2$. From TAIL.md, at each
level we may use the interior block $J$ with enlarged width
$\le12D/2^i$ and touching gap $\le8\alpha_i D/2^i$.
As $\sum_i\alpha_i\le1$, all but $o(k)$ satisfy $\alpha_i\le\eta$.
Put $h_i=\log(1/\eta)-4\log\log k$ when both this and the regularity conditions
hold, and $h_i=0$ otherwise. Ignoring bounded end levels, define
$A_i=2i+h_i-C_0$ for an absolute sufficiently large $C_0$.
We show that at every such level either
$$
 d_i\ge A_i\qquad\hbox{or}\qquad
 d_{i+1}+d_{i+2}\ge A_i,\quad d_{i+1}\ge h_i-C_0.       \tag{1}
$$

Take the same interior horizontal grandchild as in README.md.
If its labels straddle $a$, its diameter is at least $\sqrt K D$.
A single-side child has diameter $\le 2\sqrt K de/D$, by TAIL.md
(here $d,e$ are the enlarged width and touching gap).
This proves the first alternative. Otherwise the entire node is
single-side, and $L_i\le 2\sqrt K de/D$, proving the first inequality
of the second alternative.

For its remaining inequality we may assume $h_i>0$. Use a second
row of the same horizontal node, paired with the second grandchild $J'$
of the regular vertical node in numerical order; let its parameters be
$K',a'$. Its enlarged span is at most $W\le D/8$, and its touching
gap to the first grandchild is at most $\eta W$. The saturated
exclusion of README.md applies as before. Consequently if the labels
straddle $a'$ then
$d_i\ge\log(D^2/(2\eta W^2))$, which by the width cap is
at least $2i+\log(1/\eta)-O(1)-4\log\log k$, the first alternative.

If instead single-side, we have $L_i\le 2\sqrt{K'}\eta W^2/D$.
Within $J'$ take the leftmost labels of three successive grandchildren
of $J'$, separated successively by at least $W/256$. Interpolation
shows the range of $G$ there is at least $K'W^2/256^2$.
The squares $(A-a')^2$ of all labels inside the horizontal block
are smaller than the minimum matched $G$, whereas those in its
horizontal sibling are at least the maximum. Thus the sibling gap
between contacting horizontal endpoints is at least
$c\sqrt{K'}W^2/D$ for an absolute $c>0$: if the gap exceeds
$\sqrt{K'}D$ this is immediate; otherwise the sum of endpoint
distances to $a'$ is at most $5\sqrt{K'}D$ since the inside distance
is at most $\sqrt{K'}\tau\le2\sqrt{K'}D$. This proves
$d_{i+1}\ge\log(1/\eta)-O(1)$ and completes (1).

### Accounting

Call an index high when $d_i\ge A_i$. Partition the interior index
range into groups of one high and its subsequent run of lows, plus a
possible initial run of lows. The target charge per index is
$(2i+2h_i)/3$. For a group of exactly three, the first high supplies
$2i+h_i-C_0$ and the second low supplies $h_{i+1}-C_0$ by (1).
This meets the target up to $O(1)$ if the three $h$ values agree,
and $O(\log k)$ otherwise, the latter on $o(k)$ groups.
A group of one or two is paid by the high alone outside the first
$O(\log k)$ indices. For a longer group charge the high and the
pair $d_{i+2}+d_{i+3}$ via (1) at its first low $i+1$.
These two payments cover even the first **five** targets for
$i\gg\log k$. After this initial chunk of four or five (choose
according to parity), pair all remaining successive lows, each
pair paying $A_j$ by (1) at the low $j$ immediately preceding that
pair, sufficient for its two targets. For an initial run without
a high, omit the first low and pair the rest, dropping a final
unpaired target if needed. Omitted endpoints and small indices
cost $O(k+\log^2 k)$ overall. Summing gives
$B_A\ge\sum_{i=2}^k d_i\ge k^2/3+(2/3-o(1))k\log k$ as claimed.
