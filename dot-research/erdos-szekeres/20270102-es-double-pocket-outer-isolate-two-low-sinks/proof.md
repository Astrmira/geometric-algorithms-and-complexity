# Outer-isolate, two low sinks: full same-side G2 high-mass closure by coupled rank rectangles

## Scope and exact hypotheses

This is a new all-size positive solution for a true same-side H_ab=4 subfamily of the internal single-defect double-pocket problem, not the full double-pocket target.

Fix actual GP anchors a,b and all interior points strictly on one side of ab, in increasing original x. Let the interior labels be p, left highs, q, right highs, r, where p,q,r have fee1 and every high has integral fee≥2. Both high pockets may be arbitrary nonempty. Low anchor margins are those from the internal one-defect expanded pin; in particular H_pq≤3 and true pinned budget G_ab≤2. Normalize a=(0,0), b=(1,0), interior y>0 by affine orientation-preserving x normalization and, if needed, y reflection.

In global two-pole coordinates (r_i,s_i)=(x_i/y_i,(1−x_i)/y_i), middle relation M is i<j with r_i<r_j,s_i>s_j, an incomparable pair in coordinatewise order. Compatible pairs are all other pairs. Assume:
1. The sole isolated middle vertex is p, and p is **strictly coordinatewise outer** to every core label: r_p<r_i, s_p<s_i for every i≠p. This is an explicit extra geometric hypothesis, not inferred from H_ab=4, G2 or merely isolation. Since p is first interior in x and compatible with every label, this means every p→i pair is R as defined below; conversely this all-R condition implies the stated strict outer order.
2. Every high point is a middle source (has some outgoing M edge and no incoming M). The only middle sinks are q,r, each with some incoming M edge and no outgoing M. Thus the middle poset has height two, sources and sinks are internally compatible, and there are no other isolates.

Then the total high weight is ≤1/2. Therefore the original full weighted inequality is established for any internal single-defect double-pocket stock satisfying these hypotheses. The mirror subfamily follows by reversing the original x order, swapping the anchors, reflecting y if needed, and exchanging the directional ranks.

## Previous geometric rank instruments used

For same-side points write l_i=y_i/x_i>0 and rho_i=−y_i/(1−x_i)<0. For i<j, secant slope m_ij is of type R if m<rho_i,rho_j; type L if m>l_i,l_j; type M otherwise, i.e. rho_i,rho_j<m<l_i,l_j. Type M is exactly the middle relation above. R and L are the compatible pair types; outer-before-inner compatible pairs are R.

Let alpha_i=H_ai−2, beta_i=H_ib−2, h_i=alpha_i+beta_i. The actual singleton pinned score 1+h_i−t_i≤G≤2 gives t_i≥h_i−1.

Use the established two-phase compatible-rank scans (see A1 g2-height-two-inner-skew-set-pairs and B middle-height-two-no-isolation), in projective views
 A=(y/x,(1−x)/x), B=(y/(1−x),x/(1−x)).
Type R has positive A slope, negative B slope and reversed original horizontal order in both views; type L negative A, positive B slope and original horizontal order in both; M positive in both, reversed order in A, original in B. Phase1 descends positive B slopes, updating outgoing B-cup Y at the B-source; simultaneously for each L pair update incoming negative A-cup X at A-target. Phase2 descends positive A slopes updating outgoing A-cup X at A-source; simultaneously for each R pair update incoming negative B-cup Y at B-target. For every unit coordinate increase record H for X, V for Y, giving two actual words W1_i,W2_i. The exact anchored rank identities from those prior packets give |W1_i|+|W2_i|=h_i. Every compatible pair i<j has a post-event incomparable pair of actual prefix grid counts X_i<X_j, Y_i>Y_j, in phase1 for L and phase2 for R. In particular the words in its separating phase cannot share a common virtual extension: prefixes of one virtual word are comparable by coordinate counts. All M events at a label precede its compatible positive events in the relevant descending scan, by the established pole slope relation. Consequently every source has initial V in W1 and every sink initial H in W2.

We also use the established B cap-extension lemma for compatible sinks: in any compatible subset of sinks each with an incoming actual M edge, the full anchored rank h exceeds its restricted anchored rank by at least one (prepend M witness at first internal vertex of maximal incoming cap, with strict anchor slope comparisons). For X={q,r}, compatible and each a sink, each restricted h_i^X=1 (the remaining one vertex forms an anchored triangle on one side, with the other anchored interval empty). Thus h_q,h_r≥2. Since t_q=t_r=1 gives singleton upper≤2, their full h_q=h_r=2.

## 1. The exact two sink words and the outer isolate word

If q,r have R pair, their separating phase is 2. Each has the mandatory H in W2 and total rank length2. The strict oriented counts X_q<X_r,Y_q>Y_r force W2_q=HV, W2_r=HH; both W1 empty. Indeed q needs one V in phase2 in addition to its mandatory H; r needs at least two H. If q,r have L pair, separating phase1 instead: mandatory H in W2 at each leaves at most one bit in W1. The strict phase1 inequalities force W1_q=V,W1_r=H; W2_q=W2_r=H. These are the only possibilities.

The outer isolate p is first and all its pairs R. It has no phase1 updates; in phase2 all incident updates for it are Y (it is original earlier endpoint). There is at least one such pair, so W2_p consists of one or more V. Its fee1 gives h_p≤2, hence W1_p empty and W2_p either V or VV.

## 2. A source-domain area representation

