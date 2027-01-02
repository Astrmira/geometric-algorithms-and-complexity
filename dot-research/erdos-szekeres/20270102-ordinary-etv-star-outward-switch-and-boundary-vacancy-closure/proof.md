# Closing all outward mixed adjacent switches in the same-cut star

Supplement to the star adjacent-hole block repair and vacancy transport theorem. This eliminates the outward mixed sign case, including both endpoint cuts, by genuine rank-spine exchange. It uses the same architecture and does not close the degenerate inward case.

## Setting

Keep the fixed actual central double D, complete column boundary, no convex p+q polygon, all missing row types on D's canonical path, and one actual same-cut helper at each hole (the only possible count-obstructing census d=h+1 from the preceding theorem). Each helper has exactly its own one missing row type.

Consider two adjacent missing cuts v,v+1 of D, with OUTWARD signs: low helper E increases row v from s=D_v to s_e>s, and high helper F decreases row v+1 from t=D_{v+1} to t_f<t. Always t_f≥D_{v+2}, s_e<W_{D,v}, and t≤s.

Let R=A_{v+2}(F) be the chosen upper substitute for layer v+1, and L=A_{v−1}(E) the chosen lower substitute for layer v. These are actual and R properly contains L. Their difference consists of three nonempty rank strips:

* LOW (row v+2), U∈[D_{v+2}+1,t_f+1];
* MIDDLE (row v+1), U∈[t+1,s+1];
* HIGH (row v), U∈[s_e+1,W_{D,v}].

MIDDLE gives precisely the original allowed slot I_{v+1}(D), so it combines with all other block repairs. We prove: LOW/HIGH are impossible when the needed newly defined boundary labels are actual, and at the only exceptional endpoints they force a genuinely missing middle type. In particular if m=0, every outward adjacent switch MUST use MIDDLE.

Define mixed inner ideal G by changing D's row v to s_e and row v+1 to t_f. It is valid, and incomparable to D. Thus as in the preceding theorem, G (and every below used mixed intermediate incomparable to D) supports NO row hole; all its canonical intermediate row labels are occupied. Its inner/outer preimages need not both be occupied (indeed they cannot both be), and we carefully handle endpoints where one is needed.

## 1. LOW branch, v≥2

Repair the high helper F, from its canonical predecessor R=A_{v+2}(F) to its next available row layer A_{v−1}(F), using the following three edges:

R → L → A_{v−1}(G) → A_{v−1}(F).

The first is the actual LOW rank edge. The second is proper inclusion differing only in row v+1, with U in [t_f+1,t]. The third is proper inclusion differing only in row v, with U in [s+1,s_e]. The successive intervals are nondecreasing and individually lie in I_{v+2}(F),I_{v+1}(F),I_v(F), respectively. Thus this path fits the original prefix and suffix of F's canonical row chain and repairs its sole missing row type (cut v+1). The intermediate A_{v−1}(G) is a present row-boundary label when v≥2 (it supports no hole because G is incomparable to D). Hence a forbidden complete q-cap and p-cup. LOW is impossible.

The exact same proof works at v=1 if the inner G=A_0(G) is present.

## 2. HIGH branch, v+1≤q−2

Repair the low helper E using three edges

A_{v+2}(E) → A_{v+2}(G) → R → L=A_{v−1}(E).

The first proper inclusion differs only in row v+2 with U∈[t_f+2,t+1]; the second in row v+1 with U∈[s+2,s_e+1]; the last is the actual HIGH edge with U≥s_e+1. These are nondecreasing and individually lie in I_{v+2}(E),I_{v+1}(E),I_v(E). They replace the three original slots and repair E's sole missing cut v. The intermediate A_{v+2}(G) is an occupied row-boundary type whenever v+2≤q−1. Thus forbidden.

The same proof works at v+1=q−1 if outer W_G=A_q(G) is present.

## 3. LOW at the top cut v=1

Suppose the actual switch R→L is LOW, with L=E (v=1), and no genuinely missing middle types (m=0). If G is inner-present, Section1 already repairs F. Thus G must be outer-only.

For each integer w∈[t_f,t−1], define G_w by changing D's row1 to s_e and row2 to w. These are valid interior ideals incomparable to D, so all their boundary spines are occupied. They are a strict ascending unit-cell chain starting at G=G_{t_f}; none can be a double. If none is genuinely missing, each has exactly one occupied preimage. The adjacent hybrid-spine theorem forbids outer-only followed by inner-only along this chain. Hence all G_w are outer-only. In particular W_{G'} is occupied for G'=G_{t−1}, which differs from E by exactly one missing cell in row2.

Write B=A_2(E), C=A_1(F). If L preceded C, their rank edge L→C (both incomparable in general) would have difference only in row2 with U∈[t_f+1,t], so the two-edge path R,L,C repairs F's missing cut2 with the original allowed intervals. Therefore no-convexity forces C before L.

