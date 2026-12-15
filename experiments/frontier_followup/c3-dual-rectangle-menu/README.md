# Dual rectangles need logarithmically many samples: a localized integral

In the dual rectangle question a sample consists of **N distinct axis-parallel
rectangles**. At each integer threshold r we may reselect rectangles to cover
every point of depth ≥r. Let τ(r) be the minimum number, H(N,r) its maximum
over samples, and K_η(I) the fewest samples whose pointwise maximum reaches
η H(N,r) throughout I, for 0<η<1.

**Theorem.** Uniformly over integer intervals 1≤u≤v≤N, with
λ=ceil(log₂(2N)),

    K_η([u,v]) = Θ_η(1 + log₊(v / max{u,λ})),                      (1)

where log₊ x=max(0,ln x). In particular on every fixed polynomial
window [N^a,N^b], 0<a<b<1, and also on [1,N], it is **Θ_η(log N)**,
with dependence on a,b understood for the polynomial window. One sample
reaches a fixed positive fraction of optimal on only O_{η,b}(1) units
of logarithmic length in the polynomial window.

This removes the two log-log losses in the **menu** lower bound of
[Geometric Transversals across Scales, Chapter 12](../../../paper/geometric-transversals/chapters/12-samples.tex).
It works by localizing the weighted integral to the thresholds that
matter. It does **not** remove those losses in the integral over *all*
thresholds, decide the optimal dependence as η→0, or apply by itself
to free 3D balls, ellipses, or primal rectangles.

## 1. A row bound localized to any set of thresholds

Discretize each axis at endpoints, keeping endpoints and gap witnesses
(including exterior gaps). Equivalently use intervals on finite orders.
There are at most 4N+1 rows. Give labels arbitrary positive weights of
total W, still paying one per selection. Let T(s) be the minimum covering
cost at real weight threshold s>0. The number of rows m may be arbitrary;
put L=max{1,ceil(log₂ m)}. For any measurable E with
h=∫_E ds/s, we have

    ∫_E T(s) ds ≤ C W L [1 + ln(1 + min{L,h})]².                    (2)

For integer unit weights there is also the discrete version with any
G⊆{1,…,N}, integral replaced by Σ_{r∈G} τ(r), and h by Σ_{r∈G} 1/r.
A local cost at a rescaled threshold T(r/c), summed over any positive
integers r, is at most c∫₀^∞ T(s)ds by monotonicity, including r=1.

Two ingredients of [Note 98](../../../notes/98_rectangle_scale_integral.md)
are used with their original hypotheses:

* Vertical suffixes (or prefixes) in one strip admit a cover at threshold
  t of cost ≤2W/t. Sweep in activation order. At an uncovered heavy point
  take the two active intervals through it extending farthest left and
  right. They cover all intervals through that point horizontally for
  the rest of the sweep, so the weight charged there can never recur.
* For arbitrary rectangles on at most 2^B rows, B a power of two, the
  full integral is ≤128 W B (1+log₂ B)². Crucially this bound uses the
  number of **rows**, with no dependence on the number of columns or
  labels, nor on weight ratios.

Choose B the smallest power of two ≥max{1,min{L,h}}. Pad rows at the
end to an ordered complete tree of fanout 2^B and height D=ceil(L/B).
Assign a rectangle **once**, to the node where its two endpoint rows
first enter different children. Its two terminal pieces are a suffix
of the first child and a prefix of the last child; its middle piece
covers all children strictly between them. Empty middles can be omitted.
For a singleton row assign just a middle at the parent of its leaf,
covering exactly that child. Each piece inherits the full label weight;
selecting it means selecting the original rectangle.

Buy the following covers:

1. In each child strip, separately for each terminal orientation, at
   threshold s/(4D). Total terminal weight is at most 2W. By the sweep
   these choices cost at most **16DW/s**, hence ≤16DWh on E.
2. At each node, the middles form a rectangle instance on at most 2^B
   rows (the children). Cover it at s/(2D). Total middle weight is
   ≤W, so **integrated** cost is ≤256 D W B (1+log₂ B)².

Along the path to any query row at most two terminal groups and one
middle group can contribute at each node. A point missed by every
cover has weight strictly below s. Since DB≤L+B≤3L, when h≤L the
two costs prove (2). When h>L simply use the full Note 98 bound with
the next power of two ≥L. The same proof gives the discrete form.
No representative from an incomplete child is used as if it covered
the whole child.

Only the sweep is needed for the **fixed fraction** conclusion: instead
of the second ingredient split each middle into at most 2^B child rows.
On a row a greedy left-to-right interval cover of the entire union has
overlap ≤2 and covers every original interval by at most two chosen
ones. Transfer each weight to those representatives. Selecting every
representative of weight ≥t/2 covers all positions of depth ≥t, costing
at most 4 times total row weight after integration in t. This gives
integrated middle cost ≤8D·2^B W. For any fixed ρ>0 take B≥64/ρ
constant and L≥B; then the terminal cost is ≤ρ WL/(2s). On thresholds
with s T(s)≥ρ WL the middle must pay at least half of T(s), bounding
their logarithmic length by a constant depending only on ρ. For L<B
split the original rows directly. Equation (2) gives much better
dependence than this elementary alternative.

## 2. Endpoint compression for a high minimum threshold

We need L comparable to log(N/r), even for windows near N. Given
0<s₀≤W, put the two vertical endpoints of each label on their respective
rows, each of its weight, counting both on a singleton. Greedily group
the rows into maximal consecutive blocks of endpoint mass ≤s₀/2;
a row exceeding the budget forms its own block. Any two consecutive
blocks have combined mass >s₀/2. Thus there are ≤1+8W/s₀ blocks.

