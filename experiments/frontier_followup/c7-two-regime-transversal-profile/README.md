# The switched-prefix table has a two-regime transversal profile

Use the full R(q,d) query family of the sibling c7-all-q-d-thresholds.
Write n=d+1, t=d−1, m=q^t, N=nm, H=r−1 for 1≤r≤n.
Let S=N−τ be the maximum number of sites we can mark good so that every
query consisting entirely of good sites contains at most H hits. Thus τ
is the prescribed-family transversal number. The same N-site layout of
rational three-dimensional balls inherits **lower** bounds on τ for
all-ball nets at every threshold, not the reverse bounds.

For q≥3 write ρ=(q−2)/q and C=(q−1)/(q−2). Then

    U = min{CH, (n+H)/2},
    U − 4 − 2√(min{t,H/ρ}) ≤ S/m ≤ U.

For q=2 and H≥1,

    (n+H−1)/2 ≤ S/m ≤ (n+H)/2.

Always S=0 for H=0. In particular for fixed q≥3 and H/n→α,
τ/N→max{1−Cα,(1−α)/2}, with the change at α=ρ. Even for H→∞,
H=o(n), the survivor coefficient C is sharp. For binary alphabets
the profile at positive H is (1−α)/2 for τ/N, not the q≥3 limit
as α decreases to zero.

## Accounting at a switch

A wire is an internal word of length t. At layer zero any wire may
take a good endpoint or skip. At gate i=1,...,t the incoming digit
j=B_i can change to any k=A_i different from j free of charge; staying
at j takes the corresponding site, permitted only if good. All
coordinates except i stay fixed. At the end the other endpoint can
again be taken or skipped. This is exactly the query indexing: each
digit is changed just once, and the two endpoint digits are free.

Give each wire the maximum number of hits on an admissible path so
far. All wires are reachable via free transitions. A gate acts on q
wires, taking heights x to heights y by

    y_j=max({x_k:k≠j} ∪ {x_j+1 if j is good}).

If s diagonals are good and Δ=Σ(y_j−x_j), then Δ≥s except possibly
when exactly one diagonal is bad. Indeed derange the bad digits and
fix the good ones if possible. In the exceptional case Δ≥q−2 by
swapping the bad digit with a good one and fixing the rest. Thus
s≤CΔ for q≥3, recovering the Pach–Tardos pruning factor by a
potential (compare repository Note 30 §2.2 and the q=4 formal
lemma pach_tardos_lemma_2_1). Crucially, also 2s≤q+Δ for **all**
q≥2: an exceptional gate cannot earn the extra unit without spending
one missing diagonal. Endpoint layers have s=Δ. Summing, total
height gain is at most Hm, giving both upper bounds.

## Matching construction

It suffices to give wire labels in [0,H] that increase by at least
one on good diagonals and never decrease along off-diagonal transitions;
they upper-bound the path scores. A fully good layer adds one uniformly,
a wholly bad layer can carry a constant label unchanged.

For q=2 let F=H−1≤t. Use a good initial endpoint on exactly the odd
parity wires; start with their indicators as labels. Run K=t−F gates
flipping all labels (replace x by 1−x) and marking good just the
diagonal with old label zero in each pair. Paired wires have opposite
parity, so the off-diagonal rule holds. Add F full gates, and take the
final endpoint on exactly the lower half of the wires (labels F).
For t≥1 this gives S/m≥1+F+K/2. For t=0 take one endpoint only.

For q≥3 if H≥t simply take H complete layers; U−H≤1. Otherwise put

    K=floor(min{H/ρ,(t−H)/(1−ρ)}),   F=floor(H−ρK),   B=H−F.

Then K+F≤t, B≥ρK. Omit both endpoints. Run F full gates, then
K active gates, then entirely bad gates. During the active segment
use the labels F+clip(T_i−c,0,B) after i gates, with

    T_i = (# nonzero digits in the first i active positions)
          + (# zeros in the remaining K−i active positions),
    c=floor(K/q).

The starting labels dominate F, and the final labels are at most H;
we may uniformly raise to H for any remaining bad gates. At a gate,
writing z for the contribution of all other positions minus c, the
incoming values before clipping and adding F are z+1 for zero and
z for nonzeros. The outputs are z and z+1 respectively. Off-diagonals
always obey the rule. For 0≤z<B mark all nonzero diagonals good;
otherwise mark none. After clipping this gives **exactly** C times
the total label gain in good sites, gate by gate.

Over uniform wires T_0,T_K have means K/q and K/q+ρK, and standard
deviations at most √K/2. Clipping is 1-Lipschitz, so the mean gain
is at least ρK−√K−1 (the floor costs at most one). Consequently

    S/m ≥ F+C(ρK−√K−1).

To track constants, F≥H−ρK−1 and (C−1)ρ=1/q.
Hence S/m≥H+K/q−1−C(√K+1). Replacing K by the unrounded
minimum costs at most 1/q; the result before errors is exactly
min{CH,(t+H)/2}. For the stated constant 4, note that the starting
and ending clipped means at the deterministic means differ by at
least ρK−(K/q−c), with K/q−c≤1−1/q. Thus the total constant cost
including n=t+2 is ≤1+1/q+C(1−1/q)+1≤4.

One may replace √(min{t,H/ρ}) by √K from the proof when H<t;
for fixed q this also gives relative accuracy as n−H→∞ near
the top. At H≥t the trivial bound already suffices. For example
q=3,H/n→1/3 gives τ/N→1/3 and rτ/N∼n/9∼ln(N/r)/(9 ln 3).
This yields a genuine single-log lower bound, not the strongest
constant: repository Notes 108 and 110 give a stronger extremal
profile using different samples. The specified witnesses here
are empty above r=n, and use O(d² log q) bits. Thus neither C1
nor C2 is settled. No upper bound for all balls follows.

Run python3 -B replay.py to test both gate inequalities for heights
0..3 and q=2..6 and the constructed good sets against every pair
of internal words on small tables. Independent endpoint choices are
optimized by taking each good endpoint and skipping the bad ones.