Define F' to be D with row2 changed to t−1 (not necessarily an occupied inner point), and C'=A_1(F'). This is a true occupied row-boundary label: it is strictly below the missing A_1(D) (its row2 is smaller, its first row still p), is not a different A_j(D) since those at higher j strictly contain A_1(D), and all holes lie on D. If C'=C their actual order before L is known; otherwise C' strictly contains C, so C' also precedes L.

The row type H=A_3(G') is an actual label, because G' supports no row hole; when q=3 it is the already known occupied W_{G'}. H strictly contains B, and B strictly contains C'; we have C' before L just proved. The three real edges

H → B → C' → L=E

have U ranges respectively [D_3+1,t], [t,s_e+1], [s_e+1,p]. The first two follow by their pure row3 and row2 differences; the last follows since C' minus L consists only of row1 cells of column≥s_e+1. These intervals are consecutive nondecreasing, and the preceding G' canonical prefix (if nonempty) has final U≤D_3+1. Concatenate that complete prefix from W_{G'} to H (q−3 edges) and these 3 edges, giving a q-cap W_{G'}→E. As G'⊂E differs by one cell, their full column hybrid supplies the actual p-cup. Forbidden.

Thus LOW at v=1 forces a genuine missing middle among the G_w (or an immediate contradiction), not merely uncertainty of the endpoint. This argument remains valid when t_f=t−1 and the chain has a single type.

## 4. HIGH at bottom cut v+1=q−1

Suppose the actual switch R→L is HIGH, with R=W_F, and m=0. If W_G is present, Section2 repairs E. Otherwise G is inner-only.

For u∈[s+1,s_e] define G_u by changing D's rows v,v+1 to u,t_f. This is a valid unit-cell ascending chain of inner ideals incomparable to D, ending at G=G_{s_e}. No type can be a double; if none is genuinely missing, the same adjacent hybrid theorem (outer→inner forbidden) forces ALL these types inner-only, since the largest G is inner. Thus G'=G_{s+1} is an actual inner point differing from F by exactly one added cell in row v.

Let B=A_{v+1}(E), C=A_v(F). If B preceded R, the actual edge B→R would have difference only in row v+1, with U∈[s+2,s_e+1], followed by the hypothesized HIGH R→L. This repairs E's sole missing cut v. So no-convexity forces R before B.

Let E' be D with row v changed to s+1, and B'=A_{v+1}(E'). This is an actual row-boundary type: it properly contains missing A_{v+1}(D), cannot equal a different A_j(D) because v+1=q−1 is the highest boundary cut, and all holes are on D. B' is contained in B, or equal, hence R also precedes B'.

Then the genuine three edges

R=W_F → B' → C → A_{v−1}(G')

have U ranges [D_{v+2}+1,t_f+1], [t_f+1,s+2], [s+2,W_{D,v}], respectively. The first follows from R minus B' being only row v+2, the latter two from their strict one-row inclusions. Appending the complete canonical G' suffix from A_{v−1}(G') to G' (v−1 edges) gives a q-cap since v=q−2. The one-cell column splice for W_F→G' is an actual p-cup. Forbidden.

Thus HIGH at the bottom forces a genuine missing middle among these G_u (or an immediate contradiction), including the single-type chain case.

## 5. Consequence

If there is no genuinely missing middle word, all outward adjacent mixed switches have the correct rank in the original slot, by Sections1–4. Therefore the simultaneous main path proof works for arbitrary uniform blocks and outward switches. The only possible sign pattern for a star count violation (d=h+1,m=0) must now have an adjacent inward minus-plus switch. By the preceding inward-pair vacancy theorem it is the unique inverted pair, and it must satisfy the degenerate equality s_v=D_{v+1} or s_{v+1}=D_v.

In fact a further narrowing is immediate: for this inward pair, the chosen upper low-cut substitute A_{v+1}(E^v) and chosen lower high-cut substitute A_v(E^{v+1}) differ only by row v+1 widths s_v+1 and s_{v+1}. The degeneracy condition guarantees s_{v+1}≥s_v+1. If strict inequality holds, the high-layer substitute strictly contains the low one and that edge has U∈[s_v+2,s_{v+1}]⊆I_{v+1}(D), so it too joins the global cap. Thus any remaining star count violation has an adjacent inward switch with **exactly equal substitute labels** s_{v+1}=s_v+1, and either s_v=D_{v+1} or s_{v+1}=D_v. No further inference about this equality residue is made here.

## Exact controls

The standalone verifier checks 7091 outward pairs on 36 rectangles p,q=2..7, all three rank strips, both proper-inclusion repair chains, and 2,751 top and 2,751 bottom mixed-type chain states with their hybrid ranks. It also checks 16,366 degenerate inward pairs, including 9,915 exact equal-substitute cases. Eighteen literal BigInt full Pascal stocks (the low construction and its reflection) independently check forty mixed pairs, twenty actual LOW and twenty HIGH helper repairs, and 108 cap turns. These intentionally full stocks allow helper caps; the theorem excludes them in the no-convex situation. No abstract feasibility is used as real geometry.
