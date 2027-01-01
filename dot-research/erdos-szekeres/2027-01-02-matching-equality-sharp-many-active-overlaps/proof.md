# Matching-only mass-two equality can have the sharp maximum number of active overlaps

Status: PROVED all k>=2 (k+1 disjoint M components). This is a genuine counterexample to the earlier universal MATCHING-EQUALITY source-prefix/unique-active conjecture. The earlier logical equivalence of source-prefix, unique active pair and a matched V,H word pair remains correct; the new stocks fail all three equivalent conditions. No old historical proof is overwritten. All fees positive, no isolates, G exactly2, mass exactly2. The maximum overlap bound from the general matching stock (outermost separated, at most #components−1 overlaps) is attained even restricting to equality stocks. This is not a counterexample to the original weighted inequality.

## 1. Construction

Start with the k-component positive A-center-cup core from es-matching-sharp-many-overlaps. In unscaled r,s coordinates set K=10k², u_i=k-i+1, center (1/u_i,(K+u_i²)/u_i), and choose small anti-diagonal M pairs p_i,q_i, all boxes ordered coordinatewise and original x grouped p1,q1,...,pk,qk. All core compatible edges are R. Their positive A-view cross secant slopes are close to u_i+u_j<=2k, order to outer strict above order to inner. Within each component M slope positive steep at its two endpoints. Preserve all three-distinct-center A-cup signs.

Add an outermost matching pair p0,q0 with (r,s) near
    p0=(1/(100k²),5k),       q0=(1/(2k),1/(100k²)).
These are strictly coordinatewise outer to every core label (old center minimum r is 1/k, minimum s is 11k). Their ratios put p0 before the entire core and q0 after it in original x; they form an M edge. Both cross comparisons of p0 to any core point are R; both cross comparisons of any core point to q0 are L. No other M comparisons occur. Full original x order
    p0,p1,q1,p2,q2,...,pk,qk,q0.
In A view p0 and q0 both lie horizontally to the right of the whole core, p0 rightmost. q0's A vertical value s/r=1/(50k) lies below every core, p0's A vertical value 500k³ above.

The positive A secant slope from any core center (r,s) to p0 is the s-intercept of their line in the r,s plane:
    tau=5k−[1/(100k²)] (s−5k)/(r−1/(100k²)).
Since s/r<=11k², r>=1/k, the correction is positive less than 0.12 for k>=2 (the ratio r/(r−1/(100k²))<=1/(1−1/(100k))<12/11). Thus tau>5k−0.12>3k, strictly above every old core cross A slope <=2k. This persists under sufficiently small simultaneous perturbations of core labels and wrapper. Every A slope to q0 from the core is negative (compatible L). All M positive slopes are strictly above every positive compatible incident slope by the established pole inequality (negative r,s-slope has positive intercept above either endpoint coordinate; positive r,s-slope has positive intercept below the endpoint coordinate).

All construction inequalities are strict. GP is achieved by the small rational core perturbations of the prior packet and, if necessary, small generic rational perturbations of wrapper p0,q0 preserving all the stated comparisons. A finite union of collinearity lines cannot block a nonempty open parameter set. All positive projective coordinates correspond to actual points above the same two anchors in (0,1).

## 2. Exact actual rank words

Use the prior two-phase synchronized scan identities. Phase1 (descending positive B slopes) has no compatible L edges inside core, only core→q0 L pairs. q0 has no phase1 Y increment (no compatible outgoing L and no M outgoing). Each such cross edge therefore updates its core endpoint's Y to at least and at most one; prior M source V head already gives one, sinks newly get one. The same events update X at q0 from X_core+1=1, because no old core endpoint has a phase1 compatible X update. No p0 cross L edge. Thus
    W1_p0=V, W1_q0=H,   W1_(p_i)=W1_(q_i)=V   (1<=i<=k).

Phase2 (descending positive A slopes): all p0→core compatible R events have slopes above every old compatible core A slope. Each local M head precedes its OWN incident compatible event, so before these wrapper events the M sink in every pair has X=1, source X=0, and all Y=0; any not-yet-processed M event at another pair is irrelevant to the particular wrapper edge, and it must occur before that pair's own incident edge. p0 has no X update (source, no incoming R). Thus these cross events update every core label's X to exactly one, and p0's Y to exactly one (all core Y still zero). q0 receives only its mandatory phase2 H head, no compatible R events.

The remaining core R edges retain their previous order. At each core label all X events (toward outer centers) precede all Y events (from inner centers) because the former positive slopes strictly larger; the wrapper p0 events had even larger slopes. The local M head is also before incident compatible events. The exact final core X=A^+ is i at both p_i and q_i: after wrapper baseline one, the compatible core DAG admits at most i−1 further cross-component edges, with a chain using one label in each successive outer box attained because the A-centers form a strict cup and distinct-center triple signs preserved; equivalently a positive A cup can use at most one old vertex per nonterminal group and may finish at p0 using a final cross secant larger than all core crosses. A local M edge before a later compatible cross is too steep and cannot add extra edges. The old-core Y updates are unchanged and give exactly one at every component i<k, zero at i=k: when an old compatible edge from an inner A-horizontal label to an outer label is processed, that inner label has had no Y update yet, since its incoming inner secant slopes are smaller than its outgoing outer secant. No wrapper event introduced any Y at core labels.
Thus the actual words are
    W2_p0=V, W2_q0=H,
    W2_(p_i)=W2_(q_i)=H^i V   (1<=i<k),
    W2_(p_k)=W2_(q_k)=H^k.
All these are actual synchronized rank increments, not merely a hypothetical code.

The wrapper M pair p0,q0 is separated (both words differ at their first bit). Every core M pair has identical actual full W1 and W2, starts V in phase1 and H in phase2, and is active in the shared quadrant. Hence exactly k actual overlaps among k+1 M components, all active. No cross compatible pair overlaps. The old general sharp upper bound applies (outermost separated), so this is also sharp in equality stocks.

## 3. Prices and exact mass

The anchored ranks from these words are
  p0:(A,B)=(0,2), q0:(2,0);
  both labels of core i<k:(i,2),
  both labels of core k:(k,1).
Take t=A+B−1: wrapper p0,q0 each fee1; every pair i<k each fee i+1; final pair each fee k. All positive. Total mass
  1 + 2 sum_{i=1}^{k−1}2^{−(i+1)} + 2·2^{−k} = 2.
In particular exact equal fees at every core pair and all active pair words have total length >=3 (since k>=2). The wrapper fee-one pair is inactive.

## 4. All actual connector inequalities

We must establish feasibility, not only rank counts. The old core intervals have exactly their former convex subsets because wrapper labels are both outside each original core-core x-interval. Same-component connector inside core has H=2. For distinct old core components i<j, the previous strict-center-cup calculation gives H_uv<=j-i+1+1{u=p_i}+1{v=q_j}, which is <=B_u+A_v (here B_u=2 and A_v=j for i<j). Thus all core-core potential inequalities hold.

For p0→v in core group j, the original interval contains the wrapper p0 and core groups 1..j (last maybe partial). In A view its extremes are v on left and p0 on right. A lower cup can select at most one vertex of each core group because any within-group steep local M edge would have to be followed by a lower compatible slope (including the final p0 cross, since a local M edge is higher than its incident compatible edge). So it uses at most j old labels plus p0. Its upper cap cannot contain an inter-group core secant followed by a higher final p0 edge: every such core secant positive and below every p0 cross. Therefore the cap contains old labels only from its first component j, at most two, so it adds at most one distinct vertex to the lower cup beyond the two common endpoints. Hence H_p0,v<=j+2=B_p0+A_v.

For u in group i to q0, A view extremes are u on left, q0 on right. All old core secant slopes positive, and cross to q0 negative, so lower cup direct. The upper cap uses at most two distinct old core groups (strict-center-cup triple signs), and at most one extra old label within its first group (a later local steep M edge would be after a smaller cross). Thus H_u,q0<=4; if i=k, the original interval contains only its one core group plus q0 so H<=3. These are precisely <=B_u+A_q0 (B_u=2 if i<k, else1; A_q0=2).

Finally any actual convex subset containing both p0,q0, with at least one core vertex, has rightmost A endpoint p0 and leftmost some core label v. The near-right label q0 is below all core labels. Its preceding edge from a core label has negative slope, and q0→p0 positive, so q0 cannot be an interior vertex of the upper cap. On the lower cup containing q0, no positive old core edge can precede the negative edge to q0. Hence lower cup is just v→q0→p0. Upper cap can contain old labels only from first group of v (as above, any old inter-group cross slope before final p0 edge would be smaller and invalid), at most two plus p0. Combined number vertices <=4. The wrapper pair alone is trivial. Thus H_p0,q0<=4=B_p0+A_q0.

All connector inequalities are proved for actual original x-intervals, including the wrapper cases. Middle graph is a matching, so by the already established M cap characterization H_ab=4 (all old points above ab, some M edge, no 3-vertex M chain). Thus empty score2. Exact anchored ranks and t=A+B−1 plus the full connector table imply G<=2. This can also be seen by summing the inequalities along any written paid sequence and telescoping the potentials. Therefore G exactly2 with all the asserted equality properties.

## 5. Explicit small rational counterexample and exact controls

At k=2 use homogeneous physical coordinates (x numerator,y numerator,denominator) in original x order:
 (50,1,200050),
 (9999,1,430000),
 (10001,1,430000),
 (19999,1,840000),
 (20001,1,840000),
 (5000,1,5050).
Anchors (0,0,1),(1,0,1). Actual GP, M edges (0,5),(1,2),(3,4) in zero-based old labels. Exact alpha=(0,1,1,2,2,2), beta=(2,2,2,1,1,0), t=(1,2,2,2,2,1). Actual words W1=(V,V,V,V,V,H), W2=(V,HV,HV,HH,HH,H). The middle source at old label3 comes after sink label2, two active pairs, no matched V,H pair, so all three earlier equivalent conditions fail. Total mass2 and full potential feasibility exact.

The native replay builds the general rational stock using scaled core L=k!·10^6k^6 and integer wrapper coordinates (L/(100k²),5kL),(L/(2k),L/(100k²)), includes this smaller witness, independently verifies all GP/orientations, actual rank-word profiles and overlap edges, every connector inequality, exact dyadic mass, and pinned DP optimum. It explicitly checks the wrapper/core secant dominance. This is independent of the arbitrary-size proof, not its premise.
