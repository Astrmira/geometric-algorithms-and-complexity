# Rare primaries in short rows give an even larger true reciprocal coefficient

This independent construction strengthens the genuine unrestricted short-primary counterexample. The first short-row mechanism put all rare primaries in full rows and spread high tails over many short ordinary-primary rows. The new mechanism assigns an O(δ) fraction of rows a rare primary at its FULL larger margin, without high tails in those rows. Those rare primaries supply an additional leading raw-energy reservoir, while the remaining short ordinary rows still store high tails efficiently. Both mechanisms interact through the true high-type Gram.

For every integer n≥2, q≥1, a0=1/n, C0=a0(1−a0), the TRUE unrestricted invariant satisfies

    liminf_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2)
       ≥ sqrt(n C0)=sqrt(1−1/n).

This is strictly stronger than the already proved (3 sqrt3/8)sqrt(n C0) lower. It is again a genuine physical dominated-fair construction, not merely a relaxed covariance optimization. No matching unrestricted upper coefficient is claimed. All previous clean-primary spectral transport and high-degree theorems remain correct in their explicitly narrower row architecture.

In particular the coefficient lower tends to ONE as n grows, whereas the clean-primary finite-rare coefficient has exact high-degree asymptotic of order 1/sqrt n. The difference is caused by the physical allocation of missing primary slots, not by additional ambient dimensions or an unattainable Gram.

## 1. Strict parameters and fixed margins

Fix n≥2, a0=1/n, C0=a0(1−a0), c=2(1−a0). Choose rational

    0<s<1/n,   λ>s,  f=(n−1)λ<1,  t=λ/s−1>0,
    D0∈(0,1), B=1−D0,  0<θ<D0,  P>0.

Here D0 is the ordinary LOW margin-budget fraction, not the invariant D(μ). The fraction θ specifies the fraction of short rows that contain a high primary. Assume the exact strict conditions

    B²/2+2θ B < c(λ/s)P D0 < B²+2θ B,                 (FairShort)
    1−B²/[n(1−θ)P C0] > t².                           (PSDShort)

Their nonempty availability near the claimed optimized limit is verified in section 6.

Set p=P/k, δ=P/k², a=a0+δ, residual high margin r_H=a0+B/k. Low special S proportion s, ordinary O proportion o=1−s−p. Define

    A=P D0/s,    G0=c λ P A,
    x0=(1−s)G0/(c s),
    d_O=2 x0/k³,
    d_S=[D0 δ−o d_O]/s=A/k²−(o/s)d_O.

Thus r_S=a0+d_S, r_O=a0+d_O and r_H all fixed with exact residual mean a. Rare tail budget leading Bδ and ordinary total margin excess D0δ. All low residual excesses positive for large k. Each actual full column has q dedicated pure rows, as before. We will use two exact ordinary low-primary shift parameters x=x0/(2k³) and 3x0/(2k³).

Choose k through an unbounded integer progression such that

    K = (k−nθ)/[n(1−θ)]

is a positive integer. This is always possible for rational θ=a/b in lowest terms: take any integer K≡1 mod b, then k=n[θ+(1−θ)K] is an integer. We do NOT need fK integral, because high tail groups can be balanced within one role count, with rigorous uniform error below.

## 2. All actual primary row counts; rare-short rows are genuine

There are nδT short rows, divided into

    N_R/T = n θ δ                  rare-short rows,
    N_L/T = n(1−θ)δ                 low-short rows.

Each rare-short row contains:
- one distinct H primary of mass a0+B/k, exactly its FULL residual margin;
- n−2 distinct ordinary O primaries each a0.

Its primary sum is 1−a0+B/k, leaving positive capacity a0−B/k. Its H column needs NO residual tail. We will fill those rows only with low tails, never any high tails.

Each low-short row contains n−1 distinct O primaries a0, leaving capacity a0, with NO H or S primary. These are the only rows receiving high tails.

The number of remaining high columns available for full primary rows is p_L T with

    p_L=p−nθδ>0.

Assign full primary rows as follows, with normalized counts:

