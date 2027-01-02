# Complete saturation exclusion for one source plus one sink boundary vacancy

This proves all two-demand cases of the mixed nonouter two-hole sector problem. Let U be any upset with exactly two missing boundary types, one source M (nonouter full width) and one sink V (nonouter full height). All outer types in U are occupied; any small holes in U and any types missing outside U are allowed. Assume original GP d1, Xcup≤a, rotated cup≤b, convex size≤a+b, and ORIGINAL ordinary Xcap≤b+1.

**Theorem.** If some small D_0 has duplicate excess two (three equal-type actual labels) in U, then no other type in U can repeat. Thus the two boundary vacancies fully pay its excess, and there is no Hall deficit. In particular any overage with these two holes must have at least three distinct repeated types of excess one each. That remaining case is not claimed solved.

By the corner-cylinder theorem an excess-two class forces both M and V to be mandatory on every simultaneous-interlaced pair of spines for D_0. Its own source cap skips one missing slot, giving b−1 edges, and the two C edges of its class yield a b+1 cap from its own outer to its last label q_0. Thus q_0 is a true C-sink. The same b+1 cap exists from any simultaneous-interlaced outer start for D_0, because exactly one source slot is missing on each such path. The opposite sink path is short by one.

We first handle nonempty D_0, then empty D_0. All possible additional repeated types either have at least one mandatory hole or have complementary nonmandatory source/sink cylinders; this is the exact two-corner-event rule.

## 1. Nonempty saturated D_0: complementary classes impossible

Let w,h be D_0's width and height, both positive. Denote its mandatory source index by j and sink index by i. The source plateau condition means 1≤j≤first removable corner row; since D_0 is nonempty this is ≤h. Consequently M has height exactly h (it changes only its first j rows). Likewise V has width exactly w. If j≥2, M row2 is w+1. If i≥2, V column2 has height h+1.

Suppose D' repeats with neither event mandatory. Its source and sink events are complementary single-bit cylinders, so D' is a nonempty rectangle of width r,height c with one removable corner. Its source event must have index exceeding c, and sink event index exceeding r, since they fix this corner bit. Thus M has height >c and V width >r, i.e. h>c,w>r. Every source shape on either choice of D' has row2≤r+1. If j≥2 this contradicts M row2=w+1≥r+2. Symmetrically i≥2 is impossible. Hence only j=i=1 might remain.

But when j=i=1, M=S_1(D_0) changes only bottom row and V=T_1(D_0) only first column. If D' uses the no-deletion corner choice on the source path, its M row c+1=r+1 (because the source index exceeds c); if it uses the deletion choice, this row equals r. Consequently D_0 contains cell (r+1,c+1) precisely for the source no-deletion choice. Likewise V column r+1 has height c+1 for no-deletion, c for deletion, forcing D_0 to contain the same cell precisely for the sink no-deletion choice. These choices are complementary, contradiction. Thus no additional repeated D' can have two nonmandatory events.

## 2. Nonempty saturated D_0: mandatory source candidates

For fixed M its mandatory candidates are the ordinary bottom-width chain and at most one exceptional plateau-lowered type, as proved by the one-hole classification. We check every other type in that family.

### 2.1 A larger ordinary candidate

Any ordinary candidate D_s strictly above D_0 in this family has width s>w (whether D_0 is ordinary or exceptional). Since V has width exactly w, D_s is not contained in V. Thus V cannot occur on ANY interlaced sink spine for D_s, even alternate outer choices. All those sink paths are full.

If D_0 is exceptional, use the complete exceptional+ordinary source detour. Its actual connector and high-rank exclusion remain valid because the required sink cups for D_s are full, and no other source hole exists. The low-rank branch gives b+1 cap edges to the last D_0 label in the original one-excess argument; here D_0 has two C track edges instead of one, so it gives b+2, forbidden without requiring a full sink cup for D_0. High branch already contradicts the full D_s cup. Hence no larger ordinary repeat.

