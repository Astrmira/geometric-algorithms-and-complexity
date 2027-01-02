# One fully isolated pocket: exact local rank confinement and 5/8 high-mass bound

## Statement and scope

Consider an actual same-side expanded internal one-defect pin with anchors a,b, interior order p, nonempty left high pocket L, q, nonempty right high pocket R, r. Low p,q,r have fee1, H_pq≤3,H_qr≤3,H_pr≤4; true pinned G_ab≤2. All high fees≥2. Suppose p is a pure middle source, q middle, r pure sink, every right high is M-isolated, and at least one left high is nonisolated. (When all highs are isolated, the separate earlier theorem already gives the full 1/2 bound.) We prove uniform structural bounds in the local a,r chart and deduce total high weight≤5/8, and the full 1/2 bound under a certain explicit extra price/word condition. The missing 1/8 in general is not claimed closed. The mirror case is symmetric.

Import the established true two-phase rank words and R/L/M pair classification. Denote original/global pole slopes l_i=y_i/x_i, rho_i=−y_i/(1−x_i) after normalizing a=(0,0),b=(1,0), points above. For any re-anchored chart, subtract its anchor chord slope when classifying R/L; equivalently compare actual secant slope with its two actual endpoint radial slopes. A strict three-element global M chain is a true cup (otherwise prepend a and append b to get five-cap forbidden by H_ab≤4).

## 1. The entire actual stock preceding r is compatible relative to a,r

Since q is middle, earlier role theorem excludes pure sinks anywhere in the left pocket and pure sources in the right. As all right highs are isolated, r is the unique pure sink. Every nonisolated earlier point has some maximal M successor, necessarily r. Hence p M r, q M r and every nonisolated left high M r.

For a right isolate t, compatibility to q on the right implies q→t type L (q's literal phase2 word H prevents an oriented R comparison with q earlier). Since q M r and t→r is compatible, t→r cannot be L by L transitivity (would force q→r L); hence it is R. For a left isolate u, u→q compatible must be R (q's literal phase1 V prevents a left L comparison). In two-pole coordinates u is outer to q, and q M r implies r_u<r_q<r_r. Compatibility u→r therefore means R. So all isolates before r have R edge to r, all nonisolated before r have M edge to r. Every such label lies above chord ar because initial slope from a is l_i and final edge i→r has smaller slope. Strict GP avoids equality.

Also all isolates are p→i L: p M r and i→r R excludes p→i R by R transitivity; isolation excludes M. Thus isolates lie above chord pr. The low q is below chord pr because p→q is M or R (q-middle role rules out L) and q→r M, a strict cup turn. Since H_pr≤4, no two isolates form an upper convex quadruple with p,r (adding q below would give convex5).

Now compare any earlier original pair i<j<r to its radial slopes to a,r.
* Global L is always local L: a is unchanged and L slope exceeds both slopes from a.
* Global M has both endpoints nonisolated and i M j M r. This triple is cup, so slope ij is smaller than slope j→r and their weighted mean i→r. Thus local R.
* Global R with both nonisolated remains R: its slope is below both global rho, while each M edge from those endpoints to r exceeds its global rho.
* For a pair with earlier nonisolated i and later isolate j, a global R is actually impossible: m_ir>rho_r>m_jr implies m_ij>m_ir by the weighted-average identity m_ir, contrary to m_ij<rho_i<m_ir. Its global compatibility therefore gives L.
* For earlier isolate i and later nonisolated j, m_ir<rho_r<m_jr gives m_ij<m_ir,m_jr, i.e. local R.
* For two isolates with global R, if not local R then it must exceed the radial slope j→r (distinct slopes by GP), making i,j,r cap. Since p→i L and i→j R, p,i,j,r would then be strict cap, and q below chord pr would give convex5, impossible. Thus global R remains local R.

These cases exhaust the pairs. No pair is local M. Hence the actual a,r stock is all on one side with nested triangles, H_ar=3, and the proved compatible-order product Kraft and two-phase exact words apply to its entire interior.

## 2. Fixed local low words and high prefix confinement

All ranks/words in this section are recomputed on the **actual** stock with anchors a,r, not with a,b. We use superscript loc where necessary.

p is first interior. It has a local L edge to any right isolate, and local R edge to q (p→q global M or R). Its local words therefore both contain at least one V and no H. Since h_p^loc=H_pr−2≤2, exactly W1_p=V,W2_p=V.

For q the local alpha_q=H_aq−2 is the same as its global alpha, namely one from its exact global middle words V,H. Local beta_q=H_qr−2≤1 (nonempty right gap supplies equality, via a triangle). The local outgoing L comparison to any right isolate gives V in W1_q, and incoming local R comparison from p gives H in W2_q. Its total length is two, so W1_q=V,W2_q=H.