- H-with-S: f p_L rows; one H z_S=a0−d_S−(n−2)d_O, one S a0+d_S, n−2 O a0+d_O.
- H-no-S: (1−f)p_L rows; one H z_O=a0−(n−1)d_O and n−1 O a0+d_O.
- Ordinary S: s−f p_L rows; one S a0−(n−1)x and n−1 O a0+x.
- Remaining full O: group all unused ordinary columns into groups of n, each fragment a0.

There are enough O columns for all roles for large k since s<1/n and p small. All actual rows in this full list sum1. All primary masses positive and within margins. Rare counts p_L+nθδ=p and S counts s, all O columns partitioned among the listed roles. Every column appears exactly once as a residual primary.

Let T be sufficiently divisible to make all counts integers, including split group counts below. A full-primary row uses n columns, a short-primary row n−1. Since every residual column is used once, the number of full rows is precisely [a0−(n−1)δ]T. Total residual rows =aT, as required. The aggregate actual primary mass is

    a0 T + (B/k) N_R,

because the rare-short primary exceeds a0 by B/k; all full row sums fixed. Hence total actual leftover column-tail mass is

    δT−(B/k)N_R,
 
precisely equal to the sum of the still-empty short-row capacities

    N_R(a0−B/k)+N_L a0 = δT−(B/k)N_R.

This is an exact physical integer-slot identity; no additional tail-only rows are inserted.

## 3. Actual high-tail allocation only on low-short rows, full low-tail fill with no repeated cells

Only high columns whose primary is on a FULL row need tails. Their actual leftovers are

    W_S=B/k+d_S+(n−2)d_O,
    W_O=B/k+(n−1)d_O,

depending on H-with-S/no-S role. Their total count p_L T. The number of these high columns per low-short row in an unsplit grouping is exactly

    (p_L T)/N_L = (k−nθ)/[n(1−θ)] = K.

This is the previously guaranteed integer. Use two variants U/S:

- U: partition all remaining high columns into groups of K, one group of whole high tails per low-short row.
- S: divide every such high tail into two equal fragments, use two separate passes each partitioning all remaining high columns into groups of 2K; assign their groups to separate low-short rows. Total group count N_L exactly, no repeat same-column high tail in a row.

Choose T so N_L divisible by 2 and all counts integral. In each pass balance H-with-S/high-no-S role counts as evenly as possible across its groups: every group of size K (or 2K) contains f times its size plus error at most one H-with-S roles. This is always possible by quotient/remainder division of the exact total H-with-S count (f p_L T) among the integer group count, then fill remaining slots with H-no-S. No assumption that fK integer.

Every low-short row's high mass therefore equals

    Y_H(j)= B/[n(1−θ)]+O(k^-1),

uniformly in rows and either variant U/S. Indeed K=k/[n(1−θ)]+O(1), each unsplit primary-tail leftover B/k+O(k^-2), and half fragments in groups of 2K give the same leading total. Because θ<D0=1−B, this leading high mass is strictly below a0. All high tail columns have their own primary in a full row, so no high tail cell coincides with its primary. Rare-short primary columns have NO high tail at all.

Each short row contains some ordinary O primary columns (n−2 for rare-short, n−1 for low-short). Each such O column still needs tail d_O. Order ALL short rows cyclically and allocate those ordinary short-primary leftovers to the NEXT row, never its own primary row; requires total short count≥2, arrange by T. Primary column sets disjoint, so this creates no same-column cell collision, even when neighboring rows are of different kinds. Every row receives at most (n−1)d_O=O(k^-3) this way.

Now each short row has positive residual capacity c_j after its own primaries, assigned high tails (only in low-short), and cyclic O tails. Rare-short capacity a0−B/k−O(d_O)>0, low-short capacity a0−Y_H(j)−O(d_O)>0 by strict θ<D0. All remaining low columns have primary on a FULL row, disjoint from every short row. Distribute each remaining low column's leftover W across short rows proportionally to c_j:

    entry from that low column in short row j =
        W c_j/(Σ_short c_j).

