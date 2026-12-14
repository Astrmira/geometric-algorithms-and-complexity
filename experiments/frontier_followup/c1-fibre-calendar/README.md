# A single sparse hereditary sequence, even with access to deleted sites

Fix 0<η<1 and any countable set E⊂(0,1), for instance all rational
exponents. There is **one** bounded injective sequence of rational
points in three-space, and one countable library of open unit balls
with rational centers containing B(0,1−η), with this property.

Take **any** window of N consecutive terms, starting anywhere.
Keep an arbitrary M≥1 of them. Write Z=log₂ N and Q=kN/M, where
k≥1 is an integer. To hit every library ball containing at least
k kept sites requires

    Ω(M min{1,G/k})

points, **even if selected from the closure of the entire sequence**.
For each fixed parameter this holds for all sufficiently large N,
uniformly over the start, mask and k:

| restriction | gain G |
| --- | --- |
| Q ≤ Z^A, any fixed A>0 | Z |
| Q ≤ 2^(Z^α), 0<α<1/2 | Z^(1−α) |
| Q ≤ 2^(Z^α), 1/2≤α<1 | Z^(1−α)/log₂ Z |

For each α in E, multiply the corresponding stretched gain by
**log₂ Z**. Constants and onset may depend on the parameter.
There is no mask description, periodicity, stride or fixed-density
hypothesis. For example, even keeping only N/Z⁵ sites and
asking for k up to Z⁵ gives the optimal order, including if all
discarded sites are available as net points. The usual VC and
take-everything upper bounds apply since one may select kept sites.
Unrestricted weak nets are different: the origin hits the entire library.

