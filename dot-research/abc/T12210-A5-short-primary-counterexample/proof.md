# Short primary rows unlock a strictly larger reciprocal coefficient: genuine unrestricted counterexample

**This is a true unrestricted geometric gain beyond the entire clean-primary finite-rare sphere architecture, and disproves the universal coefficient conjecture previously recorded.** It does not invalidate any of the exact clean-primary spectral transport theorems or their high-degree asymptotic: the new physical arrays fall outside that architecture by mixing tails into short primary rows, not by changing their covariance constraints.

Fix any integers n≥2, q≥1, a0=1/n, C0=a0(1−a0). Then the TRUE unrestricted invariant satisfies

    liminf_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2)
       ≥ (3 sqrt(3)/8) sqrt(n C0)
       = (3 sqrt(3)/8) sqrt(1−1/n).

This lower is strictly greater than the previously conjectured unrestricted coefficient L_n^*=[1−(1−t_n)/(2n)]sqrt(C0(1−t_n²)) for every n≥2. It is even strictly above the complete clean-primary finite-rare model upper:
- For n≥3, the clean model upper is sqrt(C0), and ratio of the new lower to it is (3 sqrt3/8) sqrt n≥9/8>1.
- For n=2, the new lower 3 sqrt6/16≈0.459279 is strictly above the rigorous clean sphere global upper 44449/100000 from the quantile-barrier theorem. Even a simpler fixed strict rational construction below has coefficient squared 648/3125>.44449².

All comparisons are true unrestricted physical lower bounds versus prior scoped exact/upper results, not fair-only arrays. This gives a concrete failure mechanism of the conjecture-reciprocal-universal-spectral-coefficient-and-rigidity.md coefficient statement. That conjecture's strong rigidity prediction was conditional on its stated optimal coefficient and is not reinterpreted as an established result.

The core geometric mechanism is that extra row mass δT need not occupy δT new tail-only rows. It can be spread over nδT SHORT residual rows, each with n−1 ordinary low primaries plus a remaining mass slot a0. This reduces the high-tail Gram second moment by exactly a factor n at unchanged high raw tail-square energy. The resulting genuine PSD gain is substantial.

## 1. Strict parameters and fixed margins

Use the same three types as the previous all-n spectral slack bank, but change its physical row architecture. Set c=2a0(n−1), choose rational s∈(0,1/n), λ>s with f=(n−1)λ<1, and t=λ/s−1∈(0,1). Choose rational P>0,h∈(0,1) such that

    c (λ/s)(1−h) < h²/P < 2 c(λ/s)(1−h),             (Fair)
    1−h²/(n P C0) > (λ/s−1)².                         (ShortPSD)

Compared with the earlier clean bank, the sole change in spectral slack is the factor n in this determinant condition. Its derivation on the FULL actual type Gram appears below.

Let k→∞ through multiples such that k/n and f k/n are integers. Define

    p=P/k,     o=1−s−p,    δ=p/k=P/k²,    a=a0+δ,
    A=P(1−h)/s,   G0=c λ P A,
    x0=(1−s)G0/(c s),
    d_O=2 x0/k³,     d_S=[δ−p(h/k)−o d_O]/s.

Thus d_S=A/k²+O(k^-3)>0 for large k, all fixed residual margins

    r_H=a0+h/k,    r_S=a0+d_S,    r_O=a0+d_O

are positive, with exact full mean q+a. All proportions and fixed margins are the same across all physical array variants and fairness repairs. Append q dedicated pure unit rows per column, as actual rows of the full table.

## 2. Real short and full primary rows: exact integer slot bookkeeping

For a parameter x equal to x0/(2k³) or 3x0/(2k³), assign every residual primary column once to one of the following mutually disjoint row sets, with normalized counts per T columns:

1. H-with-S rows, count f p: one H fragment z_S=a0−d_S−(n−2)d_O, one S fragment a0+d_S, n−2 ordinary O fragments a0+d_O.
2. H-no-S rows, count (1−f)p: one H fragment z_O=a0−(n−1)d_O, n−1 O fragments a0+d_O.
3. Ordinary S rows, count s−f p: one S fragment a0−(n−1)x, n−1 O fragments a0+x.
4. **Short O rows**, count nδ: exactly n−1 distinct O primary fragments a0. Their remaining capacity is exactly a0; there are no H or S primaries in a short row.
5. Full all-O rows, count [1−n s−n(1−f)p]/n−(n−1)δ: n distinct O primaries a0.

