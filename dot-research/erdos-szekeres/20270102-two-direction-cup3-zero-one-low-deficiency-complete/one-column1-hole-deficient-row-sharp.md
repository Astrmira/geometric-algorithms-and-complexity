# Column-1 unique ordinary low vacancy: all A1 cases and the deficient low-row branch

Complete additional one-hole results. Miss exactly one low ordinary outgoing type Q_t=(t,1), 1<=t<=b. This includes A_1=(b,1). The desired bound holds for all t=b and for every t<b with |R|=b, where R={c=b+1}. The sole remaining single-hole branch after these results is t<b and |R|=b+1.

All other unique-hole families were already handled in one-column-low-hole-sharp.md, one-internal-low-hole-sharp.md, and one-fullheight-source-hole-sharp.md.

## 1. Common geometric structure

All low ordinary one-column labels L_d=(d,0), 0<=d<=b, are present, including U=L_b=A_0.

If Q_d=(d,1) is present, Q_d,L_d,L_{d-1} is an actual cup because its first-edge cap maximum is 1 (unique difference cell (2,1)). Hence L_d->L_{d-1} is B. All such edges occur except the potentially unforced d=t edge.

For t>=2, that remaining edge is also B. Indeed Q_{t-1} is present and gives the B-edge L_{t-1}->L_{t-2}. Were L_t->L_{t-1} C, their consecutive C-B turn would be an ordinary cup of length 2 starting L_t, contrary to its one-column ordinary type in S. Thus the entire L_b,...,L_0 is an actual B cap of length b for t>=2 (including t=b, since b>=2).

For t=1, all ladder edges except L_1->L_0 are B. The full one-column ladder remains an ordinary cap of length b because every turn starts at an ordinary one-column label with cup maximum <=1. In particular c(L_0)=b+1 in every branch.

All other L_d except possibly L_t (if t<b) and U (if t=b) are also in R:
- for 2<=d<b, d!=t, the canonical prefix A_d->L_d is intact, since its vertical column has second height d>=2 and its horizontal row has first d!=t;
- for d=1, if t>1, use the intact alternate b-edge cap from A_2 to L_1: descend first column with second height2, double-drop (2,2)->(1,1), then (1,1)->(1,0). Its exact cup ranks 1, then 1-or-2, then2 are nondecreasing. If b=2 and A_2 present, the initial vertical phase is empty; the construction remains valid.
- for U when t<b the source chain A_b,...,A_0 is intact, ordinary cap length b with all cup ranks2, giving c(U)=b+1.

Thus there are at least b known row labels in every case. Every R label is non-wide and has a distinct actual B-height, and its low ordinary outgoing type is necessarily one-column. Therefore R has b or b+1 labels, consisting of the known L_d and possibly the one exceptional L_t or U.

For any present source A_k, its descending chain of earlier present A types has ordinary cap length b-k-z_k, where z_k=1 if t=b and k=0 (the missing A_1 above it), and 0 for the positive sources used below. Whenever its final source is actual wide, that cap is all B.

For an ordinary good target d>=2,d!=t, its prefix begins A_d, with actual height at least d-1 even if the unforced last-edge case t=1 occurs (the partial B ladder provides this). Thus the source effective index d<=h+1. For d=1 when t>1, its B edge to L0 is forced by Q1, so h>=1, and the alternate source A2 has effective index2<=h+1. For t=b and d>=1, the full B ladder gives h>=d and the same budgets.

## 2. The punctured-low-grid replacement for L0 when |R|=b

Use punctured-low-grid-P0-prefix.md. Since |S|=M-1 and |R|=b, the hybrid positive-second-column census has no vacancies; deleting all R and high labels fixes all remaining incoming ideals. The resulting N=S minus R is saturated for cap budget b-1 edges and cup budget2. Its actual B ladder ends with prescribed last-edge ranks (2,b-1); append L0, the globally last x label in S, with a forced cap turn. This gives an actual b-edge low cap prefix to L0 avoiding every other R label, from ordinary A_0 or A_1.

When t<b, U=A_0 is in R, so the source is necessarily A_1, which is present. Its effective index1<=h(L0)+1. When t=b, A_1 is missing, so the source is necessarily U=A_0. In that case it avoids every other R label, and its effective index 0+z_0=1<=h(L0)+1. If this U is actually wide, the incoming source chain has Bcap length b-1.

These are actual alternative paths despite the damaged naive column-1 nested route.

## 3. Internal vacancy t<b and |R|=b

The known L_d except L_t comprise R, including U.