The local p/q prefix rectangles together occupy the whole first-coordinate V half. Every other (high) local rectangle is disjoint from them by compatibility. Hence every high W1 starts H. For any left high i, pair i→q is global M or compatible R and thus local R. Its oriented phase2 comparison to q's literal H word gives X_i<1,Y_i>0; W2_i starts V.

Every right isolate t has local W1 starting **HH**, as follows. Choose the earliest left nonisolated s. Its W1 starts H, so at least one local L-event from an earlier vertex raises its incoming negative-A rank. Earlier high vertices are isolated, whose pair to s is local R (already proved). Only p can supply this first H, hence p→s local L. Also s→t and p→t are local L. Since t→r global R, if p,s,t were a cap then the R edge t→r (below rho_t) follows the two global L edges, giving p,s,t,r cap; with q strictly below chord pr this would create forbidden convex5. Thus p,s,t is a cup, so in A (same horizontal order and preserved orientation for L pairs) its negative slopes are increasing. In phase1 increasing negative-A order, p→s occurs before s→t; X_s≥1 at the latter, hence X_t≥2.

Furthermore s→q is local R, both s→t and q→t are local L. Their original triple s,q,t is a strict cup since s→q global M or R has slope below l_q, while q→t L exceeds l_q. A horizontal order is q,s,t, original order with the first two reversed; projective A preserves orientation, so q,s,t is a cap in A. The negative long slope q→t is larger than s→t (in fact q→s is positive). Thus s→t event precedes q→t in phase1. The latter event comparing q's literal V word satisfies Y_t<Y_q≤1, hence Y_t=0 then and at the earlier s→t event. At s→t we already have X_t≥2, so its first two recorded bits are both H. This proves right W1 starts HH without requiring any fee saturation.

## 3. The available rank-price bounds

For all highs, t_i≥h_i^loc−1. Indeed the true local pinned budget G_ar≤G_ab≤2: any local paid path a,J,r can append edge r,b and pay r (its fee is one, and H_rb−1=1 since r last), which exactly cancels and yields equal score in the parent. Thus the local singleton constraint applies.

For right highs the stronger t_i≥h_i^loc holds. Let i be a right isolate. Any local cup from i to r has last predecessor u a right isolate (possibly i), with global u→r R. Appending b gives a true cup one edge longer. Any local cap from i to r can replace its last endpoint r by b with no loss: if at least two edges, the penultimate edge v→u is local L (every interior edge of a cap ending at r lies above the corresponding radial slope to r, and compatibility excludes local M); local L is global L, hence its slope exceeds l_u>rho_u=m_ub. The change preserves the final cap turn. For a one-edge cap simply use i,b. Full global incoming anchored rank to i from a is unchanged as an x interval. Thus global h_i≥h_i^loc+1, and its parent singleton constraint t_i≥h_i−1 gives the stronger lower.

## 4. Dyadic area bounds

Let raw dyadic rectangles in the local a,r code have areas 2^{−h_i^loc}; they are mutually disjoint (all local points compatible). The preceding prefix confinement puts left rectangles in H×V, area 1/4, and right rectangles in HH×all, area 1/4. Their overlap in the ambient square is HH×V of area1/8. Left real weights are at most twice raw area and right real weights at most raw area. Since actual rectangles are pairwise disjoint, the largest possible such weighted sum under these support restrictions is at most
  2·area(H×V)+area(HH×H)=1/2+1/8=5/8.
This is an unconditional improvement for this true nonempty hard family, still above 1/2.

If in addition every left label whose first word admits an HH virtual extension satisfies t_i≥h_i^loc (i.e. all discount-one left fees are confined to the first-coordinate HV quarter), a full half bound follows. Cover all raw rectangles in HV×V, area1/8, at density at most2; all remaining high rectangles lie in HH×all, area1/4, at density at most1. If a left first word is the single H and spans both quarters, the stated condition puts its density at most1, so no boundary ambiguity. Hence W_high≤2/8+1/4=1/2. The extra price condition is a sufficient certificate, not a general theorem; real overlapping-discount examples are known and separately recorded.

No claim about other mixed roles or a full solution of the single-defect double-pocket case is made.

## Exact controls

112 actual integer GP pins (52 independently stretched seven/eight-point stocks; 30 thirteen-point and 30 twelve-point physical thin-clone extensions). Actual local a,r compatibility and low pair margins checked. 2,934 local pair events, 445 left and 157 right label prefix confinements, 157 actual right endpoint rank increments, and 560 independently lowered feasible high price vectors all matched. 460 price tables met the additional half-certificate, all satisfy it; 335 attain weighted high mass exactly half. All 560 satisfy the unconditional 5/8 bound; none asserted a counterexample to half. Some left HH-compatible high labels genuinely receive the one-unit discount, so the extra hypothesis cannot be silently presumed.
