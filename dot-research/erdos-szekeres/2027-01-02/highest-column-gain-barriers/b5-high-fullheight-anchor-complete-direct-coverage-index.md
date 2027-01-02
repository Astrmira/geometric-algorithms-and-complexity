# b=5, arbitrary K>=7: complete direct coverage of the high fullheight anchor sector

This is a consolidated proof index for the original signed a=2,b=5,d<=1 sector **only when the unique nonwide fullheight-5 label W is high** (original c(W)>=b+2=7). It closes that anchor-location subfamily, not the whole b=5 sector. Low W and no-W stocks are not included.

## 1. Count reduction

Use the original true ordinary incoming cap cardinality c, B=b-1=4, low S={c<=6}, R={c=6}, N=S minus R, M=binom(7,2)=21, delta=M-|S|. Let s0 count absent ordinary low R heights 0,...,4, and d2 be the positive hybrid low deficiency. Since W is high, height5 is absent in R, so d1=s0+1 and

    delta=s0+d2+1.

Suppose the count exceeds M+b(K-b-2)=21+5(K-7). If L_H is the number of missing ordinary high slots, its exact occupancy count gives L_H<=b-delta=5-delta. The arbitrary-b strictly later highest-gap theorem highW-strictly-later-highest-gap-necessity.md forces at least one missing ordinary high slot at height4 after W. Therefore delta<=4. The same occupancy argument gives at least s0+d2+1 complete ordinary high columns.

## 2. All deficiencies except delta=3,d2=1

* delta<=1: the exhaustive zero-one-low-deficiency-complete-index.md proves the arbitrary-b original upper bound in all anchor configurations. In this high-W case delta>=1 automatically.
* Any delta with d2=0: hybrid-one-column-holes-sharp.md proves the entire original upper bound at arbitrary b,K.
* Any delta with s0=0: full-ordinary-R-anchor-sharp-via-terminal-lacing.md applies to this exact high-W anchor with every ordinary R height present; it uses a true filtered low laced cap and restores actual R-row edges, not an identification of ordinary and B tails.
* delta=4=b-1: highW-extreme-deficit-later-gap-single-laced-closure.md proves the full arbitrary-b extreme deficiency high-W theorem. This uses the self-contained single-laced theorem, independent of any external two-laced result; the strictly later gap makes the first high row complete.
* For delta=2, the equality delta=s0+d2+1 gives s0+d2=1, which falls in one of the d2=0 or full-ordinary-R branches above.
* For delta=3, s0+d2=2. Its d2=0 and s0=0 endpoints are already covered. The sole remaining choice is s0=d2=1.

## 3. The sole remaining d2=1 branch, delta=3

Here N has exactly one absent ordinary outgoing type H=(a,k) in the genuine B=4 triangle 0<=k<=a<=4. Overage requires at least three complete ordinary high columns, hence at least two matched-complete ordinary R heights because only one ordinary R height is missing.

The positive missing-type cases are exhausted by:

* one-hole-four-cell-actual-detour-and-delta3-interior-closure.md and one-hole-k1-ladder-positive-interior-closure.md: interior non-diagonal positive holes 0<k<a<B;
* one-hole-diagonal-interior-a-ge2-closure.md: interior diagonal a=k>=2;
* one-hole-top-source-positive-closure.md: all positive top-source types a=B, k>=1;
* small-diagonal-one-hole-positive-last-successor-closure.md (and the strengthened T2-tail condition in one-hole-positive-tail-threshold-and-saturated-high-vacancies.md): small diagonal H=(1,1) unless both final T labels have zero actual Bheight.

For one-column outgoing holes H=(a,0):

* one-column-hole-multiple-R-insertion-and-top-closure.md: top a=B;
* one-column-hole-positive-final-successor-complete-closure.md: every index when the last actual T label has a positive successor.

Each cited closed case above has at most one actual matched-complete R height, contrary to the count. The only remaining patterns (for this particular coverage check) thus have a final N label L of zero actual Bheight: for small diagonal L=T0; for non-top onecolumn L=T0 or T1 as stated in the latter proof.

The new genuine source-repair theorem one-column-hole-ordinary-maxcap-final-rank-repair.md supplies a B-edge ordinary cap from actual T_B (original incoming rank B) to L in every non-top onecolumn case. For small diagonal the full ordinary T ladder already supplies it. Their common zero-last-height barrier and high-gap consequence are zero-final-height-barrier-and-two-high-gap-diag1.md, extended to onecolumn by the new rank repair theorem §4.

There are two disjoint final branches:

1. If R0 is absent, it is the sole missing ordinary R height. The elementary filtered single-laced argument of zero-final-height-barrier-and-two-high-gap-diag1.md §3 applies regardless of the N hole type or first-high-row occupancy. Every matched h>0 has all larger original R heights, so any actual excess ordinary suffix t>h prepends the true earlier R chain to at least b cap edges, giving a matched terminal or an immediate original N rank contradiction.

2. If R0 is present, it necessarily follows L (its zero height precludes the reverse-rank B edge into L). Since L has no B successors, L->R0 is C. Appending this edge to the repaired true N cap from T_B gives a genuine b-edge low cap to R0 with original source rank B, different from W. If height0's high column were complete this would qualify the original W lowercup contradiction. Thus height0 has a high gap, in addition to the independently forced strictly later height4 gap. The count L_H<=5-3=2 makes these the only missing ordinary high slots. Consequently I={0,4} are exactly the incomplete columns and every first-high height1,...,4 is present (the highest gap is strictly later than W). The modified actual vacancy-cover proof in zero-final-height-barrier-and-two-high-gap-diag1.md §2 uses only these first-high heights: all redirections have u>h>=0, so never require first-high height0. Its graph has no left edge at0; if 4 is an actual R height then it has no left edge at4 either, and otherwise only one nonisolated left vertex is possible. In both cases a_I+nu<=2=b-delta, contradicting the necessary strict inequality a_I+nu>=3. This proof applies equally to the zero-last onecolumn cases after the repaired original source rank in the preceding paragraph.

These cases exhaust every missing outgoing ideal at B=4 and both possibilities for R0. No numerical search, external ETV size theorem, or unproved convex decrease under deletion is used in these new high-W branches.

## 4. Scope

Together §§1–3 prove that every actual GP signed sector with a=2,b=5,d<=1,K>=7 and a high nonwide fullheight anchor has

    |P|<=21+5(K-7).

The already-established uniform sharp sector construction supplies the unrestricted numerical lower benchmark, but this index does not claim the equality construction itself has a high W (or that this is the optimal lower extremal count within this anchor-location subfamily). In particular there is no claim about the general b=5 sector without a high W, low-W anchor classes, or the larger b sector. The independent new rank restoration extremal law is not needed as a substitute for these actual low-prefix/high-column proofs.