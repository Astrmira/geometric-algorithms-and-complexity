# An arbitrary submenu of complete shifts

Use the model of [the width-transition theorem](../c1-allshift-transition/README.md),
but now take **any** A⊆{0,…,d}. Assume common rank-five signs
only for all full-level word-pair tests at the shifts in A.
Then for the union at these shifts, including arbitrary contiguous
level cuts,
$$
 \sum_{k\text{ positive dyadic}} k τ_A(k)
 \le O(W D^{3/2}\log(2D)),\qquad D=d+1.
$$
In particular, with unit weights and D=Θ(log N), at most
O_c(√D log(2D)) dyadic thresholds anywhere cost ≥cND/k. This
excludes any polynomial band in this model, even when there is
not one pair of consecutive available shifts. Unlike the
[complete-menu result](../c1-allshift-repair/README.md) it cannot
exclude a single full-log threshold; a singleton menu may well
support one. Arbitrary word-pair deletion within shifts is not
covered unless all signs at those shifts still have a common
extension to the full word pairs.

## 1. A single other shift gives an intermediate scale

At a fixed a∈A, let b∈A be larger, g=b−a. Write
L=g+⌈D/g⌉ and split all levels into consecutive blocks of length
g (last possibly shorter). We show
$$
 τ_{\{a\}}(k)≤O(L W/k),\qquad
 \sum_k kτ_{\{a\}}(k)≤O(L W\log(2D)).                     \tag{1}
$$

Use the path width w(i), last wide level r and first hit j from
the transition proof. Ignore all blocks meeting [j,j+g−1]
and the block containing r+1, if any. At most 3g hit levels
are lost. Every remaining block [f,e] containing a hit now
satisfies either e≤r and f−j≥g, or f≥1 and w(f−1)≤3.

Use the wide and narrow eligibility tests and online colours of
that proof, taking the wide ancestor cutoff f−g even for the
short last block. To see why two shifts suffice, assume eight
incomparable eligible horizontal words on a wide vertical path
in the group z of length l_e(a). Choose four distinct words
and a fifth word for the marker. As before the first four
supply earlier labels at levels j'≤f−g on the common path;
their prefixes of length l_f(a) distinguish all four and
disagree with the marker on its tested word. At both a and b
the earlier tests see at least l_f(a) digits because
l_{j'}(b)≥l_f(a). Choose s through the full horizontal word
of whichever earlier label should pass. At a the marker
misses by incomparability, whereas at b it hits since its
level m≥f gives l_m(b)≤l_e(a). The four later labels
supplied at the deepest eligible node pass horizontally at
both shifts, while varying t selects any one. These are again
the 32 forbidden signs upon keeping three labels per endpoint
class. In fact five incomparable words suffice here. No other
shift was used. The narrow argument is unchanged.

At each k buy all a-cells weighing ≥k/(8L), costing at most
8LW/k and at most 16LW integrated, since the cells partition
the labels. In a missed heavy query ignored blocks now take
less than 3k/8. Some colour segment among at most 7⌈D/g⌉
has weight ≥k/(16L). Use the truncated path clocks of the
transition proof with B=k/(64L), dropping weights <B/D.
All segments in question are hit. Each weight w pays O(Lw/k)
in expectation and O(Lw log(2D)) integrated, and occurs in
at most two forests, one per type, since the blocks are
disjoint. This proves (1).

At any shift, even if there is no larger one, one may also take
L=D: buy one representative per a-cell of weight ≥k/D.
This simple fallback costs DW/k and at most 2DW integrated.

## 2. Tail of the best available gap

For each a minimize L among the choices above. Then
$$
 \sum_{a∈A} L(a)=O(D^{3/2}).
$$
Indeed for 4√D≤x≤D, any gap between ⌈2D/x⌉ and ⌊x/2⌋
would give L≤x+1. Partition the integer menu into intervals
of ⌊x/2⌋ successive positions. In each nonempty interval
only the final ⌈2D/x⌉ positions **through its last available
shift** can have L>x+1: otherwise use that last shift.
There are O(D/x) intervals, hence O(D²/x²) such a. Integrate
this tail and use at most D entries below 4√D+1.
Unite the separate nets and apply (1). The proof charges
the actual ambient weight W even for arbitrary address holes.

Run python3 -B check.py for exhaustive small menus and the
auxiliary length inequalities.
