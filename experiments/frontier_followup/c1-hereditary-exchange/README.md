# Hereditary exchange: keeping the logarithmic gain after arbitrary deletions

Fix 0<δ≤1 and 0<η<1. Write Z=log₂ N. There exists one bounded
injective sequence of rational sites in three dimensions and one
countable open unit-ball library with rational centers and common
core B(0,1−η) for each of the following regimes:

* For any fixed A>0, allow **h k ≤ Z^A** and put G=Z.
* For any fixed 0<α<1/2, allow **h k ≤ 2^(Z^α /4)** and put
  G=Z^(1−α) log₂ Z.

For every sufficiently large N, take **any start, any positive odd
stride h**, and **any subset of at least δN of the N terms**. At
every allowed integer threshold k≥1, the minimum number of
survivors hitting all library balls containing ≥k survivors satisfies

    τ_k ≥ c N min{1, G/k}.

Constants may depend on the fixed parameters. This holds also for
all balls by inclusion, and in the first regime matches the order
from VC and taking all points. The second regime recovers a factor
log log N over [gap reversal](../c1-gap-reversal/README.md) while
retaining its adversarial deletion guarantee. It does not extend to
α≥1/2 here. The order in the second regime is a lower bound only;
the free full-log polynomial-band question remains open.

The difficulty with directly reusing the [stretched exchange argument](../c1-exchange-stretched/README.md)
is that at its largest thresholds the failure exponent pays for
all candidate nets but not for all deletion masks. Separate the
permutation into **mark locations first, survivor locations second**.
The first stage protects a whole family of possible survivor density
profiles. The second can then charge an additional factor j in its
exponent. Also, paths can start at all ambient positions, not only
at retained labels. This removes any need for isolated endpoints.

## 1. A finite table lemma

Set H=2^b, d rounds, n=H^(8d), m=n/H, assuming

    b→∞,   d/b→∞,   db=o(H),   s=floor(min{b,log₂(d/b)}/4).

In particular s→∞, 2^s≤H^(1/4), d 2^(−s)/(sb)→∞.
There is one ordered list of m distinct retained labels in the
n-position switch table of [Note 117 §1](../../../notes/117_shared_polylog_thresholds.md).
For every integer 1≤h≤H and every residue modulo h in that list,
put Q=Hh. For any fixed 0<λ≤1 (chosen before the table), take
any disjoint sets of marks S and unmarked survivors U in the
residue. For every integer j≥s with hj≤H, if

    |U|≥λ n/Q,        |S|≤γ(s/j)n/Q,

some table path avoids S and reports at least c d j distinct
members of U, for c,γ>0 depending only on λ. The same list works
for all these choices.

