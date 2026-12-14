# The one-skip boundary and disjoint even deficits

Let Q=q^(d−1), n=d−1, q≥2. There are d+1 layers and Q sites per
layer. Write τ for the transversal number of the prescribed traces
of size ≥r, not the number for all ball traces. All logarithms are natural.
For the high threshold r=d, we obtain

    1 + (q−1)/(n+q−1) ≤ τ/Q
       ≤ 1 + exp(−(√(2 log 2)−o(1))√(log n)).

The upper asymptotic is for each fixed q as n increases. In particular
τ/Q tends to 1. An asymptotic estimate up to o(dQ) would not yield
this boundary limit. We do not claim a matching rate of convergence.

## Exact one-skip reduction

The two traces that skip an endpoint at each word w require either
one internal mark or both endpoint marks. Whenever two or more marks
are used at a word, replace them by its endpoints. A trace skipping
internal digit k starts at some w and ends at v differing only in
digit k, taking w before k and v after k. If either word was replaced,
this trace is still hit by an endpoint. Full traces are also hit.

Thus good words have one selected internal index h, and bad words have
both endpoints. On each k-fiber (all digits but k fixed), if at least
two words are good, their selected indices must **all** be strictly
less than k or **all** strictly greater than k. Indeed both directed
changes must be hit, requiring h(w)<k or h(v)>k, and also its reverse.
This condition is sufficient too. Minimizing marks is equivalent to
minimizing the fraction e of bad words; τ=Q(1+min e).

Each good word has q−1 bad neighbors along its own selected axis.
Each bad word receives at most one such incidence per axis by the
fiber rule. Therefore (q−1)(1−e)≤ne. This proves the stated lower bound.

## Composition on ordered blocks

On a single digit select it only at symbol 0. For three ordered
disjoint coordinate blocks L,M,R carrying valid schemes, let:

* both outer blocks bad: reject;
* exactly one outer block good: select its mark;
* both outer blocks good: use the middle scheme, including its rejects.

This preserves validity. When a digit k of the middle changes, the
outer statuses are fixed. For a left digit and fixed bad right block,
two accepted words both use the left rule. For a left digit and fixed
good right block, any accepted mark is strictly right of k (middle
or right). The right case is symmetric. Unused digits may be appended,
since their fibers have a constant selection on the same side.

Now use 2m+1 independent copies of a scheme of failure e. Keep the
central copy, and wrap it in m successive pairs of fresh outer copies.
Since digits are uniform under counting, every wrap sends the middle
failure t to e²+(1−e)²t. The resulting failure is exactly

    e' = z+(e−z)(1−e)^(2m),       z=e/(2−e).

Start at e₀=1−1/q, n₀=1. At stage j≥1 use m=ceil(j/e_{j−1})
and multiply the length by 2m+1. The power factor is ≤exp(−2j);
e_j/e_{j−1} is bounded away from 1 for fixed q and tends to 1/2.
More precisely it equals 1/2+O(e_{j−1}+exp(−2j)), with summable
errors. Hence log(1/e_j)=j log 2+O_q(1), and

    log n_j = (log 2) j²/2 + O_q(j log(j+1)).

For n_j≤n<n_{j+1} pad the stage-j scheme. This gives the exponent
in the display, without uniformity in a growing alphabet.

## Transfer to more than one skip

Put k=d+2−r, the minimum misses required on a path avoiding all marks.
For **even** k=2b with (d+1)/b tending to infinity, we obtain

    b ≤ τ/Q ≤ b (1+exp(−(√(2 log 2)−o(1))√(log((d+1)/b)))).

Indeed, partition the d+1 layers into b consecutive blocks of lengths
differing by at most one. In a block [s,t] apply the preceding scheme
to the t−s−1 internal digits, copying each selected site over **all**
assignments of the other digits. Thus a block costs Q(1+e) even when
s,t are internal to the global table. For any query, project the
words in this block onto the internal digits. The actual tests at
s and t merely keep or omit endpoints; the possible change of digit
s or t does not affect the projection. The internal digits still
switch or agree by the usual rule. Consequently every avoiding path
misses at least two layers in each block. For odd k use floor(k/2)
such blocks and one entire marked layer, an upper bound only.

For completeness the lower bound follows by counting maximum avoiding
hits. At each internal layer within each coordinate fiber let f_i,g_i
be the maximum attainable hits before and after, indexed by word.
Every word is reachable by misses; g_i≥f_j for j≠i via a switch,
and g_i≥f_i+1 unless marked. If no coordinate drops, a fiber with
a marks gains at least q−a in total. If one drops by D≥1 it was marked,
and every other coordinate gains at least D, so the total gain is
at least (q−2)D≥q−2a. At each endpoint an unmarked site adds 1 and
a marked one allows a miss. Starting from zero and summing gives
(d+1)Q−2τ≤(r−1)Q. The construction bounds only the prescribed table;
extra balls need not respect its hitting set.

Run `python3 -B verify.py` for small direct checks against every
one-skip transition and an exact rational recurrence control. The
q=3,n=3 construction recovers 41 marks, not a new finite optimum.