If D_0 is itself ordinary of bottom width w, apply the earlier ordinary-pair argument to widths w<s. The first high-rank exclusion still uses full sink cup for the larger D_s, forcing the low edge A_w→p_s of cup rank≤w+1. If p_s precedes the first D_0 label, its ensuing B difference has cup coordinate≥w+1 or is C, prepends to the common short cap of b−1 from W_w to p_s, then two C edges of D_0 give b+2. Thus the first D_0 precedes p_s, necessarily C by reverse inclusion. The common short cap from W_s to that D_0 label plus C to p_s and C p_s→q_s gives b+1, whose full D_s sink cup is impossible. This eliminates all larger ordinary repeats.

### 2.2 A smaller ordinary candidate

This is possible only if D_0 is ordinary, so M=S_1(D_0) (j=1), and D_r has smaller bottom width r<w but the same tail. Let p,q denote respectively first/last labels of the saturated D_0 track (with its intermediate C label), and p_r<q_r the other class. The standard ordinary short-cap mechanism uses occupied A_u=(a,u+1,d_3,...), and W_u as its own outer for all ordinary widths.

When p_r precedes p their edge is C by inclusion. The common short cap W_w→p_r of b−1, then C to p and the two C edges of D_0, gives b+2, contradiction. Hence p precedes p_r. The high-rank path W_w→A_w→A_r→p (or C last edge) would have b edges, then the two D_0 C edges give b+2. Thus A_r→p B has low cup coordinate≤r+1. The common short cap W_r→A_r→p of b−1 can append p→p_r (B rank u≥r+1 or C) and C p_r→q_r, making b+1. If V is absent from the own sink path of D_r, the complete cup contradicts K and we are done.

We must handle V on D_r's own sink path. Since V has width w>r, the sink occurrence index must be w (changed columns form a strict prefix). Let i be V's mandatory index for D_0. If r>i then some intervening column i+1≤r is unchanged from D_r while later column w changes, impossible. Thus r≤i. If r=i, column r+1 of V is unchanged from D_0 and has height≤h, whereas T_w(D_r) would give height h+1 (column r of D_r has full height h), impossible. If r<i−1, column r+2 of V has height h+1, whereas the outer shift of D_r there is one, also impossible. Thus r=i−1. If h≥2, D_0's first i columns all have height h, hence its second row has width≥i, contradicting ordinary r≥d_2. Therefore h=1 and D_r is horizontal.

If r>0, V's index w exceeds D_r's width r, so is not mandatory; removing D_r's only corner makes the sink path avoid V. Let W_alt be that alternate outer (inner horizontal length r−1) and A_alt=(a,r,0,...). M here is (a,0,...). All short-cap source prefixes W_alt→A_alt and W_r→A_r are occupied and of length b−2. A_r→A_alt B rank of cup coordinate r+1. If A_alt→p high u=w+1 or C, prepend W_r→A_r, A_r→A_alt by cap and append A_alt→p then D_0's two C edges, giving b+2. Thus A_alt→p B uses its row2 low rank≤r. Prepend W_alt→A_alt (common short cap of b−1 to p), append p→p_r (u≥r+1 or C), then C p_r→q_r. This gives b+1 cap from W_alt; q_r true sink and the alternate full cup (V avoided) contradict K. This eliminates r>0. If r=0 then i=1 and D_0 is horizontal, the hook/empty special treated in Section 4.

### 2.3 A smaller exceptional candidate

This occurs only when D_0 is ordinary (j=1 at M). Write M=(a,t^(J−1),d_(J+1),...), with t≥1 its row2 value and J≥2 the end of that initial plateau; the exceptional D_* has first J rows t−1 and same tail, and D_0=(w,t^(J−1),tail), w≥t.

