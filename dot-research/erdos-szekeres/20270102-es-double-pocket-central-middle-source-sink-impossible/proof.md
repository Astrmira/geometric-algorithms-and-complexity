# Full exclusion of the central-middle, left-source/right-sink role pattern

Actual same-side H_ab≤4 internal one-defect expanded pin, with interior order p, nonempty left high pocket L, q, nonempty right high pocket R, r. Low labels p,q,r have fee1, low margins H_pq≤3,H_qr≤3,H_pr≤4, true pinned G≤2. Assume:
p is a pure M source; r a pure M sink; q has both incoming and outgoing M; every high in L is a pure M source; every high in R a pure M sink. There are no other interior labels. We prove this entire explicit role pattern is physically impossible. This is not an exclusion of other middle-height configurations or a new mass bound for a realizable role pattern.

Use the established actual two-phase rank words and oriented prefix comparisons (notation H=head X increment, V=Y increment). q mandatory heads V in phase1 and H in phase2, and singleton h_q≤2, imply exactly W1_q=V,W2_q=H. p is earliest interior source: all updates in both words are V, because for each outgoing M its phase1 Y updates, L pairs from p give phase1 Y, and R pairs from p give phase2 Y. There are no earlier interior labels. Its phase1 mandatory V and total length h_p≤2 give only three possibilities: (V,empty), (VV,empty), (V,V). The analogous latest sink r has only H updates, hence (empty,H), (empty,HH), (H,H).

The shortest p word pair (V,empty) is impossible with another source high in L: two compatible source labels would share both virtual words (all sources mandatory initial V). The shortest r pair (empty,H) similarly excludes any other sink. Thus only four combinations remain. Call pA=(VV,empty), pB=(V,V), rC=(empty,HH), rD=(H,H).

Every triple of a strict global M-chain is a true original cup; if instead cap, prepend a and append b using strict radial slope comparisons to obtain a five-vertex cap, contrary to H_ab≤4. Write l_i=y_i/x_i>0,rho_i=−y_i/(1−x_i)<0 after normalizing a,b to horizontal and above-side y>0. R edges have slope less than both rho, L greater than both l, M intermediate. Projective view A orientation is preserved (positive homogeneous determinant and all denominators x>0), view B orientation reversed (negative determinant and denominators 1−x>0). R pairs reverse original horizontal order in A; L pairs preserve original order in B.

## 1. Case B-D

For any high source s in L, p→s compatible because sources are a middle antichain. Their phase1 prefixes share initial V, hence separation R. At phase2 p's word is literal V, so s must start H there; s's phase1 head V then guarantees common extensions with q in both phases, yielding s M q. Similarly any high sink t in R has compatible t→r with shared phase2 initial H, so separation L, W1_t begins V and q M t. The sequence p,s,q,t,r is a strict original cup: initial R edge slope below next M, consecutive M edges cup by lemma, terminal L slope above preceding M. Thus H_pr≥5, contradiction.

## 2. Case A-D

p,q share both prefix extensions (VV versus V; empty versus H), so p M q. Choose any t in R and s in L. As above with rD, q M t and t→r L. The chain p,q,t,r is a strict original cup (two M then L edges).

p→s is compatible; phase2 p word empty rules out R, so L. If s→r is R or M, its slope is below l_s, while p→s L is above l_s; hence p,s,r strict cap. If s→r is L, its phase1 event must have X_s<X_r≤1 and Y_s>Y_r=0, so X_s=0. The earlier-point p→s L comparison requires X_s>X_p=0. Since X_s is nondecreasing within the descending positive-B scan, s→r event occurs strictly before p→s, giving B slope m_B(s,r)>m_B(p,s). B original horizontal order p<s<r is preserved, hence B triple is cup; B orientation reversal implies p,s,r original cap. In all cases s lies strictly above chord pr. The cup p,q,t,r lies on/below chord pr with strict lower inner vertices, so its union with upper cap p,s,r is a convex 5-subset having x-extremes p,r. Contradiction.

## 3. Case B-C

Mirror reasoning, written explicitly to avoid reliance on word symmetry. q,r share both prefix extensions, hence q M r. For any s in L, type pB gives p→s R and s M q as in case B-D. Thus p,s,q,r strict cup.

For any t in R, t→r compatible and phase1 r empty rules out L, so R. If p→t L or M, its slope exceeds rho_t while t→r R is below rho_t: p,t,r strict cap. If p→t R, the phase2 comparison requires Y_p>Y_t, with p W2 literal V, so Y_t=0 at this event. The t→r phase2 event requires Y_t>Y_r=0, hence Y_t≥1 there. Since Y_t nondecreases, p→t strictly precedes t→r in descending positive-A scan, so m_A(p,t)>m_A(t,r). The A horizontal order of these R pairs is r,t,p, so this triple is a cup in A. A preserves orientation, and reversing the three-vertex order reverses sign, giving p,t,r original cap. The lower cup p,s,q,r plus upper cap p,t,r is again convex 5 with p,r extremes, contradiction.

## 4. Case A-C

Both prefix coincidences force p M q M r; hence p M r and the triple p,q,r is strict cup, placing q below chord pr. For every s in L, p→s type L (p phase2 empty), hence m_ps>l_p>m_pr, putting s above chord pr. For every t in R, t→r type R (r phase1 empty), hence m_tr<rho_r<m_pr, putting t above chord pr.

If any s→t were M, slopes p→s L, s→t M, t→r R strictly decrease, giving upper cap p,s,t,r. With q below, these five would be convex with x-extremes p,r. Contradiction. Thus all cross high pairs are compatible. Any fixed s,t, both above chord pr, must be nested with respect to actual anchors p,r: otherwise p,s,t,r convex above chord plus q below gives convex5. Strict GP excludes boundaries.

If s is inside triangle p,t,r, then x_p<x_s<x_t, so m_ps<m_pt. Since m_ps>l_p, p→t is L (not M). The only possible incoming M predecessor of t now is q: p→t not M, every left high pair compatible, right highs are pure sinks and have no outgoing M. Because t is a pure sink it has an incoming M, hence q M t. By transitivity p M q M t gives p M t, contradiction.

If t is inside triangle p,s,r, then x_s<x_t<x_r, and m_sr<m_tr. Since m_tr<rho_r, s→r is R (not M). The only possible outgoing M successor of s is q (r not M, all cross high pairs compatible, other left highs are pure sources and have no incoming M). Since s is a pure source, s M q. By transitivity s M q M r gives s M r, contradiction.

Both nesting alternatives are impossible, concluding the last case.

This completes the full explicit role exclusion for any number of high labels in both pockets. It uses actual slope-event monotonicity, pair compatibility and low margins; no finite signotope enumeration is needed. The earlier necessary n7 role enumeration has zero SSMTT survivors, consistent with the theorem but not its proof.
