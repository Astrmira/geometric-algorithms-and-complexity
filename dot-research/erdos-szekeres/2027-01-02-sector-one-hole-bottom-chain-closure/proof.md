# Single nonouter vacancy: the ordinary row-variation duplicate chain has at most one duplicated type

This is a new exact refinement of sector-one-vacancy-duplicate-chain and sector-global-outer-vacancy-tax. Under the same GP d1 extra-cap sector bounds, if precisely one full outgoing type is absent and there is any overage, it must involve a nonouter source/sink hole and the single exceptional plateau-lowered duplicate type together with one ordinary row-variation duplicate. This packet excludes two distinct ordinary row-variation duplicates, including arbitrarily large separation of their varying width values. It does not yet exclude the exceptional paired residual.

Use row-width notation. Bounds: Xcup≤a, Ycup≤b, whole Xcap≤b+1, convex size≤K=a+b, a,b≥2. A B edge rank belongs to the outgoing ideal difference; the preceding rank's cup coordinate must exceed the following rank if the turn is cup, and its cap coordinate must exceed the following if the turn is cap. All C-chains are strict caps. Full-width labels have no C incoming, full-height labels no C outgoing. Same-type duplicates are C-related, and by the previous one-hole reduction all duplicated classes in a nonouter-hole case have size exactly two. Denote their labels p_D<q_D.

## 1. Nonouter source hole: ordinary varying-bottom-width candidates

Suppose the missing type is M=(a,t,d_3,...,d_(b−1),0). (For b=2, M=(a,0) and take t=0 with no row-2 tail.) All other full types are present. Consider ordinary candidate small D_h=(h,t,d_3,...,d_(b−1),0) with t≤h≤a−1, i.e. varying only the bottom width, as in the earlier candidate-chain theorem. Write W_h for the outer type with own inner D_h:
    W_h=(a,h+1,t+1,d_3+1,...,d_(b−1)+1).
Let A_h be the full-width type immediately before missing M on its own-inner source cap spine:
    A_h=(a,h+1,d_3,...,d_(b−1),0)
if b≥3, and A_h=W_h if b=2. All W_h,A_h are occupied (M has row2=t at b≥3 and no row2 at b=2). For b≥3 there is a true B-cap prefix of length b−2 from W_h to A_h, removing rows b,...,3; all its nonendpoint types retain row2=h+1>t, so none is the missing M. The last edge of this prefix has outgoing cup rank at most h_3=t+1. For b=2 there is no prefix edge and no turn condition to check.

**Common short cap lemma.** For ANY such h and ANY occupied D_r label p, there is a whole cap of b−1 edges W_h→A_h→p. This also holds if h>r, when the original full source interlacing might fail. The reason is that A_h contains D_r, and has full width a, so precedes p (reverse B contradicts inclusion, reverse C would target full width). If the final edge is B, its rank pair belongs either to row1 with cup coordinate≥r+1≥t+1, or to row2 with coordinate≥t+1. The previous prefix rank is at most t+1, forcing a cap turn. For b=2 no previous turn is needed. If final edge C, it automatically turns cap after a positive prefix. This uses the merged missing interval and avoids imposing the unneeded interlacing at the skipped boundary.

Suppose two ordinary types D_r,D_s are duplicated, r<s. All their canonical sink spines are occupied since the sole hole is source-nonouter. Write p_r<q_r and p_s<q_s for their actual classes.

### Step 1: force the low row-2 rank on A_r→p_s

A_s strictly contains A_r (only extra row2 cells). Both have full width a, so A_s→A_r is a B edge with exact rank in row2, cup coordinate in [r+2,s+1], which prepends to the B-cap prefix W_s→A_s by a cap turn (previous cup rank≤t+1≤r+1). For b=2 the edge simply starts the prefix at W_s.

The actual edge A_r→p_s is forward because A_r contains D_s and is full width. If it is C, the chain W_s→...→A_s→A_r→p_s is a whole cap of b edges. If it is B with its rank in row1 of the difference A_r\\D_s, its cup coordinate is at least s+1, and at most s+1 because p_s has outgoing Bcup maximum s and prepending a B edge increases it by at most one. Thus it is exactly s+1, no less than the rank of A_s→A_r, so the same chain is a cap of b edges. In either case append the negative p_s→q_s, still cap by d1. Its length b+1 forces q_s to have no C outgoing, as otherwise an additional C edge violates the whole-cap bound. The full sink cup from W_s to q_s then gives convex K+1, contradiction.

Hence A_r→p_s is B with row2 rank, necessarily cup coordinate ≤r+1.

### Step 2: force p_r before p_s, then use an interlaced intermediate outer

If p_s precedes p_r, their pair is either C or B. If B, its rank is in the single bottom-row strip D_s\\D_r, with cup coordinate≥r+1. The low-rank conclusion of Step 1 therefore forces a cap turn after A_r→p_s. If C, the turn after that B edge is automatically cap. Use the common short cap W_r→A_r→p_s (length b−1), append p_s→p_r (cap turn), then append C p_r→q_r (negative cap turn, or d1 if preceding C). This gives b+1 edges to q_r, which must be a true sink. The full cup from W_r to q_r gives convex K+1, contradiction.

Thus p_r precedes p_s. Since D_r strictly smaller than D_s, a B edge p_r→p_s would have an empty outgoing rank difference; hence p_r→p_s is C. Choose the occupied W_(s−1), whose inner type differs from D_s by exactly one bottom-row cell. It is simultaneously interlaced with D_s (one-cell deletion), so its full sink cup path to q_s is available if q_s is a sink. By the common short cap lemma W_(s−1)→p_r is a cap of b−1 edges regardless of its bottom width. Append the two C edges p_r→p_s→q_s, yielding b+1; thus q_s is a sink. Append no other edge: the full a-cup from that same W_(s−1) to q_s makes a convex K+1. Final contradiction.