This promotes [sparse exchange](../c1-sparse-exchange/README.md)
from one finite set per size and regime to one sequence for all the
above choices. The issue with simply installing finite tables in
the earlier [calendar](../c1-hereditary-exchange/README.md) is
that skipped roots can contain the **whole** sparse restriction.
Here a product of tables gives a full partition into usable fibres
at every scheduled scale, without losing a fixed fraction of the
ambient window to boundaries. Compare the finite worst-case question
in [Cao, Xiao & Zhao, v1](https://arxiv.org/abs/2612.15139v1).
No full single-log gain on a polynomial threshold band on the same
sites, efficient coordinates, or optimal stretched gain is asserted.

## 1. Factors with external marks

Use b a multiple of four, H=2^b and a bit budget L. A factor has
m retained labels (a power of two ≤2^L). On **any** l of them,
if km/l≤4·2^(b/8), hitting the factor paths with ≥k of these
l labels costs Ω(l min{1,g/k}), allowing marks from **all m**.

* Exchange factor: d=floor(L/(10b)), m=H^(10d−2),
  s=floor(min{b,log₂(d/b)}/4), g=ds. Use
  [sparse exchange §§1–3](../c1-sparse-exchange/README.md)
  in its regime b→∞, d/b→∞, db=o(H), d=o(H^(3/4)).
  For j=max{s,ceil(k/(c₀d))}, c₀=1/32, suppose the proposed
  marks S have size ≤γsl/(2j), γ=1/1024. Take U to be the
  unmarked among the l labels, w=|U|≥l/2. Then
  mj/w≤8·2^(b/8)(s+32)≤H^(1/4) eventually, and
  |S|≤γsw/j. The table lemma gives a path missing S with
  ≥c₀dj≥k reports in U. It needs only S and U disjoint in
  the retained list, not that S came from the l labels.
  This proves the assertion since s/j=Ω(min{1,ds/k}).
* Identity factor: d=floor(L/b)≥1, m=H^d, g=d. The
  [gap reversal](../c1-gap-reversal/README.md) inequality applies
  with external marks too: for t<l marks start paths at all w≥l−t
  unmarked selected sites. Each digit has at most t+m/H gaps;
  reversing the unmarked selected sites within each yields
  floor(r²/4) reports in a gap of occupancy r, never touching
  a mark. Occupancy is preserved. By Cauchy, if all mark-free paths have fewer than
  k reports then k−1≥d(w/(t+m/H)−1)/4. Thus
  t≥(l−(1+4(k−1)/d)m/H)/(2+4(k−1)/d).
  The numerator is ≥l/2 for large b by the displayed load bound.

## 2. Cartesian products at no geometric dimension cost

A finite ordered list of factors is realized on the **Cartesian
product of their retained labels**. Concatenate the digit blocks,
with each permutation depending only on its address inside its own
block. Keep the full ambient tables for paths, restricting the sites
only after realizing the signs. For each factor, fix one retained
label in every other factor. Every factor path now has a test that
reports exactly that path's retained labels on this fibre, with
**no hits elsewhere**. Indeed follow the fixed labels neutrally
through all spectator blocks. In the target block a line fixes
all lower spectator outputs and higher spectator inputs; each
lower block's full input-output map is bijective. Thus both sides
fix precisely the chosen spectator labels. Neutral steps themselves
report nothing. This works for every choice of target block with
the same points. Extra repetition is simply another spectator.

For clarity the geometry is [Note 117 §1](../../../notes/117_shared_polylog_thresholds.md)
with [Note 108 §5](../../../notes/108_interval_switches.md), one
plane. For radices r_i let B₁=1, B_{i+1}=16·3^(r_i−1)B_i,
w(h)=C^(−4(1+Σ 3^(h_i) B_i)), and T(v) be the sum of
C^(−3·3^(v_i)B_i) on identity digits and v_i C^(−B_i) on mixing
digits. With V(t)=(1−t²,2t)/(1+t²), sites are (w(h),V(T(v(h))))
using final outputs v(h). For a path from a to z the center is
(2u,2u²V(T(z)))/(1+u²), u=w(a)/16. The cited strict trace
calculation uses a sufficiently large integer C for the finite
table. Sites tend to (0,1,0) and centers to the origin as C grows.

## 3. One schedule

For each power D=2^q of two install a menu of factors of total
log₂ size ≤D. Omit small D. Use the following budgets:

1. Enumerate the functions f(x)=A log₂ x for all positive integers
   A and f(x)=x^α for α in E, indexed i≥1. Give function i
   L=floor(D/2^(i+1)) bits, with b rounded up to a multiple of
   four from 16 max{log₂(16D),f(16D)}.
2. For each power b of two from 16 log₂(16D) through D, give
   L=floor(D/(2(q+1))) bits.

Omit b>L. Use exchange if b≤√L/log₂ D and identity otherwise.
All exchange conditions hold uniformly: d/b grows at least as a
constant times (log₂ D)² and H≥(16D)^16. Hence a common large-D
cutoff suffices (alternatively any sequence of bad parameters would
contradict the table lemma). Fix each menu once and for all.

Given N choose the largest power D≤Z/8, so 8D≤Z<16D. In each
row of the theorem there is a factor with Q≤2^(b/8) and g=Ω(G):

* For the first row round A up to an integer and use its dedicated
  factor: L=Θ(Z), b=Θ(log Z), s=Θ(log Z).
* For α in E use its dedicated factor: L=Θ(Z), b=Θ(Z^α),
  s=Θ_α(log Z) when α<1/2; otherwise use the identity gain d.
* For arbitrary fixed α take the first sweep power b≥16(16D)^α.
  Eventually it is included and L=Θ(Z/log Z), b=Θ(Z^α).
  For α<1/2 the exchange gain recovers the log Z in the budget
  since log₂(d/b)=(1−2α)log₂ Z−O(log log Z). For α≥1/2
  use the identity gain.

## 4. All starts without a balance assumption

Partition the nonnegative indices into consecutive banks of lengths
2^p, p=0,1,2,…. In bank p use the Cartesian product of **all**
menus at scales D' with 2D'≤p, in increasing order, plus a last
spectator to fill the size exactly (a single identity digit if
needed). This fits since the sum of those D' is ≤p. Order by
mixed radix on the retained lists, smallest scale varying fastest.
For each bank choose its own sufficiently large base C. Translate
both sites and centers axially by t_p=t₀·2^(−p), for rational
0<t₀<η/4. Require sites and centers within t_p²/100 of
(t_p,1,0) and (t_p,0,0) respectively. Different banks have no
cross hits: for T=max(t_p,t_r), p≠r, the reference distance is
at least √(1+T²/4)>1+T²/16 and errors total ≤T²/50.
The unique accumulation point (0,1,0) is excluded likewise.
Sites are distinct within each bank by w, and separated between
banks. All tests contain B(0,1−η). Singleton banks can just use
their reference site and no tests.

For the chosen D, let P be the product of menu sizes through D,
so P≤2^(2D)≤N^(1/4). Discard the initial banks p<2D, altogether
<2^(2D) sites. In every remaining bank the sequence splits into
consecutive P-blocks, each a full product through D with all
higher labels fixed. Only the ends of the window may cut a block;
discard these partial blocks as well. Total loss is ≤3N^(1/4)=o(M)
since Q=N^o(1) and k≥1. This estimate does not depend on the start.

Partition the remaining blocks into fibres of the chosen factor.
Discard fibres with l<mM/(4N) kept sites, losing ≤M/4 more.
Each remaining fibre satisfies km/l≤4Q, so §1 applies. By §§2,4
no other site even in the closure can help hit its tests. Summing
over disjoint fibres carrying ≥M/2 sites proves the theorem.

Run `python3 -B check.py` for reduced exact controls of fibre
isolation, strict signs, external marks and window accounting.
These controls do not certify asymptotic random-table existence.