All nonnegative, margin contribution exactly W, and each row capacity filled because by the exact total-tail identity in section 2 the remaining low leftovers sum exactly Σc_j after high and cyclic tails. Thus every actual full row sums1, every prescribed column margin exact, no high primary shares its cell or row with any high tail in rare-short rows, no low tail duplicates a primary cell. All high split passes use separate rows. This proportional fill works even when the balanced high group masses differ slightly.

This is a real finite row/column allocation, not an abstract tail second-moment claim.

## 4. Exact fairness repairs including the rare-short primary energy

Randomize within fixed types as before. For either high-tail variant, the ordinary x endpoints yield low raw residual energies with the same leading expansions as the earlier three-type family:

    E_S−a0²=[G0/s−c ξ] k^-3+O(k^-4),
    E_O−a0²=[c s ξ/(1−s)] k^-3+O(k^-4),  x=ξ/k³.

Indeed the full H-with-S count f p_L differs from f p by O(k^-2), so its leading low gain unchanged. All ordinary columns on either short row have primary a0. All low leftover masses O(k^-2), raw square sum per column≤W²=O(k^-4), irrespective of proportional/cyclic allocations. Ordinary S-row linear cancellation and primary shifts are same as before. The endpoint sign strictness and exact rational mixture therefore equalize low energies; their common value E_low,V=a0²+G0/k³+O(k^-4).

Rare H raw energy is independent of x and only depends on its own split option. A fraction nθδ/p=nθ/k of rare columns are on rare-short rows with full margin primary a0+B/k, no tail. Their average rare-primary energy contribution above baseline is

    (nθ/k)[(a0+B/k)²−a0²]
          = 2θ B/k²+O(k^-3).

The remaining rare full rows contribute their earlier negative primary linear term −c(λ/s)P D0/k²+O(k^-3), because f p_L/p=f+O(k^-1), d_S=A/k²+O(k^-3). Their high tails raw square average is B²/k²+O(k^-3) in U and B²/(2k²)+O(k^-3) in S. Split groups do not change these per-column raw sums.

Thus high residual energies have leading excesses

    E_H,U−a0² = [B²+2θB−c(λ/s)P D0]/k²+O(k^-3),
    E_H,S−a0² = [B²/2+2θB−c(λ/s)P D0]/k²+O(k^-3).

Strict FairShort gives opposite signs relative to their low common energies for all large k. The exact rational U/S mixture after each variant's low fairness repair makes all three types' average full energies equal q+e with

    e=a0²+G0/k³+O(k^-4).

All prescribed margins and actual row count ratios identical across these mixtures. All full covariance tests below use this exact common raw energy, not an approximate leading fairness identity.

## 5. True full three-type PSD

The full type covariance deficit F annihilates the constant vector because actual full rows sum one, column margins exact, and comparator centered with the same means. Hence the principal H,S block suffices; any score can subtract its O coordinate. This is an exact full-matrix criterion, not a deletion of effects involving ordinary O primaries/tails.

Use C_ij=(q+r_i)(q+r_j)/(q+a)−q−e→C0 by the exact rational comparator identity, uniformly q≥1.

**High diagonal.** H primaries on full or rare-short rows occur at most one per row, no high tails on ANY of these rows. High tails only on low-short rows (no H primary there). Thus actual H row Gram is q p plus high primary raw squares plus B_tail,HH. Exact high fairness cancels q p and primary raw square terms, leaving

    F_HH=p² C_HH+actual high tail raw square energy−B_tail,HH.

Here high tail raw square energy normalized per T is O(k^-3), and

    B_tail,HH
       = [P B²/(n(1−θ))+o(1)]/k²

because there are n(1−θ)δT low-short rows of high mass B/[n(1−θ)]+O(k^-1) uniformly. Therefore

    F_HH/p²→C0−B²/[n(1−θ)P].

Rare-short primary high gain, even though leading per-column k^-2, is present in the actual raw primary square and cancels via EXACT fairness rather than creating a hidden additional diagonal cross penalty.

**Special diagonal.** No S primary on any short row, no same-type S-S primary on full rows. Its normalized raw tail squares O(k^-4); actual S row-tail Gram Oδ over short rows. Thus F_SS→C0 s² as before.

