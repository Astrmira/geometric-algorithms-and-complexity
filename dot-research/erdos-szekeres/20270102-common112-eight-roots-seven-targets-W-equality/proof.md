# Simultaneously eight true roots and seven true targets at W equality

**Theorem.** For every b>=4, there is a genuine integer GP stock in the original common-(1,1,2), A=a=3 sector, with n=6b−5=W, all six direction ranks exactly (3,3,b,1,1,2), chi=b+2, and exactly eight distinct true critical H-prefix sources and seven distinct true critical H-prefix targets. All eight and all seven already occur in actual rank-b witnesses, not just in the polygon subfamily. This disproves also the weaker conjecture min(number of actual critical sources, number of actual critical targets)<=6, even at exact W equality with all ordinary beta rows complete. The genuine global H-prefix transversal is nevertheless exactly six, obtained by deleting a terminal intermediary bank of six points rather than deleting all seven endpoints. This is an obstruction to counting just the two boundary endpoint sets, not a violation of the original W or a failure of global six-deletion.

## 1. Actual geometry

Start from the separately frozen eight-root W-equality family (es-common112-eight-critical-roots-W-equality-proof.md), retaining its two U vertices, six V-bank vertices, low point p, and first b−4 successive six-point suffix groups. Recall these are actual rational coordinates (integer after multiplication by 10^6), U=(0,0),(.001,−.00001), V near (10,10) using the local six-point M cup/cap2 bank
 V0=((0,0),(1,0),(2,1),(4,−10),(5,−10),(6,−11)),
with offsets (x/1000,(y−50x)/10^6), p=(11,−1), and successive suffix centers (1000·8^i,20+i). The old strict comparisons are retained unchanged. Replace only the last ten-point terminal group C_r, r=b−3, by a new ten-point bank at the SAME center.

Set D=10^15·8^b, use the old rational coordinates scaled by D as genuine integers. The new terminal raw bank consists of six points B_j=(x_j,1000(y_j−50x_j)) for the six V0 pairs (x_j,y_j), one point Y=(10,10000), and three points R=(1000,−400000),(1001,−400405),(1002,−400809). The actual integer coordinates of any terminal raw point (x,y) are
 (D·1000·8^r + (D/10^6) x, D·(20+r)+y).
Thus their rational local offsets are (x/10^6,y/D); D/10^6 is integer. Name these ten actual vertices T0,...,T9 in their raw order (T0..5=B, T6=Y, T7..9=R). The cutoffs remain h=0,l=−1.

The exact local slope order before the positive common slope rescaling is:
 - every B internal negative slope is much less than −41000 (at most −49000);
 - every Y→R comparison has slope <−410;
 - the three R internal comparisons have slopes −405,−404,−404.5;
 - every B→R comparison is in (−401,0), strictly greater than the R internal slopes;
 - every B→Y comparison is positive.
All these claims follow directly from the printed raw integer coordinates: B y lies in [−311000,0], B x≤6; R starts at y−400000,x1000; Y=(10,10000). For example the most negative B→R slope has magnitude at most 401, whereas Y→R is more negative than −410 because its vertical drops are at least 410000 across gaps at most 992. The B bank preserves the original six-point internal cup/cap2 turns by affine transformation; R is a strict cup with its two adjacent slopes increasing. Strict sector/relative slope comparisons give GP within all mixed B,Y,R triples. For clarity the name R is an ordinary M group, not the L sector: after local rescaling, all negative terminal slopes belong strictly between l and h.

The terminal group is H-comparable from EVERY earlier actual point, since all terminal x,y coordinates are far above the preceding centers with only tiny offsets: |local x|<=.001002, |local y|<.001. Every internal H edge is B→Y and its raw slope is at most 321000/4=80250; after rescaling its actual slope is at most 80250·10^6/D <.000081/8^b. This is strictly below the minimum earlier-to-terminal H slope, which is at least .998/(1000·8^r+.016) >.50/8^b by the existing center bounds (r=b−3). Thus any earlier H edge into B followed by the new terminal H is strictly decreasing, and all H chains remain actual caps. Local M comparisons and exterior H comparisons have different signs. Together with the previous strict center and bank proofs, this establishes full genuine GP and all asserted sectors after the modification. No new L edges occur: the only L comparisons in the whole stock are the previous six V→p comparisons.

## 2. Terminal bank's actual path lengths

The new bank has ordinary cap bound two and ordinary cup bound three, LM cap bound two, M cap bound two, and H cup bound one.
- Inside B, cup/cap both <=2. Inside R, cup<=2 and cap<=1. Y is singleton.
- A cup can use a B internal cup (at most two edges) followed by a larger B→R M comparison, but cannot then append a smaller R internal slope. A B internal cup followed by H into Y is length<=3, and H then Y→R M cannot be a cup. A cup rooted at Y may take its smaller M into R then two increasing R internal edges, total<=3. These exhaust all cross comparisons. Hence the local ordinary cup bound3, attained in this bank.
- A cap in B may not append either the larger B→R comparison or a B→Y H. A B→R comparison can append one smaller R internal M edge, but cannot then take a second declining R step because R is a cup. A cap may take B→Y H then Y→R M, but cannot then append a greater R internal M. Inside Y or R there are no longer caps. Thus ordinary max cap2, LM/M max cap2 (from each B vertex via R), and H cup1 (only B→Y H).
The exact LM-out cap ranks gamma are therefore 2 on all six B vertices, 1 at Y, <=1 on R. The exact local H-in lengths are 0 on B, 1 at Y, 0 on R (since only B→Y H internally). In particular exactly seven terminal vertices attain local H-in + local LM-out cap = 2, namely B and Y. The same is true with M-out replacing LM-out, because everything local is H or M. This local count of seven is possible even though ordinary cap is only two; it is a count of split positions, not just ordinary maxcap starters.

