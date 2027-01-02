# Non-first top endpoints force one fixed initial wide bank of possible sources

This is an unrestricted structural theorem for every actual sector stock with true convex maximum at most K. It applies particularly to the remaining single-chord case with multiple top labels. It sharply restricts the relevant K-cap sources without requiring a low-grid vacancy hypothesis.

Use the actual sector definitions. Let q1 denote the earliest top label (c(q1)=K). Let I be the maximal initial x-prefix consisting of wide labels each of which lies below every later label of the full stock. Its labels are all actual B-comparable to one another and to every later label. If I is nonempty or empty but its complement nonempty, let v be the unique minimum-y label of P minus I.

By maximality, v is non-wide. Indeed if that minimum were wide, it could not have an earlier label within the complement (such a label would have a C edge into the minimum and prepend to its Bcup2). It would thus be the first remaining x label and below every later label, extending the bank I, a contradiction.

## 1. Every source of a K-cap to a non-first top is a suffix minimum

Let a K-cap C start at s and end at a top q distinct from q1. By the touching/source-order result, s precedes all top labels. The top row is B and non-wide, so q1 precedes and is below q.

If s lay above q1, triangle s,q1,q would be a C-B lower cup for C, giving K+1 convex points (if q1 already internal, contradict strict cap subsequences). Thus s is below q1 and below q. In particular s->q is B.

Now suppose s has any C successor w. If w occurs before q, triangle s,w,q is C-B cup and gives the same lower-vertex contradiction. If w occurs after q, it is below s and hence below q, so q->w is C. This is impossible because appending a C edge to a K-cap increases ordinary cap rank beyond K. Equality w=q is impossible as q above s.

Thus s has **no C outgoing anywhere in the full P**: it is the minimum-y label of its entire x-suffix.

## 2. All its B predecessors are wide, and its location is I or v

For any earlier point a below s, its edge to s is B. Write z for the second vertex of the actual K-cap starting at s. Since s has no C outgoing, s->z is B. The turn a,s,z must be cup; otherwise prepend a to the K-cap to exceed K. Thus a starts an actual B-only cup2 and is wide.

The B predecessors of s form an initial contiguous prefix: if an earlier label a above s were followed by a later predecessor a' below s, the edge a->a' would be C into the wide a', impossible. Every such predecessor lies below all other labels thereafter: its fellow wide predecessors are increasing in y (wide labels have no C incoming); other predecessors are above s; and all successors of s are above s.

If s is wide, every earlier label lies below it, so the whole prefix up to and including s consists of wide suffix-minimum labels. Therefore s belongs to the fixed maximal bank I.

If s is non-wide, its B-predecessor prefix is exactly I. It cannot extend farther because either the next label before s is above s (not a suffix minimum), or the next label is non-wide s itself. Thus every complement label other than s is above s, and s=v.

**Conclusion:** every actual source of every K-cap ending at any top label other than the earliest q1 belongs to the same fixed set

    I union {v}.

This is not just a set of possible low-prefix types: all actual K-cap sources of these endpoints satisfy it, independently of which cap is chosen.

## 3. The remainder rank deficit

Put T=P minus (I union {v}), and let r=|I|. By construction I is an initial bank of wide labels, all below every label of P minus I. The label v is the non-wide minimum-y of that remainder.

The already proved non-wide-minimum deletion lemma gives ordinary capmax(T)<=K-1 and Bcap max(T)<=b-1: every K-cap of P minus I must contain its non-wide global minimum v, and every b-edge Bcap must likewise contain v.

Moreover **all actual outgoing B-only ranks of every T label are unchanged by this deletion**. The bank labels precede every T label, and v, if it follows one, is lower in y and hence not reachable by a B edge. A B-only cup or cap starting at any T label cannot use either the bank or v. Thus its outgoing Bcap height, wide/non-wide status and full B ideal are the same in T and P. In particular any actual fullheight b label in P lies in I or is v; a non-wide such label, if any, can only be v.

For counting T, its low ordinary prefix-rank stock {c_T<=b} has ordinary cap bound b-1 edges and cup bound two, hence size <=binomial(b+1,2). Its higher rows c_T=b+1,...,K-1 contain no wide labels (a wide label's incoming maximal cap would be all B and have at most b-1 edges); each equal-c row is therefore a Bcap of <=b vertices. Thus

    |T| <= binomial(b+1,2)+b(K-b-1)=F_b(K)-1.

If one supposes |P|>F_b(K), writing d=F_b(K)-1-|T| gives the exact necessary inequality d<r.

Consequently the direct sharp problem may be reformulated as the real compensation of this initial wide bank from the rank deficit of T, with the additional strong source restriction in sections 1–2: only the earliest top label can have a K-cap source outside the bank and its complement minimum.

## Scope

No conclusion that d>=r in the general bank geometry is claimed. The additional source restriction, and preservation of all outgoing B ranks of T, are complete theorems. T need not have no wide labels; one cannot use the older common-small or complete-first-column theorem without checking those extra hypotheses. The result provides a stricter actual bank-based residual problem rather than assuming away general one-edge lower hulls.