All counts positive for large k because s<1/n, p=O(k^-1), δ=O(k^-2). Every full primary row sums1. Every short row has primary mass (n−1)a0=1−a0. Every mass positive and within its column's residual margin, because x≤d_O and d_S,d_O small, rare primary deficits positive but small.

Exactly pT rare, sT special and oT ordinary columns appear once:

    O count/T =
      (n−2)f p+(n−1)(1−f)p+(n−1)(s−f p)
      +(n−1)nδ + [1−n s−n(1−f)p]−n(n−1)δ
      =1−s−p=o.

The full-primary row count is a0−(n−1)δ per T and the short count nδ. Thus their total is exactly a0+δ, already the COMPLETE residual row count. Their aggregate primary-only mass is

    [a0−(n−1)δ] T + (1−a0)nδ T = a0 T.

Consequently total leftover column tail mass equals δT, precisely the combined remaining short-row capacity a0(nδT)=δT. No extra tail-only rows are added. This is the fundamental difference from all prior clean-primary constructions.

Choose width T sufficiently divisible that all indicated counts are integers, including nδT and the high grouping sizes below; choose enough repetitions that N_s=nδT≥2. All primary assignments may be done by partitioning each finite type's distinct labels into the designated row roles. No fractional column or repeated primary role is used.

## 3. Actual high and low tail placement, including avoidance of repeated primary cells

Rare H-with-S and H-no-S columns have actual leftovers respectively

    h/k+d_S+(n−2)d_O,   h/k+(n−1)d_O.

For each low column: S of H-with-S has zero tail, ordinary S has d_S+(n−1)x; O on any H row has zero tail; O on ordinary S row has d_O−x≥0; O on full all-O or short O row has d_O. All low tail masses O(k^-2), regardless primary role.

Let K=k/n, integer with f K integral by k choice. There are N_s=nδT=pT/K short rows. Construct two high split variants:

- U: partition all pT high columns into groups of K, each with exactly f K H-with-S roles and (1−f)K H-no-S roles; one entire actual high tail per high column.
- S: two distinct passes, each partitioning high columns into groups of 2K at the same f proportion, each high tail divided into two equal fragments, one per pass.

Match the resulting total N_s high-tail groups to the N_s distinct short rows. Each variant gives exactly the same high mass in EVERY short row,

    Y_H = [h+k(f d_S+(n−1−f)d_O)]/n = h/n+O_n(k^-1).

For large k this is strictly below a0. High tail columns all have their primary on full rare rows; thus no high tail and its primary ever share a cell. In S the two fragment passes are in disjoint sets of short rows, so no same-column high tails repeat within a row.

Each short row already contains its n−1 ordinary O primary columns. Each such column still needs a tail d_O. To avoid placing that tail in its own primary cell, order the N_s short rows cyclically, and allocate the (n−1) low-primary leftovers of each short row ENTIRELY to the NEXT short row. N_s≥2 and primary column sets disjoint, so no collision of a tail with its own primary. Every short row receives exactly (n−1)d_O mass from its predecessor row's ordinary columns. This consumes a small positive amount of the uniform remaining capacity a0−Y_H, leaving

    c_tail=a0−Y_H−(n−1)d_O>0

for large k.

Every other low column has its primary on a full row, so distribute its entire leftover EQUALLY over all N_s short rows; all cells are different from its own primary. Because total actual tail mass is δT, subtracting exactly N_s Y_H high tails and N_s(n−1)d_O cyclic short-primary tails leaves precisely N_s c_tail to distribute among the remaining low columns. Thus EVERY physical short row now sums exactly to1, each actual column has exactly its prescribed margin, and there is at most one entry per row/column cell. This explicitly resolves the otherwise subtle duplicate-cell issue of placing low tails in rows with ordinary primaries.

All q pure rows and all full-primary rows remain exactly row-one, and there are exactly (q+a0+δ)T total full rows. The two variants are legitimate physical arrays, not a limiting covariance-only construction.

## 4. Exact fairness repairs (all actual columns and types)

