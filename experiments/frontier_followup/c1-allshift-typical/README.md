# Entire union of shifts with typical rather than worst-case balance

In the [all-shift clock model](../c1-allshift-clock/README.md),
write π for the conditional horizontal law in a pool as there.
At each pooled level i choose **any** scalar p₀=p₀(pool,i)>0.
For a uniform shift and a weight-random label, let p denote the
pooled probability of its horizontal prefix at its own level.
Assume for some 1≤A≤M,
$$
 \Pr\{p\notin[p₀,A p₀]\}\le δ.
$$
Then, for 0<ε≤1/8 and an absolute constant,
$$
 \frac{\sum_r r\,τ(r)}{WD²}
 \le O\left(
 ε + \frac{√δ}{ε²} + \frac{A}{M ε²}
 + \frac{M² 4^M}{D ε^7}\right),                           \tag{1}
$$
where r runs over all positive dyadic thresholds and τ must cover
**the union** of all shifts and contiguous level intervals.

In particular at M=⌊(log₂D)/4⌋ the full-log polynomial band
is impossible if δ=o(1) and A=o(M), by fixing ε and then sending
it to zero. Very tiny atoms or arbitrarily large relative outliers
need not be excluded individually. Conversely full logarithms on a
positive fraction of dyadic steps force, for any A=o(M), dispersion
outside every choice of those windows on a nonvanishing fraction
of pooled mass. The exponent is a property of the prescribed family,
not a geometric upper for extra ball traces.

## Proof

Use the pool definitions and conditional-information argument of the
all-shift clock, with η=ε³ 2^{−M}/4. Declare a node defective when
its conditional law is farther than η from the pool law on the
finest prefix. The sum of defective weight over shifts is at most
M²W/(2η²). Buy every defective cell of mass ≥εr/D for every
shift, at integrated cost O(W D M²/(εη²)).

At each r also buy a representative of every cell of weight
>r/(εD), **over all shifts collectively**. For a given vertical node
its cells across all shifts are nested or disjoint, so it suffices to
buy minimal such cells, pairwise disjoint. The cost is ≤εWD/r.
After merging identical complete labels there are ≤D·2^d labels;
use all labels for r≤W/(D·2^d) at total integrated cost ≤2W.
There are O(D) remaining dyadic r≤W, so large cells cost O(ε WD²).

Call a prefix acceptable at its pooled level if
$$
 p=π[\text{prefix}]\in[p₀,A p₀]\quad\text{and}\quad p≥4η.
$$
Suppress a pooled level when its π-probability of falling outside
the window exceeds √δ+η. A label conditioned on its level and pool
need not have horizontal law π. At every nondefective node
of positive weight on such a level the actual probability exceeds
√δ; thus by the hypothesis the total mass of these nodes
over all shifts is ≤√δ WD (zero if δ=0). Suppressed
levels have no activation and no skip. On other levels a query
skips when its prefix is unacceptable, including probability zero.
This test is independent of the particular vertical node in the
pool. Its π-probability is at most √δ+η+4η 2^M≤√δ+2ε³.

In each nondefective cell purchase a representative whenever the
mass is ≥εr/D and at least one holds: the level is suppressed, its prefix is unacceptable or the number
of skips **strictly later** through the block end exceeds εM/8.
The latter event is measurable at this cell since later prefixes
are shorter. The extra low-p tail costs at most 4η 2^M=ε³ per
level under π. Transfer once per node by total variation for the
union event. By Markov and the own-level hypothesis, the
total mass concerned over the D shifts is
O((√δ/ε+ε²)WD). Dyadic summation costs
O((√δ/ε²+ε)WD²).

Call a cell moderate if its mass is in [εr/D,r/(εD)].
At a given r and shift, in each pool activate a nondefective
node iff some moderate cell remains unpurchased. Its witness is
acceptable. Every acceptable prefix there has an actual cell,
of weight at least εr/(2AD), and at most 2A r/(εD):
additive error η changes each acceptable probability by a factor
between 3/4 and 5/4. Use the opposite-prefix clock of
[arbitrary widening](../c1-unconditional-horizontal-widening/README.md) within
each block. At level i it reads the number of activated nodes
through i on the vertical path plus skips strictly after i.
Its change from the preceding instant is activation minus skip.
A positive step at level i therefore sees an actual cell and
both clock endpoints are determined there. Buy one representative
if this step crosses a lattice of period εM/8 with uniform offset.
For each cell of weight w the probability of buying is at most
8/(εM), and buying is possible only for r≤2ADw/ε. Thus even
summing over every shift and r the integrated expected cost is
O(A WD²/(M ε²)).

A heavy test missed so far has ≥(1−ε)εD moderate-hit levels after
the light losses. Some block has ≥(1−ε)εM/2. Start just before
the first such hit in that block; the first step is nonskipped and
≤εM/8 later skips occur through block end. Until the query interval
ends or the block ends, every moderate hit activates its node,
so the net rise exceeds εM/8. A positive lattice crossing exists
for every offset, proving coverage. If εM/8<1 the same reasoning
still applies. Summing the costs proves (1).