Keep a label on exactly the **whole** blocks its vertical interval
contains, deleting labels with no whole block. A point loses at most
s₀/2 weight: on a nonsingleton block each partly covering rectangle
has at least one endpoint there; singleton blocks lose nothing.
Selections in the compressed instance lift to original labels. Thus

    T(s) ≤ T_compressed(s/2)                  (s≥s₀).

An empty compressed family causes no difficulty. Applying §1 with the
factor two and bounding the new row logarithm by C L₀ gives

    Σ_{r∈G} τ(r) ≤ C N L₀ [1+ln(1+min{h,L₀})]²,
    L₀=1+ln(N/r₀),   G⊆[r₀,N]∩ℤ,   h=Σ_{r∈G}1/r.                 (3)

The real weighted form follows the same way. In particular the one-term
form gives H(N,r)≤C (N/r)(1+ln(N/r)), in addition to the trivial N.

## 3. Pointwise scale, and the menu lower bound

For completeness the matching lower bound uses the binary even-index
routing construction in [Chapter 12](../../../paper/geometric-transversals/chapters/12-samples.tex),
based on [Pach and Tardos, Theorem 1 and §2](https://arxiv.org/pdf/1012.1240).
We use its finite routing property, not just a fixed-ε asymptotic bound.

For λ≤r≤N/8 choose Q=2^d in (N/(4r),N/(2r)]. In the Q×Q grid take
aligned dyadic blocks of sizes 2^i by 2^(d−i), 0≤i≤d, retaining both
indices even (indexed from zero). There are M=Q(d+3)/4≤N labels.
For any selected labels, Q/2 cells avoiding them partition the unselected
labels by incidence. Indeed on each level round both indices down to
even. Mark the blocks of opposite parities if the rounded label was
selected, equal parities otherwise. Across consecutive levels each
pair of horizontal inputs and pair of vertical outputs has one marked
block on each side. Join them. The paths start in Q/2 columns and each
has a common cell given by its initial column and final row. Exactly the
unselected even-even labels occur along the paths.

Clone each label floor(N/M) or ceil(N/M) times to reach N, perturbing
for distinctness while retaining all cell-center signs. Project a
selection of fewer than M/2 rectangles to their labels. Some missed
cell has depth >floor(N/M) M/Q≥N/(2Q)≥r. Thus H(N,r)≥M/2.
For r>N/8 use one common point; for r<λ use monotonicity at λ.
For large N this proves, with absolute constants,

    H(N,r) ≍ min{ N, (N/r)(1+ln(N/r)) }.                            (4)

Now restrict to a subwindow [r₀,r₁] with r₀≥λ and
1+ln(N/r₁)≥L₀/2. Let G be **any** set of thresholds there where a
single sample attains ≥η H(N,r). Equations (3)–(4) give

    η h ≤ C [1+ln(1+h)]²,     hence h ≤ C' η⁻¹ ln²(2/η).           (5)

The last inversion follows by monotonicity of h/(1+ln(1+h))² for
large h, substituting a sufficiently large constant times the RHS.
The same conclusion with constants depending on b holds directly
over the full polynomial window b<1, since 1+ln(N/r)≥(1−b)L₀.

Take r₀=max{u,λ}. If v≥r₀, use r₁=floor(sqrt(r₀ v)); this keeps
1+ln(N/r₁)≥L₀/2 and

    Σ_{r=r₀}^{r₁} 1/r ≥ ln((r₁+1)/r₀) ≥ (1/2) ln(v/r₀).

The successful sets of the menu must cover this interval. Sum (5)
and also use K≥1. For the reverse direction group thresholds by H
in geometric bins of ratio 1/η and take an optimal sample at the
largest threshold of each occupied bin. Monotonicity suffices.
By (4), if v≥r₀ the ratio H(N,u)/H(N,v) is at most
C(v/r₀)(1+ln(v/r₀)); if v<r₀ it is bounded absolutely. This proves (1).

## 4. Quantitative budget on a polynomial window

For I=[N^a,N^b]∩ℤ as above and 1≤k≤ln N, let R_k be the best
worst-threshold fraction of H using k samples. Then

    c_{a,b} k/ln N ≤ R_k
       ≤ min{1, C_{a,b} (k/ln N) [1+ln(1+(ln N)/k)]²}.             (6)

For the upper bound assign each r to a winning sample, and apply (3)
to the k disjoint sets. Their logarithmic lengths sum to Θ_{a,b}(ln N);
use concavity of (1+ln(1+h))² on h≥0 and (4).

For the lower bound split I into dyadic bins and distribute bins evenly
among the k samples. Give each bin on its sample m=floor(N/t) labels,
where t is the maximum assigned bin count, O_{a,b}(1+(ln N)/k).
At its largest threshold r construct the §3 example with m replacing N.
Here r≫ln m and ln(m/r)=Ω_b(ln N). Place components far apart, filling
unused labels away from witnesses. Within the bin the lower bound at r
applies throughout by monotonicity, while H changes by a bounded factor.
This gives (6); it does not assert the logarithms in (6) are necessary.

## Reproduction

Run `python3 -B check.py | diff -u CHECK.txt -`. Integer checks cover
endpoint clipping, path decomposition, terminal sweeps, local covers
and success-set summation, and the lower routing incidence partition.
They are reduced finite controls, not evidence substituting for (2).
