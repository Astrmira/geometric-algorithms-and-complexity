# Maximal rare primaries in short rows: a further true unrestricted coefficient lower approaching 2

This is a third, genuinely stronger short-row construction. The previous rare-short reservoir separated high primary rows from high-tail rows to avoid same-type cross interactions; that yielded lower sqrt(1−1/n). Here ALL short rows contain n−1 rare primaries at their full larger column margin, AND high tails from OTHER actual columns. Their high primary/high tail interactions are not discarded: we calculate the exact full type Gram and pay its additional quadratic cost. The leading energy benefit still exceeds the prior mechanism substantially.

For every integer n≥2, q≥1, let a0=1/n. Then

    liminf_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2)
       ≥ sqrt( 4(n−1)(n⁴+2n³+n²−n−2) / [n(n+1)^4] ).

In particular for n=2 this is exactly 8/9, exceeding the prior lower 1/sqrt2 and the entire clean-primary finite-rare sphere coefficient upper. As n→∞ the lower tends to 2, not 1, while the clean-primary coefficient is O(n^-1/2). No matching unrestricted upper is asserted. This result further falsifies the earlier universal coefficient conjecture and continues to preserve its original proved 3/2 exponent.

We construct a slightly general family with integer j∈[1,n−1] rare primaries in each short row, then specialize to j=n−1. This clarifies the physical covariance cost of same-type primary/tail coexistence.

## 1. Strict parameters and fixed margins

Set C0=a0(1−a0), c=2(1−a0). Let D0∈(0,1) be low budget fraction, B=1−D0. Take rational s∈(0,1/n), λ>s with f=(n−1)λ<1, and t=λ/s−1>0. Fix integer j∈[1,n−1] and rational P>0 satisfying

    B²/2+2j B < c(λ/s) P D0 < B²+2j B,               (Fair)
    1−F_j(B)/(n P C0)>t²,                              (PSD)
    F_j(B)=(j+B)²−j.

This F_j is NOT merely high tail mass squared: it is the full normalized short-row high interaction after subtracting the j high primary raw diagonals. Its exact scale appears in section 5. We verify strict parameter availability near the stated optimized formula in section 6.

For large integer k divisible by n put

    p=P/k,   δ=P/k²,    a=a0+δ,    o=1−s−p,
    A=P D0/s,   G0=c λ P A,   x0=(1−s)G0/(c s),
    d_O=2 x0/k³,    d_S=[D0 δ−o d_O]/s.

Fixed residual margins

    r_H=a0+B/k,   r_S=a0+d_S,   r_O=a0+d_O

have exact mean a, with d_S=A/k²+O(k^-3)>0 for large k. The three types have fixed proportions p,s,o, and q actual pure unit rows per column. Two choices of low ordinary-row shift x=x0/(2k³) or 3x0/(2k³) will be used in exact fairness repairs. All parameters rational.

## 2. Actual full and short row counts, no hidden missing slots

There are N_s=nδT short-primary rows. Each contains exactly j distinct H primaries of mass a0+B/k (their entire residual margin, no tail needed) and n−1−j distinct ordinary O primaries each a0. Thus its primary mass

    (n−1)a0+j B/k =1−a0+j B/k,

with strictly positive leftover row capacity a0−j B/k for large k. There are no S primaries in any short row.

The number of high columns remaining for full primary rows is

    p_L T=(p−j nδ) T>0.

Assign f p_L T full H-with-S rows (one H z_S=a0−d_S−(n−2)d_O, one S a0+d_S, n−2 O a0+d_O), and (1−f)p_L T full H-no-S rows (one H z_O=a0−(n−1)d_O, n−1 O a0+d_O). Each remaining S gets a full row with n−1 O, deviations −(n−1)x and +x respectively. All remaining O columns group into full rows of n equal a0 primaries.

All counts positive for large k since s<1/n and p,δ small; all masses positive and within margins. Every H column occurs exactly once (j nδ+p_L=p). Every S column once; partition O among the roles. Each column appears exactly once as residual primary. As there are n−1 primary slots in each short row and n in all others, the full primary row count is [a0−(n−1)δ]T, total residual row count aT, precisely correct.

Aggregate actual primary mass is

    a0 T + j (B/k) N_s.

The total residual tails then have mass δT−j(B/k)N_s, exactly the sum of the remaining physical short-row capacities N_s(a0−jB/k). No independent tail-only rows are appended. Choose width T for all rational counts integral, N_s≥2, and the group count divisibilities below.

## 3. Actual high tails from other columns; full mixed-cell correctness

Only high columns with primaries in FULL rows need tails. Their two possible leftover masses are

    W_S=B/k+d_S+(n−2)d_O,
    W_O=B/k+(n−1)d_O.

None of the j H primaries per short row have any leftover tail, because they already equal their full residual margins. Hence every high tail placed into a short row is from a DIFFERENT physical column, even though its type is also H.

The number of remaining high columns per short row is exactly

    K=(p_L T)/N_s = k/n−j,