Use the old exceptional source connector from the first p of the saturated ordinary D_0 to q_* (last of exceptional pair). Its prefix W_E'→B0 is b−1 cap. If B0 preceded p, the high/C edge plus the two C edges of D_0 would give b+2 directly; so the same forced low B connector p→B0 and suffix to p_* followed by C q_* give J+1 cap edges. Likewise any high/C edge A0→p following the old Ws→A0 full b−1 detour would give b+2. Thus low A0→p and W_* prefix yield b+1 cap from W_* to q_*. If V is not on the own sink path of D_*, its full cup contradicts K.

If V is canonical for D_*, its sink index must be w (its width w exceeds D_* width t−1). At columns≤t−1, D_* and D_0 have equal heights; at col t the height of D_0 is J and D_* zero, and all further D_0 columns have height1. If i<t−1, there is an unchanged column before the changed col t, impossible. If i=t−1, V col t height J versus the required shifted D_* height at least J+1, impossible. If i>t, V col t+1 height at least J+1 versus the required shifted D_* height1, impossible. Thus i=t. Since i is mandatory for D_0's sink, column t has full height h, forcing h=J. The exceptional D_* is a rectangle (t−1)×J with no positive tail.

If t≥2, V index w exceeds the width t−1, so delete the top removable corner (row J,col t−1) of D_* to obtain a simultaneous alternate inner for which V is absent. Let W_*' be its outer and A'=the source slot retaining first J+1 rows of W_*' and D_1's unchanged zero tail. Thus A' has rows2..J=t, row J+1=t−1. It contains the ordinary D_0. W_*'→A' has b−J−1 cap edges, upper intervals col1. The detour Ws→A' has b−1 cap edges: upper rows col1, row J+1 interval [t,t+1], rows J,...,3 col t+1, row2 [t+1,w+1]. All intermediate row2=w+1>t avoid M, so the same high/C exclusion into p uses D_0's two C edges to give b+2. Thus A'→p B low coordinate≤t−1. Append the already established connector p→q_* of J+1 cap edges (first coordinate t), producing b+1 from W_*' to q_*. Its full alternate sink cup avoids V and contradicts K. If t=1 then D_* empty; V canonical for it forces i=1 (otherwise V col2 has height≥J+1 instead of one). This is the hook/empty special.

These cases exhaust the mandatory source family.

## 3. Nonempty saturated D_0: mandatory sink candidates

Transpose the ideal shapes in Section 2, keeping original physical Xcap bound. Actual row-rank detours now produce Bcups using original cap-rank intervals. The same shape overlap calculations apply. We detail the necessary actual-geometric changes.

For a larger transposed ordinary D_s, the original source missing M has height h of D_0 and cannot support a class of larger original height. Its opposite source cap spines are full, and its second label is a true sink. D_0's last q is also a true sink by its shortened source cap plus two C edges. For an ordinary pair with D_0 smaller, the old sink high exclusion gives full a-cup from W_s to q_s, contradictory full opposite cap+C; the low edge and common short cup from W_0 to q_s then B q_s→q (larger transposed type before smaller, both true sinks) give a-cup to q, whose opposite cap is b+1 by shortened source spine plus two C. In the exceptional+ordinary pair, the old connector to q works with all source spines of D_s full; low branch yields full cup to q and the same opposite cap b+1; high branch contradicts the full opposite cap of D_s.

For a smaller transposed ordinary D_r, if its own opposite source path avoids M, q_r is true sink via the full b-cap plus C. If M is canonical for this class, the same shape calculation of Section 2.2 forces a horizontal transposed rectangle of width r=i−1. For r>0 delete its corner, avoiding M and giving a complete opposite source cap from W_alt, so q_r is again true sink. Therefore larger q (of D_0) precedes q_r by inclusion (both true sinks). In either case force the standard low edge A_r→q by observing that the high path W_w→A_w→A_r→q would be full a-cup with D_0's shortened opposite cap plus two C equal b+1. If the alternate W_alt is needed, force low A_alt→q by the same argument starting W_w→A_w then actual B A_w→A_alt, whose transposed rank is in [r+1,w+1]; high A_alt→q would give the full cup from W_w (not from W_alt). The alternate common short cup from W_alt to q with low last rank≤r then B q→q_r of rank≥r+1 gives full a-cup to q_r, contradicting its full opposite cap from W_alt. The own-W_r variant is identical without alternate deletion.

