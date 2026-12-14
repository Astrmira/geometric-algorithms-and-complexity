# The signed-scale endpoints have an absolute three-marker ceiling

Fix the two complete endpoint columns from the three-marker
construction: T_i=32^(i−p−1), 0≤i<p, positions X(t)=(t,t²,t³),
parameters T_i,−T_i/2 for A_i,B_i respectively at even i and
swapped at odd i. The midpoint of A_i,B_j is (i−j)/2 in F_p.
Here p is any odd prime ≥181.

**Theorem.** No single site Z anywhere in R³ can serve as an
additional midpoint label d outside {0,±1/2}, even if all existing
markers are deleted and *every ball is redesigned*. Thus three
is sharp for these fixed endpoints, in contrast to the circular
adjacency bound of two when all sites must lie on the cubic.
This is not a bound for other endpoint layouts.

We require precisely one site from each endpoint column on every
pair query. Make all its designated hits strict by small expansions
where needed; all outsiders must be strictly outside.

## A paired test

Write 2d=±k with 2≤k≤(p−1)/2. Use pairs of indices s+k,s for
the plus sign (A larger), or s,s+k for the minus sign (B larger).
Choose 3≤s≤p−2−k of the parity making the larger index positive
in the layout, i.e. at parameter M=T_{s+k}. There are at least
floor((p−4−k)/2)≥43 choices, successive M differing by 1024.
The smaller index is at σm, where σ=+1 for odd k and −1 for
even k; m/M=ρ equals 32^(−k) or 32^(−k)/2 respectively.
Compare the pair with that obtained by moving only s to s−2.
It has smaller parameter σm/1024 and does **not** request d.

Consider any permissible ball on either pair. On the endpoint cubic
the residual is t⁶+t⁴+t² minus a cubic. Around each designated
negative endpoint there are positive neighbors on both sides.
In the same-sign case k≥3, so these two neighborhoods have
disjoint interiors; in the opposite-sign case each stays on its
own side of zero. Thus there are four distinct real roots
a,A,σb,σB, where writing n=m or m/1024 respectively,

    M/32≤a≤M≤A≤32M,       n/32≤b≤n≤B≤32n.

These brackets need only the endpoint labels. Let e_j denote the
elementary symmetric polynomials of the roots and put
Q=1+e₁²−e₂. Factoring the residual as

    (t⁴−e₁t³+e₂t²−e₃t+e₄)(t²+e₁t+Q)

and comparing coefficients, its value at Z=(u,v,w) is

    (||Z||²−v) − w (e₁Q−e₁e₂+e₃)
      + v (Qe₂−e₁e₃+e₄) − u (Qe₃−e₁e₄) + Qe₄.

## Uniform coefficient signs and sizes

For both balls the four parenthesized or final factors multiplying
−w, v, −u, 1 have respective signs +,+,σ,+. Their absolute
values divided by M, M², M²m, M²m² respectively are between
2^(−32) and 2^12. Here are details so even very thin cells
and arbitrarily precise new sites are covered.

Set S=a+A, P=aA, T=b+B, R=bB. Then S≤33M, T≤33n,
M²/32≤P≤32M², n²/32≤R≤32n². Since n/M≤1/2048,

    ST/P ≤ (33/M)33n < 0.54,
    R/P ≤ 1024(n/M)² < 0.001,
    SR/(PT) ≤ 33n/M < 0.017.

Thus e₁=S+σT lies in [M/2,34M], e₂=P+σST+R
in [M²/128,64M²], σe₃=PT+σSR in [M²n/64,1100M²n],
and e₄=PR in [M²n²/1024,1024M²n²]. Also 1≤Q≤2 since
M≤1/1024 and e₁²−e₂ is half the sum of e₁² and squared roots.
Substitution proves the claimed bounds: in particular
|e₁e₃|≤34·1100 M³n < M²/256 and
|e₁e₄|≤34·1024 M³n² < M²n/128. The replacement
n=m/1024 costs at most 20 lower-bound bits.

## Only four changes of dominant term

Consequently the five terms have fixed signs (or vanish), and
each is within the same factor range of its respective magnitude proxy

    abs(||Z||²−v),   |w|M,   |v|M²,    |u|ρM³,    ρ²M⁴.

If one proxy exceeds each other by a factor >2^48, its term
determines the sign at Z in *both* balls, impossible. Discard
zero proxies. On the log₂ M axis the upper envelope of these
log₂ proxies is a maximum of at most five lines with distinct
integer slopes, hence has at most four breakpoints. At distance
>48 from every breakpoint the active line exceeds every other
by >48: continue toward their intersection, before or at which
there must be a breakpoint. Each closed radius-48 neighborhood
contains at most ten of the candidate log₂ M values spaced by
ten. Thus at most 40 candidates can be exceptional, fewer than
the ≥43 required. This proves the theorem.

Run python3 check.py for rational checks of the bounds, counts,
and paired-test labels. The upper envelope proof covers the continuum
of possible balls and new sites; no finite precision assumption.
