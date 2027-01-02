# Global row-or-column dyadic Hall conjecture is false: a seven-point single-demand obstruction and an arbitrary-size family

Status: **false as a universal certificate conjecture**. The exact finite flow characterization and its implication to the original weighted inequality remain valid. The weighted no-four-cap inequality W<=D+1 itself is not disproved. The construction exposes why a certificate must admit transfers coupling different actual rows and different absolute columns (not only a natural column deadline, or even unrestricted time in one row/column).

## 1. Small exact fixture

Take the seven integer GP points

    P=((0,0),(1,1),(2,4),(3,-8),(4,-5),(5,1250),(6,1000000)).
    E=(1,1,2,2,3,3,4)
    t=(1,1,2,1,1,1,1)
    D=3, F=D+t-E.

The exact pair cup/cap ranks and backward recurrence verify all legality and no-four-cap. States are

    lambda=(0,0,0,1,2,3,4)
    e=(0,1,2,1,2,3,4).

All regular rows 0,1,2 have tight zero anchors. Tail consists of the final two points of fee one, so W_tail=1 and global grid reserve g=0. Regular row zero contains weights 1/2,1/2,1/4 at offsets 0,1,2. Their dyadic slot baselines are 1/2,1/4,1/8. Thus exact red bonus at (row 0, absolute column 1) demands 1/4. Entire row-zero slack consists only of vacant offsets>=3 and is 1/8. Column one has only regular slots row0 and row1; row1's tight fee-one zero-offset anchor occupies its entire baseline 1/2, so no additional column-one slack exists.

Choose the **single demand** X={(0,1)}, row set R={0}, column set C={1}. Its complete allowed row-or-column neighbor capacity plus tail reserve is 1/8, strictly less than demand 1/4. The exact min-cut deficiency is at least 1/8 (indeed the replay returns this single-demand witness). This is minimal cardinality of a Hall demand set, not a claim that seven is the smallest possible actual stock globally. It is the smallest concrete actual stock we have found.

Actual stock total weight is 13/4=3.25<4=D+1. Thus the original theorem is safe. The excess source-row bonus is repayable only by capacity outside its row and column: for instance unused capacities in later sparse regular rows, while tail g is exhausted.

## 2. All-size construction and exact obstruction

Use the sharp-tight-anchor-gap construction with n>=2 and R=n+1:

    h0,a_i=(i,i^2), i=0,...,n;
    h_r=(n+r,r^2-R^2), r=1,...,R-1;
    q=(n+R,10(n+R)^3).

Its full actual legality and states were proved in the sharp gap packet. Set D=R, E_h0=t_h0=1, E_ai=t_ai=i, E_hr=r+1,t_hr=1, E_q=R,t_q=1. In particular every h_r up to R-1 is tight zero, source row zero has exact a_i at offsets i (mass 2^-i), and q is the lone tail point of fee one at state R. All old turns ending in q are cup.

Append another integer point q' on the right, y so high that every old pair followed by q' cups. For example at x=n+R+1 take y=100(n+R+1)y_q. Keep D unchanged and all old labels, set E_q'=R+1, t_q'=1 (hence F_q'=0). This creates no four-cap and remains GP. Old outgoing cap ranks are unchanged, except q now has rank one (F_q=1 is already sufficient). Any cup path from an old i to q' can include q just before q': if it skipped q, insert q and both resulting turns cup since all old turns into q and q' cup. Consequently U_iq'=U_iq+1<=R-S_i+1, while C_iq'=1, so all new pair inequalities hold. The new individual cup rank is at most R+1 and cap rank zero. Old pair legality/ranks are unchanged.

The new outgoing recurrence term for any old vertex with a predecessor is cup to q' and A_(*,q')-1=R, which cannot lower any old e or lambda (old E<=R). The same holds for singleton terms. The old q remains state lambda=e=R; new q' has lambda=e=R+1. Thus the genuine tail is precisely two fee-one points, with g=0. All regular states are unchanged.

For any n>=2, source row zero is fully occupied at offsets 0,...,n, with h0 tight fee1 and exact a_i fee i. Its only slack is the vacant suffix d>n, total

    sum_{d>n}2^(-d-1)=2^(-n-1).

A single demand (0,1) is 1/4; column one has no other slack because h1 at row1 occupies capacity1/2 and no regular later row has a valid slot in column1. Therefore the Hall obstruction deficit is exactly

    1/4 - 2^(-n-1) > 0,

approaching 1/4. Every family member has tight zero anchors in all regular rows and no late barrier ambiguity. The original inequality remains strict: W_regular=3/2-2^-n+n/2, W_tail=1, total=5/2+n/2-2^-n<=n+2=D+1. The classical finite grid Hall conditions are false on this entire actual family.

## 3. What compensation an improved network must permit

For this family, the row-zero exact bonus at offset one must use slack at a slot with both row>0 and absolute column>1 (all same-row/column/tail g capacities have already been bounded). The exact native barrier proof has that capacity available: a_i cup bank generates B=n, later ordinary anchors are sparse and their row deficit repays the exponentially declining potential. An example of the required coupling is row1 slot at absolute column2 (vacant, beta_(1,2)=1/4), not in the failed demand's row or column. A network that permits a diagonal step from source (0,1) to future (1,2) could repair this particular cut, but no universal validity of such an enlarged graph is asserted here. Any proposed universality should again be examined by exact Hall cuts to avoid false claims.

The global row-or-column flow remains a valid exact *sufficient* certificate when feasible. Its earlier random/table passes do not override this direct actual counterexample, and its universal conjecture is withdrawn.

## 4. Exact replay

Native-compatible verify.js recomputes all true GP/no4cap endpoint ranks, label conditions, backward states, finite grid max-flow and exact min-cut witnesses for n=2,...,40. All 39 actual members fail grid flow; the program independently asserts the displayed one-demand cut (row0,column1) with exact tail g=0, source slack 2^(-n-1) and demand1/4. verified.json gives counters and exact cuts; fixtures-01.json and fixtures-02.json preserve actual coordinates/labels/states. For n=2, common scale256 gives demand64, allowed supply32, strict deficiency32. No numerical approximation or conjectural geometry is used.