a positive integer for k divisible by n. Make two high-tail variants U,S: groups of K high-full columns with whole tails; or two disjoint passes each grouping the same columns into 2K and using half of each tail per pass. Choose T so N_s even and all counts integral. In each group use f-times-group-size high H-with-S roles rounded by quotient/remainder (difference at most one); the remaining slots H-no-S. This balances actual role counts exactly over all groups. No need for f K integral.

Each short row obtains aggregate high tail mass

    Y_H(l)=B/n+O(k^-1)

uniformly, since group size K=k/n+O(1), each unsplit leftover B/k+O(k^-2), and split groups preserve leading total. The row's leftover capacity after these high tails is

    a0−jB/k−Y_H(l)=(1−B)/n+O(k^-1)=D0/n+O(k^-1)>0.

When j=n−1 (the optimized family), no ordinary primary occurs on a short row, so all low tails are from columns which have full primary rows, automatically different cells. For general j, each short row's n−1−j ordinary primaries has leftover d_O; assign those leftovers cyclically to the NEXT short row, using disjoint primary column sets and N_s≥2. Thus every short row receives exactly (n−1−j)d_O from predecessor, without any duplicate primary cell. The remaining capacity stays positive, since this cost O(k^-3).

Distribute all other low columns' actual leftovers proportionally to these remaining positive row capacities across all short rows. They all have full-row primaries, so no primary/tail collision. Total leftover mass equals total capacity by section 2 and prior exact placements, ensuring every physical short row sums exactly one and every column margin is exactly prescribed. High groups use distinct columns in each pass, separate actual rows across passes, and none include a high-short primary column. Thus row/column uniqueness holds even though a short row contains many SAME-TYPE high primaries AND other high tails. This coexistence will be charged exactly in the Gram.

## 4. Exact fairness including high-short primary energy

The two ordinary x endpoints in each high split variant yield the same leading low raw energy equations as before:

    E_S−a0²=[G0/s−c ξ]/k³+O(k^-4),
    E_O−a0²=[c s ξ/(1−s)]/k³+O(k^-4),  x=ξ/k³.

Reason: full H row count p_L differs from p only O(k^-2), preserving leading special gain; ordinary S-row shifts unchanged; all ordinary O primaries in any short row have a0, and their cyclic/proportional leftovers have squared mass≤O(k^-4) per low column. Full O and short O primary counts replace a0 by a0, not a hidden gain. Exact rational mix of the two endpoint arrays yields common low energy E_low,V=a0²+G0/k³+O(k^-4) for each U/S variant.

High raw energy independent x. Fraction of all high columns in short rows = j nδ/p= j n/k. Each such high primary at full margin a0+B/k contributes above a0²

    (j n/k)[(a0+B/k)²−a0²] = 2j B/k²+O(k^-3)

to the high type's mean raw residual energy, with zero tail for those columns. Remaining high full primary mean linear term equals −c(λ/s)P D0/k²+O(k^-3), as their role proportions converge f,1−f. Their actual high tail raw energy per high column averages B²/k²+O(k^-3) in U and B²/(2k²)+O(k^-3) in S, independent of balanced group arrangement.

Thus high residual raw excess leading terms are

    E_H,U−a0² = [B²+2j B−c(λ/s)P D0]/k²+O(k^-3),
    E_H,S−a0² = [B²/2+2j B−c(λ/s)P D0]/k²+O(k^-3).

Strict Fair condition yields opposite signs against their respective common low energies. Mix the two already low-fair high variants by exact rational probability canceling the high-minus-low difference. All three types' true full raw energy is exactly q+e, with e=a0²+G0/k³+O(k^-4). Randomizing roles within types as usual and repeating finite widths gives legitimate dominated-fair candidates provided full PSD holds. The raw high-short energy is explicitly part of this fairness, not an unaccounted shift.

## 5. Full covariance: exact high-short interaction cost F_j(B)

Let F be actual full type covariance deficit after exact fairness. Its constant vector is null because every physical full row sums one, all type margins correct, and comparator uses those same means. Hence it suffices to check the full actual principal block on H,S with O coordinate subtracted; no O interactions are silently deleted. Use exact C_ij=(q+r_i)(q+r_j)/(q+a)−q−e→C0 uniformly q≥1.

**High diagonal with genuine same-type primary and tail coexistence.** On full rare rows there is at most one H primary and no high tails. The high-short rows instead have j H primaries (each r_H=a0+B/k) and aggregate high tail mass Y_H(l) contributed by OTHER H columns, so their actual H row-score square is

    [j(a0+B/k)+Y_H(l)]².

The sum of raw primary squares on that row is j(a0+B/k)². Subtracting actual fair full raw diagonal (including high tail raw squares) consequently leaves the following exact interaction formula:

    F_HH=p² C_HH + S_tail,H
            −(1/T) Σ_short {
                 [j(a0+B/k)+Y_H(l)]² − j(a0+B/k)²
              },

where S_tail,H is total actual high-tail raw individual square energy per T, O(k^-3). This is an exact identity on the full physical arrays, with all high–high primary and primary–tail cross products retained. The row term includes tail aggregate squared, primary/tail twice product, and pair interactions among the j high primaries. It is not the high-tail Gram alone.

