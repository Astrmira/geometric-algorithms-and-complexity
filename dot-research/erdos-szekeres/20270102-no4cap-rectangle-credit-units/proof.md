# Rectangle-credit potential: complete mixed-unit subclass allowing oversized second-row tails

This is a new arbitrary-fee actual no-four-cap weighted theorem for the stated mixed-unit subfamily. It repairs the exact 12-point obstruction to the earlier unaugmented pair potential and allows its indefinite concatenation. It does not close the unrestricted weighted theorem.

## 1. Activated geometry and enlarged potential

A zero-anchor block is a consecutive sequence of regular rows with actual offset-zero points h_y; they need not be tight. A tight same-row edge r→p, from origin k with S_r=k, gives the actual barrier state A_rp=a and column e_p=c>=a. To use it in future rows require r native to its own row (before h_(k+1)) and p before the next unit's first zero anchor. For later row y with p before h_y and y<=a, any q there with e_q<=c has p→q type1 and A_pq=y<=a, hence r,p,q cap; the cup path r through all intervening zero anchors, then the entire row-y prefix through q, gives E_q>=y+i+1 where i is q's position after h_y. This remains true if current row points themselves physically cross later anchors. Thus a barrier with a<c is an actual rectangle: lifetime through row a, column coverage through c.

Let B be the greatest actual tight same-row barrier from earlier units (in the current block), with an activated witness whenever still relevant. Let b=max(0,B-y). Define flag sigma=1 if B>=y and an activated witness with A=B and e_p>B is available (r native, p before h_y); otherwise sigma=0. When B stays unchanged, such an active flag persists through row B. Its rectangle surcharges complete prefixes through offset b+1 rather than only b. Define

    Phi(b)=1/2-2^(-b-1),
    c(b)=2^(-b-2),
    Psi(b,sigma)=Phi(b)+sigma*c(b)<1/2.

For each unit update B to include all actual L_k=max A of tight same-row edges of its one or two rows; none may be ignored merely to improve the estimate. If a newly greatest B remains relevant at the next unit, require a witness r native to its origin row and p before the next unit's zero anchor, as in the preceding mixed-unit theorem. At that boundary sigma' is one exactly when a qualifying extended-column witness of the new maximum is already available. An earlier witness remains valid while its B is current. A unit ending at a separator or terminal needs no outgoing witness.

We prove W_unit-length<=Psi(next)-Psi(current) for interior admitted units, and terminal repayment. Blocks separated by arbitrary row mass<=1/2 then discharge independently, as before. Starting Psi=0; every block's excess <1/2.

## 2. Singleton extension with rectangle credit

For sigma=0 the established early-attained single-row proof applies unchanged; an available new rectangle only increases the outgoing potential. Let sigma=1 and let M=max(b,L_y-y), ignoring absent L. Ordinary anchor contributes <=1/2. The only new difficult condition for admission will be stated below.

We recall an intermediate fact from the previous single-row proof. If all complete prefix slots through s are surcharged, and M>=s, the row's bounded-slot envelope is

    U(s,M)=1+2^(-s-1)-2^-M.

All points beyond M except the last are non-tight, because any tight tail point followed by another same-row point would generate A>=e+1>M+y. Their total mass is <=2^(-M-1). The prior vacancy/non-tight-slack case analysis pays this tail in all cases except the exact bad decay M=s>=1, full prefix 0..s, anchor fee one, slots 1..s-1 at minimal fee d+1, slot s non-tight, and nonempty tail. Even without geometric repair, the unused slot-s envelope is >=2^(-s-2), so that exceptional row exceeds U(s,M) by at most 2^(-s-2). To verify the case split: the prefix predecessor of first tail either tight, implying an unused slot M (since otherwise its outgoing tight edge exceeds M), or non-tight. If non-tight with offset>a=s, its own full-slot loss pays; if its offset<=s<M, upper slots vacant; if M=s and prefix hole, the improved vacancy envelope pays; if M=s full prefix, any anchor fee>=2 or earlier extra surcharge pays. Only the described pattern remains. These are the same explicit dyadic estimates as the earlier singleton proof, which did not need the final geometric repair to establish this coarse residual.

