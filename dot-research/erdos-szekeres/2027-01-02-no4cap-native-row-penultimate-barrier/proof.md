# Complete arbitrary-fee native-row subclass by a long-range geometric barrier

Status: an actual all-size weighted subfamily is proved, distinct from the disproved unrestricted anchored-column ledger. No fixed bound on D, fee, or population is imposed. The general no-four-cap weighted conjecture remains open.

Assume every regular row y=0,...,D-1 has a tight offset-zero point h_y. Assume its remaining points are physically in the native x-gap after h_y and before h_(y+1), for y<D-1. Finally, whenever a row has any nonanchor point, require that the immediate predecessor of its last point (the row's penultimate point, possibly h_y) is tight. Other points may have arbitrary slack and arbitrary fees. The claim is W_regular<=D and hence W<=D+1.

These are genuinely stronger restrictions than merely having tight zero anchors in every row. The eleven-point counterexample to the natural column-interval ledger has a non-tight penultimate point in row one and is not in this subclass.

## 1. Long-range geometric barrier

Let h_k,h_(k+1),...,h_l be consecutive actual zero-offset points, and let r<p be in the early gap k (allow r=h_k), with S_r=k, and actual A_rp=e_p=B. For any q in gap l>k with e_q<=B, the edge p→q must be type1 (type2 would force e_q>=e_p+1). Hence A_pq=lambda_q<=B. The turn r,p,q cannot cup, since that would require A_pq>=A_rp+1=B+1; it is cap.

Let I_q be the longest alpha-increasing chain ending at q relative to h_l. The path r,h_(k+1),...,h_l then that chain is cup: every edge entering a zero-offset point is type1 and has every successor turn cup, and the increasing chain forms a cup starting at h_l. Its length is at least l-k+I_q. Thus pair legality (with C_rq>=2 and S_r=k) gives

    E_q >= l+I_q+1.

This bound is independent of how many intervening rows there are, and unlike the previously unproved persistent-column sign assertion uses the true maximum incoming state A_rp=B. It also applies to every q with I_q<=B-l regardless of its e: if e_q>B, E_q>=e_q>=B+1>=l+I_q+1 automatically. Together with the sharp gap rank-pair inequalities, every such q has the stronger t_q>=I_q+J_q, even if q is a prefix record.

## 2. Native row supplies a barrier through its largest absolute column

All actual points in the native gap y have lambda=y. Indeed any point preceding h_(y+1) cannot have lambda>y, and a point from any earlier row would occur before its own next anchor by the hypothesis; no tail point can precede a lower-row zero anchor. Same-row edges are type2, so every triple within the row is cup. For the last point p of a row with extras, let r be the immediately preceding point, tight by hypothesis.

At p, r has the greatest incoming slope of all earlier points. Every point v before h_y satisfies v,h_y,p cup because v→h_y is type1, so its long slope to p is less than that of h_y to p. The other earlier points in this row form a cup with r,p, giving their long slopes to p strictly less than r,p. If r=h_y this already covers every earlier point. The recurrence for A_vp is monotone nondecreasing in incoming slope: each cap successor adds t_p while cup successors add zero, so increasing incoming slope can only raise the individual terms and their minimum. It follows that A_rp=e_p. With S_r=y the previous lemma provides a barrier of strength B=e_p through every subsequent native gap. Crucially, p itself need not be tight or exact; only its penultimate predecessor must be tight.

## 3. Exact exponential debt potential

Process regular rows in order. Let B_old be the greatest absolute column of all previously generated barriers (or a negative value if none), b=max(0,B_old-y), m the maximum occupied offset in row y, and M=max(b,m). If there are extras, the preceding result generates B_new=max(B_old,y+m); if there are none, no new barrier is needed and m=0. The next row therefore has b'=max(0,M-1).

Every slot with d=e-y>0 has t>=d. When 1<=d<=b and all slots 0,...,d are occupied, q at offset d has I_q=d in this native gap, so the prior barrier yields E_q>=y+d+1 and t_q>=d+1. The whole mass of occupied offsets 1,...,b is at most sum_{d=1}^b 2^(-d-1). To see this even with holes, use the first vacant offset j<=b if any. Before j, the barrier's surcharge applies; after j use merely t>=d. The mass is bounded by sum_{d=1}^{j-1}2^(-d-1)+sum_{d=j+1}^{b}2^(-d)=1/2-2^(-b), no greater than the claimed 1/2-2^(-b-1). If there is no hole the claimed sum is direct. For b=0 both are empty.

For offsets b+1,...,M use only the distinctness of slots and t>=d. There are no larger offsets. The anchor contributes at most 1/2. Hence, including b=0 and M=0,

    W_y <= 1/2 + (1/2-2^(-b-1)) + (2^(-b)-2^(-M))
         = 1 + 2^(-b-1) - 2^(-M).

Define Phi(b)=1/2-2^(-b-1), nonnegative and strictly less than 1/2. For M>=1, since b'=M-1 this yields W_y-1<=Phi(b')-Phi(b) exactly. For M=0 the row consists only of its anchor, mass<=1/2, and the same inequality holds. At row zero b=0, Phi=0. Sum through rows y=0,...,D-2 to obtain mass at most D-1+Phi(b_top)<D-1/2 (for D>=2). The actual top row y=D-1 contains only its tight zero anchor: any later same-row point would supply a type2 edge and force outgoing cap rank v>=2, contrary to S=D-1 and F=1. Thus top contributes at most 1/2. The total regular mass is <=D. The case D=1 is immediate from the top restriction; D=0 is tail only. Finally the existing tail comb gives W_tail<=1. This proves the stated all-size arbitrary-fee subclass.