**High-special cross.** Main H-with-S rows count f p_L, product z_S(a0+d_S), so leading F_HS/p→C0(s−λ). Short rows contribute only Oδ to actual H-S row Gram (bounded aggregate masses times their Oδ count), including rare-short rows with H primary and S tails. This is negligible after dividing by p~k^-1. There are no S primaries on short rows. Every O interaction remains in the physical row Gram and is dealt with by its exact constant-null property, including O primary, O cyclic tails, and proportional low fill.

Consequently the principal determinant divided by p² tends

    C0² s² [1−B²/(n(1−θ)P C0)−(λ/s−1)²]>0

by strict PSDShort, with both diagonal leading capacities positive. Full actual F is PSD for all large k. Thus the array is genuinely dominated-fair, with neither high tail and high primary sharing a row in the short portion nor any missing physical cell/margin.

## 6. Parameter limit giving the new lower

For the actual mean δ=P/k², common normalized coefficient tends

    c(1+t) sqrt(P) D0.

Choose t=1/3, D0=B=1/2, and let θ<1/2 rational approach 1/2 from below. Put r=B²/P. The FairShort inequalities are equivalent to

    c(1+t)D0/(1+2θ/B)<r<c(1+t)D0/(1/2+2θ/B).

PSDShort also requires r<n(1−θ)C0(1−t²). At θ=1/2, the first lower endpoint and this PSD upper endpoint coincide at 4 n C0/9. For θ<1/2 nearby there is strict room, because the ratio of PSD upper to fairness lower is

    (2/3)(1−θ)(1+4θ)>1

for θ sufficiently close to 1/2 from below (indeed it exceeds1 for θ∈(1/4,1/2)). The other fairness upper endpoint is strictly farther above at the limit. Thus select rational r in the nonempty strict interval and let r→4 n C0/9 as θ→1/2. Then P=B²/r→9/(16nC0) and coefficient tends

    c(4/3) sqrt(9/(16nC0)) (1/2) = sqrt(nC0).

For each fixed strict choice actual feasible banks already established, so no simultaneous equality-boundary passage required. The exact Euclidean baseline difference O_n(δ²) negligible, and adjacent k ratio→1 along the chosen arithmetic progression. Monotonic D transfers the coefficient lower from each actual sequence to the entire real liminf near the reciprocal.

Explicit n=2 strict rational instance:

    D0=B=1/2, t=1/3, θ=49/100, r=113/500,
    P=125/113, choose s=1/4, λ=1/3.

Here r is strictly between fairness lower 25/111 and PSD upper 17/75, also below the other fairness upper. All row probabilities valid (f=λ<1). The resulting exact normalized coefficient squared is 500/1017, about 0.491642, hence coefficient about0.70117. This is well above both the previous short-row lower and the entire clean-primary finite-model bound .44449. No decimal comparison is needed for the inequalities.

## 7. Scope and new mechanism

These arrays have q actual pure rows plus exactly one primary per column, but that does not imply all residual primaries occupy full n-slot rows. The new gain exploits two independently real short-row roles:
- low-short rows spread the high tails across many physical row-score slots, reducing their covariance cost;
- rare-short rows allow positive rare primary shifts up to their full enlarged margins, with all their remaining row capacity funded by low tails.

The latter supplies extra high raw square-energy at precisely order δ^(3/2), financing further low ordinary gain without pairing a high tail with a high primary on the same row. This is a genuine unrestricted mechanism, unlike a model that presumes separate tail-only rows. It further disproves the old universal coefficient guess. The earlier sharp 3/2 exponent remains intact, and all exact clean-primary finite-rare/sphere theorems remain correct in scope.

The present lower reaches sqrt(1−1/n), tending to one as reciprocal degree grows. A matching unrestricted coefficient upper is NOT established. It remains possible that short rows with several rare primaries, larger missing-slot counts, or less nearly pure columns provide still different energy–covariance trades. Those require genuine full PSD accounting, not indiscriminate copying of this lower's asymptotic formula.
