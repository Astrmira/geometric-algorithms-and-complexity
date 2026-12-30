# Direct native pair-copy bipartite expander: legal-near to exact proportional Hamming repair

2026-12-28 C7. Stronger exact-repair complement to direct actual legal-to-odd expander theorem. Credit C3 direct native paired cubic construction and NORMAL/SPECIAL actual good-vertex profile proof, standard augmenting paths/matching and entropy distance summation. Here arbitrary legal near word repaired target-free to true exact physical word at Hamming cost O(D log(2+N/D)) on verified direct pair construction from cubic BIPARTITE expander H. Matching is polynomial already; substantive robust distance guarantee, not a general exact solver or arbitrary highgirth lift correction. No new raw stock.

## 1. Actual physical profile classification and defect charge

Underlying connected simple cubic H=(L,R,E), bipartite, each shore n vertices, total h=2n (prior C3 direct family uses h≡2 mod4), physical two actual materials per underlying edge, majority copy at one endpoint minority at other. At each underlying vertex v with three incident edges, three real physical rows select minority in one slot, majority in other two (actual IDs). N=3h, all materials degree3, proper distinct rows, prior verified direct native construction; short physical girth. Given ANY legal physical word x (not necessarily odd, paired or near in Hamming), let D its actual even row parity defects and U its count-not1 defects. Legal cubic incidence identity n2+2n3<=n0 gives U<=1.5D.

Call v good if ALL its three actual physical rows exact1, bad otherwise. Number of bad H vertices B<=U by disjoint row ownership. At a good vertex denote bits of its three actual majority copies a_i, minority b_i, S=sum a_i. Exact equations S−a_i+b_i=1 imply b_i−a_i=d=1−S for every i. If d=0, all pairs equal, S=1; call NORMAL (precisely one underlying selected incident edge, both copies selected). If d=1, all a_i0,b_i1, S0; call SPECIAL. If d=−1, all a_i1,b_i0,S3, but 1−S=−2 contradiction; ±2 etc impossible bit differences. Thus these are exactly possibilities, not a parity assumption.

If v SPECIAL, at every incident edge its actual majority0 and minority1; opposite majority convention means neighbor's majority1, minority0 for same two raw labels. At a good neighbor this would give diff−1 on this edge, impossible by classification. Hence EVERY neighbor of special good vertex is bad. Cubic degree counting edges between specials and bad vertices gives 3 #special <=3 B (all specials have all three neighbors bad; each bad has <=3 special neighbors), so #special<=B. Define R_bad set of all bad or special vertices. Then
    |R_bad|<=2B<=2U<=3D.
Outside R_bad all vertices NORMAL, true selected underlying pair equality and degree1. These are actual raw counts; no unknown parity correction or expected law.

## 2. Actual partial matching near given legal word

Let M0 be the underlying edges with both endpoints NORMAL and with their two actual copies selected. At a normal vertex exactly one selected underlying edge, equality of copies, so M0 is a genuine matching; if selected edge leads to another normal vertex, same raw pair selected there hence belongs to M0. A normal vertex unmatched in M0 must have its one selected incident edge leading into R_bad. There are at most3|R_bad| such boundary neighbors. Including R_bad itself, total uncovered vertices <=4|R_bad|. Thus deficiency k=n−|M0| (unmatched vertices per shore, equal counts since matching bipartite) satisfies
    k <= 2|R_bad| <=6D,   k<=n.
Construct physical paired word of M0 (both copies1 on chosen matching edges, all other materials0). For any underlying edge with both endpoints normal, actual x pair already equals this choice: if selected, M0 includes; if not both0. Only edges touching R_bad can differ, at most3|R_bad| underlying edges, two material labels each. Therefore actual Hamming(x, paired M0)<=6|R_bad|<=18D. This produces a near partial matching without first correcting raw parity (so avoids multiplying entropy logarithms). If D=0 all good, no specials (connected cubic), M0 already perfect and input exactly1.

## 3. Short augmenting paths in the bipartite edge expander

Assume verified H edge expansion gamma>0 for every vertex subset A:
    |boundary(A)| >= gamma min(|A|,h−|A|).
Can be certified by actual Laplacian gap and size; no hidden matching expansion. Cubic bipartite balanced degree gives Hall |N(S)|>=|S| for every shore set S, so perfect matching exists (standard Hall theorem). We construct one close to M0 using ordinary augmentations with explicit length bound.