## 4. Exact controls, including genuine barrier renewals

The independent native-compatible verify.js recomputes actual integer determinants, pair cup/cap ranks, legal E/F/t labels, full backward A/lambda/e states, native row membership, actual maximum incoming slope and state at every penultimate witness, each surcharge and exact scaled dyadic potential inequality. It distinguishes mere random eligible tables from targeted constructions.

The targeted families include the earlier arbitrary sharp single-gap bank, concatenations of such motifs joined by an integer affine shear L large enough that every mixed triple with points before the join and after it is cup, and fee/label changes retaining a tight penultimate point. The mixed cup property is checked directly with exact determinants. Such shear choices always exist: the slope of an edge entirely in the translated new motif has coefficient 1 in L, an edge from a strictly earlier old point into it has coefficient strictly between 0 and 1, and old-old slopes are fixed. Thus large enough L makes any required mixed turn cup.

In addition, a targeted two-bank family for n=1,...,30 forces genuinely occupied future slots under an active barrier rather than only vacant repayment gaps. Its coordinates are as follows (R=n+2, G=n+2, M=100G^3, C=10G^2, K=1000G^4). First bank h0,p_i=(i,i^2), i=0,...,n. The next bank has low points (n+1+j,-M+j^2), j=0,...,n-1, and its final high point (2n+1,K). The low-tail points are (2n+r,-M-C+(r-2)^2), r=2,...,R-1; final point (2n+R,100K(n+R)^2). First-bank E=t=max(1,i); next-bank low points E=j+2,t=j+1, high point E=n+1,t=n; low-tail E=r+1,t=1; final E=R,t=1,D=R. Exact replay verifies every family member, including true future surcharge and barrier renewal. It does not rely on a claim that arbitrary perturbations preserve legality.

Replay outputs: 1,879 random GP/no4cap integer stocks at three legal label/fee modes, plus 160 targeted constructed tables, 5,797 total. There are 1,309 eligible native-row tables, 2,865 eligible rows, 409 actual penultimate maximum-state witnesses, 435 occupied-slot long-range surcharge checks, maximum fee 30, maximum budget 32, maximum relative barrier 30. Every eligible table satisfies the exact local potential inequalities and the resulting weighted bound. These are independent controls of a fully analytic arbitrary-size theorem, not its basis.
