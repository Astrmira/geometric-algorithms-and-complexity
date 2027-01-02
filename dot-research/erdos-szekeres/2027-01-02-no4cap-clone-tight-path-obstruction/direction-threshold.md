# Canonical clone obstruction reduces to slope thresholds; regular points have no tight cap-end blocker

Use the preceding complete strict infinitesimal safe orientation criterion and exact canonical tight-path blocker DP. Let I=max incoming slope, O=min outgoing slope, L2=max dangerous incoming two-cap last slope, R2=min dangerous outgoing two-cap first slope, empty endpoints infinities as specified. Admissible high-side interval (I,R2), low-side interval (L2,O), avoiding all old cross slopes. Let E,S,D be the canonical minimum table and Q the suffix scores in the tight-path theorem.

## 1. Which maximal paths gain one edge

For a fixed external pair a<p<b, its U rank gains one under a safe split iff there is an old maximum-length cup from a to b passing through p with preceding slope r_in<theta<r_out next slope. Sufficiency: insert both clones into that cup; all old strict cross signs persist, and both adjacent slope inequalities remain strict. Necessity: a gaining new maximum cup must traverse both clones; projecting gives old cup length U_ab, with the indicated strict internal insertion condition. The same holds for an individual u_b gain, using an old longest cup ending at b and allowing p as start (r_in=−infinity). A v_a gain can only arise from a longest old cap starting a and terminating at p, with its last slope r_in>theta. A safe orientation cannot traverse both clones and then continue a cap before and after external points; projecting yields old maximal cap, and appending the internal edge gives converse.

Only the tight crossing pairs and tight individual starts/ends of the exact canonical blocker theorem matter. Consider all their old maximal cup paths passing p. Let M be the maximum outgoing slope at p among these relevant maximal cups (−infinity if none). Let A be the minimum incoming slope among them, counting −infinity for any such cup starting at p (+infinity if none). Let B be the maximum last slope of a relevant tight-end maximal cap terminating at p (−infinity if none).

On the high-side interval theta>I, all incoming cup conditions are automatic and no v gain can occur. Thus canonical split blocked iff theta<M. In particular the largest safe gap below R2 is the best possible high-side direction; every high-side direction is blocked iff M>=R2. No need to enumerate all high-side directions for canonical feasibility.

On the low-side interval theta<O, all outgoing cup conditions automatic, so cup blocker occurs iff theta>A. The cap-end blocker occurs iff theta<B. Consequently a low-side direction can preserve minimal budget iff max(L2,B)<min(O,A), interpreting infinite endpoints normally. Equality to an old slope is disallowed in the strict family; every nonempty open intersection contains a permissible nearby slope avoiding all finite excluded values.

## 2. For a regular point, no tight cap-end blocker is possible

Let lambda be actual row score computed from canonical legal labels; suppose p is regular lambda_p<D. A tight v-end blocker would require a<p with S_a+v_a=D and an old maximum cap from a terminating at p, extended by internal theta.

If v_a=2, that terminal old slope is a dangerous incoming two-cap last slope, at most L2. Every safe theta>L2, so it cannot extend that cap. If v_a=1, its maximal cap to p is the direct edge a->p. Such an edge cannot start a two-edge cap since v_a=1, hence is type one and forces lambda_p>=lambda_a+1. Tightness gives S_a=D−1, so lambda_a>=S_a=D−1 and lambda_p>=D, contradicting regularity. Finally v_a=0 cannot have any nontrivial cap to p. Therefore B for a regular point has no relevant blocker (equivalently all its tight-end directional gains are absent).

For a regular p, all safe splits blocked iff both high-side and low-side fail, i.e. M>=R2 and A<=L2 (since L2<O always, and no v blocker). This is an exact two-extreme coverage condition. A minimum-D, then minimum-number-of-cost-one-points counterexample would have to satisfy it at every regular low-cost point, since any successful mass-preserving split decreases the low-point count without increasing budget. This is a new structural necessary obstruction, not yet a proof that no such counterexample exists.

## 3. A double-head second member need not be immediately splittable

Actual integer points x=0,...,6, y=(85864,59884,17004,97464,68252,45997,79702), all costs one. Canonical E=(0,1,1,2,3,3,4), D=3, actual lambda=(0,0,1,1,2,3,4), e=E. Point p=index1 is the second cost-one head of regular row0, e=lambda+1. All strict safe gaps g=0,2,3 are canonically blocked. Thus one cannot claim that every tight second head can be eliminated merely by choosing a better split direction. This stock's total mass is 7/2<D+1 and is not a weighted counterexample.

The replay validates monotone high-side blocker and separate low-side cup/v blockers on every safe direction of sampled cost-one points, the absence of tight v-block for all regular points, and records the above explicit second-head obstruction. It uses exact actual sign-table splits and canonical rank DP, not floating geometry.
