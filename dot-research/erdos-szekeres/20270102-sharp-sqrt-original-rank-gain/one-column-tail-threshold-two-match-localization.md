# Strengthened two-match localization: the positive-tail one-column residual has a>=2 and paired heights a,h<a

Add-only continuation of one-hole-positive-tail-threshold-and-saturated-high-vacancies.md. Keep its actual signed high-W or low-R-W overage assumptions, d2=1, non-top missing ordinary N outgoing one-column H=(a,0), zero final height h_P(L)=0, and its actual positive-tail threshold (h_P(T_(a+1))>=a+1 if a>0, or h_P(T2)>=2 if a=0).

The established theorem forces exactly two ordinary matched-complete R heights, one at exceptional e=a for a>0 or e=1 for a=0. Here we prove the residual in fact has a>=2, and its two heights are exactly a and some integer 1<=h<a.

All proofs use the preceding actual ordinary repaired maximum cap T_B to L. In particular no matched-complete R_h can occur after L at any h: the actual C edge from L appends that maximum cap of initial original source rank B and immediately qualifies, including at h=0. R0 must occur after all N if it exists, so h=0 is not matched-complete. For h>0 all matched R_h are strictly before L in this zero-final residual.

## 1. Exclude h>=a+2 for a>0 (or h>=3 when a=0)

The actual positive-tail threshold ensures every such R_h follows T_h in x-order. Its good previous T_(h-1) exists, is strictly above the missing index (or >=2 for a=0), has fixed smaller dual one-column image, and hence actual original Bheight at most h. Its fully ranked canonical maximum N cap from A_(h-1) has source rank B-h+1.

If T_(h-1) precedes R_h, this canonical prefix appends: a C edge universally appends; a B edge cannot be universally prepending (R_h's true height h would then exceed the departing T's bound h), so the B edge universally appends by no-four-cup. The resulting genuine low cap qualifies and contradicts the anchor.

Otherwise T_h<R_h<T_(h-1). The canonical maximum N cap into T_h from A_h has source rank B-h, so if its actual append succeeds it qualifies. Failure gives a real incomingcup2 witness on T_h->R_h. In this range the full **repaired** ordinary B-edge cap T_B to L still contains T_h,T_(h-1) as consecutive labels, within its initial unchanged T segment (the repair crosses from T_(a+1) to Q_a, or T2 to Q1). Insert R_h between that pair. The prior actual same-c T edge forces the turn into R_h (or it is the starting T_B), T_h->R_h supports incomingcup2 and forces the turn after it, and the reverse-c R_h->T_(h-1) edge is positive L and forces the following turn. All other cap turns are untouched. This gives a real b-edge ordinary cap ending N L, impossible.

## 2. Heights a and a+1 cannot both be matched when a>0

Suppose both p_a=R_a and p_(a+1)=R_(a+1) are matched-complete. If p_a follows T_(a-1), then p_a satisfies the certified-insertion criterion of the earlier shortened T-ladder theorem, and so does p_(a+1) by the positive-tail threshold. Two insertions are impossible by that theorem.

Otherwise p_a<T_(a-1). Same-original-c height order gives p_(a+1)<p_a, while the threshold gives T_(a+1)<p_(a+1). Thus both R points lie strictly in the missing-a gap of the actual shortened T ladder. The canonical maximum cap into T_(a+1) has source rank B-(a+1), sufficient for its full column if the actual append succeeds. On failure the edge T_(a+1)->p_(a+1) supports incomingcup2.

Use the true original shortened ladder with both R labels in the gap:

    T_B,...,T_(a+1),p_(a+1),p_a,T_(a-1),...,T0.

The turn into p_(a+1) is forced by the preceding good-good T edge (or absent at the start); its outgoing turn is cap by the failure incomingcup2 witness; the actual same-original-c p_(a+1)->p_a edge is L and forces the turn at p_a; the reverse-c edge p_a->T_(a-1) is L and preserves the next turn. All remaining turns were ordinary cap turns on the true shortened T path. We have inserted two distinct labels into its B-1-edge path, yielding b edges ending N, contradiction.

Thus for a>0 any other matched height beside a lies below a, by §1 and §2, and is at least one since h=0 is impossible. In particular a=1 is already completely excluded under the stated threshold.

## 3. Missing lowest index a=0 is also completely excluded under its threshold

The only possible two matched heights would be 1 and 2 by §1 (the exceptional e=1 and height0 impossible). Denote them p1,p2. We have T2<p2 by the threshold, p2<p1 from same-row height order, and p1<L=T1 from the zero-final maximum source argument.

The actual canonical maxcap into T2 from its fully ranked source A2 has source rank B-2, sufficient for p2's complete high column if appended. Failure supplies incomingcup2 on T2->p2. The actual shortened ladder with the two inserted labels

    T_B,...,T2,p2,p1,T1

is consequently a cap: prior good-good T edge or initial vertex, failure incomingcup2, then the same-row positive p2->p1 L forcing the last turn into T1. Its b edges end actual N T1, impossible.

The argument includes B=2, with the shortened path beginning directly at T2.

Therefore under the threshold the only remaining one-column zero-final overage family has a>=2 and exactly the pair {a,h}, 1<=h<a. Every previously proved saturation of its high vacancies remains valid. This does not itself eliminate that pair or the zero-final cases failing the positive-tail threshold.