For a smaller transposed exceptional D_*, if M is not canonical its own opposite source cap proves q_* true sink; if M is canonical the same shape argument as Section 2.3 gives the nonempty rectangle correction (unless D_* empty), whose alternate corner-deleted W_*' has complete opposite source cap to p_*, so q_* true sink. The old sink connector q→B0→q_* has J edges; its prefix W_E'→B0 and high alternative B0→q would give full a-cup to q with opposite shortened cap+two C=b+1 (E' simultaneously interlaced D_0). Thus connector rank forced as before. High A0→q, or high A'→q after rectangle correction, gives the full cup from W_w with its b+1 opposite cap. Low rank gives full cup from W_* or W_*' to q_*, using the connector; that chosen outer has full opposite source cap plus C. Contradiction.

All actual sink cases have used true-sink endpoints and the original cap bound. Thus the only remaining extra mandatory type in either side is the empty one in the same special:
    
    D_0=(w,1^(h−1),0,...), M=S_1(D_0)=S_h(empty), V=T_1(D_0)=T_w(empty),

i.e. D_0 is a nonempty hook and both its mandatory indices equal one.

## 4. Nonempty saturated hook plus repeated empty: pairing independent cap/cup contradictions

Let H=D_0 as above, saturated three labels p<p'<q, with repeated empty class of size two or three. Its own outer W_H and W0=W_empty are occupied. Source M is shared canonically by H and empty; sink V likewise.

If empty also has excess two, the ordinary pair proof when h=1, or the exceptional+ordinary source proof when h≥2, already excludes it without any sink cup: every high or low branch that previously needed a final b+1 cap and cup now has a second equal-empty C edge and becomes b+2; the branches involving saturated H also use its two C edges. Thus only empty excess one need be treated (two actual empty labels r1<r2).

Use the original SOURCE geometry of those same pair proofs. Their high/incorrect-order branches involving H are impossible by b+2 from H's two C edges. Specifically for h=1 use the ordinary short-cap low forcing and reject r1 before p by b−1 cap plus C to p and its two C edges; the surviving p→r1 B/C gives b+1 cap W0→r2. For h≥2, the exceptional connector for empty forces p→B0 by the b+2 high alternative to H, its suffix B0→r1 and C r2 gives connector h+1, and the high A0→p is likewise forbidden by H's two edges. The low branch gives b+1 cap W0→r2. In either case this conclusion is an ACTUAL cap, not yet a contradiction because V is missing.

Independently use the actual SINK geometry in Section 3 for the same hook and empty. The last q of H is a true sink by its own shortened original source cap plus two C; r2 is global last and true sink. If w=1, use the ordinary pair low forcing: high would give full a-cup to H's q with its b+1 cap; low plus the actual B q→r2 gives full a-cup from W0 to r2. If w≥2, the exceptional-empty sink connector and high exclusions use the same b+1 opposite cap to H; the surviving low branch gives full a-cup W0→r2. This conclusion is an ACTUAL cup, irrespective of the missing original source slot M on W0's own cap to empty.

The independently forced b+1 cap and a-cup have the IDENTICAL endpoints W0,r2. Their union is convex K+1, contradiction. This eliminates the nonempty saturated special entirely.

## 5. Saturated empty instead: reduction to one nonempty hook

Now D_0=empty has three labels r1<r2<r3. Its mandatory holes necessarily are M=S_h(empty)=(a,1^(h−1),0), V=T_w(empty)=(w,1^(b−1)), with 1≤h≤b−1,1≤w≤a−1. Its own W0 cap to r1 skips M, has b−1 edges, and appending the two C edges gives b+1 cap W0→r3.

A complementary nonmandatory rectangle cannot repeat: the two opposite corner choices have one no-deletion event, which would produce a source row2 or sink col2 of at least two, contradicting these unit-width/height hook profiles (if the relevant dimension index is after the corner, as required for nonmandatory). Any other repeated type mandatory to M is ordinary H_s=(s,1^(h−1),0), s≥1. If s>w it is not contained in V. If s<w, a sink occurrence of V would require changed prefix through column w, and V cols2..w all have height1; the outer shift formula then forces the inner parameter of that sink spine to be empty. Thus V does not occur on any nonempty-inner sink-interlaced choice for H_s. In the old exceptional+ordinary source proof when h≥2, the only needed sink cups for H_s use its own nonempty inner or the connector inner E' (remove top singleton and optionally bottom corner), also nonempty for h≥2. They are full. The low branch cap to saturated empty would be b+2, and high/connector alternative to H_s uses those full cups. Thus all s≠w excluded. For h=1, the ordinary pair proof gives the same conclusion (own sink path of H_s full; a low branch to saturated empty b+2 and the reverse-order branch uses H_s full cup).

The sink analogue excludes all mandatory candidates except H with the matching height h: source M cannot support larger height, and for smaller height its occurrence requires empty inner, so the required own/connector opposite cap paths to the other repeat are full. The saturated empty remains a true sink r3; its b+1 cap from W0 rejects any full cup low branch. Thus any other repeated type is the single hook

    H=(w,1^(h−1),0,...).

If H also has excess two, Section 4 (nonempty saturated) already excludes coexistence. Hence H has just two labels p<q.

## 6. Saturated empty plus a hook pair: cross-outer matching

We force a b+1 cap and full a-cup to q from a common *one of four nearby occupied outers*. Let W00=W_H. If w≥2, define W10 by deleting the last bottom-row corner of H before taking its outer; if h≥2, define W01 by deleting its top singleton corner; and if both ≥2 define W11 by deleting both. All are occupied and simultaneous-interlaced with H. Coordinate subscripts indicate corner deletion, not labels. In transposed coordinates their two roles exchange.

### Both w,h≥2

Source side (missing M index h). As in the exceptional source connector, B0=S_(h−1)(empty). If B0 precedes p, both W01 and W11 admit b−1 cap prefix to B0 by removing rows b,...,2. Indeed deleting the top corner lowers the outer row h+1 to one, so the row intervals are upper col1, row h interval [1,2], lower rows (except row2) col2, and row2 [2,w+1] or [2,w]; all strict and nondecreasing. Before final B0 their row2 is w+1 or w, both ≥2, so M is avoided. B0→p is C or B high u=w+1, appending p and C p→q gives b+1 cap from BOTH W01,W11.

If p precedes B0, actual B rank (1,h), then the canonical suffix B0→r1 length h−1 and two C edges to r3 gives a cap connector of h+2 from p to r3. The prefix W0→A0 for A0=S_(h+1)(empty) has b−h−1 edges; low A0→p would make b+2 cap to r3, impossible. Thus A0→p is high u=w+1 or C. Both W00 and W10 admit the b−1 cap detour to A0: rows above h+1 col1, rows h+1,...,3 col2, row2 interval [2,w+1] or [2,w]. In W10 the row2 still strictly exceeds A0's one because w≥2. All intermediate row2≥2 avoid M. Append high/C edge and C p→q, giving b+1 cap from BOTH W00,W10.

So source-side analysis always produces b+1 caps to q, and q is now known true sink, from a set of two starts: either {W01,W11} or {W00,W10}.

Transpose the shape argument for the sink side (missing V index w), retaining original cap assumptions. All target q and full-width transposed slots are true original sinks. Let T0=T_(w−1)(empty). If T0 precedes q, both W10 and W11 admit the a−1 Bcup prefix to T0 by the transposed form of the above row intervals (deleting original bottom corner corresponds to top corner deletion after shape transpose). The B edge T0→q high transposed cup coordinate h+1 completes full a-cup from BOTH W10,W11.

If q precedes T0, B rank transposed (1,w), with canonical suffix T0→r3 length w−1, gives connector of w original cup edges. The W0→A0' prefix with A0'=T_(w+1)(empty) has a−w−1 edges; low A0'→q followed by that connector would give full a-cup to r3, contradicting the existing W0→r3 b+1 original cap. Hence A0'→q high original cap h+1. Both W00,W01 admit the a−1 Bcup detour to A0' (transposed row2 still ≥2 because h≥2), then high edge gives full a-cup from BOTH W00,W01.

The sink-side starts are therefore {W10,W11} or {W00,W01}. Each of the two possible source start sets intersects each sink start set. At a common actual outer, the b+1 cap and a-cup both end at q, contradiction.

### Narrow hooks

If h=1,w≥2, the source missing M=S_1(empty) is the ordinary bottom-width case. Let A1=(a,1,0,...), A_u=(a,u+1,0,...) and W_u the outer of horizontal inner width u. Here Ws=W_w=W00 and W10=W_(w−1). A1→p is high u=w+1/C or low B in row2. In the high/C case both W_w→A_w→A1 and W_(w−1)→A_(w−1)→A1 have b−1 cap edges with last coordinate≤w+1, so appending p then C q gives b+1 from BOTH W00,W10. If low, the short cap W0→A1→p has b−1 edges. If p precedes r1, appending p→r1 B/C and two C empty-track edges gives b+2. So r1 precedes p, necessarily C. Both W00,W10 give b−1 cap to r1 by removing rows b,...,3 (col1) and merging the final bottom two rows; both have row2≥2 and avoid M. Append C r1→p→q, again b+1 from both starts. Thus source provides both starts and guarantees q true sink. The sink-side analysis at w≥2 works with top/bottom roles transposed, except the nonexistent original top corner is omitted: it produces a-cup from W10 if connector branch, or W00 if high-detour branch. Either start has the b+1 cap.

If w=1,h≥2, the source exceptional analysis produces b+1 cap from W01 in connector branch or W00 in high-detour branch (nonexistent bottom corner omitted), ensuring q true sink. In the transposed ordinary sink case V=T_1(empty), high A1→q (transposed) yields full a-cup from BOTH W00,W01 via the ordinary prefixes as in the preceding source narrow case. Low would give W0→q short cup of a−1; append B q→r3 (q true sink, r3 global last, rank≥1) for a-cup to r3 contradicting W0's b+1 cap. Hence high, and both starts have full cup. Intersection with the source start gives contradiction.

If w=h=1, both ordinary arguments work with only W00 (nonexistent alternate corners omitted); source provides b+1 cap to q, sink full a-cup to q by the same low-branch exclusion using r3. This includes a=b=2.

Thus every saturated-empty+hook pair is impossible, completing the theorem.

## 7. Scope and controls

For exactly one original source-nonouter and one original sink-nonouter missing boundary type, any saturated class (multiplicity three) completely consumes the two-hole duplicate capacity. Neither a second saturated class nor any additional duplicated class can coexist. A Hall overage in this mixed two-hole case must now have at least three distinct classes of excess one. The theorem does not claim to eliminate that remaining situation or same-side adjacent source/sink vacancies.

The exact independent checker verifies the canonical shared-hole shape classification, absence of complementary rectangles in the nonempty/empty saturated settings, all modified rectangle-deletion and ordinary-width detours, and the four-outer cap/cup-start arithmetic including the narrow hooks. These controls are not substitutes for the actual rank and true-sink arguments above.
