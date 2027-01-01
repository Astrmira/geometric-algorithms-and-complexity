# Arbitrary-point safe high-side split and exact binary suffix retiming criterion

Assume actual GP no-four-cap stock with legal E,F,t,D. The previous high/low split lemmas are unconditional sufficient operation families. Here p can be arbitrary, and we give an actual safe geometry plus an exact legality criterion for binary suffix-only retiming. The criterion can fail.

## 1. Existence of a safe internal slope

Let L be the maximum slope into p from any earlier point (−infinity if none). Let R be the minimum slope from p to any later q that starts a two-edge cap p,q,r (+infinity if no such edge). Every incoming slope is strictly below every such dangerous outgoing slope: otherwise h,p,q,r would be a four-cap (equality impossible by GP). Thus L<R. Choose any theta in this open interval avoiding the finitely many slopes between p and other old points.

Replace p by consecutive p^-=p and p^+=p+delta (1,theta) for small delta>0, retaining all cross triple signs. For integer coordinates and rational theta=a/b,b>0, scale all old coordinates by K and use displacement (b,a), where K=2+(M+1)(|a|+b+1), M maximal old coordinate difference. Cross determinant perturbation is <=K M(|a|+b)<K^2; old nonzero integral determinants are scaled by K^2. x-order remains. Comparisons of cross slopes with theta are actually unchanged exactly under this parallel displacement: the determinant b*(Kdy−a)−a*(Kdx−b)=K(bdy−adx).

A cap cannot enter both clones from outside because all incoming slopes are below theta. Any new four-cap must contain both clones and consequently start at p^- then p^+. Its remaining two edges would give an old two-edge cap starting at p with first slope below theta, forbidden by choice theta<R. Thus all choices retain actual no-four-cap geometry.

## 2. Which ranks can change

All external pair cap ranks C, and external individual outgoing cap ranks v, remain exactly unchanged by projection/lifting: a cap starting externally cannot traverse both clones. External cup ranks U and individual incoming ranks u cannot decrease and can increase by at most one, since any path traversing both clones projects to an old path shorter by one. A pair gain requires a<p<b and an individual u_b gain requires b>p.

Assign initial clone labels (E^-,F^-)=(E_p,F_p+1), (E^+,F^+)=(E_p+1,F_p), t^-=t^+=t_p+1. The internal pair and clone individual ranks are legal as in high split. Pairs external a to p^- and p^+ to external b are unchanged. Pair a to p^+ can gain at most one in U, not C, paid by E^+.

For pair p^- to external b, H=U+C can gain at most one, even though depending on outgoing slopes either U or C may gain. If C_old=2 it cannot increase because no four-cap. If C_old=1 and C_new=2, the new cap must use both clones followed immediately by b, implying theta>s_pb (strict comparison preserved). If U also gained, a maximizing new cup using both clones would project to an old cup p,...,b with every slope strictly above theta (first edge above theta and increasing afterwards); their weighted-average slope s_pb would exceed theta, contradiction. Thus H gain<=1, paid by F^-. The clone pair labels are fully legal before any retiming, and the clone individual labels suffice. Only external pair gains and external individual u gains can now violate legality.

## 3. Exact suffix 0/1 retiming test

Keep all original points before p and both clone labels fixed. For each old external point b>p choose delta_b in {0,1} and update E_b'=E_b+delta_b, F_b'=F_b−delta_b, preserving t_b and D. All original after-p points remain in their same order.

Force delta_b=1 if either:
- u_b increased by one and old E_b=u_b, or
- some tight old pair a<p<b (F_a+E_b=D+H_ab−1) has U_ab increased by one.

No other pair crossing p needs a shift: gain<=1 and slack integer; shifting its right endpoint can only help. Pairs with a clone are already legal and any suffix shift helps their right endpoint. Before-p pairs are unchanged.

For old pairs a<b both after p, H is unchanged and their new pair slack changes by delta_b−delta_a. Thus every tight old pair in this suffix imposes delta_a<=delta_b, and no nontight (slack>=1) pair imposes a restriction. Since v is unchanged, an old suffix point with F_b=v_b must have delta_b=0. New u ranks are covered by the first forcing rule. This lists all legality constraints for binary suffix shifts, and all costs remain unchanged.

Take the forward closure of forced-up points in the DAG of tight old pairs within the suffix. If it intersects any F_b=v_b point, no binary suffix-only retiming of this fixed split and fixed clone labels is possible. Otherwise choose precisely this closure for delta=1, and all other delta=0. Every new pair/individual inequality then holds. This is an exact criterion for the specified retiming family, not a necessity for arbitrary geometric split or arbitrary relabelings.

## 4. Finite candidate directions

For fixed p, all sign patterns of the split as theta varies in (L,R) are determined by its position relative to the finitely many old cross slopes from/to p. Between consecutive distinct slopes (including exterior intervals if bounds permit), the triple signs with both clones are constant, while all cross triples retain old signs. Thus one rational midpoint (or slope +/-1 for an exterior interval) represents each admissible orientation class of this high-side family. Enumerating all these representatives and the exact closure test determines whether this specific family has a successful mass-preserving split at p. No sampling ambiguity.

## 5. Explicit genuine blocked case and successful retiming

Blocked: old integer P=((0,50554),(1,9779),(2,22006),(3,4285),(4,71651)), all t=1, E=(0,1,2,2,3), D=2, p=index1, GP/no4cap and legal. The two allowed orientation intervals are represented by theta=-87044/4 and 18960/4. Both exact suffix closures reach an F-tight point, so neither is feasible. This is a counterexample to universal success of this chosen split+binary suffix retiming family, not to the weighted conjecture or other possible relabeling.

Successful nontrivial retiming: old integer points with x=0,1,2,3,4 and y=(66864,12954,2277,28250,46412), all t=1, E=(0,1,2,3,3), D=3, p=index1, theta=-6058/4. The exact closure is old index4 alone; its E increases and F decreases by one. The resulting actual stock has same D and W with one fewer t1 point.

The verification script tests every admissible direction on every cost-one point in its sampled actual legal stocks, including all external pair C/U changes, exact GP, no-four-cap, clone labels, closure and final legality. It reports both successful and blocked directions, and gives the first examples above. This is an independent directional algorithm/limitation result, not a full weighted theorem.