### 2a. M=b>=1 (unchanged hard barrier)
Use the coarse fact with s=b, ignoring the extra rectangle coverage. Even an unresolved old bad decay costs at most c(b)=2^(-b-2). Since sigma remains active in the next row (b'=b-1), c(b')-c(b)=c(b). Thus that entire possible error fits the rectangle-credit increase, and W_y-1<=Psi(b',1)-Psi(b,1).

### 2b. M=b=0 (expiring rectangle)
There is no tight nonlast point, since that would generate a larger A. The active rectangle gives full-prefix surcharge at offsets zero and one. If there are no extra points the row weighs<=1/2. Otherwise its zero point is non-tight and surcharged, fee>=2, mass<=1/4. If offset one is last, its surcharge bounds mass<=1/4; if occupied and nonlast it weighs<=1/8. The suffix at offsets>=2 has ordinary nonlast/last comb mass<=1/4. If offset one is absent the same suffix bound applies. Thus W<=5/8<=3/4. The expiring old credit Psi(0,1)=1/4 is cleared; new potential zero.

### 2c. M>=b+1 (larger hard state)
Use the stronger cutoff s=b+1 supplied by the active rectangle. Its envelope U(s,M) is smaller than the ordinary U(b,M) by c(b). In every nonexceptional case this pays the entire old rectangle credit; new credit if any is additional. In the exceptional bad decay (necessarily M=s=b+1), its coarse error <=2^(-s-2)=c(b)/2. Require sigma'=1 in precisely this possible exceptional case; then b'=M-1=b and new credit c(b')=c(b) covers the error. This is the extra singleton admission condition. A natural sufficient activation is a native tail point p in that row: take r at offset s-1 (tight by the exceptional pattern; if s=1, zero anchor fee one is tight because old rectangle forces E>=y+1), then same-row A_rp>=y+s, while the row maximum gives A_rp<=y+M=y+s; hence A_rp=y+M and e_p>y+M produces the required new native rectangle.

These arguments verify every admitted nonterminal singleton inequality.

### 2d. Terminal singleton
With sigma=0 use the prior weak-zero top proof. With sigma=1 and b>0, that proof gives W_top<=1/2+2^(-b-2), while Psi(b,1)=1/2-2^(-b-2); both sum<=1. With sigma=1,b=0 use the same zero-and-one surcharge and ordinary nonlast/last comb as 2b (top nonlast S<=y-1), giving W_top<=5/8<=3/4. Thus the terminal singleton clears Psi in all cases.

## 3. Two-row unit, now permitting second-row oversized tail

Let rows y and y+1 form a unit, with a tight zero anchor h_y in its first row, and zero anchor (weak allowed) in its second. Let M=max(1,b,L_y-y,L_(y+1)-y). Require **only the first row** to have all e<=y+M (the second may have oversized tail). Future barrier activation uses the prior mixed-unit witness requirement from Section 1; in particular a delayed maximum's tight r must be native though p may occur in the other row's gap.

For a nonterminal pair with an oversized second-row tail and M>=2, require sigma'=1 at the next unit. This is the stated additional admission condition. If no oversized tail, no such flag is required. At a terminal pair no flag is required. These conditions are sufficient; they are not asserted necessary. We will show why a native tail point generates the flag whenever the extra tail compensation is actually needed.

### 3a. Source envelope, shared vacancy proof, ordinary or expiring flag

Let s=min(M,b+1) if sigma=1, otherwise s=b. The first-row envelope, with no oversized tail, is U1=1+2^(-s-1)-2^-M. When sigma=1 and M>=b+1 this saves c(b) relative to the old U(b,M), and when M=b it is the same. Complete-prefix surcharge through s is proved by the old rectangle or ordinary barrier; upper-band missing source slots have full capacity and have not been used in the lower-prefix proof.

The second row's nominal mass for slots within absolute column y+M is U2=1-2^-M (zero slot 1/2, positive slots j=1..M-1 half weight). For every occupied positive target slot j in its complete prefix, use either the old active barrier, or the exact same-column surcharge from first-row point at d=j+1 if present (tight h_y, cap h_y,p,q and cup through target prefix). If source slot absent and old surcharge unavailable, the nominal excess is at most 2^-j-1, covered by full source slot d=j+1 in the upper band. This vacancy is above s: if sigma=0, old B covers columns<=B; if sigma=1,b>=1, the old rectangle is still active in the second row and covers columns through B+1. If sigma=1,b=0, only source d=1 belongs the extra covered prefix, but this corresponds to target j=0 which needs no surcharge for the ordinary nominal 1/2. Thus no lower-prefix source capacity is double-used. Source charges are at distinct slots.

### 3b. Ordinary nonterminal pair and oversized-tail compensation

First suppose M>=2. If the second row has a missing positive prefix slot j0<=M-1, its complete prefix after charges has mass<=1-2^-j0. Subsequent slots j0+1,...,M-1 have mass<=2^-j0-2^(-(M-1)). Its possible oversized tail j>=M weighs <=2^-M: every tail point except the last is non-tight (otherwise a tight edge to another point exceeds combined maximum), and the ordinary nonlast/last comb gives this value. Hence effective total<=1-2^-M=U2 even if oversized. With no tail this is only easier.

If prefix through M-1 is complete and no tail exists, ordinary nominal proof gives U2. Otherwise let q at target offset M-1 be the last prefix point. It must be non-tight by maximality of the combined tight state (a later same-row tail point would otherwise give A>=e_q+1>y+M). If there is actual surcharge at q (source same-column or old active coverage), it contributes at most 2^-M-1 instead of nominal 2^-M, leaving alpha=2^-M-1 slack. If no surcharge is available, its non-tight weight is already <=nominal, leaving the entire corresponding unused source upper-slot capacity 2^-M, which pays the oversized tail. Also if the corresponding source slot M is absent while old coverage gives the surcharge, the source vacancy supplies additional slack: when M>s it is full, and when M=s the improved low-prefix vacancy bound gives at least 2^-M-1. Both are enough together with q's alpha slack.

Thus at worst, the oversized target tail costs 2^-M but q has saved alpha, leaving residual <=alpha. If there is further unused capacity it only helps. The newly required flag sigma'=1 yields new credit c(b')=2^-M, since b'=M-2, which exceeds this residual.

For intuition, that flag arises naturally in the difficult case. Let r be target slot M-2. If r is non-tight with actual surcharge, its loss relative to nominal is at least 2^-M (for r at offset zero the same loss is 1/4), enough to pay the residual. If it has no actual surcharge and is non-tight, its corresponding absent source slot remains unused (even for sigma=1,b=0,j=0 its lower-band half capacity 1/4 suffices). Otherwise r is tight. For any oversized tail point p in this row, A_rp>=e_r+1=y+M and the combined maximum forces equality. If any such p is native before h_(y+2), r,p give the needed rectangle at new B=y+M with e_p>B. The theorem only requires the actual next flag, so other valid witnesses also suffice.

The combined base envelope for M>=2 is

    U1+U2 = 2+2^(-s-1)-2^(1-M).
    
With sigma=0 this is 2+Phi(b')-Phi(b); new rectangle credit covers any residual alpha. With sigma=1,M>=b+1 the source gain c(b) exactly pays the old flag credit, and any new credit pays the residual. With sigma=1,M=b>=2 there is no source gain, but the current flag stays active at next row and c(b')-c(b)=3*2^(-M-2)>=alpha, enough. Without any tail no residual occurs. Therefore every admitted nonterminal pair satisfies the augmented potential inequality.

### 3c. M=1 boundary

No target same-row tight nonlast is possible, as its A to another same-row point would be >=y+2>combined maximum. Hence target weighs <=1 by the ordinary comb. Source has offsets at most one, weight<=1. If old b=0,sigma=0, their sum<=2 and outgoing credit zero. If old b=0,sigma=1 or b=1,sigma=0, source offset one is covered if present, so source weighs<=3/4, giving pair<=7/4 and clearing the entering 1/4 potential. If old b=1,sigma=1, source same bound, but the active rectangle also surcharges target complete slots zero and one (still within its lifetime); target nonlast comb then weighs<=5/8 (as in singleton expiring rectangle). Their sum<=11/8, below required 2-Psi(1,1)=13/8. These also cover terminal M=1 pairs.

### 3d. Terminal pair

Second row is the real top. Complete-prefix same-column or old coverage gives nonlast t>=j+2 and last t>=j+1. If surcharge not obtained, the excess over that quarter/half nominal is covered by unused corresponding source full upper slot. In the special sigma=1,b=0,j=0 case, old rectangle expires before target and source slot one only has unused half capacity 1/4; that suffices for the top nonlast's possible 1/4 excess, and a last zero point needs no excess since fee>=1. Thus charges remain disjoint.

If target has a prefix hole, the charged prefix nonlast mass before j0 is <=1/2-2^-j0-1, and all later ordinary top comb mass (even oversized) <=2^-j0-1, hence effective <=1/2. If no hole and no oversized tail, complete prefix comb gives <=1/2. If no hole in 0..M-1 and oversized tail, those prefix points are all nonlast and weigh <=1/2-2^-M-1 after charges; tail top comb weighs <=2^-M, so effective <=1/2+alpha.

Combined terminal pair mass <=1.5+2^(-s-1)-2^-M+alpha = 2-Phi(b)-alpha, minus the extra c(b) whenever sigma=1,M>=b+1. If sigma=1,M=b>=2, the remaining alpha>=c(b) itself clears the old rectangle credit. Thus in every case W_pair<=2-Psi(current). No outgoing flag required.

## 4. Complete theorem and scope

Partition each consecutive nonseparator zero-anchor block into admitted singleton and pair units specified above, keeping actual B and sigma updates and the stated native activation witnesses. Every nonterminal unit has exact potential increase bound (sections 2 and 3). Terminal singleton or pair clears entering Psi; an interior block ending before a separator has excess <1/2 because Psi<1/2, paid by that separator. Reset after each separator. Therefore W_regular<=D and, by tail comb, W<=D+1.

This is stronger than the previous pair theorem: oversized tails in a unit's second row are allowed with appropriate rectangle credit; the first row still cannot exceed the combined M. The exact 12-point delayed oversized-tail stock that falsified the old pair potential is now admitted. The actual points are (0,0),(100,1),(200,4),(300,-1000),(400,-999),(401,1000),(402,-10),(403,5000),(100000,-1010),(100100,399796),(100203,199585040),(100300,1000000000000), labels E=(1,1,2,2,3,3,4,4,3,4,5,5), t=(1,1,2,1,2,3,4,3,1,1,1,1), D=5. Actual lambda=(0,0,0,1,1,0,1,1,2,3,4,5), e=(0,1,2,1,2,3,3,4,2,3,4,5). The unit rows zero/one each have maximum tight A=3, M=3; their mass 37/16 exceeds old bound 36/16 by 1/16, but the second-row native tight r at offset one to tail e=4 realizes A=3, an active rectangle. At next b'=1 its new credit is 1/8. The augmented bound pays the entire 1/16 deficit without rescheduling it by assumption.

Repeated concatenations of this motif (and mixtures with the earlier delayed feasible motifs) form long single blocks, paid by the augmented units, via exact integer cup-shear concatenation. The final actual theorem does not cover arbitrary oversized tails in the first row, longer or unavailable native activation witnesses, dense missing-zero rows, or all possible unrestricted stocks.

## 5. Exact independent controls

The verifier computes true determinant GP/no4cap signs, endpoint ranks, pair legality, backward states, real native witness availability and rectangle flags from actual A/e states, all possible singleton/pair conditions and dynamic programming for a complete partition. It verifies every selected unit inequality and terminal repayment in exact scaled dyadic integers. It does not assume a finite-fee state space.

Across 1,836 random actual integer GP/no4cap stocks in three legal modes plus 116 targeted constructions (including up to eight repeats of the true oversized-tail motif), there are 5,624 legal tables and 4,920 all-zero blocks; every one admits a partition, 85 need genuine pairs rather than singleton-only. The selected partitions contain 1,476 pairs, 446 terminal pairs, 232 late-pair activations, 491 pairs with old barriers, 171 pairs with actual oversized second-row tails, 106 entries with active rectangle, 1 rectangle-entry singleton and 209 pairs involving rectangle credit. No failures in this exact corpus. These are controls for the analytic theorem, not evidence that every actual stock has such a partition. Native-compatible verify.js and verified.json preserve the replay.