## 3. Global original bounds and exact critical pairs

The rest of the old eight-root equality proof applies with the new terminal group's properties. Ordinary cups inside U have at most one local M then H, or U→p M then H, but no longer cup. Inside V a local cup2 may append one H to the suffix (total<=3); L to p is smaller and cannot append to its local M cup. A suffix bank outside terminal has cup2 then H. Any incoming H to the terminal can only be a last edge of a cup because all H paths are decreasing caps, so it cannot create a cup longer than the new region's local ordinary cup3. Thus A=3. The LM-cap rank throughout the new region is <=2, with all earlier comparisons H. Its local M cap2 and incoming H yield a=3,d=2 exactly as before. The sole alpha=3 point p has no Hin. All L edges still terminate at p, and all H triples are decreasing, so L/H cup maxima one.

The new terminal region has maximum HM cap length 2; it can be attained from each B point by internal M→M via R, or H→M via Y. Therefore for the global outgoing HM rank beta:
 U beta = r+1+2=b; V and p beta=r+2=b−1;
 each earlier suffix group C_i at i<r has beta=r−i+2;
 terminal B beta=2, Y beta=1, R beta<=1.
The actual rank b roots remain the two U vertices (no Lout) and six V vertices (Lout to p), exactly eight. No other point has beta+Lout=b. All other rank directions are tight by the same actual witnesses as before.

Every polygon whose endpoint is not p has HM upper cap length <=beta(root) since there are no other L edges. A U root has lower cup at most two, a V root at most three, p at most one, every nonterminal suffix root at most three, and the terminal bank itself has upper cap<=2, lower<=3. Thus any polygon size <=b+2, with only U,V roots possibly attaining equality. The old p-endpoint polygons have size<=5<b+2. Equality is still realized from U_0 by a full H-prefix through V and earlier suffix groups and some terminal B vertex, then two M edges via R; lower U_0→U_1→same R endpoint has two edges. Likewise three V roots with their two local M cup edges then H to the R endpoint attain equality. Hence chi=b+2 exactly.

For a rank-critical H prefix from U the maximum cap must achieve total HM length b. It must enter all intervening earlier suffix groups and attain the terminal region's full two-edge internal HM cap. From V the corresponding length is b−1, and same requirement holds. Every actual maximal polygon from U,V likewise requires this full HM cap (the lower cup bound must be attained). There are precisely seven possible H-prefix termination vertices: each B vertex may be the terminal H entry with internal M tail2, or Y may be one additional H step from B with internal M tail1. This is exactly the local H-in+M/LM-out equality in Section 2; the R bank cannot supply the required full cap. All seven targets actually occur in every rank-root family by choosing suitable actual terminal cap tails (and, for Y, the H edge from any B). Thus exactly eight sources, seven targets, all eight and all seven already rank-critical. The actual program recovers 91 pairs: eight rank sources and five polygon sources, each to all seven targets.

The six ordinary beta rows remain full because terminal B supplies exactly six beta=2 vertices with alpha<=2, V supplies six beta=b−1 vertices, and every earlier six-point suffix group supplies its original intervening beta. The low terminal Y,R points, initial two U points, and exceptional p again give the seven remainder points. Cardinality is unaltered n=6b−5.

## 4. Genuine six-cut despite both boundary counts larger than six

Delete the SIX terminal B points T0,...,T5, not the whole seven-target set. Any actual critical H prefix ending at one of those B points is directly hit. A critical prefix ending at Y must use one additional terminal H step by the exact endpoint lengths proved above; entering at Y directly from an earlier group would lose one edge and no longer attain the required rank or polygon size. The only possible terminal H predecessor of Y is one of the six B points. Hence every original critical H prefix ending at Y is also hit by the same six-point deletion. This proves global prefix transversal<=6 even for b=4 where there is no earlier ordinary six-point H group to use as an interior cut. For b>=5 any full intermediate group suffices as in the previous homogeneous comparison chain.

Conversely six disjoint original rank-critical H prefixes are obtained by assigning the six distinct V roots to the six distinct terminal B targets and traversing disjoint corresponding indices through each intervening six-point suffix group, with their legitimate terminal M cap2 and V Lout markers. Prefix vertices are pairwise disjoint, so no at-most-five vertex set meets all original critical prefixes. Thus the exact unrestricted prefix hitting number is six. Native actual deletion recomputes rotated b−1 and chi=b+1.

This example is complementary to the earlier true stationary central cut-nine W−5 family with five roots and seven targets. Neither boundary root count, nor the smaller of both boundary endpoint counts, is alone a valid all-size six-cut criterion. The explicit routing structure of the original H prefixes remains essential.

## 5. Native controls

The short standalone integer replay independently reconstructs all six actual direction ranks and exact convex maximum, GP and secant cutoffs, full ordinary rows, all critical pairs and source/target sets, the six disjoint actual rank-prefix witnesses, and direct reduced b/chi after deleting the terminal B bank. It uses the same exact matrix/event convention as the companion eight-root archive, without any abstract polygon orientation oracle. The finite controls complement the all-b geometric proof above.

Small: 2 stocks, 62 vertices, 182 actual critical pairs. Default: 6 equality stocks, b=4,5,8,12,20,24, 408 actual vertices, 546 actual pairs, all exact six-vertex cuts with b and chi both down one. Every row beta=2,...,b−1 is complete in every control. All size claims proved for arbitrary b>=4, not inferred from these controls.