Therefore at most one ordinary row-variation small type can be duplicated for a sole source hole, without restrictions on the widths' separation, initial coordinate directions, or whether class endpoints themselves have other C edges.

## 2. Nonouter sink hole: transposed ordinary candidates

Now the sole hole is a nonouter full-height sink type. Use transposed row-height coordinates: the role of a,b in the following shape descriptions is interchanged (the physical whole cap bound is NOT swapped). Ordinary candidates D_h vary only their transposed bottom width h≥t, equivalently their original first-column height. W_h is the shifted outer with inner D_h. B_h denotes the penultimate full-height type in its sink cup spine before the missing M (the transpose counterpart of A_h above), and equals W_h when a=2. The cup prefix W_h→B_h has a−2 B edges, with last cap rank≤t+1 when present.

All duplicated classes p_h<q_h have a full b-cap spine from W_h (no source holes), so q_h is a true sink by the extra whole-cap bound. For any occupied D_r sink endpoint q, the same transposed merged-interval argument gives a **true B-cup** of a−1 edges W_h→B_h→q for any h. In particular B_h has full height b, q has no C outgoing, and B_h contains D_r, so the final edge is necessarily B, correctly forward, with cap rank≥t+1; it turns cup after the prefix.

Suppose D_r<D_s duplicated. Both q_s,q_r are sinks, hence B-related; inclusion forces q_s before q_r. B_s→B_r is an actual B edge whose transposed cup coordinate (original cap rank) lies in [r+2,s+1] and original cup rank is 2, since the difference is only in transposed row2. It extends the W_s→B_s prefix by cup.

Consider B_r→q_s, necessarily B in forward direction. Its rank either lies in transposed row1 with cap coordinate≥s+1, hence exactly s+1 by outgoing Bcap maximum s of q_s, or transposed row2 with cap coordinate≤r+1. In the former case B_s→B_r→q_s turns cup, by previous cap rank≤s+1; the resulting full a-cup from W_s joins its full b-cap to p_s followed by C p_s→q_s to produce K+1. Thus only the low row2 case remains. The B edge q_s→q_r has cap coordinate≥r+1, since their difference lies in the transposed bottom row. This forces a cup turn after B_r→q_s. Prepend the short cup W_r→B_r→q_s of a−1 edges, append q_s→q_r, giving full a-cup W_r→q_r; its full cap W_r→p_r plus C p_r→q_r supplies the K+1 contradiction.

Hence there cannot be two ordinary transposed row-variation duplicates for a sole sink hole either. No bound on the ordinary cap in the Y view is assumed; the whole-X-cap bound was used exactly to ensure every q_h is a sink.

## 3. Remaining exceptional plateau pair, and additional source-order restriction

Combining with the one-vacancy candidate-chain theorem and the complete closure for outer/small holes, any one-hole overage in the entire stock must have exactly two distinct duplicated small types: one ordinary row-variation type and the single exceptional plateau-lowered candidate, with each multiplicity two. This remains unclosed.

For a source hole we can additionally force the orientation between first labels of this exceptional pair. Let missing M have initial run m_2=...=m_j=t≥1, j≥2, with m_(j+1)<t. Exceptional D_* has its first j row widths t−1 and the fixed remaining tail. Ordinary D_s has bottom width s≥t, rows2..j equal t, same remaining tail. Suppose both duplicated with first points p_*,p_s and last q_s. If p_* precedes p_s, their pair must be C by reverse inclusion. Choose an occupied outer W' whose inner w is D_* except bottom width raised to s−1. (When s=t, w=D_*.) This w is a valid ideal.

If s=t, its source cap to p_* is the ordinary short cap b−1 skipping sole M. If s>t, all source interlacing inequalities for D_* hold except the one between rows2 and1, because h_2=s>d^*_1+1=t. Skip the intermediate slot S_1 (merge these two row-removal blocks); the resulting remaining edge blocks have the required nondecreasing cup-coordinate intervals, since rows≥3 have their original own-inner widths. None of the retained source slots equals M: for j'≥2 the retained row2 width is s>t, whereas M has row2=t. The skipped S_1 itself is immaterial. This yields an actual cap of b−1 edges W'→p_* using full-width intermediates and the possible final negative-edge rule.

On the other hand w is sink-interlaced with D_s. In column heights, columns≤t−1 retain the exceptional type's heights, at least the next column of D_s; col t of D_s has height j while w has height one if s>t (or zero if s=t), enough for the next column height (one or zero); all further cols up to s−1 have height one and last new col s is absent in w. This is precisely e_(u+1)(D_s)≤height_w(u)≤e_u(D_s). All sink slots are occupied because the hole is source-nonouter. Appending the presumed C p_*→p_s and C p_s→q_s to the short cap from W' gives b+1, forcing q_s sink, hence its full a-cup from W' exists. Convex K+1 contradiction. Therefore **p_s precedes p_***. Their pair can still be B or C and this orientation fact alone does not close the residual.

## 4. Scope and native replay

The proof employs actual rank-difference and slope-turn constraints, not just counting or independent vacancy incidence. Its common-short-cap observation permits noninterlaced endpoints exactly because the violated interval lies at the skipped boundary. The native code exhausts arbitrary a,b and r<s shape/rank inequalities in small dimensions, including all boundary cases a=2 or b=2, verifies the exceptional raised-bottom outer source and sink interval assertions, and independently checks the constituent mixed-spine turn facts on the prior actual GP bank where their types and labels are present. No one-hole overage stock is asserted to exist.

The general one-hole conclusion now lacks only the exceptional plateau pair (for source or sink holes). This is meaningful narrowing, not a claim that the original exact sector bound has been solved.