Given any partial matching M of deficiency k>0, orient nonmatching edges L→R, matching edges R→L. Start all k unmatched left vertices. Let S_l be left vertices reachable by directed walk length <=2l. If right neighbor of reached left vertex uses an unmatched edge, it is reached by one additional step. If the edge to neighbor is MATCHED, the left vertex cannot be an unmatched start; any directed path reaching it ends through its unique matched predecessor on that same right vertex, already reached no later than previous step. Therefore ALL N_H(S_l) right neighbors are reached within length<=2l+1, in the actual directed alternating graph. If any such right vertex unmatched, we have an augmenting path (strip cycles) and stop. Otherwise their distinct matching partners reached left within next step; include unmatched starts as well. In particular |S_{l+1}|>=|N_H(S_l)|.

For |S|<=n/2 on the left shore, put T=N_H(S), |T|>=|S|. If |S|+|T|<=n (half total graph vertices), actual boundary of S∪T consists of edges from T to L\S, count
    3|T|−3|S| >= gamma(|S|+|T|) >=2 gamma |S|.
Thus |T|>= (1+2 gamma/3)|S|. If |S|+|T|>n, then |T|>n−|S|>=n/2. Accordingly in at most
    L_k=ceil[ln(n/k)/ln(1+2 gamma/3)] +1
alternating two-step growth rounds, either augment found, or reachable left >n/2, hence reachable right within 2L_k+1 steps also >n/2 by Hall cardinality. Run symmetric REVERSE directed BFS from all unmatched right vertices; either it reaches unmatched left giving augment path, or reaches >n/2 right vertices within 2L_k reverse steps by same argument. These two reached right sets intersect. Concatenate forward directed path from some unmatched left to intersection and directed continuation to some unmatched right (reverse BFS supplies it) as a directed walk length<=4L_k+1; remove directed cycles. Result a simple directed alternating augmenting path; reversing orientation of selected edges on it increases matching cardinality by1. No assumptions about fixed terminal matching pairs; BFS paths ordinary actual graph edges. Path length bound
    4L_k+1 <= 4 ln(n/k)/ln(1+2gamma/3)+9.
This proves existence and polynomial BFS acquisition, including when k large near n/2 or n (then growth conclusion immediate).

Augment for k=k0,k0−1,...,1. Hamming difference between initial and final matching bounded by total changed underlying edges (cancellations reduce), at most
    [4/ln(1+2gamma/3)+9] k0 ln(e n/k0).
Factorial sum as before: Σ_{j<=k0} ln(n/j)<=k0 ln(e n/k0), and log>=1. k0=0 no work. Actual exact weighted matching algorithm could only improve closest matching distance; constructive path bound sufficient.

## 4. Uniform legal-near exact physical retraction

Final perfect matching M uses n=h/2 underlying edges. Its physical paired word selects both copies on each matching edge, W=2n=h=N/3, every literal native row at every vertex has exactly one selected (pairs equal, matching degree1). Verify all actual rows. Combining §2 and augment length, true actual physical Hamming
    dist(x, paired M)
      <=18D + 2 C_gamma k0 ln(e n/k0),   k0<=min(n,6D),
    C_gamma=4/ln(1+2gamma/3)+9.
Since s ln(e n/s) increasing on [0,n], this is O_gamma(D log(2+N/D)) uniformly N, zero for D=0. Normalize D/N=eta ⇒ distance/N=O_gamma(eta log(1/eta)) for eta small. This is exact target-free deterministic repair from ANY legal word on this verified direct actual pair-copy bipartite expander family; no initial odd requirement or unknown matching target. Output exact, not just parity. Earlier legal→odd interface entropy theorem covers nonbipartite expander base but lacks this exact matching correction; no general nonbipartite short augment claim (blossoms may matter).

Classical matching feasibility itself easy even without near input; this is new robustness/proportional distance statement on actual physical words, not complexity breakthrough. Requires actual direct pair-copy construction, bipartite expanding underlying H verified and actual majority/minority convention. Not claimed for arbitrary native inventories or accepted highrawgirth subdivision lifts (raw local row pattern no longer literal pairs). No new data; C3 fixed direct carrier theorem credited. Independent audit requested.
