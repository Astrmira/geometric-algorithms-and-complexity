# A B-source stopping group crossing into an overfull low row is paid

This handles a new class beyond neutral-destination stopping. Source is neutral nonprop B (row y, fee1+2 fee2 with second non-tight, last anchor c0 tight e=y+2,S=y). Destination row y+1 is low-overfull (two fee1 plus fee2, slots0,1,2, second tight). Stopping group Q of carried high points has lambda<=y, lies after c0 but before destination last anchor c1, with e>=y+3. General exponential bound <1/2. Destination overfull debt +1/4 must also be paid.

## Geometry and next rows

Every q gives cap c0,q,c1 because first edge type2 and cup would force e_c1>=y+4>actual e=y+3. Thus C_{c0,c1}=2 and U<=2 by S_c0=y,E_c1=y+3. Destination first low a1 precedes c0: otherwise all three destination lows follow c0 and give cup3 from c0 (within-row type2 gives previous cup), contradicting U<=2. Destination second b1 follows c0 (equal e=y+2, higher lambda cannot precede), so c0→b1 type1. Both source/destination first fee1 are non-tight by earlier first-head propagation and pair-slack contradiction when c0 lies between a1,b1.

The entire Q lies in one corridor [c0,c1] with U<=2 and every c0,q,c1 cap. For any two q, corridor triples c0,q_i,q_j and q_i,q_j,c1 have precisely one cup (four-cap and U3 rule out both cap and both cup). Let alpha_i=slope(c0,q_i), I increasing-end rank, J decreasing-start rank. Then (I,J) unique, e>=y+2+I, lambda<=y+1−J, t>=I+J+1. Every q→c1 type1 by e_q>=e_c1.

If row y+2 has offset0 point r0, it follows b1 (equal e) and must follow c1: otherwise c0,b1,r0,c1 is cup3 (first type1,last type2), contradicting corridor U<=2. Also c0,q,r0 cap and c0,b1,r0 cup, hence E_r0>=y+3. If row y+2 also has offset1 r1, it follows c1 (equal e). Then c0,b1,r0,r1 cup3 and c0,q,r1 cap, hence E_r1>=y+4.

Destination cannot be top because its second fee1 tight precedes third member, requiring v>=2. Thus y+2 regular. At least half-unit low deficit after destination until next neutral non-tight row (or tail): if mass<=1/2 immediate; if first low fee1 it is tight (offset0 by rank bound, offset1 automatically), apply prior half-gap segment/suffix theorem; if first low fee2 and mass>=3/4, only all 3 fee2 possible since fee1 offset1 with offset0 impossible, second tight so prop, immediate deficit1/4 and eventual another1/4. Accounting successor from a fresh boundary gives this bound; including destination overfull +1/4 leaves net deficit at least1/4. If net deficit>=1/2, group already paid. Only net deficit exactly1/4 needs stronger mass bound.

## Rank gate in every near-deficit path

Row-list indices 0=destination y+1,1=y+2,2=y+3,3=y+4 (may include actual tail). A rank gate means row1 contains low r of offset<=1 and one of:
- row2 has low g offset0,d=0 (E=e=y+3);
- row2 has low a offset0 and low g offset1,d=1 (E=e=y+4);
- row1 has low r offset1, row2 has low a offset0, row3 has low g offset0,d=0 (E=e=y+4).

Every such r follows c1 (proved offset0; equal e offset1), c1→r type1. Selected row2 a/g offset0 follows r (higher lambda and e at least r's exclude reverse x order). In first case c1,r,g cup2. In second c1,r,a,g cup3 (first type1, last same-row type2). In third c1,r,a,g cup3 because r→a also equal-e type1 (g follows a by same dominance). Thus there is a k-edge cup from c1 to g, k=2 or3, with E_g=e_g=y+k+1.

The exact LOW SKELETON finite certificate proves any near-deficit path (net low deficit<=1/4) from destination to next neutral non-tight (or actual tail) contains such gate. It uses established arbitrary-omitted-high necessary checker, not full-row geometry or maximum high fee. Phase begins at unique low destination state 001.111.222 with d=+1 quarter. End neutral non-tight or tail has d<=0. If total net deficit<=1 quarter then cumulative d in {-1,0,1}; all regular rows mass>=1 quarter (a terminal row losing4, even temporary +1, gives deficit3; standalone empty loses4). Rebuild all 47 allowed low states with mass1..5, 2149 phase-eligible ordered pairs (1745 survive), independently reject66 triples. First successor must satisfy offset0 d>=1 and if both offset0/1 then second d>=2, proved above. Actual low tail enumeration including omitted-high final as in tight-propagating-threequarter has38 candidates, low total<=1; dangerous terminal condition d+m_tail>=3.

BFS over last two states, debt, and first up to four regular states examines every surviving transition. Paths with proven rank gate are successful and discarded from the no-gate search. Any remaining reachable neutral non-tight endpoint fails certificate; at top every dangerous no-gate tail must be rejected by exact necessary skeleton suffix checker. The independently rebuilt replay finds3538 reachable entries,9143 retained transitions,96 transitions with gate,260 dangerous no-gate tail rejections, no unsafe endpoint. Thus a near-deficit path necessarily contains gate, including gate appearing in tail.

## Gate gives quarter-unit mass bound

For every decreasing-alpha (type1) chain of J q vertices, append c1 and the k-edge gate cup. q→c1 type1, so whole chain cup length J+k. Endpoint E_g=y+k+1. Any nonsuffix-maximum q has later alpha-rise q', type2 q→q'. Triple q,q',g must cap since e_g<=y+4<e_q+2, so C_{q,g}>=2. Pair legality S_q+H−1<=E_g and e_q>=y+2+I gives fee of every nonsuffix-max at least I+J+2 (suffix max retains baseline I+J+1). The per-J corridor sum from tail-late.md is then <=1/4. This pays near-deficit cases; otherwise generic <1/2 pays >=1/2 net deficit.

Thus B-source stopping group into low-overfull destination is paid through its following segment or tail, without double counting destination one-quarter overfull excess. Together with earlier stopping-group classes at neutral boundaries, this is a genuine quantitative step. Final groups and high born outside dense rows remain untreated.