Each round uses an independent uniform permutation on each line
of its first digit of radix H³. Three identity digits (a,z,c')
of radices (H,H³,H) follow. A path follows the permutation for free.
An identity update x→y collects labels in (x,y] on that line,
nothing for y≤x. One may pass through unretained positions.
Labels reported in different steps are distinct: the step is the
highest input digit differing from the path's starting word.

Choose the ordered list uniformly without replacement independently
of the switches. A residue contains at most 2n/Q positions. Call
a round normal for this residue when every incoming permutation
line has residue fraction ≤4/Q. Conditional on all switches a line
is a fixed set of H³ original inputs. Hypergeometric upper tails
give probability exp(−Ω(H³/Q)) for exceeding the bound (also by
expanding the exponential moment as a product of 1 plus a positive
multiple of each indicator and using sampling without replacement).
Since H³/Q≥H and db=o(H), all rounds and residues are normal with
probability 1−o(1). We do **not** condition on future normality
in what follows.

## 2. Boxes and candidate columns

Fix the list, h, residue, j, S and past switches, with a normal
entry. In this round take any putative survivor fractions v_i
constant on each permutation line, multiples of 1/H³, bounded
by 4/Q, with sum over all output positions ≥λ n/Q. Let u_i be
the actual fraction of marks on that line. We may require
v_i+u_i≤1. Any U as in the lemma gives such a profile.

Take C=ceil(64/λ), L=CQj≤CH², t=floor(λL/64).
In each H-by-H³-by-H block of the identity coordinates take
successive disjoint boxes of z-length L and ignore the remainder.
Write B for the number of boxes and M=BH² for the total number of
columns (a,c') across boxes. Thus ML=(1−o(1))n. Call the middle
L−2t positions of each column its interior.

The ignored ends and remainders cost at most λ n/(2Q) of the
v-sum by the cap 4/Q. Thus the total interior v-sum is ≥λCjM/2,
and each column contributes at most 4Cj. At least λM/16 columns
have interior v-sum ≥λCj/4≥16j. Delete any with whole-column
u-sum >s/2; this deletes at most

    2|S|/s ≤ 4γCM.

Each box has a bipartite graph on the H values of c' and H values
of a with these remaining columns as candidate edges. Permit an
arbitrary vertex cut across the boxes of total size ≤ρBH,
ρ=λ/128; this removes ≤ρM edges. Choose γ positive small enough
that 4γC≤λ/128 and 16γC≤ρλ/512. Then at least λM/32 candidates
remain after every such cut.

## 3. Two different entropy bills

First expose **only positions of S**. Under independent mark bits
with probabilities u_i, every candidate column is entirely mark-free
with probability ≥2^(−s) by log₂(1−x)≥−2x on [0,1/2]. Different
columns use independent bits. For a fixed profile and cut, Chernoff
bounds the probability of fewer than

    W=(λ/64) M 2^(−s)

clean candidates by exp(−Ω(M 2^(−s))). Conditioning each line on
the correct count gives the true permutation law for marks. This
costs exp(O(nb/H³)), since each integer binomial mean is a mode,
of mass at least 1/(H³+1). Union over all profiles costs at most
(H³+1)^(n/H³), and all cuts cost at most 2^(2BH). Both log costs
are o(M 2^(−s)) because L≤CH² and 2^s≤H^(1/4). Thus a normal
round fails this first-stage guarantee, **uniform over profiles
and cuts**, with conditional probability at most

    exp(−Ω(n 2^(−s)/(Qj))).

Second, for a fixed actual U, condition on the entire mark placement,
assuming this first-stage guarantee. The other labels are uniformly
assigned in each line to its remaining positions. Use independent
survivor bits there with probabilities v_i/(1−u_i), conditioning
again on counts at cost exp(O(nb/H³)). For any fixed cut, each of
at least W clean candidates has expected interior survivor count
≥16j before the conditioning on counts. Independently across
columns, missing j survivors costs exp(−Ω(j)). The chance none
succeeds is exp(−Ω(Wj)). Union over cuts and the count correction
therefore give probability at most

    exp(−Ω(n 2^(−s)/Q))

that some permitted cut leaves no clean column with j interior
survivors. This argument does not first fix the locations of any
survivors outside the selected columns. Both stages are conditional
only on past switches and, in the second stage, current mark positions.

For fixed list, h, residue, j, S, iterate the first bound over
any specified set of ≥d/4 rounds on the event that each is normal
and fails stage one. Union over round sets costs 2^d, and over
marks costs exp(O(n sb/(Qj))) by the binomial bound on subsets
of ≤2n/Q labels of size ≤γ(s/j)n/Q. The combined failure probability
tends to zero by d 2^(−s)/(sb)→∞. For stage two iterate on the event
that each specified round is normal, passes stage one and fails
stage two for fixed S,U. All pairs of sets cost ≤3^(2n/Q), absorbed
by the second exponent summed over ≥d/4 rounds. These bounds sum
over all ≤H³ choices of h, residue and j, since n=H^(8d) and Qj≤H².
Average over the random list and intersect with the separate
normality estimate. There is a choice working for all inputs,
with ≥d/2 successful rounds for each.

## 4. Turning surviving columns into many exchanges

On a successful round a maximal matching of clean columns with
j interior survivors across boxes has >ρBH/2 edges: otherwise
its endpoints give a forbidden cut. In each box pair the first
t slices with the last t, in order. For each matched (a',c)
and each pair of slices z<z', exchange positions

    (a,z,c)   ↔   (a',z',c')

by updating the three digits in the stated order in each direction.
Require c and a to index a mark-free column and row respectively
in slice z, and a' and c' to index a mark-free row and column
in slice z'. This makes the first and last steps safe in both
directions. The increasing middle step uses the entire interior
of (a',c), and the decreasing one is free.

For precision on losses, let w be the total marks on the two
slices and r the box matching size. At most w edges are spoiled
by dirty fixed c or a'. The remaining edges each permit at least
max(0,H−w) choices paired bijectively between available a and c'.
Different edges use different fixed c and different fixed a', so
no endpoints collide. Thus we obtain ≥rH−2wH exchanges per slice
pair, also valid when the right side is negative. Summing yields

    > ρBH²t/2 − 2H|S| = Ω_λ(n)

since t≥λL/128, ML≥n/2 and 2H|S|≤2γn. Shared path interiors are
allowed. Start a path at **each** of the n positions. Exchange as
above on each successful round, with unpaired paths using neutral
moves; all other rounds are neutral. This is a permutation of
positions at each round boundary, so these choices concatenate.
The total survivor reports are Ω_λ(ndj), never hitting a mark.
Averaging proves the finite lemma.

## 5. Sequence and calendar

Use a power of two R≥256/δ roots indexed by the index residue
r modulo R. In root r read low bits of the quotient in successive
blocks of lengths D=(R+r)2^i, i=0,1,…; previous length p=D−(R+r).
Set ε=δ/128. For every large D take

    b=ceil((A+4)log₂ D)  or  b=ceil(D^α), respectively,
    d=floor(εD/(32b)),   λ=δ/32.

The lemma hypotheses hold. In both regimes ds=Θ(G) when D=Θ(Z).
The m retained labels form a power-of-two list with m≤2^(εD/4).
Split the 2^D child slots of each parent into consecutive isolated
copies of the same list. Use placeholders for small D.

Geometry is precisely [Note 117 §1](../../../notes/117_shared_polylog_thresholds.md)
and [the stretched odometer §1–2](../c1-odometer-stretched/README.md):
prepend a lowest identity digit naming a copy, left unchanged.
Paths at arbitrary ambient starting words are strict open unit-ball
traces, restricted to the retained labels; deleting other sites does
not change a sign. Each retained site has its private tangent unit
sphere centered at the axial coordinate on the cylinder axis.
Take the integer base sufficiently large, align by rational orthogonal
maps at the parent normal, translate the zero-slot site to the parent
and fit each finite patch strictly inside disjoint neighborhoods,
preserving earlier strict signs on descendants. The private tangent
centers exclude all other sites of their level strictly, so the
next tests can be confined to their own parent. Use summable center
increments of total <η, diameters tending to zero and the same
finite tangent construction at the roots. This gives the claimed
common core, rational eventual-zero addresses, injectivity and
boundedness. The order of the list in the slots is independent of
its geometric order.

In each root choose p≤Z<p+D. Keep only those roots with

    Z−p≥εZ   and   p+D−Z≥εZ.

At most δR/4 roots are lost for large Z: a discarded D or 2D
lies in ((1−ε)Z,(1+2ε)Z] since R+r≤2R. Such values are distinct
across roots (unique mantissa in [R,2R)) and are multiples of the
smallest participating power of two, > (1−ε)Z/(2R). Hence there
are at most 1+6εR/(1−ε) such values. Each root receives ≤N/R+1
visits by oddness. Kept roots therefore have ≥δN/2 survivors.

In a kept root each parent receives v=floor(N/(R·2^p)) or its
ceiling visits, with child slots advancing by h modulo 2^D.
Uniformly v≫m and vh<2^D since log₂ h=o(Z). Split at a possible
wrap and keep only copies wholly enclosed from first to last
visited slot of a run. At most 4m=o(v) visits are lost per parent.
Each enclosed copy gets exactly one list residue modulo h, with
count between m/(2h) and 2m/h, as m/h→∞. Thus ≥δN/3 survivors
remain in enclosed copies. Discard copies with fewer than
2λm/h survivors; these lose ≤4λN survivors. Remaining copies
have total m/h (summed with local m) at least δN/12.

For a proposed hitting set on any remaining copy use its members
there as marks. Choose j=max{s,ceil(k/(cd))}, reducing the lemma's
constant c to ≤1 if necessary. Then hj≤H for large N in both
regimes, since D>Z/2 and h k obeys the stated bound. If marks
number ≤γ(s/j)m/h, there are ≥λm/h unmarked survivors and the
lemma supplies a k-heavy test missing the net, confined to that
copy. Therefore each such copy costs Ω((m/h) min{1,ds/k}).
Summing proves the result.

Run python3 -B check.py for finite endpoint, two-stage conditioning,
path, and calendar controls. The asymptotic existence proof is not
a computational search for the large random tables.