For every source i (all high labels), strip the mandatory first V from W1_i and retain W2_i. Interpret these two prefixes as standard binary dyadic cylinders in the unit square. Their product rectangle has area 2^{-(h_i−1)}≥2^{−t_i}. For two distinct sources, which are compatible, their original words have incompatible prefixes in one separating phase. If it is phase1, stripping their common first V preserves incompatible prefixes; phase2 is unchanged. Thus the source rectangles are pairwise disjoint. Let U be their union, so W_high≤area(U).

Fix any common virtual word lengths sufficient for all stripped words and second words and with second length at least two. Each rectangle is a union of virtual word pairs at these lengths. If W2_p=V, the fact that p is compatible with every source and W1_p is empty implies no source W2 may have a common extension with V (the separating event cannot be phase1 against an empty p word). Consequently U lies in the H second-coordinate half and area≤1/2 immediately. If W2_p=VV the same argument excludes all virtual second words beginning VV. It also excludes an empty second word for any source. We now need bound the remaining three quarters.

## 3. Any source in the HV quarter has an actual M edge to q

Precisely suppose source i has a compatible virtual extension of W2_i beginning HV. Then W2_i begins H (possibly the single letter H).

If sink pair q,r is L, q actual words are W1_q=V,W2_q=H. All sources have W1 starting V, and i's W2 starts H, so both phase words share common virtual extensions with q. Were i and q compatible there would be a separating phase, impossible. Thus i M q, since q is a sink, and i<q.

If sink pair is R, q has W1 empty,W2=HV. An L pair to/from q is impossible because phase1 would require incomparable counts against an empty word. If i<q and their pair were R, its phase2 comparison would require X_i<X_q≤1 and Y_i>Y_q≥0, hence X_i=0,Y_i≥1; this cannot occur in a word starting H. If q<i and pair R, its phase2 comparison would require X_i>X_q and Y_q>Y_i. At that event q must have its V, hence X_q=1,Y_q=1. Therefore X_i≥2,Y_i=0, i.e. W2_i starts HH, contradicting the virtual HV prefix. Since q has no outgoing M and all pairs are R,L,M, the only remaining case is i M q and i<q. This proves the statement in both sink-pair types.

## 4. Exchange of the middle two quarters is injectively forbidden

Suppose, for contradiction, both virtual pairs
   (w1, VH z),   (w1, HV z)
are in U for identical first word w1 and identical remaining second-coordinate tail z. Let s,l be their respective source labels. They are distinct: neither has an empty W2, and their actual first letters differ. Before stripping, both W1 share extension Vw1. Therefore their compatible separating pair cannot be L (phase1) and must be R (phase2).

The two given virtual second words have incomparable prefix count vertices **only when both prefixes have length one**. Indeed their zero-length prefixes are minimal, their length-one prefixes are opposite counts (0,1) and (1,0), and at length two they meet at (1,1) and trace the identical tail thereafter. Any prefix of length≥2 dominates either first-length prefix; all prefixes beyond length two lie on the same coordinate-monotone trajectory. Thus their actual R event has X_s=0,Y_s=1 and X_l=1,Y_l=0. The actual oriented comparison gives s<l.

Because p→s is R, at its phase2 comparison X_p<X_s must hold; X_p always zero, so X_s≥1 at that event. The same X_s is nondecreasing throughout phase2. Since it was zero at the s→l event, the s→l event occurs strictly earlier than p→s. These incident events cannot have equal slopes by GP. Phase2 is descending positive A slopes, so the A-secants obey m_A(s,l)>m_A(p,s). R pairs reverse original horizontal order in A, hence l,s,p is a strict cap in A. The projective transform A has positive denominator x and positive homogeneous determinant, so it preserves orientation in the original order; reversing three vertices reverses orientation. Consequently p,s,l is a strict cup in the original order.

By Section 3, l M q and l<q. The original R slope m_sl is below rho_l, while the actual M slope m_lq exceeds rho_l. Hence consecutive slopes of p,s,l,q strictly increase: the first turn is the established cup, and the second comparison is R-to-M. These four real labels form a strict cup with original x-extreme endpoints p,q, forcing H_pq≥4. This contradicts the available low-anchor margin H_pq≤3. Therefore the two swapped virtual pairs can never both occur in U.

The exchange just proved is purely on virtual words, not an assertion of physical movement or shared vertices. It respects the finite dyadic grid, mapping the VH second-coordinate quarter bijectively and measure-preservingly to the HV quarter while leaving the first coordinate and all suffix bits fixed. Each paired grid-cell pair has at most one member in U, so U's mass in their union is at most one quarter. The remaining HH quarter has area one quarter, and VV was excluded. Thus area(U)≤1/2 and W_high≤1/2 as claimed.

## Scope

No assumption of equal high prices, uniform spacing, complete M source-sink comparability, or a global projection certificate. The proof needs the actual coordinatewise outer isolate p (first interior), precisely the two fee-one core sinks q,r, all other interior labels being source highs, and H_pq≤3. Other middle height, additional isolates, sources among the low labels, or sinks among high labels are not claimed. In particular the arbitrary same-side H4 two-pocket problem remains open beyond this class.

## Exact geometric replay

118 actual integer GP parent pins: 18 seven-point and 80 eight-point independently stretched orientation configurations with the required M signature, plus 20 thirteen-point thin-clone configurations. Full actual H, low margins, strict coordinatewise outer condition, both coupled phase rank lengths, sink and isolate words, source disjointness, every possible two-quarter virtual swap overlap, and area bound verified. 436 source labels and 590 independently greedily minimized pinned price tables. All 118 had R sink pair; the L branch is analytic and no physical control for it is claimed. The isolate word was V in 16, VV in 102; 99 source unions attained the half-area bound. All source masses ≤1/2. The replay does not assume stretchability of abstract signs; supplied integer coordinates are independently checked.