Permute column labels independently within each type to symmetrize their role-dependent raw energies. For a given high split variant, the two ordinary x endpoints have the same low primary linear energy expansions as the previous full-primary family:

    E_S−a0²=[G0/s−c ξ] k^-3+O(k^-4),
    E_O−a0²=[c s ξ/(1−s)] k^-3+O(k^-4),

where x=ξ/k³. The leading special gain from its H-with-S rows is 2a0 f P A/s=c λ P A/s=G0/s, while ordinary S-primary loss is −c x. The ordinary S rows supply n−1 O primaries +x each; H-row O shifts O(k^-3) on only O(k^-1) columns, hence lower order. Replacing some full O rows by short O rows changes no ordinary O primary mass (a0 in both), and only changes how O tails are assigned. Every low column's actual tail square sum is at most its leftover squared O(k^-4), including the cyclically assigned short-primary tails. Thus both leading expansions remain exact, with uniform errors in width/row assignment.

At ξ=x0/2 and ξ=3x0/2 their difference has strict opposite signs. For each high split variant V choose the exact rational two-endpoint mixture restoring E_S=E_O. Their common residual low energy satisfies

    E_low,V=a0²+G0/k³+O(k^-4),

either by summing their weighted energies (the ordinary S-row linear shifts cancel exactly) or using the leading root x0.

Rare raw energies independent of x, and identical to the previous family, are

    E_H,U=f[z_S²+(h/k+d_S+(n−2)d_O)²]
           +(1−f)[z_O²+(h/k+(n−1)d_O)²],
 
and in S replace each high squared tail by one-half. Their excesses above a0² have leading k^-2 coefficients h²−2a0 f A and h²/2−2a0 f A. Since 2a0 f A=c(λ/s)P(1−h), the strict Fair condition puts them on opposite sides of their own low common energies. Choose exact rational mix between the two already low-fair U/S mixtures, cancelling their high-minus-low differences.

Thus all three actual types have exactly the same mean full raw energy q+e, where

    e=a0²+G0/k³+O(k^-4).

Every mixture probability positive as required for large k, and all arrays share fixed prescribed margins, actual row counts and columns. Repetition gives legal defining finite-type limits. No fair-only covariance substitution has occurred.

## 5. True FULL three-type covariance, including all actual short-low primary interactions

Let F be actual full type covariance deficit after the exact fairness mixtures. Its constant vector is null, because every actual full row sums one, sums of actual type column masses match the fixed margin means, and the isotropic centered comparator also annihilates constants. Thus any full type score can subtract its O component without changing its quadratic form. It suffices to verify the full principal block on H,S; this is not ignoring or approximating the O interactions. All interactions with O are automatically determined by constant null once this block is PSD.

Use the exact scalar margin expression

    C_ij=(q+r_i)(q+r_j)/(q+a)−q−e
        =r_i+r_j−a−e+(r_i−a)(r_j−a)/(q+a)→C0,

uniformly all integer q≥1.

**High diagonal.** All high primaries are on FULL rare rows, at most one H primary per such row. All high tails are on SHORT O-primary rows, no H primary therein. Thus the actual full H row Gram is exactly

    B_HH=q p + p[f z_S²+(1−f)z_O²] + nδ Y_H².

The tail row term is the genuine type aggregation of actual tails, irrespective whether high raw energy used whole/split fragments. Exact high fairness means e−mean high primary square is its actual mean high raw tail squares O(k^-2). Hence

    F_HH=p(e−mean high primary square)+p² C_HH−nδ Y_H²,
    F_HH/p² → C0−h²/(nP).

Indeed nδ Y_H²=[P h²/n+o(1)]/k² and p²=P²/k². The factor n is the entire advantage of this architecture: true row second moment is reduced because the same tail mass is spread across n times more physical rows.

**Special diagonal.** There is no row with two S primaries and no S primary on a short row at all. Its actual primary square sum is s times its actual mean primary square, while all S tail squares O(k^-4) per column and its aggregate short-tail row Gram Oδ. Exact fairness gives

    F_SS=s² C_SS+s O(k^-4)−B_tail,SS → C0 s².

**High-special cross.** Full rare-with-S rows contribute fp z_S(a0+d_S) to actual B_HS. Other full rows/pure units do not contribute. On short rows H aggregate tail mass is bounded and S aggregate tail mass is also ≤1; their product times nδT is Oδ normalized, even with O primary mass and cyclic O tails present. Thus

    F_HS=ps C_HS−fp z_S(a0+d_S)−B_tail,HS,
    F_HS/p→C0 s−a0² f=C0(s−λ).

