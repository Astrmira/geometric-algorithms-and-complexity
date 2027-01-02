# A single actual earliest top replaces all C-out-source K-only ports

This complementary deletion theorem uses the actual common endpoint of K-only port suffixes; it does not require a minimum vertex cover. Work at zero slack K=b+2 and use the actual source/eligible-port graph of the preceding notes.

Let q be the earliest original cap-rank-K label. A K-only port is an incoming I=(r,1) point with a genuine outgoing ordinary cap of b edges and h<b-1 (h=b is impossible by the incoming cup2/Bcap prepend argument). Let Q be the set of K-only ports having at least one incident K-cap source with an actual C successor. Every port in Q has **all** its genuine b-edge ordinary suffix caps ending at exactly q: prepend its designated C-out-source neighbor to any of those suffixes, obtaining a real K-cap. By the fixed initial bank/source theorem, a K-cap whose source has a C successor cannot end at any later top. This proof fixes the endpoint of every actual suffix, including ones that yield K-caps from other fullheight or suffix-minimum source neighbors.

In particular every one of the previously defined double-row K-only ports belongs to Q. No high port belongs to Q, since such a suffix would start at a cap-rank-K label and end at the earliest cap-rank-K label later in x, impossible.

Form the simple deletion consisting of the first label, all mandatory mixed roots and all eligible T1 ports. Its low-row count is b+1+d2-e0, where d2 is the number of double rows (mixed A_r plus K-only P_r) and e0 the number of completely empty selected low rows. There may be one high eligible port, indicated by h1 in {0,1}, and no high mixed root.

Now restore every port of Q rather than deleting it, and delete q once if Q is nonempty. The restored ports are K-only, so they are neither B-ports nor mandatory mixed roots. Every maximum pure or mixed rotated cup remains hit. Any maximum ordinary cap from the first source is hit directly; any from another source has an eligible second label; if that label is restored, its actual suffix ends at q and the original cap is still hit there. Thus the endpoint substitution really kills all maximum chains, without choosing a favorite witness in a port's suffix family.

Let l be the number of low non-double Q-ports. If Q is nonempty, restoring all of it removes exactly d2+l selected labels. The cost of inserting q is at most one, and may be zero if q was already selected. Therefore the new deletion size is at most

    b+1 - e0 - l + h1 + 1[q not already selected].           (2)

When the no-high-fullheight hypothesis holds, any high eligible port is necessarily q. For a later high Kport p the equal-cap-rank row edge q->p is L and prepends its actual b-edge ordinary cap to give a K-cap starting at the original top, contradicting the actual touching/source theorem. For a later high Bport p the same true L edge prepends its (b-1)-edge Bcap and gives h(q)=b, the excluded high fullheight. Hence if h1=1, q is already selected (and q is not in Q). If h1=0, q was not selected (all other chosen labels are low). In either case the sum h1+1[q not already selected] is at most one.

Thus with no-high-fullheight and Q nonempty, the single condition

    e0 + l >= 1

suffices for the exact b+1 deletion budget. This includes any number of double rows: one unspecified empty row, or one additional non-double Q-port anywhere, pays for the single actual common endpoint. If Q consists only of double rows and there is no empty selected low row, this argument alone does not give the strict budget. A more economical hitting choice might still work when the restored caps are already hit elsewhere; no such universal assertion is made.

Equation (2) also remains valid without the no-high-fullheight hypothesis, with its displayed actual high and q costs and no automatic simplification.

The proof supplies another complete sufficient subfamily of the central induction step and is independent of any matching deficiency conjecture. It does not assert that every port's suffix ends at the first top, nor that every fullheight K-cap source has a C successor (the opposite holds).
