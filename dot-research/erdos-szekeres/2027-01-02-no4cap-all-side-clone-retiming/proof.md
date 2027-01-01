# Complete strict infinitesimal split orientation condition and exact two-sided binary retiming

Use actual x-ordered GP no-four-cap stock, legal E,F,t,D. Replace p by consecutive p^-=p, p^+=p+delta(1,theta) for sufficiently small positive delta. Choose theta distinct from every cross slope into/out of p, so all triples with exactly one clone retain old signs, and both-clone triples are GP. As in high-side lemma, rational theta=a/b and integer points admit explicit scale K=2+(M+1)(|a|+b+1), displacement (b,a), preserving all signs exactly.

## 1. Complete strict orientation criterion for no-four-cap

Let I be maximum incoming slope (−infinity if none); O minimum outgoing slope (+infinity if none). Let L2 be maximum last-edge slope of any old two-edge cap ending at p, or −infinity if none. Let R2 be minimum first-edge slope of any old two-edge cap beginning at p, or +infinity if none.

Then the strict split orientation preserves no-four-cap iff

    L2 < theta < R2
    and (theta > I or theta < O).

Necessity: a cap ending at p with two old edges becomes four-cap after adding the internal edge exactly when its last slope exceeds theta. A beginning two-edge cap becomes four-cap after prepending internal edge exactly when theta exceeds its first slope. Finally if there is any incoming slope>theta and outgoing slope<theta, the two external points and both clones themselves form a four-cap. These are precisely the three possible positions of consecutive clones inside a four-cap. Sufficiency: any new four-cap must contain both clones, otherwise it projects to an old one; the three cases have just been excluded.

No-four-cap of old stock ensures I<R2 and L2<O (otherwise concatenating incoming or outgoing edge gives four-cap), so each high-side/low-side interval is nonempty except vacuous endpoints interpreted as infinities. Every safe theta is either high-side (above all incoming) or low-side (below all outgoing), or both.

## 2. Rank effects and initial clone labels

Assign (E^-,F^-)=(E_p,F_p+1), (E^+,F^+)=(E_p+1,F_p), so each clone cost t_p+1 and total mass unchanged. External pair cap rank C stays exactly unchanged: a path using both clones cannot be an external-to-external cap by the strict orientation criterion. Every old pair path lifts; external U may increase by at most one, and such gain only for a<p<b. External individual u/v never decrease and gain at most one, with u gain possible only after p, v gain only before p.

Each clone individual rank is covered: u^-=u_p, u^+<=u_p+1, v^+=v_p, v^-<=v_p+1. Pair a to p^- and p^+ to b unchanged. Pair a to p^+ and p^- to b has H=U+C gain<=1; prove the possibly ambiguous direction as follows. If C_old=2, it cannot gain in no-four-cap. If C_old=1 and incoming pair C gains, new cap must be a,p^-,p^+, requiring s_ap>theta. If its U also gained, projecting a maximizing new cup through both clones gives an old cup from a to p with all its slopes below theta (last old edge below theta, all preceding lower); their weighted average s_ap<theta, contradiction. The outgoing case is analogous: C gain implies s_pb<theta, U gain implies old increasing cup all slopes>theta and hence s_pb>theta. Thus initial clone pair labels satisfy all pairs involving a clone.

Only external rank increases may violate original labels.

## 3. Exact two-sided binary retiming criterion

Keep clone labels fixed. For an old prefix point a<p, allow E_a'=E_a−x_a,F_a'=F_a+x_a where x_a in {0,1}. For an old suffix point b>p, allow E_b'=E_b+y_b,F_b'=F_b−y_b with y_b in {0,1}. Costs and D are unchanged.

Prefix individual u unchanged; choosing x_a=1 permitted only when E_a>u_a. If v_a increases and old F_a=v_a, force x_a=1. Suffix v unchanged; choosing y_b=1 permitted only when F_b>v_b. If u_b increases and old E_b=u_b, force y_b=1.

Within prefix every pair H unchanged. A tight old pair a<c imposes x_c<=x_a, thus backward closure from a chosen prefix vertex along tight pairs. Within suffix every pair H unchanged; a tight old pair b<c imposes y_b<=y_c, thus forward closure. Nontight integer-slack pairs never obstruct a binary shift. Any pair involving a clone can only improve because any earlier original F increases and any later original E increases.

For a crossing old pair a<p<b, H gain g is zero or one, and pair slack changes by x_a+y_b−g. Thus only tight gain-one pairs impose constraint x_a or y_b. There are no other restrictions.

Call a prefix point selectable iff its backward tight closure avoids vertices with E=u. Call a suffix point selectable iff its forward tight closure avoids vertices with F=v. Feasibility is equivalent to (i) every forced individual vertex is selectable, and (ii) every tight gain crossing pair has at least one selectable endpoint. Necessity follows from the closure and pair constraints. For sufficiency choose all selectable vertices on each side (closure of a selectable vertex is itself selectable), or choose forced vertices plus one selectable endpoint of every uncovered crossing constraint and close them. Both sides only improve crossing pairs, so there is no incompatibility between choices. This is a complete exact test for the specified two-sided binary retiming family after any safe strict infinitesimal split, not for arbitrary relabelings.

## 4. Finite orientation enumeration and actual controls

All safe theta orientation classes are obtained by testing one rational representative of every open interval between consecutive distinct old slopes at p, including two exterior intervals, retaining precisely the criterion in section 1. All both-clone signs constant inside each interval; all other signs fixed. Thus this is a complete finite direction check for the strict infinitesimal family.

The earlier high-side suffix-only blocked five-point example becomes feasible in this larger direction+retiming family. There are still authentic blocked points. Example P=((0,4116),(1,97683),(2,37810)), t=(1,1,1), E=(0,1,1), D=1, p=0. Its only safe orientation classes are represented by theta=33692/2 and 220828/4. Neither two-sided binary retiming is feasible. In fact canonical minimal legal D after either split (allowing arbitrary newly optimized E,F for fixed new costs 2,2,1,1) equals 2, so this first point cannot be split preserving D in any strict infinitesimal safe orientation. This is not a weighted-conjecture counterexample; splitting a different low point first can change available subsequent directions.

The native replay enumerates every slope interval (including unsafe ones), verifies no-four-cap iff the criterion, all rank effects, clone/pair legality and exact closure feasibility. It records actual one-sided and genuinely two-sided retiming examples. It is a standalone geometry+retiming theorem and limitation, not the full no-four-cap weighted bound.