* If U has actual Bheight b, it is a non-wide fullheight anchor before/below every high point. Every matched low height h<b now has an available cap prefix avoiding U: d>=1,d!=t by the common construction, d0 by section 2. Their source budgets hold. Consequently all matched complete high columns are excluded by actual anchor lower-cup insertion. The b row heights include b and miss at most one h<b; no high extra height b is possible. At least b-1 high vacancies suffice.

* If U has actual Bheight b-1, this is possible only at t=1 because t>=2 forced the full B ladder. Then U is first in R and R has b labels, so their distinct heights are exactly 0,...,b-1. Here all h<b have a matching low target. Every target has its chosen b-edge prefix, including d0 from A1 in section 2, and d>=2 canonical (d1 is the exceptional absent-from-R label). If a high fullheight b non-wide V exists, it is the anchor before/below every complete column's top endpoint, and eliminates them all, paying its one extra label and the one low deficiency. If there is no high V, use paired-complete-column-conflict.md on any two complete columns: all chosen sources have distinct indices in the same order as target heights, their effective budgets hold, and the upper cap's prefix contains no other source of first height b. (For the lower d0 prefix, only the fact it starts at A1 is needed; the upper prefix is canonical and avoids A1.) Thus at most one complete column exists, enough.

This covers every internal t<b branch with |R|=b.

## 4. Fullheight A1 vacancy t=b

Here the entire B ladder is genuine, so U=L_b has actual Bheight b. All L_d for d<b are in R by section 1 and L0 by the one-column cap. If U also belongs to R, then R has b+1 labels, all non-wide, and their actual heights are exactly d. U is a low fullheight anchor; every d>=1 has an available prefix avoiding U with effective source budget (d1 uses A2 alternate, d>=2 canonical). Thus all corresponding complete columns are eliminated. Only height0 may possibly complete, and with no high extra b that is enough.

If U does not belong to R, R consists precisely L_0,...,L_{b-1}. Use the N-prefix of section 2 for L0, which starts at U=A0 and avoids all other R. Its effective index is1.

- If U is non-wide, U itself is a low fullheight anchor. It precedes/below all high labels as usual. All R heights are exactly0,...,b-1; eliminate every d>=1 by the other prefixes (none uses U). Only d0 can remain complete; no high extra b.
- If U is wide and there is a high non-wide fullheight V, all R heights equal d because V already occupies the unique non-wide b type. V is before/below each complete column's top endpoint. All prefixes including the alternative U->L0 avoid V and meet the source budget; when U is used its incoming cap has length b-1 and is all B, giving prescribed cap(U,V)<=1 in the anchor argument. Thus all b complete columns are eliminated, paying low deficiency plus high extra.
- If U is wide and a low non-wide fullheight W exists, it must lie in R (no C outgoing and no Bcup2 force ordinary low outgoing one-column). This W is before/below all high labels. Every matching prefix avoids W: d>=1 paths use only their own one-column target, and the U->L0 N-path avoids every other R label. Again all matched complete columns are excluded; only the missing actual R height h<b may remain complete, enough.
- If U is wide and there is no non-wide fullheight b label, all R heights equal d. Use the alternative U=A0 source for d0 (known wide, effective index1) and other low prefixes for d>=1. The paired lemma excludes two complete columns, resolving the possible d1/d2 source collision by choosing the higher alternate A3 prefix (when such distinct targets exist b>=3 and A3 is present). Its effective budget remains <=higher h+1. There is no high extra b; at most one complete column is enough.

This proves the entire A1 unique-vacancy case.

## 5. Count and remaining case

When no high height-b label occurs, eliminating all but at most one complete h<b column gives at least b-1 high vacancies and hence at most b(K-b-2)+1 high labels. Adding M-1 low labels gives target. When a high height-b label occurs, all b columns have vacancies, paying that extra label as well.

The only remaining unique low-hole family is Q_t=(t,1) with t<b and |R|=b+1. Here all L_d lie in R and form an actual B ladder; U is non-wide fullheight, all actual heights h_d=d, and every good matching d>=1 except t is already eliminated by the canonical/alternate prefix with U anchor. Only height0 and height t may potentially both be complete. The smaller nonrow stock has one remaining vacancy rather than full saturation, so the N-prefix lemma of section 2 cannot simply be reused. One needs a real route giving a positive-index low cap prefix to L_t (or to a low C predecessor of its first high point), or a cap prefix to L0 avoiding U with the source budget. This is recorded as open, not automatically compensated.