Since Y_H(l)=B/n+O(k^-1) uniformly, j r_H=j/n+O(k^-1), every bracket tends

    [(j+B)²−j]/n² = F_j(B)/n².

There are nδT short rows, hence this entire subtracted interaction is

    [P F_j(B)/n+o(1)]/k².

Divide by p²=P²/k² and use S_tail,H=o(p²):

    F_HH/p²→C0−F_j(B)/(nP).

This proves the stated precise scale F_j and incorporates the physical high-short primary raw cancellation through EXACT FAIRNESS. Note j=0 recovers the first short-tail-only mechanism (without rare short positive primary energy), while j>0 necessarily pays the extra H-H cross cost.

**Special diagonal.** No row contains two special S primaries; S has no short-row primary, only low tails there. Exact fair diagonal cancellation leaves F_SS→C0 s² (raw low tail O(k^-4), aggregate tail Gram Oδ). 

**High-special cross.** Full H-with-S rows count f p_L and their actual product z_S(a0+d_S), with p_L=p+Oδ. All short rows' H/S aggregate product contributes Oδ, even if j high primaries there, since row masses≤1. Hence F_HS/p→C0 s−a0² f=C0(s−λ). There is no S primary on a short row. This accounts for all actual H,S entries in the complete full matrix.

Both leading diagonals positive under PSD; the principal determinant divided by p² tends

    C0² s² [1−F_j(B)/(n P C0)−t²] >0.

Thus actual full F positive on the H,S principal block for large k and PSD on all type scores via its exact constant-null identity. All cross effects of the primary/tail coexistence are included; this is a genuine physical dominated-fair bank.

## 6. Explicit all-n lower and strict parameter availability

Its normalized δ^(3/2) coefficient tends c(1+t)√P D0. Write A_j=B(B+2j)=B²+2jB, G_j=F_j(B)=j(j−1)+A_j. For fixed B,D0=1−B, choose

    t_* = 1−2D0 G_j/A_j,

provided 0<t_*<1. At t=t_* the PSD lower bound on P and upper fairness endpoint coincide:

    G_j/[n C0(1−t_*²)] = A_j/[c(1+t_*)D0],

using c=2n C0. For any t<t_* sufficiently close (positive), PSD lower strictly below upper fairness endpoint; other fairness lower endpoint [B²/2+2jB]/[c(1+t)D0] also strictly below upper endpoint. Hence there is a nonempty rational strict P interval. Let t↑t_* and P→upper fairness endpoint from below, with strict conditions throughout. The coefficient lower squared divided by n C0 tends

    2(1+t_*) A_j D0
       =4 D0 A_j−4 D0² G_j.

Now choose j=n−1 and D0=1/(n+1), B=n/(n+1). Elementary exact algebra gives

    A_j=n(2n²+n−2)/(n+1)²,
    G_j=(n⁴+n³−2n²−n+2)/(n+1)²,
    t_*=(n−1)(n+2)²/[n(n+1)(2n²+n−2)].

This t_*>0 for every n≥2 and is <1 directly by its definition since D0,G_j,A_j positive. Consequently the construction is valid for every n. The normalized-by-n C0 squared coefficient is

    4(n⁴+2n³+n²−n−2)/(n+1)^4.

Multiplying by n C0=(n−1)/n gives precisely the displayed theorem. At n=2 this evaluates to64/81, so lower coefficient8/9. As n→∞ the expression tends4 under the square root, hence gain lower tends2.

For example at n=2 a simple STRICT rational interior parameter choice j=1,D0=1/3,B=2/3,t=1/4,P=4,s=1/4,λ=5/16 satisfies Fair/PSD: A_j=16/9, F_j=A_j, c(1+t)P D0=5/3 strictly between14/9 and16/9; F_j/(nP C0)=8/9 so combined with t²=1/16 remains<1. Its actual liminf coefficient is exactly 5/6, already strictly above the previous sqrt(1/2) lower. The optimized rational sequence approaches8/9.

For every fixed strict choice, all large integral k construction holds. The exact Euclidean baseline difference O_n(δ²) and monotone D extend coefficient lower from these rational means to full real liminf, since k ranges a fixed arithmetic progression. Only AFTER proving feasible strict sequences do we take the supremum over parameter limits. Thus neither the covariance nor fairness boundary is presumed attainable at a finite bank.

## 7. Remaining upper question

The high-short energy term 2jB permits a much larger true unrestricted coefficient, even after paying exact same-type primary/tail interactions. It disproves any attempt to regard high-tail second moment as the sole constraint of reciprocal 3/2 gain. This is still only a lower theorem plus genuine clean-architecture separation. It does not settle whether using more than one short-row pattern, several rare types, or more general nonpure columns increases the coefficient further. A new arbitrary-short-primary upper law must retain actual missing-slot budgets, primary raw energy and same-row cross interaction. No contradiction with the previously proved sharp 3/2 exponent arises; that upper permitted n-dependent constants.