This last identity uses a0²(n−1)=C0. Ordinary O-primary/high tail cross products may be order δ, but are NOT incorrectly deleted from a noncentered Gram: we use the full F on all three actual types, its exact constant null identity, and the H,S principal block. The displayed entries include every actual physical contribution to those coordinates. Cyclic O tails preserve row sums and all margins, as required for that null identity.

Both limiting diagonal normalized values are positive under ShortPSD. The principal determinant divided by p² tends

    (C0−h²/(nP)) C0 s²−C0²(s−λ)²
       = C0² s² [1−h²/(nP C0)−(λ/s−1)²] >0.

Therefore the actual principal block strictly positive definite for all sufficiently large k; full constant-null F PSD on ALL type scores. All error bounds uniform over integer q≥1 by exact comparator identity. Thus the constructed bank is genuinely dominated-fair, with its actual mixed tail-primary rows rather than an abstract relaxation.

## 6. Optimize the stronger coefficient and transfer to every nearby real mean

For δ=P/k², common gain yields

    (e−a0²)/δ^(3/2)→ c(λ/s) sqrt(P)(1−h).

Use Euclidean baseline E(a0+δ)−a0²=O_n(δ²), proved earlier by exact two-step Euclidean recursion (the new physical lower need not duplicate it). Since k ranges through multiples of fixed denominators including n and f, adjacent δ ratios tend one. Monotone D transfers this coefficient lower to the full real liminf.

Fix any rational t∈(0,1), choose sufficiently small s and λ=s(1+t) so f<1, and put

    h0=(1+t)/2.

Since n C0=1−a0 and c=2(1−a0),

    c(1+t)(1−h0)=n C0(1−t²).

Choose rational h>h0 arbitrarily close, and r=h²/P rational in the strict nonempty interval

    c(1+t)(1−h)<r<min{2c(1+t)(1−h), n C0(1−t²)}.

Then both physical fairness and full PSD are strict. For each such fixed choice the actual feasible sequence has already been proved, so then let h→h0 from above, r→n C0(1−t²) from below in this interval. The lower coefficient tends to

    (1+t)/2 · sqrt(n C0(1−t²)).

The derivative of (1+t) sqrt(1−t²) has sign 1−t−2t², attaining its maximum at t=1/2. This gives exactly

    (3 sqrt(3)/8) sqrt(n C0).

No equality-boundary strictness is assumed at finite k; the supremum of the limiting lower constants gives the stated liminf.

## 7. Explicit rational strict instance and comparisons

For n=2 take s=1/4, λ=3/8, t=1/2, h=19/25 and P=8/5. Then h²/P=361/1000 lies in (360/1000,720/1000) and below n C0(1−t²)=375/1000. Thus Fair and ShortPSD both strict. The resulting genuine coefficient lower squared is

    [ (3/2) sqrt(8/5) (6/25) ]² = 648/3125.

This is strictly greater than (44449/100000)², the full previous clean-primary finite sphere upper, not just above its one-rare subclass. The complete optimized short-row lower at n=2 is 3 sqrt6/16, still larger. For n≥3 the optimized new lower exceeds sqrt(C0), the universal clean-model upper, since 27n/64>1. Thus for ALL n, the clean architecture misses a real unrestricted mechanism.

The previous conjectured unrestricted coefficient L_n^* is consequently FALSE. The previously proved sharp 3/2 order, arithmetic zero set, reciprocal-left envelope and isolated phase cusps are unaffected; only the coefficient conjecture (and any attempted universal clean-primary reduction) fails. In particular the all-rare sphere model remains an exact characterization for what it actually assumed: every primary row has n primaries and tails occupy separate δT rows. These new arrays have genuine n−1-primary mixed rows with high tails and lie outside that class.

The remaining natural question is now whether n−1-primary tail rows are asymptotically optimal among all possible mixed slot counts, and whether interactions involving still more general nonpure or multi-rare rows can increase the unrestricted coefficient beyond this much larger lower. This is a new structural mechanism to pursue, not a claim that the corrected coefficient is already sharp.
